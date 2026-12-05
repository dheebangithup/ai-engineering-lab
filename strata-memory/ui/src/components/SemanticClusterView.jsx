import React, { useState, useEffect } from 'react';
import { fetchSemanticProjector, fetchSemanticNeighbors } from '../api';
import FilterPaginationBar from './FilterPaginationBar';
import EmbeddingProjector3D, { getClusterColorHex } from './EmbeddingProjector3D';
import { Sparkles, List, LayoutGrid, Columns, Box, Square, Compass } from 'lucide-react';

export default function SemanticClusterView({ namespace }) {
  const [memories, setMemories] = useState([]);
  const [variance, setVariance] = useState([0, 0, 0]);
  const [loading, setLoading] = useState(true);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [neighbors, setNeighbors] = useState([]);
  const [activeCluster, setActiveCluster] = useState('all');
  const [viewMode, setViewMode] = useState('split'); // 'map' | 'list' | 'split'
  const [is3D, setIs3D] = useState(true);
  const [sphereize, setSphereize] = useState(true);

  // Filter & Limit States
  const [search, setSearch] = useState('');
  const [timeRange, setTimeRange] = useState('30d');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    loadData();
  }, [namespace, search, timeRange, status, sphereize]);

  useEffect(() => {
    if (!selectedMemory?.memory_id) {
      setNeighbors([]);
      return;
    }
    let cancelled = false;
    fetchSemanticNeighbors(selectedMemory.memory_id, namespace, 8).then((res) => {
      if (!cancelled) setNeighbors(res.neighbors || []);
    });
    return () => {
      cancelled = true;
    };
  }, [selectedMemory?.memory_id, namespace]);

  const loadData = async () => {
    setLoading(true);
    const data = await fetchSemanticProjector(namespace, status, search, timeRange, 1000, sphereize);
    const pts = data.points || [];
    setMemories(pts);
    setVariance(data.variance_explained || [0, 0, 0]);
    setTotal(data.total || pts.length);
    if (pts.length > 0) {
      setSelectedMemory((prev) => {
        if (prev) {
          const match = pts.find((p) => p.memory_id === prev.memory_id);
          if (match) return match;
        }
        return pts[0];
      });
    } else {
      setSelectedMemory(null);
    }
    setLoading(false);
  };

  // Group by primary tag for cluster coloring & filtering
  const clusterMap = {};
  memories.forEach((mem) => {
    const mainTag = mem.tags?.[0] || 'general';
    if (!clusterMap[mainTag]) clusterMap[mainTag] = [];
    clusterMap[mainTag].push(mem);
  });

  const clusters = Object.keys(clusterMap);
  const filteredMemories = activeCluster === 'all' ? memories : clusterMap[activeCluster] || [];
  const neighborIds = neighbors.map((n) => n.memory_id);

  return (
    <div className="space-y-4">
      {/* Search, Time-Range, and Status Controls */}
      <FilterPaginationBar
        search={search}
        setSearch={setSearch}
        timeRange={timeRange}
        setTimeRange={setTimeRange}
        status={status}
        setStatus={setStatus}
        page={page}
        setPage={setPage}
        pageSize={pageSize}
        setPageSize={setPageSize}
        total={total}
        totalPages={1}
        onRefresh={loadData}
      />

      {/* Cluster Filter Pills */}
      <div className="flex items-center justify-between bg-card p-2.5 rounded-xl border border-card-border overflow-x-auto gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-slate-400 px-2">Clusters:</span>
          <button
            onClick={() => setActiveCluster('all')}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
              activeCluster === 'all' ? 'bg-primary text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All ({memories.length})
          </button>
          {clusters.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCluster(c)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium uppercase tracking-wider transition-all ${
                activeCluster === c ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full inline-block"
                style={{ backgroundColor: getClusterColorHex(c, clusters) }}
              />
              {c} ({clusterMap[c].length})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 3D/2D WebGL Embedding Projector + Scrollable Data List */}
        <div className="lg:col-span-2 bg-card rounded-2xl border border-card-border p-5 flex flex-col h-[560px] shadow-lg relative">
          <div className="flex flex-wrap items-center justify-between pb-3 border-b border-card-border mb-3 gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Embedding Projector ({is3D ? '3D' : '2D'} PCA · WebGL)
              </h3>
              <span className="hidden xl:inline text-[10px] font-mono text-slate-500">
                PC1 {(variance[0] * 100).toFixed(0)}% · PC2 {(variance[1] * 100).toFixed(0)}%
                {is3D ? ` · PC3 ${(variance[2] * 100).toFixed(0)}%` : ''}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Sphereize (Cosine Normalization) Toggle */}
              <button
                onClick={() => setSphereize((s) => !s)}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-[10px] font-medium transition-colors ${
                  sphereize
                    ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                    : 'bg-slate-900/80 border-card-border text-slate-400 hover:text-slate-200'
                }`}
                title="L2-normalize vectors before PCA (Cosine geometry)"
              >
                <Compass className="w-3 h-3" />
                Sphereize
              </button>

              {/* 3D / 2D Toggle */}
              <div className="flex items-center bg-slate-900/80 border border-card-border rounded-lg p-0.5 text-[10px]">
                <button
                  onClick={() => setIs3D(true)}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${
                    is3D ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Box className="w-3 h-3" />
                  3D
                </button>
                <button
                  onClick={() => setIs3D(false)}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${
                    !is3D ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Square className="w-3 h-3" />
                  2D
                </button>
              </div>

              {/* Map / Split / Data View Toggle */}
              <div className="flex items-center bg-slate-900/80 border border-card-border rounded-lg p-0.5 text-[10px]">
                <button
                  onClick={() => setViewMode('map')}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${
                    viewMode === 'map' ? 'bg-primary text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <LayoutGrid className="w-3 h-3" />
                  Map
                </button>
                <button
                  onClick={() => setViewMode('split')}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${
                    viewMode === 'split' ? 'bg-primary text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Columns className="w-3 h-3" />
                  Split
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${
                    viewMode === 'list' ? 'bg-primary text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <List className="w-3 h-3" />
                  Data
                </button>
              </div>
            </div>
          </div>

          <div className={`flex-1 min-h-0 flex ${viewMode === 'split' ? 'flex-col md:flex-row gap-3' : 'flex-col'}`}>
            {/* WebGL Three.js Projector */}
            {viewMode !== 'list' && (
              <div className="flex-1 min-h-0 relative bg-slate-950/70 rounded-xl border border-card-border/50 overflow-hidden">
                {loading ? (
                  <div className="h-full flex items-center justify-center text-xs text-slate-400">
                    Projecting 768-dim embeddings via PCA...
                  </div>
                ) : filteredMemories.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-xs text-slate-500">
                    No memories matched the filter.
                  </div>
                ) : (
                  <EmbeddingProjector3D
                    points={filteredMemories}
                    clusters={clusters}
                    selectedId={selectedMemory?.memory_id}
                    hoveredId={hoveredId}
                    neighborIds={neighborIds}
                    is3D={is3D}
                    onSelect={(pt) => setSelectedMemory(pt)}
                    onHover={(id) => setHoveredId(id)}
                  />
                )}

                <div className="absolute bottom-2.5 left-2.5 bg-slate-900/90 border border-card-border px-2 py-1 rounded-lg text-[9px] text-slate-400 pointer-events-none">
                  {is3D ? 'Drag to orbit · Scroll to zoom · Click point to inspect' : 'Drag to pan · Scroll to zoom · Click point to inspect'}
                </div>
              </div>
            )}

            {/* Scrollable Semantic Data List */}
            {viewMode !== 'map' && (
              <div
                className={`${
                  viewMode === 'split' ? 'md:w-72 h-44 md:h-full' : 'flex-1 h-full'
                } bg-slate-900/40 rounded-xl border border-card-border/60 overflow-y-auto divide-y divide-card-border/50`}
              >
                {loading ? (
                  <div className="h-full flex items-center justify-center text-xs text-slate-400 p-4">Loading semantic facts...</div>
                ) : filteredMemories.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-xs text-slate-500 p-4">No memories matched the filter.</div>
                ) : (
                  filteredMemories.map((mem) => {
                    const isSelected = selectedMemory && selectedMemory.memory_id === mem.memory_id;
                    const isNeighbor = neighborIds.includes(mem.memory_id);
                    return (
                      <button
                        key={mem.memory_id}
                        type="button"
                        onClick={() => setSelectedMemory(mem)}
                        onMouseEnter={() => setHoveredId(mem.memory_id)}
                        onMouseLeave={() => setHoveredId((prev) => (prev === mem.memory_id ? null : prev))}
                        className={`w-full text-left p-3 transition-colors hover:bg-slate-800/60 ${
                          isSelected
                            ? 'bg-indigo-500/15 border-l-2 border-l-indigo-400'
                            : isNeighbor
                              ? 'bg-cyan-500/5 border-l-2 border-l-cyan-500/40'
                              : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[10px] font-mono text-slate-500 truncate">#{mem.memory_id.slice(0, 8)}</span>
                          <span
                            className={`text-[9px] px-1.5 py-0.5 rounded font-semibold uppercase ${
                              mem.is_active ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-500/10 text-slate-400'
                            }`}
                          >
                            {mem.is_active ? 'Active' : 'Superseded'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-200 line-clamp-2 leading-snug">{mem.summary}</p>
                        {mem.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {mem.tags.slice(0, 3).map((t) => (
                              <span key={t} className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-400">
                                #{t}
                              </span>
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>

        {/* Fact Inspector + Cosine Nearest Neighbors Drawer */}
        <div className="bg-card rounded-2xl border border-card-border p-5 flex flex-col justify-between h-[560px] shadow-lg overflow-hidden">
          <div className="flex-1 min-h-0 overflow-y-auto pr-1">
            <div className="flex items-center justify-between pb-3 border-b border-card-border mb-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Semantic Fact Inspector</h3>
              {selectedMemory && (
                <span
                  className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    selectedMemory.is_active
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-slate-500/10 text-slate-400 border border-slate-500/20'
                  }`}
                >
                  {selectedMemory.is_active ? 'Active Fact' : 'Superseded'}
                </span>
              )}
            </div>

            {!selectedMemory ? (
              <div className="text-center py-20 text-slate-500 text-xs">Select a point in the projector to inspect details.</div>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-mono text-slate-500">ID: #{selectedMemory.memory_id}</div>
                  <div className="text-sm font-semibold text-slate-100 mt-1 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-card-border">
                    {selectedMemory.summary}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-900/40 p-2.5 rounded-xl border border-card-border">
                    <span className="text-[10px] text-slate-400 uppercase">Utility Score</span>
                    <div className="text-lg font-bold text-indigo-400 mt-0.5 font-mono">
                      {selectedMemory.utility_score >= 0 ? `+${selectedMemory.utility_score}` : selectedMemory.utility_score}
                    </div>
                  </div>

                  <div className="bg-slate-900/40 p-2.5 rounded-xl border border-card-border">
                    <span className="text-[10px] text-slate-400 uppercase">Confidence</span>
                    <div className="text-lg font-bold text-emerald-400 mt-0.5 font-mono">
                      {(selectedMemory.confidence * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Semantic Tags</span>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {selectedMemory.tags?.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-800 text-slate-300 border border-card-border">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 space-y-1 bg-slate-900/30 p-2.5 rounded-xl border border-card-border">
                  <div className="flex justify-between">
                    <span>Access Count:</span>
                    <span className="font-mono text-slate-200">{selectedMemory.access_count} times</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Created:</span>
                    <span className="font-mono text-slate-200">{new Date(selectedMemory.created_at).toLocaleDateString()}</span>
                  </div>
                  {selectedMemory.superseded_by && (
                    <div className="flex justify-between text-rose-400 font-mono text-[10px] pt-1 border-t border-card-border">
                      <span>Superseded by:</span>
                      <span>#{selectedMemory.superseded_by}</span>
                    </div>
                  )}
                </div>

                {/* Nearest Neighbors (768-dim Cosine Similarity) */}
                <div>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                    Nearest Neighbors ({neighbors.length})
                  </span>
                  {neighbors.length === 0 ? (
                    <div className="text-[11px] text-slate-500 mt-1.5">No neighbor vectors available.</div>
                  ) : (
                    <div className="mt-1.5 space-y-1.5">
                      {neighbors.map((n) => (
                        <button
                          key={n.memory_id}
                          type="button"
                          onClick={() => {
                            const match = memories.find((m) => m.memory_id === n.memory_id);
                            if (match) setSelectedMemory(match);
                          }}
                          className="w-full text-left p-2 rounded-lg bg-slate-900/50 hover:bg-slate-800/70 border border-card-border/60 transition-colors"
                        >
                          <div className="flex items-center justify-between text-[10px] font-mono mb-0.5">
                            <span className="text-indigo-300">#{n.memory_id.slice(0, 8)}</span>
                            <span className="text-cyan-400">{(n.similarity * 100).toFixed(1)}% cosine</span>
                          </div>
                          <div className="text-[11px] text-slate-300 line-clamp-1">{n.summary}</div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-card-border text-[10px] text-slate-500 text-center">
            WebGL BufferGeometry + pgvector HNSW Cosine Neighbors
          </div>
        </div>
      </div>
    </div>
  );
}
