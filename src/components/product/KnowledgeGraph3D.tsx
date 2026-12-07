"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import { useInView, useReducedMotion } from "framer-motion";
import * as THREE from "three";

interface GraphNode {
  id: string;
  label: string;
  cluster: string;
  meta: string;
  pos: [number, number, number];
  size: number;
  color: string;
}

const NODES: GraphNode[] = [
  { id: "you", label: "YOU · Local Brain Vault", cluster: "Core Memory", meta: "SQLite WAL + FTS5 · AppData\\Local\\AIOS", pos: [0, 0, 0], size: 0.42, color: "#00FF6A" },
  { id: "vscode", label: "VS Code · Code.exe", cluster: "Desktop Apps", meta: "HWND 0x001A0F · SetWindowPos + UIA", pos: [-2.1, 0.9, 0.5], size: 0.28, color: "#22E07A" },
  { id: "notepad", label: "Notepad · note.txt", cluster: "Desktop Apps", meta: "UIA AutomationId · Save verified", pos: [-2.7, -0.1, -0.8], size: 0.22, color: "#22E07A" },
  { id: "explorer", label: "File Explorer · Downloads", cluster: "Desktop Apps", meta: "Scoped FS · YYYY-MM organizer", pos: [-1.4, 1.8, -0.7], size: 0.21, color: "#22E07A" },
  { id: "prismx", label: "PRISMX ControlSession v2", cluster: "Execution Engine", meta: "5-Tier Verified Cascade · RecipeCache", pos: [2.0, 1.0, -0.4], size: 0.3, color: "#00FF6A" },
  { id: "uia", label: "Rust Ghost Fingers (UIA)", cluster: "Execution Engine", meta: "Named Pipe 1.2.0 · WinEvent settle", pos: [2.7, 0.1, 0.8], size: 0.24, color: "#22E07A" },
  { id: "vision", label: "Set-of-Mark Vision", cluster: "Execution Engine", meta: "Conditional DPI-aware crop fallback", pos: [2.3, 1.9, 0.6], size: 0.2, color: "#15B85D" },
  { id: "chrome", label: "Chrome Bridge WS", cluster: "Browser Bridge", meta: "MV3 · 127.0.0.1:49222 · DOM RPC", pos: [-1.6, -1.3, -0.5], size: 0.26, color: "#22E07A" },
  { id: "tabs", label: "Active Tab Context", cluster: "Browser Bridge", meta: "dom.read_accessible · Domain Blacklist", pos: [-2.4, -1.8, 0.7], size: 0.19, color: "#15B85D" },
  { id: "audio", label: "WASAPI Core Audio", cluster: "Tier-0 OS", meta: "< 5 ms · 0 LLM calls · Readback verified", pos: [0.2, 1.9, 0.8], size: 0.25, color: "#00FF6A" },
  { id: "notes", label: "Sandbox / notes.txt", cluster: "Core Memory", meta: "file_exists oracle · EV-U01 clean", pos: [1.6, -1.2, 0.7], size: 0.24, color: "#22E07A" },
  { id: "trust", label: "Zero-Trust Action Gate", cluster: "Security", meta: "Approve / Cancel · Sensitive surfaces blocked", pos: [0.1, -1.9, -0.4], size: 0.26, color: "#00FF6A" },
  { id: "ledger", label: "Immutable Audit Ledger", cluster: "Security", meta: "Hash-chained ControlTrace JSONL", pos: [1.2, -2.1, -1.1], size: 0.21, color: "#15B85D" },
  { id: "mesh", label: "Encrypted Device Mesh", cluster: "In Development", meta: "WebRTC P2P · Android / iOS companions", pos: [-0.4, -1.1, 1.8], size: 0.22, color: "#15B85D" },
];

const EDGES: Array<[number, number]> = [
  [0, 1], [0, 4], [0, 7], [0, 9], [0, 10], [0, 11], [0, 13],
  [1, 2], [1, 3], [1, 4],
  [4, 5], [4, 6], [4, 10],
  [5, 2], [5, 11],
  [7, 8], [7, 11],
  [9, 1], [11, 12], [10, 12],
];

function AmbientStars() {
  const geometry = useMemo(() => {
    const count = 160;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const r = 4.2 + (i % 5) * 0.45;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  return (
    <points geometry={geometry}>
      <pointsMaterial size={0.035} color="#00FF6A" transparent opacity={0.45} sizeAttenuation />
    </points>
  );
}

function NodeMesh({
  node,
  active,
  connected,
  onSelect,
  onHover,
}: {
  node: GraphNode;
  active: boolean;
  connected: boolean;
  onSelect: (node: GraphNode) => void;
  onHover: (node: GraphNode | null) => void;
}) {
  const { invalidate } = useThree();

  return (
    <group position={node.pos}>
      {/* Soft outer halo */}
      <mesh scale={active ? 1.55 : connected ? 1.3 : 1.18}>
        <sphereGeometry args={[node.size, 16, 16]} />
        <meshBasicMaterial
          color={node.color}
          transparent
          opacity={active ? 0.25 : connected ? 0.14 : 0.08}
        />
      </mesh>
      <mesh
        scale={active ? 1.25 : 1}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(node);
          invalidate();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(node);
          invalidate();
        }}
        onPointerOut={() => {
          onHover(null);
          invalidate();
        }}
      >
        <sphereGeometry args={[node.size, 22, 22]} />
        <meshStandardMaterial
          color={active ? "#FFFFFF" : node.color}
          emissive={node.color}
          emissiveIntensity={active ? 1.8 : connected ? 1.2 : 0.75}
          roughness={0.2}
          metalness={0.4}
        />
      </mesh>
    </group>
  );
}

