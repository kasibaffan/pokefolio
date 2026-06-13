"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

function OrbMesh() {
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.45;
      group.current.rotation.x = Math.sin(Date.now() * 0.0003) * 0.15;
    }
  });

  return (
    <group ref={group}>
      {/* top half */}
      <mesh>
        <sphereGeometry args={[1, 48, 48, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#ef4444" roughness={0.35} metalness={0.1} />
      </mesh>
      {/* bottom half */}
      <mesh rotation={[Math.PI, 0, 0]}>
        <sphereGeometry args={[1, 48, 48, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#eef0ff" roughness={0.35} metalness={0.1} />
      </mesh>
      {/* center band */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 0.06, 16, 64]} />
        <meshStandardMaterial color="#05060f" roughness={0.5} />
      </mesh>
      {/* center button */}
      <mesh position={[0, 0, 1.01]}>
        <circleGeometry args={[0.3, 32]} />
        <meshStandardMaterial color="#eef0ff" />
      </mesh>
      <mesh position={[0, 0, 1.02]}>
        <ringGeometry args={[0.18, 0.3, 32]} />
        <meshStandardMaterial color="#05060f" />
      </mesh>
      <mesh position={[0, 0, 1.025]}>
        <circleGeometry args={[0.18, 32]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

export default function CaptureOrbCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.2], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 3, 4]} intensity={1.4} />
      <directionalLight position={[-3, -2, -2]} intensity={0.4} />
      <OrbMesh />
    </Canvas>
  );
}
