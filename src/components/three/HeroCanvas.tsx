"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import Image from "next/image";
import { ArchitecturalBuildingModel } from "./ArchitecturalBuildingModel";
import { WebGLGuard } from "./WebGLGuard";

function HeroRig({ scrollFactorRef }: { scrollFactorRef: React.MutableRefObject<number> }) {
  const pointerTarget = useRef({ x: 0, y: 0 });
  const lookAtVec = useRef(new THREE.Vector3(-0.8, 2.3, 0.2));

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current.x = nx;
      pointerTarget.current.y = ny;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame(({ camera, clock }, delta) => {
    const t = clock.getElapsedTime();
    const s = scrollFactorRef.current;

    // Subtle breathing + mouse parallax + scroll perspective evolution
    const baseX = 13.8 - s * 4.5 + Math.sin(t * 0.25) * 0.45 + pointerTarget.current.x * 1.15;
    const baseY = 5.4 + s * 2.2 + Math.cos(t * 0.2) * 0.18 - pointerTarget.current.y * 0.55;
    const baseZ = 14.8 - s * 3.8 + pointerTarget.current.x * 0.4;

    camera.position.lerp(new THREE.Vector3(baseX, baseY, baseZ), Math.min(1, delta * 3.2));
    lookAtVec.current.lerp(
      new THREE.Vector3(-0.8 - s * 0.8, 2.25 + s * 0.4, 0.2),
      Math.min(1, delta * 3.2)
    );
    camera.lookAt(lookAtVec.current);
  });

  return null;
}

function HeroSceneContent({
  scrollFactorRef,
  isMobile,
}: {
  scrollFactorRef: React.MutableRefObject<number>;
  isMobile: boolean;
}) {
  return (
    <>
      <color attach="background" args={["#121311"]} />
      <fog attach="fog" args={["#121311", 22, 52]} />

      <HeroRig scrollFactorRef={scrollFactorRef} />

      <ambientLight intensity={0.35} color="#f5ede0" />
      <hemisphereLight args={["#dfe5ea", "#3a352f", 0.55]} />

      {/* Late afternoon golden architectural sun */}
      <directionalLight
        position={[18, 16, 12]}
        intensity={2.6}
        color="#ffe8cc"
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

      {/* Cool sky fill light */}
      <directionalLight position={[-14, 9, -10]} intensity={0.7} color="#a9b9c9" />

      {/* Procedural Studio/Sky Environment without external network HDR fetch */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.4}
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
        <Lightformer
          form="ring"
          intensity={0.7}
          color="#b89b72"
          scale={[14, 14, 1]}
          position={[0, 14, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
      </Environment>

      <ArchitecturalBuildingModel
        structuralFactor={0}
        interiorGlow={0.42}
        portfolioReveal={0}
        lowDetail={isMobile}
      />
    </>
  );
}

export function HeroCanvas() {
  const scrollFactorRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight || 900;
      scrollFactorRef.current = Math.min(1, Math.max(0, window.scrollY / h));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const fallback = (
    <div className="relative h-full w-full bg-[#111210]">
      <Image
        src="/images/hero-fallback.webp"
        alt="Annamar Construction cantilevered concrete, glass, and bronze architectural residence"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-75"
      />
    </div>
  );

  return (
    <WebGLGuard fallback={fallback} className="h-full w-full" lazyMount={false}>
      <Canvas
        shadows
        dpr={isMobile ? [1, 1.35] : [1, 1.85]}
        camera={{ position: [13.8, 5.4, 14.8], fov: isMobile ? 46 : 36, near: 0.2, far: 120 }}
        gl={{ antialias: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        className="h-full w-full"
      >
        <HeroSceneContent scrollFactorRef={scrollFactorRef} isMobile={isMobile} />
      </Canvas>
    </WebGLGuard>
  );
}