function GraphScene({
  activeNode,
  onSelect,
  onHover,
}: {
  activeNode: GraphNode;
  onSelect: (node: GraphNode) => void;
  onHover: (node: GraphNode | null) => void;
}) {
  const { invalidate } = useThree();
  const activeIdx = NODES.findIndex((n) => n.id === activeNode.id);

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[5, 5, 5]} intensity={1.8} color="#00FF6A" />
      <pointLight position={[-5, -4, -3]} intensity={0.9} color="#22E07A" />
      <AmbientStars />

      {/* Orbital wireframe rings around core vault */}
      <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
        <torusGeometry args={[1.65, 0.008, 8, 64]} />
        <meshBasicMaterial color="#00FF6A" transparent opacity={0.18} />
      </mesh>
      <mesh rotation={[-Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[2.55, 0.008, 8, 72]} />
        <meshBasicMaterial color="#22E07A" transparent opacity={0.12} />
      </mesh>

      {EDGES.map(([a, b], idx) => {
        const isHighlighted = a === activeIdx || b === activeIdx;
        return (
          <Line
            key={idx}
            points={[NODES[a].pos, NODES[b].pos]}
            color={isHighlighted ? "#00FF6A" : "#22E07A"}
            lineWidth={isHighlighted ? 1.8 : 0.9}
            transparent
            opacity={isHighlighted ? 0.75 : 0.22}
          />
        );
      })}
      {NODES.map((n, idx) => {
        const isConnected = EDGES.some(
          ([a, b]) => (a === activeIdx && b === idx) || (b === activeIdx && a === idx)
        );
        return (
          <NodeMesh
            key={n.id}
            node={n}
            active={n.id === activeNode.id}
            connected={isConnected}
            onSelect={onSelect}
            onHover={onHover}
          />
        );
      })}
      <OrbitControls enableZoom={false} onChange={() => invalidate()} />
    </>
  );
}

function StaticGraphFallback() {
  return (
    <div className="flex h-[340px] w-full flex-col items-center justify-center gap-4 rounded-inner border border-neon/25 bg-black/85 p-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.15em] text-neon">
        Local Knowledge Graph · {NODES.length} Entities · SQLite FTS5
      </p>
      <div className="flex max-w-lg flex-wrap justify-center gap-2">
        {NODES.slice(0, 8).map((n) => (
          <span
            key={n.id}
            className="rounded-full border border-neon/35 bg-surface-elevated px-3 py-1 font-mono text-xs text-white"
          >
            {n.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function KnowledgeGraph3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: "some" });
  const reduced = useReducedMotion();
  const [fallback, setFallback] = useState(false);
  const [selectedNode, setSelectedNode] = useState<GraphNode>(NODES[0]);
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const lowCores = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4;
    if (reduced || isCoarse || lowCores) {
      setFallback(true);
    }
  }, [reduced]);

  if (fallback) {
    return <StaticGraphFallback />;
  }

  const activeNode = hoveredNode || selectedNode;

  return (
    <div
      ref={containerRef}
      data-cursor="Drag"
      className="relative h-[340px] w-full overflow-hidden rounded-inner border border-neon/25 bg-black/90"
    >
      {/* Active node HUD overlay */}
      <div className="pointer-events-none absolute left-3 right-3 top-3 z-10 flex flex-wrap items-center justify-between gap-2">
        <div className="rounded-full border border-neon/50 bg-black/90 px-3 py-1 font-mono text-xs text-neon">
          {activeNode.cluster} · {activeNode.label}
        </div>
        <span className="rounded-full border border-white/15 bg-black/85 px-2.5 py-1 font-mono text-xs text-ink-muted">
          {NODES.length} nodes · {EDGES.length} edges
        </span>
      </div>

      {/* Bottom metadata pill */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full border border-white/15 bg-black/85 px-3 py-1 font-mono text-xs text-ink-body">
        {activeNode.meta}
      </div>

      {inView ? (
        <Canvas frameloop="demand" camera={{ position: [0, 0.7, 6.2], fov: 46 }} dpr={[1, 1.5]}>
          <GraphScene
            activeNode={activeNode}
            onSelect={setSelectedNode}
            onHover={setHoveredNode}
          />
        </Canvas>
      ) : (
        <StaticGraphFallback />
      )}
    </div>
  );
}
