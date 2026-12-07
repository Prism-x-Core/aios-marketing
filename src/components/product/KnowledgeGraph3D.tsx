"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Line } from "@react-three/drei";
import * as THREE from "three";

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

function NodeMesh({ node }: { node: GraphNode }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const pulse = 1 + Math.sin(clock.elapsedTime * 2.2 + node.pos[0]) * 0.08;
    meshRef.current.scale.setScalar(hovered ? pulse * 1.25 : pulse);
  });

  return (
    <group position={node.pos}>
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[node.size, 24, 24]} />
        <meshStandardMaterial
          color={hovered ? "#22E07A" : "#00FF6A"}
          emissive="#00FF6A"
          emissiveIntensity={hovered ? 1.8 : 0.9}
          roughness={0.2}
          metalness={0.4}
        />
      </mesh>
      <Html distanceFactor={8} position={[0, node.size + 0.25, 0]} center>
        <div
          className={`pointer-events-none whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition ${
            hovered
              ? "border-neon bg-black/95 text-neon shadow-neon"
              : "border-neon/30 bg-black/75 text-white/80"
          }`}
        >
          {node.label}
        </div>
      </Html>
    </group>
  );
}

function GraphScene() {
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
        <NodeMesh key={n.id} node={n} />
      ))}
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.1} />
    </>
  );
}

export default function KnowledgeGraph3D() {
  return (
    <div data-cursor="Drag" className="h-[340px] w-full overflow-hidden rounded-inner border border-neon/25 bg-black/85">
      <Canvas camera={{ position: [0, 0.5, 5.4], fov: 46 }} dpr={[1, 1.5]}>
        <GraphScene />
      </Canvas>
    </div>
  );
}
