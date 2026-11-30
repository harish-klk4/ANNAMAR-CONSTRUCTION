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
  const targetPos = useRef(new THREE.Vector3(13.8, 5.4, 14.8));
  const targetLook = useRef(new THREE.Vector3(-0.8, 2.25, 0.2));

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerTarget.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame(({ camera, clock }, delta) => {
    const t = clock.getElapsedTime();
    const s = scrollFactorRef.current;

    targetPos.current.set(
      13.8 - s * 4.5 + Math.sin(t * 0.25) * 0.4 + pointerTarget.current.x * 1.0,
      5.4 + s * 2.1 + Math.cos(t * 0.2) * 0.15 - pointerTarget.current.y * 0.48,
      14.8 - s * 3.6 + pointerTarget.current.x * 0.35
    );
    targetLook.current.set(-0.8 - s * 0.8, 2.25 + s * 0.4, 0.2);

    const k = Math.min(1, delta * 3.5);
    camera.position.lerp(targetPos.current, k);
    lookAtVec.current.lerp(targetLook.current, k);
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
      <fog attach="fog" args={["#121311", 22, 50]} />

      <HeroRig scrollFactorRef={scrollFactorRef} />

      <ambientLight intensity={0.42} color="#f5ede0" />
      <hemisphereLight args={["#dfe5ea", "#3a352f", 0.6]} />

      <directionalLight
        position={[18, 16, 12]}
        intensity={2.5}
        color="#ffe8cc"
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

      <directionalLight position={[-14, 9, -10]} intensity={0.75} color="#a9b9c9" />

      <Environment resolution={64}>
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
          intensity={1.0}
          color="#c8d6e5"
          scale={[20, 8, 1]}
          position={[-12, 12, -8]}
          target={[0, 0, 0]}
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
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollFactorRef = useRef(0);
  const [isMobile, setIsMobile] = useState(false);
  const [inView, setInView] = useState(true);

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
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.01 }
    );
    obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const h = window.innerHeight || 900;
        scrollFactorRef.current = Math.min(1, Math.max(0, window.scrollY / h));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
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
    <div ref={containerRef} className="h-full w-full">
      <WebGLGuard fallback={fallback} className="h-full w-full" lazyMount={false}>
        <Canvas
          shadows
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.25]}
          camera={{ position: [13.8, 5.4, 14.8], fov: isMobile ? 46 : 36, near: 0.2, far: 110 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.05,
          }}
          className="h-full w-full"
        >
          <HeroSceneContent scrollFactorRef={scrollFactorRef} isMobile={isMobile} />
        </Canvas>
      </WebGLGuard>
    </div>
  );
}
