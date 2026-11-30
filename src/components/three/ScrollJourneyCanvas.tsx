"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Image from "next/image";
import { ArchitecturalBuildingModel } from "./ArchitecturalBuildingModel";
import { WebGLGuard } from "./WebGLGuard";

interface Keyframe {
  t: number;
  pos: [number, number, number];
  lookAt: [number, number, number];
  bg: string;
}

const CAMERA_KEYFRAMES: Keyframe[] = [
  { t: 0.0, pos: [14.5, 5.8, 15.5], lookAt: [-0.6, 2.2, 0.2], bg: "#141513" },
  { t: 0.2, pos: [-8.6, 3.0, 9.6], lookAt: [-2.2, 3.2, 0.4], bg: "#161715" },
  { t: 0.42, pos: [11.6, 7.6, 12.2], lookAt: [-0.4, 2.3, -0.2], bg: "#121312" },
  { t: 0.62, pos: [8.2, 3.3, 10.6], lookAt: [0.4, 2.6, 0.1], bg: "#151614" },
  { t: 0.78, pos: [0.3, 1.85, 1.65], lookAt: [1.3, 1.55, -1.65], bg: "#141210" },
  { t: 1.0, pos: [5.4, 4.9, 17.8], lookAt: [0.0, 0.85, 11.4], bg: "#111210" },
];

function ScrollCameraRig({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const smoothedProgress = useRef(0);
  const currentLookAt = useRef(new THREE.Vector3(-0.6, 2.2, 0.2));
  const pointer = useRef({ x: 0, y: 0 });

  // Reusable scratch vectors to eliminate per-frame allocations
  const scratchRef = useRef({
    vPos0: new THREE.Vector3(),
    vPos1: new THREE.Vector3(),
    vLook0: new THREE.Vector3(),
    vLook1: new THREE.Vector3(),
    c0: new THREE.Color(),
    c1: new THREE.Color(),
  });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(({ camera, scene }, delta) => {
    smoothedProgress.current = THREE.MathUtils.lerp(
      smoothedProgress.current,
      scrollProgressRef.current,
      Math.min(1, delta * 7.5)
    );

    const clamped = THREE.MathUtils.clamp(smoothedProgress.current, 0, 1);
    let i = 0;
    while (i < CAMERA_KEYFRAMES.length - 2 && clamped > CAMERA_KEYFRAMES[i + 1].t) {
      i++;
    }
    const k0 = CAMERA_KEYFRAMES[i];
    const k1 = CAMERA_KEYFRAMES[i + 1];
    const localT = THREE.MathUtils.smoothstep(
      (clamped - k0.t) / Math.max(0.0001, k1.t - k0.t),
      0,
      1
    );

    const { vPos0, vPos1, vLook0, vLook1, c0, c1 } = scratchRef.current;

    vPos0.set(...k0.pos);
    vPos1.set(...k1.pos);
    vPos0.lerp(vPos1, localT);
    vPos0.x += pointer.current.x * 0.3;
    vPos0.y -= pointer.current.y * 0.18;

    vLook0.set(...k0.lookAt);
    vLook1.set(...k1.lookAt);
    vLook0.lerp(vLook1, localT);

    const k = Math.min(1, delta * 8.0);
    camera.position.lerp(vPos0, k);
    currentLookAt.current.lerp(vLook0, k);
    camera.lookAt(currentLookAt.current);

    c0.set(k0.bg).lerp(c1.set(k1.bg), localT);
    if (scene.background instanceof THREE.Color) scene.background.copy(c0);
    if (scene.fog instanceof THREE.Fog) scene.fog.color.copy(c0);
  });

  return null;
}

export function ScrollJourneyCanvas({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? false);
      },
      { rootMargin: "150px", threshold: 0.01 }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  const fallback = (
    <div className="relative h-full w-full bg-[#121311]">
      <Image
        src="/images/project-monolith.webp"
        alt="Architectural concrete and structural engineering visualization"
        fill
        sizes="100vw"
        className="object-cover opacity-55"
      />
    </div>
  );

  return (
    <div ref={containerRef} className="h-full w-full">
      <WebGLGuard fallback={fallback} className="h-full w-full" rootMargin="300px">
        <Canvas
          shadows
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.25]}
          camera={{
            position: [14.5, 5.8, 15.5],
            fov: isMobile ? 48 : 37,
            near: 0.15,
            far: 110,
          }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          className="h-full w-full"
        >
          <color attach="background" args={["#141513"]} />
          <fog attach="fog" args={["#141513", 20, 48]} />

          <ScrollCameraRig scrollProgressRef={scrollProgressRef} />

          <ambientLight intensity={0.48} color="#f5ede0" />
          <hemisphereLight args={["#dfe4ea", "#35302a", 0.72]} />
          <directionalLight
            position={[16, 17, 13]}
            intensity={2.4}
            color="#ffe9ce"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-near={2}
            shadow-camera-far={55}
            shadow-camera-left={-15}
            shadow-camera-right={15}
            shadow-camera-top={13}
            shadow-camera-bottom={-13}
            shadow-bias={-0.0005}
          />
          <directionalLight position={[-14, 8, -10]} intensity={0.75} color="#9fb3c8" />

          <ArchitecturalBuildingModel
            scrollProgressRef={scrollProgressRef}
            lowDetail={isMobile}
          />
        </Canvas>
      </WebGLGuard>
    </div>
  );
}
