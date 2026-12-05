const API_BASE = '/v1';

export async function checkAuth() {
  const res = await fetch(`${API_BASE}/auth/me`, { credentials: 'include' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

export async function login(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || 'Invalid email or password');
  }
  return await res.json();
}

export async function logout() {
  await fetch(`${API_BASE}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
  });
}

export async function fetchStats(namespace = 'default') {
  try {
    const res = await fetch(`${API_BASE}/ui/stats?namespace=${encodeURIComponent(namespace)}`, { credentials: 'include' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn("Using offline stats fallback:", err);
    return {
      namespaces: ['default', 'user_alice', 'coding_assistant'],
      semantic: { active: 142, superseded: 8, total: 150 },
      episodic: { active: 38, superseded: 0, total: 38 },
      procedural: { count: 12 },
      entity_nodes: { count: 89 },
      entity_edges: { active: 123, invalidated: 11, total: 134 }
    };
  }
}

export async function fetchMemories(
  namespace = 'default',
  pillar = null,
  status = 'all',
  search = '',
  timeRange = '30d',
  page = 1,
  pageSize = 25
) {
  try {
    let url = `${API_BASE}/ui/memories?namespace=${encodeURIComponent(namespace)}&status=${status}&time_range=${timeRange}&page=${page}&page_size=${pageSize}`;
    if (pillar && pillar !== 'all') url += `&pillar=${encodeURIComponent(pillar)}`;
    if (search && search.trim()) url += `&search=${encodeURIComponent(search.trim())}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn("Using offline memories fallback:", err);
    return {
      total: 3,
      page: 1,
      page_size: 25,
      total_pages: 1,
      items: [
        {
          memory_id: "mem-003c",
          namespace: namespace,
          type: "semantic",
          summary: "User architecture uses Neon Serverless Postgres with scale-to-zero suspend and HNSW 768-dim embeddings.",
          payload: { engine: "neon", extension: "pgvector" },
          tags: ["database", "postgres", "neon", "pgvector"],
          confidence: 1.0,
          utility_score: 8,
          access_count: 14,
          is_active: true,
          created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
          superseded_by: null
        },
        {
          memory_id: "mem-002b",
          namespace: namespace,
          type: "semantic",
          summary: "User migrated from SQLite to Neon Serverless Postgres with pgvector extension.",
          payload: {},
          tags: ["database", "postgres", "neon"],
          confidence: 0.98,
          utility_score: 5,
          access_count: 8,
          is_active: false,
          created_at: new Date(Date.now() - 86400000 * 6).toISOString(),
          superseded_by: "mem-003c"
        },
        {
          memory_id: "mem-001a",
          namespace: namespace,
          type: "semantic",
          summary: "User prefers Local SQLite for vector storage and rapid prototyping.",
          payload: {},
          tags: ["database", "sqlite"],
          confidence: 0.95,
          utility_score: 2,
          access_count: 4,
          is_active: false,
          created_at: new Date(Date.now() - 86400000 * 12).toISOString(),
          superseded_by: "mem-002b"
        }
      ]
    };
  }
}

export async function fetchGraph(
  namespace = 'default',
  includeInvalidated = true,
  search = '',
  timeRange = '30d',
  centerEntityId = null,
  limit = 60
) {
  try {
    let url = `${API_BASE}/ui/graph?namespace=${encodeURIComponent(namespace)}&include_invalidated=${includeInvalidated}&time_range=${timeRange}&limit=${limit}`;
    if (search && search.trim()) url += `&search=${encodeURIComponent(search.trim())}`;
    if (centerEntityId) url += `&center_entity_id=${encodeURIComponent(centerEntityId)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn("Using offline graph fallback:", err);
    return {
      nodes: [
        { id: "n1", name: "User (Alice)", entity_type: "person", summary: "Main software engineer and project lead.", is_active: true },
        { id: "n2", name: "Neon Postgres", entity_type: "technology", summary: "Serverless Postgres with pgvector & auto-suspend compute.", is_active: true },
        { id: "n3", name: "pgvector", entity_type: "technology", summary: "HNSW cosine indexing for 768-dimensional embeddings.", is_active: true },
        { id: "n4", name: "Strata Engine", entity_type: "architecture", summary: "4-Pillar Cognitive Memory Engine with bi-temporal entity graph.", is_active: true },
        { id: "n5", name: "Laya Router", entity_type: "technology", summary: "Dynamic pillar routing and fast-path classification.", is_active: true },
        { id: "n6", name: "SQLite", entity_type: "technology", summary: "Deprecated local storage previously used for embeddings.", is_active: false },
        { id: "n7", name: "FastAPI", entity_type: "technology", summary: "REST API server exposing memory ingest, recall, and feedback.", is_active: true }
      ],
      edges: [
        { id: "e1", source: "n1", target: "n2", relation: "PREFERS", fact: "User preferred database for vector memory", is_active: true },
        { id: "e2", source: "n2", target: "n3", relation: "USES_EXTENSION", fact: "Enabled for vector similarity search", is_active: true },
        { id: "e3", source: "n4", target: "n2", relation: "PERSISTS_TO", fact: "Stores all 4 memory pillars in Neon", is_active: true },
        { id: "e4", source: "n4", target: "n5", relation: "ROUTES_VIA", fact: "Uses Laya for dynamic pillar selection", is_active: true },
        { id: "e5", source: "n4", target: "n7", relation: "EXPOSED_BY", fact: "Served via REST endpoints", is_active: true },
        { id: "e6", source: "n1", target: "n6", relation: "PREVIOUSLY_USED", fact: "Superseded when migrating to Neon Serverless", is_active: false }
      ]
    };
  }
}

export async function fetchProcedures(namespace = 'default') {
  try {
    const res = await fetch(`${API_BASE}/ui/procedures?namespace=${encodeURIComponent(namespace)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn("Using offline procedures fallback:", err);
    return [
      {
        procedure_id: "proc-1",
        name: "deploy_to_neon_serverless",
        description: "Standard workflow to migrate and configure Neon Postgres for Strata memory.",
        trigger_condition: "When deploying or migrating database schema",
        steps: [
          "Run database migration script 001_init_schema.sql",
          "Verify pgvector extension is enabled",
          "Configure scale-to-zero compute auto-suspend"
        ],
        version: 1,
        success_count: 14,
        fail_count: 1,
        success_rate: 0.8824,
        changelog: [
          { version: 1, timestamp: new Date(Date.now() - 86400000 * 5).toISOString(), reason: "Initial creation" }
        ],
        updated_at: new Date(Date.now() - 86400000 * 2).toISOString(),
        is_active: true
      }
    ];
  }
}

export async function executeIngest(payload) {
  const res = await fetch(`${API_BASE}/memory/ingest`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

export async function executeRecall(payload) {
  const res = await fetch(`${API_BASE}/memory/recall`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

export async function submitFeedback(payload) {
  const res = await fetch(`${API_BASE}/memory/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

export async function fetchSemanticProjector(
  namespace = 'default',
  status = 'all',
  search = '',
  timeRange = '30d',
  limit = 1000,
  sphereize = true
) {
  try {
    let url = `${API_BASE}/ui/semantic-projector?namespace=${encodeURIComponent(namespace)}&status=${status}&time_range=${timeRange}&limit=${limit}&sphereize=${sphereize}`;
    if (search && search.trim()) url += `&search=${encodeURIComponent(search.trim())}`;
    const res = await fetch(url, { credentials: 'include' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Using offline semantic projector fallback:', err);
    return {
      total: 4,
      count: 4,
      method: 'pca',
      sphereize,
      variance_explained: [0.48, 0.27, 0.14],
      points: [
        {
          memory_id: 'mem-003c',
          x: -0.62,
          y: 0.45,
          z: 0.31,
          summary: 'User architecture uses Neon Serverless Postgres with scale-to-zero suspend and HNSW 768-dim embeddings.',
          tags: ['database', 'postgres', 'neon', 'pgvector'],
          confidence: 1.0,
          utility_score: 8,
          access_count: 14,
          is_active: true,
          created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
          superseded_by: null,
        },
        {
          memory_id: 'mem-002b',
          x: -0.49,
          y: 0.32,
          z: 0.18,
          summary: 'User migrated from SQLite to Neon Serverless Postgres with pgvector extension.',
          tags: ['database', 'postgres', 'neon'],
          confidence: 0.98,
          utility_score: 5,
          access_count: 8,
          is_active: false,
          created_at: new Date(Date.now() - 86400000 * 6).toISOString(),
          superseded_by: 'mem-003c',
        },
        {
          memory_id: 'mem-004d',
          x: 0.58,
          y: -0.36,
          z: 0.42,
          summary: 'Frontend dashboard uses React, Tailwind CSS, and Three.js WebGL buffer geometries for 3D embedding projection.',
          tags: ['frontend', 'webgl', 'react'],
          confidence: 0.95,
          utility_score: 7,
          access_count: 11,
          is_active: true,
          created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
          superseded_by: null,
        },
        {
          memory_id: 'mem-005e',
          x: 0.34,
          y: 0.61,
          z: -0.48,
          summary: 'LAYA decision engine routes incoming memories across semantic, episodic, procedural, and entity pillars.',
          tags: ['architecture', 'laya', 'routing'],
          confidence: 0.99,
          utility_score: 9,
          access_count: 19,
          is_active: true,
          created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
          superseded_by: null,
        },
      ],
    };
  }
}

export async function fetchSemanticNeighbors(memoryId, namespace = 'default', k = 8) {
  try {
    const res = await fetch(
      `${API_BASE}/ui/semantic-neighbors/${encodeURIComponent(memoryId)}?namespace=${encodeURIComponent(namespace)}&k=${k}`,
      { credentials: 'include' }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('Using offline semantic neighbors fallback:', err);
    return { memory_id: memoryId, neighbors: [] };
  }
}
