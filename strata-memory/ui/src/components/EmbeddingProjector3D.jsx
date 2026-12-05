import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const CLUSTER_PALETTE = [
  '#06b6d4', // cyan
  '#6366f1', // indigo
  '#10b981', // emerald
  '#f59e0b', // amber
  '#ec4899', // pink
  '#a855f7', // purple
  '#3b82f6', // blue
  '#f97316', // orange
];

function createCircleSpriteTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const center = size / 2;

  ctx.clearRect(0, 0, size, size);
  ctx.beginPath();
  ctx.arc(center, center, center - 4, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function getClusterColorHex(clusterName, clusterList) {
  const idx = clusterList.indexOf(clusterName);
  if (idx < 0) return '#64748b';
  return CLUSTER_PALETTE[idx % CLUSTER_PALETTE.length];
}

export default function EmbeddingProjector3D({
  points,
  clusters,
  selectedId,
  hoveredId,
  neighborIds = [],
  is3D = true,
  onSelect,
  onHover,
}) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const controlsRef = useRef(null);
  const pointsMeshRef = useRef(null);
  const linesMeshRef = useRef(null);
  const highlightRingRef = useRef(null);
  const pointsDataRef = useRef(points);
  const pointerDownPosRef = useRef({ x: 0, y: 0 });
  const [tooltip, setTooltip] = useState(null);

  pointsDataRef.current = points;

  // Initialize Three.js WebGL scene once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.05, 50);
    camera.position.set(1.8, 1.4, 2.2);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 0.4;
    controls.maxDistance = 8.0;
    controlsRef.current = controls;

    // Subtle 3D bounding box & axes like projector.tensorflow.org
    const boxGeo = new THREE.BoxGeometry(2, 2, 2);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const boxLines = new THREE.LineSegments(
      edgesGeo,
      new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.35 })
    );
    scene.add(boxLines);

    const axesHelper = new THREE.AxesHelper(1.1);
    axesHelper.material.transparent = true;
    axesHelper.material.opacity = 0.45;
    scene.add(axesHelper);

    // Points mesh using BufferGeometry + Float32Array
    const spriteTexture = createCircleSpriteTexture();
    const geometry = new THREE.BufferGeometry();
    const material = new THREE.PointsMaterial({
      size: 0.075,
      map: spriteTexture,
      vertexColors: true,
      transparent: true,
      alphaTest: 0.25,
      sizeAttenuation: true,
    });
    const pointsMesh = new THREE.Points(geometry, material);
    scene.add(pointsMesh);
    pointsMeshRef.current = pointsMesh;

    // Nearest-neighbor connection lines
    const lineGeo = new THREE.BufferGeometry();
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.55,
    });
    const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(linesMesh);
    linesMeshRef.current = linesMesh;

    // Selected point halo
    const ringGeo = new THREE.RingGeometry(0.035, 0.052, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.visible = false;
    scene.add(ringMesh);
    highlightRingRef.current = ringMesh;

    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = 0.055;
    const pointer = new THREE.Vector2();

    const pickPoint = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const intersects = raycaster.intersectObject(pointsMesh);
      if (intersects.length > 0) {
        const idx = intersects[0].index;
        return pointsDataRef.current[idx] || null;
      }
      return null;
    };

    const handlePointerDown = (e) => {
      pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
    };

    const handlePointerMove = (e) => {
      const hit = pickPoint(e.clientX, e.clientY);
      if (hit) {
        renderer.domElement.style.cursor = 'pointer';
        const rect = renderer.domElement.getBoundingClientRect();
        setTooltip({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          point: hit,
        });
        onHover?.(hit.memory_id);
      } else {
        renderer.domElement.style.cursor = 'grab';
        setTooltip(null);
        onHover?.(null);
      }
    };

    const handlePointerUp = (e) => {
      const dx = e.clientX - pointerDownPosRef.current.x;
      const dy = e.clientY - pointerDownPosRef.current.y;
      if (Math.hypot(dx, dy) < 6) {
        const hit = pickPoint(e.clientX, e.clientY);
        if (hit) onSelect?.(hit);
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', handlePointerDown);
    domEl.addEventListener('pointermove', handlePointerMove);
    domEl.addEventListener('pointerup', handlePointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      controls.update();
      if (ringMesh.visible) {
        ringMesh.quaternion.copy(camera.quaternion);
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerdown', handlePointerDown);
      domEl.removeEventListener('pointermove', handlePointerMove);
      domEl.removeEventListener('pointerup', handlePointerUp);
      controls.dispose();
      geometry.dispose();
      material.dispose();
      spriteTexture.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      boxGeo.dispose();
      edgesGeo.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  // Update 2D vs 3D camera & orbit lock
  useEffect(() => {
    const controls = controlsRef.current;
    const camera = cameraRef.current;
    if (!controls || !camera) return;

    if (is3D) {
      controls.enableRotate = true;
      camera.position.set(1.8, 1.4, 2.2);
    } else {
      controls.enableRotate = false;
      camera.position.set(0, 0, 2.6);
      controls.target.set(0, 0, 0);
    }
    controls.update();
  }, [is3D]);

  // Upload Float32Array positions & colors to GPU BufferGeometry
  useEffect(() => {
    const pointsMesh = pointsMeshRef.current;
    const linesMesh = linesMeshRef.current;
    const ringMesh = highlightRingRef.current;
    if (!pointsMesh || !linesMesh || !ringMesh) return;

    const n = points.length;
    const positions = new Float32Array(n * 3);
    const colors = new Float32Array(n * 3);
    const color = new THREE.Color();
    const neighborSet = new Set(neighborIds);

    let selectedPoint = null;
    const pointById = new Map();

    for (let i = 0; i < n; i++) {
      const p = points[i];
      const px = p.x ?? 0;
      const py = p.y ?? 0;
      const pz = is3D ? (p.z ?? 0) : 0;

      positions[i * 3] = px;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = pz;

      pointById.set(p.memory_id, [px, py, pz]);

      if (p.memory_id === selectedId) {
        selectedPoint = [px, py, pz];
        color.set('#ffffff');
      } else if (p.memory_id === hoveredId) {
        color.set('#38bdf8');
      } else if (neighborSet.has(p.memory_id)) {
        color.set('#a5b4fc');
      } else if (!p.is_active) {
        color.set('#475569');
      } else {
        const tag = p.tags?.[0] || 'general';
        color.set(getClusterColorHex(tag, clusters));
      }

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const geo = pointsMesh.geometry;
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeBoundingSphere();

    if (selectedPoint) {
      ringMesh.position.set(selectedPoint[0], selectedPoint[1], selectedPoint[2]);
      ringMesh.visible = true;
    } else {
      ringMesh.visible = false;
    }

    // Build nearest-neighbor lines from selected point
    if (selectedPoint && neighborIds.length > 0) {
      const validNeighbors = neighborIds.filter((id) => pointById.has(id));
      const linePos = new Float32Array(validNeighbors.length * 6);
      validNeighbors.forEach((id, idx) => {
        const np = pointById.get(id);
        linePos[idx * 6] = selectedPoint[0];
        linePos[idx * 6 + 1] = selectedPoint[1];
        linePos[idx * 6 + 2] = selectedPoint[2];
        linePos[idx * 6 + 3] = np[0];
        linePos[idx * 6 + 4] = np[1];
        linePos[idx * 6 + 5] = np[2];
      });
      linesMesh.geometry.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
      linesMesh.visible = true;
    } else {
      linesMesh.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(0), 3));
      linesMesh.visible = false;
    }
  }, [points, clusters, selectedId, hoveredId, neighborIds, is3D]);

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden">
      {tooltip && (
        <div
          className="pointer-events-none absolute z-20 max-w-xs bg-slate-950/95 border border-slate-700 text-slate-100 px-2.5 py-1.5 rounded-lg shadow-xl text-[11px] leading-snug"
          style={{
            left: Math.min(tooltip.x + 12, (containerRef.current?.clientWidth || 400) - 240),
            top: Math.max(8, tooltip.y - 10),
          }}
        >
          <div className="font-mono text-[9px] text-cyan-400 mb-0.5">
            #{tooltip.point.memory_id.slice(0, 8)} · {(tooltip.point.tags?.[0] || 'general').toUpperCase()}
          </div>
          <div className="line-clamp-3">{tooltip.point.summary}</div>
        </div>
      )}
    </div>
  );
}
