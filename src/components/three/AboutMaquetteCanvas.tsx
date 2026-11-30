"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WebGLGuard } from "./WebGLGuard";

function MaquetteModel() {
  const groupRef = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useFrame(({ clock, pointer: r3fPointer }, delta) => {
    if (!groupRef.current) return;
    pointer.current.x = THREE.MathUtils.lerp(pointer.current.x, r3fPointer.x, delta * 3);
    pointer.current.y = THREE.MathUtils.lerp(pointer.current.y, r3fPointer.y, delta * 3);

    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.16 + pointer.current.x * 0.42;
    groupRef.current.rotation.x = 0.08 + pointer.current.y * 0.1;
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]}>
      <mesh position={[0, -0.18, 0]} receiveShadow>
        <boxGeometry args={[3.6, 0.22, 2.8]} />
        <meshStandardMaterial color="#1d1e1b" roughness={0.65} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.0, 0.18, 2.2]} />
        <meshStandardMaterial color="#dcd4c6" roughness={0.58} />
      </mesh>
      <mesh position={[0.35, 0.44, -0.1]} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.66, 1.35]} />
        <meshStandardMaterial color="#c8c0b3" roughness={0.72} />
      </mesh>
      <mesh position={[-0.35, 1.0, 0.05]} castShadow receiveShadow>
        <boxGeometry args={[2.35, 0.56, 1.45]} />
        <meshStandardMaterial color="#dfd8cc" roughness={0.64} />
      </mesh>
      <mesh position={[-0.35, 1.29, 0.78]} castShadow>
        <boxGeometry args={[2.38, 0.06, 0.04]} />
        <meshStandardMaterial color="#b89b72" metalness={0.86} roughness={0.26} />
      </mesh>
      <mesh position={[0.35, 0.42, 0.58]}>
        <boxGeometry args={[1.4, 0.54, 0.06]} />
        <meshStandardMaterial color="#6f4e34" roughness={0.55} />
      </mesh>
      {[-1.15, -0.15, 0.95].map((cx, idx) => (
        <mesh key={idx} position={[cx, 0.42, 0.66]} castShadow>
          <boxGeometry args={[0.06, 0.68, 0.06]} />
          <meshStandardMaterial color="#9c8058" metalness={0.84} roughness={0.28} />
        </mesh>
      ))}
    </group>
  );
}

export function AboutMaquetteCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.05 }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  const fallback = (
    <div className="flex h-full w-full items-center justify-center border border-[#111210]/15 bg-[#eae5dc] p-6">
      <div className="text-center">
        <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#8c8984]">
          Architectural Massing Study
        </p>
        <p className="mt-2 font-display text-2xl text-[#111210]">
          Form, Structure &amp; Proportion
        </p>
      </div>
    </div>
  );

  return (
    <div ref={containerRef} className="h-full w-full">
      <WebGLGuard fallback={fallback} className="h-full w-full" rootMargin="200px">
        <Canvas
          shadows
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.25]}
          camera={{ position: [3.6, 2.2, 4.1], fov: 35 }}
          gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
          className="h-full w-full"
        >
          <ambientLight intensity={0.72} color="#fff7eb" />
          <hemisphereLight args={["#fff7eb", "#8b8378", 0.5]} />
          <directionalLight position={[5, 8, 5]} intensity={2.1} color="#fff2de" castShadow />
          <directionalLight position={[-5, 4, -4]} intensity={0.7} color="#c5d3df" />
          <MaquetteModel />
        </Canvas>
      </WebGLGuard>
    </div>
  );
}
