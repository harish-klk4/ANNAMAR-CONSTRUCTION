"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WebGLGuard } from "./WebGLGuard";

function StructuralFrameBackdrop() {
  const groupRef = useRef<THREE.Group>(null);

  const wireMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#b89b72",
        wireframe: true,
        transparent: true,
        opacity: 0.24,
      }),
    []
  );

  const solidMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#222320",
        roughness: 0.72,
        metalness: 0.35,
      }),
    []
  );

  useEffect(() => {
    return () => {
      wireMat.dispose();
      solidMat.dispose();
    };
  }, [wireMat, solidMat]);

  useFrame(({ clock, pointer }, delta) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      t * 0.05 + pointer.x * 0.14,
      delta * 2.5
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.16 - pointer.y * 0.08,
      delta * 2.5
    );
  });

  const gridCols = [-4, 0, 4];
  const gridRows = [-2.5, 2.5];

  return (
    <group ref={groupRef} position={[2.2, -0.4, -1.2]}>
      {/* Structural Column Grid */}
      {gridCols.map((x) =>
        gridRows.map((z) => (
          <group key={`c-${x}-${z}`} position={[x, 0, z]}>
            <mesh material={solidMat}>
              <boxGeometry args={[0.26, 6.2, 0.26]} />
            </mesh>
            <mesh material={wireMat}>
              <boxGeometry args={[0.3, 6.25, 0.3]} />
            </mesh>
          </group>
        ))
      )}

      {/* Structural Floor Plates & Wireframe Beams */}
      {[-2.2, 0.3, 2.8].map((y, idx) => (
        <group key={`slab-${idx}`} position={[0, y, 0]}>
          <mesh material={solidMat}>
            <boxGeometry args={[9.2, 0.14, 5.8]} />
          </mesh>
          <mesh material={wireMat}>
            <boxGeometry args={[9.26, 0.18, 5.86]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function WhyStructuralCanvas() {
  const fallback = <div className="blueprint-grid h-full w-full opacity-50" />;

  return (
    <WebGLGuard fallback={fallback} className="h-full w-full" rootMargin="300px">
      <Canvas
        dpr={[1, 1.35]}
        camera={{ position: [6.8, 2.4, 10.5], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[8, 12, 8]} intensity={1.3} color="#e5cba5" />
        <StructuralFrameBackdrop />
      </Canvas>
    </WebGLGuard>
  );
}
