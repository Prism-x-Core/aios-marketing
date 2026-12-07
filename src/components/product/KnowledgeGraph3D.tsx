"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import { useInView, useReducedMotion } from "framer-motion";

interface GraphNode {
  id: string;
  label: string;
  pos: [number, number, number];
  size: number;
}

const NODES: GraphNode[] = [
  { id: "you", label: "YOU (Local Vault)", pos: [0, 0, 0], size: 0.42 },
  { id: "vscode", label: "VS Code · Code.exe", pos: [-2.1, 0.9, 0.4], size: 0.28 },
  { id: "prismx", label: "PRISMX Control v2", pos: [2.0, 1.1, -0.5], size: 0.3 },
  { id: "chrome", label: "Chrome Bridge WS", pos: [-1.7, -1.2, -0.7], size: 0.26 },
  { id: "notes", label: "Sandbox / notes.txt", pos: [1.9, -1.0, 0.7], size: 0.25 },
  { id: "audio", label: "WASAPI Core Audio", pos: [0.2, 1.8, 0.8], size: 0.24 },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [1, 2],
  [2, 4],
];

function NodeMesh({
  node,
  hovered,
  onHover,
}: {
  node: GraphNode;
  hovered: boolean;
  onHover: (label: string | null) => void;
}) {
  const { invalidate } = useThree();

  return (
    <group position={node.pos}>
      <mesh
        scale={hovered ? 1.25 : 1}
        onPointerOver={() => {
          onHover(node.label);
          invalidate();
        }}
        onPointerOut={() => {
          onHover(null);
          invalidate();
        }}
      >
        <sphereGeometry args={[node.size, 20, 20]} />
        <meshStandardMaterial
          color={hovered ? "#22E07A" : "#00FF6A"}
          emissive="#00FF6A"
          emissiveIntensity={hovered ? 1.8 : 0.9}
          roughness={0.2}
          metalness={0.4}
        />
      </mesh>
    </group>
  );
}

function GraphScene({
  hoveredLabel,
  onHover,
}: {
  hoveredLabel: string | null;
  onHover: (label: string | null) => void;
}) {
  const { invalidate } = useThree();

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[5, 5, 5]} intensity={1.8} color="#00FF6A" />
      <pointLight position={[-5, -4, -3]} intensity={0.8} color="#22E07A" />
      {EDGES.map(([a, b], idx) => (
        <Line
          key={idx}
          points={[NODES[a].pos, NODES[b].pos]}
          color="#00FF6A"
          lineWidth={1.2}
          transparent
          opacity={0.35}
        />
      ))}
      {NODES.map((n) => (
        <NodeMesh
          key={n.id}
          node={n}
          hovered={hoveredLabel === n.label}
          onHover={onHover}
        />
      ))}
      <OrbitControls enableZoom={false} onChange={() => invalidate()} />
    </>
  );
}

function StaticGraphFallback() {
  return (
    <div className="flex h-[340px] w-full flex-col items-center justify-center gap-4 rounded-inner border border-neon/25 bg-black/85 p-6 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.15em] text-neon">
        Local Knowledge Graph · SQLite FTS5
      </p>
      <div className="flex max-w-md flex-wrap justify-center gap-2">
        {NODES.map((n) => (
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
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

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

  return (
    <div
      ref={containerRef}
      data-cursor="Drag"
      className="relative h-[340px] w-full overflow-hidden rounded-inner border border-neon/25 bg-black/85"
    >
      {hoveredLabel && (
        <div className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-neon bg-black/95 px-3 py-1 font-mono text-xs text-neon shadow-neon">
          {hoveredLabel}
        </div>
      )}
      {inView ? (
        <Canvas frameloop="demand" camera={{ position: [0, 0.5, 5.4], fov: 46 }} dpr={[1, 1.5]}>
          <GraphScene hoveredLabel={hoveredLabel} onHover={setHoveredLabel} />
        </Canvas>
      ) : (
        <StaticGraphFallback />
      )}
    </div>
  );
}
