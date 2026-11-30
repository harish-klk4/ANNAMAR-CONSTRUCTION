"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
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
  // Scene 1: Complete architectural building in cinematic environment
  { t: 0.0, pos: [14.5, 5.8, 15.5], lookAt: [-0.6, 2.2, 0.2], bg: "#141513" },
  // Scene 2: Camera moves closer to the cantilevered structure
  { t: 0.2, pos: [-8.6, 3.0, 9.6], lookAt: [-2.2, 3.2, 0.4], bg: "#161715" },
  // Scene 3: Architectural structural visualization (foundations, columns, beams, slabs)
  { t: 0.42, pos: [11.6, 7.6, 12.2], lookAt: [-0.4, 2.3, -0.2], bg: "#121312" },
  // Scene 4: Completed modern building reassembled
  { t: 0.62, pos: [8.2, 3.3, 10.6], lookAt: [0.4, 2.6, 0.1], bg: "#151614" },
  // Scene 5: Smooth glide inside the interior living space
  { t: 0.78, pos: [0.3, 1.85, 1.65], lookAt: [1.3, 1.55, -1.65], bg: "#141210" },
  // Scene 6: Pull back to the collection of architectural portfolio studies
  { t: 1.0, pos: [5.4, 4.9, 17.8], lookAt: [0.0, 0.85, 11.4], bg: "#111210" },
];

function sampleKeyframes(p: number) {
  const clamped = THREE.MathUtils.clamp(p, 0, 1);
  let i = 0;
  while (i < CAMERA_KEYFRAMES.length - 2 && clamped > CAMERA_KEYFRAMES[i + 1].t) {
    i++;
  }
  const k0 = CAMERA_KEYFRAMES[i];
  const k1 = CAMERA_KEYFRAMES[i + 1];
  const span = Math.max(0.0001, k1.t - k0.t);
  const localT = THREE.MathUtils.smoothstep((clamped - k0.t) / span, 0, 1);

  const pos = new THREE.Vector3(...k0.pos).lerp(new THREE.Vector3(...k1.pos), localT);
  const lookAt = new THREE.Vector3(...k0.lookAt).lerp(
    new THREE.Vector3(...k1.lookAt),
    localT
  );
  const bgColor = new THREE.Color(k0.bg).lerp(new THREE.Color(k1.bg), localT);

  return { pos, lookAt, bgColor };
}

function ScrollCameraRig({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const smoothedProgress = useRef(0);
  const currentLookAt = useRef(new THREE.Vector3(-0.6, 2.2, 0.2));
  const pointer = useRef({ x: 0, y: 0 });
  const sceneBg = useMemo(() => new THREE.Color("#141513"), []);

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
      Math.min(1, delta * 6.5)
    );

    const { pos, lookAt, bgColor } = sampleKeyframes(smoothedProgress.current);
    pos.x += pointer.current.x * 0.35;
    pos.y -= pointer.current.y * 0.2;

    camera.position.lerp(pos, Math.min(1, delta * 7.0));
    currentLookAt.current.lerp(lookAt, Math.min(1, delta * 7.0));
    camera.lookAt(currentLookAt.current);

    sceneBg.copy(bgColor);
    if (scene.background instanceof THREE.Color) {
      scene.background.copy(sceneBg);
    }
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(sceneBg);
    }
  });

  return null;
}

export function ScrollJourneyCanvas({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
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
    <WebGLGuard fallback={fallback} className="h-full w-full" rootMargin="400px">
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.3] : [1, 1.8]}
        camera={{
          position: [14.5, 5.8, 15.5],
          fov: isMobile ? 48 : 37,
          near: 0.15,
          far: 120,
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

        <ambientLight intensity={0.42} color="#f5ede0" />
        <hemisphereLight args={["#dfe4ea", "#35302a", 0.6]} />
        <directionalLight
          position={[16, 17, 13]}
          intensity={2.45}
          color="#ffe9ce"
          castShadow
          shadow-mapSize-width={isMobile ? 1024 : 2048}
          shadow-mapSize-height={isMobile ? 1024 : 2048}
          shadow-camera-near={2}
          shadow-camera-far={55}
          shadow-camera-left={-16}
          shadow-camera-right={16}
          shadow-camera-top={14}
          shadow-camera-bottom={-14}
          shadow-bias={-0.0004}
        />
        <directionalLight position={[-14, 8, -10]} intensity={0.68} color="#9fb3c8" />

        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#fff1dc"
            scale={[16, 6, 1]}
            position={[12, 10, 8]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#c8d6e5"
            scale={[20, 8, 1]}
            position={[-12, 12, -8]}
            target={[0, 0, 0]}
          />
        </Environment>

        <ArchitecturalBuildingModel
          scrollProgressRef={scrollProgressRef}
          lowDetail={isMobile}
        />
      </Canvas>
    </WebGLGuard>
  );
}
