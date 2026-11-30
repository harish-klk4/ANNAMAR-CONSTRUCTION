"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createArchitecturalTextures } from "./textures";

interface BuildingProps {
  /** 0 = finished architectural shell, 1 = structural engineering anatomy */
  structuralFactor?: number;
  /** 0 = daylight exterior, 1 = warm interior illuminated state */
  interiorGlow?: number;
  /** 0 = hidden, 1 = portfolio constellation revealed */
  portfolioReveal?: number;
  /** Optional continuous 0..1 scroll progress ref for zero-rerender 60fps scene transitions */
  scrollProgressRef?: React.MutableRefObject<number>;
  /** Lower polygon count for mobile devices */
  lowDetail?: boolean;
}

interface TreeSpec {
  position: [number, number, number];
  scale: number;
  variant: "cypress" | "olive";
  phase: number;
}

const TREE_SPECS: TreeSpec[] = [
  { position: [-9.2, 0, 4.4], scale: 1.05, variant: "cypress", phase: 0.2 },
  { position: [-10.4, 0, 2.2], scale: 0.85, variant: "cypress", phase: 1.4 },
  { position: [8.8, 0, 5.2], scale: 0.95, variant: "olive", phase: 2.3 },
  { position: [9.8, 0, -4.4], scale: 1.15, variant: "cypress", phase: 0.9 },
  { position: [-8.5, 0, -5.8], scale: 1.0, variant: "olive", phase: 3.1 },
];

export function ArchitecturalBuildingModel({
  structuralFactor = 0,
  interiorGlow = 0.25,
  portfolioReveal = 0,
  scrollProgressRef,
  lowDetail = false,
}: BuildingProps) {
  const textures = useMemo(() => createArchitecturalTextures(), []);

  useEffect(() => {
    return () => {
      textures.dispose();
    };
  }, [textures]);

  const rootGroupRef = useRef<THREE.Group>(null);
  const treeRefs = useRef<(THREE.Group | null)[]>([]);
  const portfolioGroupRef = useRef<THREE.Group>(null);
  const waterRef = useRef<THREE.Mesh>(null);
  const interiorLightRef = useRef<THREE.PointLight>(null);

  // Materials managed with name tags so useFrame updates opacity via scene graph ref cleanly
  const envelopeMat = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({
      map: textures.concreteMap,
      bumpMap: textures.concreteBump,
      bumpScale: 0.035,
      color: new THREE.Color("#cec7bc"),
      roughness: 0.78,
      metalness: 0.04,
      transparent: true,
      opacity: 1,
    });
    m.name = "annamar-envelope";
    return m;
  }, [textures]);

  const travertineMat = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({
      map: textures.travertineMap,
      color: new THREE.Color("#e6dfd3"),
      roughness: 0.56,
      metalness: 0.03,
      transparent: true,
      opacity: 1,
    });
    m.name = "annamar-travertine";
    return m;
  }, [textures]);

  const bronzeMat = useMemo(() => {
    const m = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#735b3d"),
      roughness: 0.3,
      metalness: 0.86,
      transparent: true,
      opacity: 1,
    });
    m.name = "annamar-bronze";
    return m;
  }, []);

  const charcoalSteelMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#1f201e"),
        roughness: 0.36,
        metalness: 0.78,
      }),
    []
  );

  const glassMat = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#b7c4c2"),
      roughness: 0.07,
      metalness: 0.05,
      transmission: lowDetail ? 0 : 0.65,
      transparent: true,
      opacity: lowDetail ? 0.34 : 0.42,
      ior: 1.5,
      reflectivity: 0.85,
      depthWrite: false,
    });
    m.name = "annamar-glass";
    return m;
  }, [lowDetail]);

  const concreteStructMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#8b8780"),
        roughness: 0.84,
        metalness: 0.06,
      }),
    []
  );

  const foundationMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#5c5953"),
        roughness: 0.9,
        metalness: 0.05,
      }),
    []
  );

  const woodMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: textures.woodMap,
        color: new THREE.Color("#8c6544"),
        roughness: 0.62,
        metalness: 0.02,
      }),
    [textures]
  );

  const bronzeWireMat = useMemo(() => {
    const m = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#b89b72"),
      wireframe: true,
      transparent: true,
      opacity: 0.0,
    });
    m.name = "annamar-bronze-wire";
    return m;
  }, []);

  useEffect(() => {
    return () => {
      envelopeMat.dispose();
      travertineMat.dispose();
      bronzeMat.dispose();
      charcoalSteelMat.dispose();
      glassMat.dispose();
      concreteStructMat.dispose();
      foundationMat.dispose();
      woodMat.dispose();
      bronzeWireMat.dispose();
    };
  }, [
    envelopeMat,
    travertineMat,
    bronzeMat,
    charcoalSteelMat,
    glassMat,
    concreteStructMat,
    foundationMat,
    woodMat,
    bronzeWireMat,
  ]);

  const targetValues = useRef({
    structural: structuralFactor,
    glow: interiorGlow,
    portfolio: portfolioReveal,
  });

  useEffect(() => {
    targetValues.current.structural = structuralFactor;
    targetValues.current.glow = interiorGlow;
    targetValues.current.portfolio = portfolioReveal;
  }, [structuralFactor, interiorGlow, portfolioReveal]);

  const dynamicMatsRef = useRef<{
    envelope?: THREE.Material;
    travertine?: THREE.Material;
    bronze?: THREE.Material;
    glass?: THREE.Material;
    bronzeWire?: THREE.Material;
  }>({});

  useEffect(() => {
    if (!rootGroupRef.current) return;
    const found: typeof dynamicMatsRef.current = {};
    rootGroupRef.current.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.Material) {
        if (obj.material.name === "annamar-envelope") found.envelope = obj.material;
        if (obj.material.name === "annamar-travertine") found.travertine = obj.material;
        if (obj.material.name === "annamar-bronze") found.bronze = obj.material;
        if (obj.material.name === "annamar-glass") found.glass = obj.material;
        if (obj.material.name === "annamar-bronze-wire") found.bronzeWire = obj.material;
      }
    });
    dynamicMatsRef.current = found;
  }, []);

  const smoothState = useRef({
    structural: structuralFactor,
    glow: interiorGlow,
    portfolio: portfolioReveal,
  });

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const lerpSpeed = Math.min(1, delta * 5.5);

    if (scrollProgressRef) {
      const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);
      // Scene 3 (0.33..0.54): smooth bell curve peaking at 1.0 around p = 0.43
      const structIn = THREE.MathUtils.smoothstep(p, 0.28, 0.39);
      const structOut = 1 - THREE.MathUtils.smoothstep(p, 0.48, 0.59);
      targetValues.current.structural = structIn * structOut;

      // Scene 4..5: warm interior illumination wakes up smoothly
      targetValues.current.glow = 0.22 + THREE.MathUtils.smoothstep(p, 0.52, 0.78) * 0.78;

      // Scene 6 (0.80..1.00): portfolio constellation plinth emerges
      targetValues.current.portfolio = THREE.MathUtils.smoothstep(p, 0.79, 0.9);
    }

    smoothState.current.structural = THREE.MathUtils.lerp(
      smoothState.current.structural,
      targetValues.current.structural,
      lerpSpeed
    );
    smoothState.current.glow = THREE.MathUtils.lerp(
      smoothState.current.glow,
      targetValues.current.glow,
      lerpSpeed
    );
    smoothState.current.portfolio = THREE.MathUtils.lerp(
      smoothState.current.portfolio,
      targetValues.current.portfolio,
      lerpSpeed
    );

    const sf = smoothState.current.structural;
    const mats = dynamicMatsRef.current;
    if (mats.envelope) mats.envelope.opacity = THREE.MathUtils.clamp(1 - sf * 0.88, 0.12, 1);
    if (mats.travertine) mats.travertine.opacity = THREE.MathUtils.clamp(1 - sf * 0.72, 0.28, 1);
    if (mats.bronze) mats.bronze.opacity = THREE.MathUtils.clamp(1 - sf * 0.45, 0.55, 1);
    if (mats.glass) {
      mats.glass.opacity = THREE.MathUtils.clamp(
        (lowDetail ? 0.34 : 0.42) * (1 - sf * 0.85),
        0.05,
        0.5
      );
    }
    if (mats.bronzeWire) mats.bronzeWire.opacity = THREE.MathUtils.clamp(sf * 0.52, 0, 0.52);

    // Subtle organic tree canopy sway
    treeRefs.current.forEach((tree, idx) => {
      if (!tree) return;
      const spec = TREE_SPECS[idx];
      tree.rotation.z = Math.sin(t * 0.85 + spec.phase) * 0.022;
      tree.rotation.x = Math.cos(t * 0.65 + spec.phase) * 0.015;
    });

    // Subtle specular water pulse
    if (waterRef.current) {
      const mat = waterRef.current.material as THREE.MeshPhysicalMaterial;
      mat.roughness = 0.05 + Math.sin(t * 1.1) * 0.012;
    }

    // Interior architectural lighting intensity
    if (interiorLightRef.current) {
      interiorLightRef.current.intensity = 2.2 + smoothState.current.glow * 8.5;
    }

    // Portfolio constellation plinth subtle elevation
    if (portfolioGroupRef.current) {
      const p = smoothState.current.portfolio;
      portfolioGroupRef.current.visible = p > 0.02;
      portfolioGroupRef.current.position.y = THREE.MathUtils.lerp(-1.4, 0.0, p);
      portfolioGroupRef.current.rotation.y = t * 0.08;
    }
  });

  // Column coordinates for main structural frame
  const columnCoords: [number, number][] = [
    [-5.4, -2.6],
    [-1.4, -2.6],
    [2.6, -2.6],
    [5.6, -2.6],
    [-5.4, 2.2],
    [-1.4, 2.2],
    [2.6, 2.2],
    [5.6, 2.2],
  ];

  return (
    <group ref={rootGroupRef}>
      {/* Ground Terrain Base */}
      <mesh position={[0, -0.85, 0]} receiveShadow>
        <boxGeometry args={[42, 1.4, 34]} />
        <meshStandardMaterial color="#1f201d" roughness={0.95} metalness={0.02} />
      </mesh>

      {/* Architectural Travertine Plinth Terrace */}
      <mesh position={[0, -0.08, 0.5]} receiveShadow castShadow>
        <boxGeometry args={[17.5, 0.24, 11.2]} />
        <primitive object={travertineMat} attach="material" />
      </mesh>

      {/* Stepped Entry Stair Plinth */}
      <mesh position={[2.2, -0.14, 6.45]} receiveShadow>
        <boxGeometry args={[4.4, 0.12, 0.9]} />
        <primitive object={travertineMat} attach="material" />
      </mesh>

      {/* Reflecting Pool */}
      <mesh position={[-3.4, -0.02, 4.75]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow ref={waterRef}>
        <planeGeometry args={[8.4, 3.1]} />
        <meshPhysicalMaterial
          color="#13191b"
          roughness={0.05}
          metalness={0.25}
          reflectivity={0.95}
          clearcoat={1}
          clearcoatRoughness={0.06}
        />
      </mesh>
      {/* Pool coping rim */}
      <mesh position={[-3.4, -0.03, 6.32]} receiveShadow>
        <boxGeometry args={[8.6, 0.14, 0.14]} />
        <primitive object={charcoalSteelMat} attach="material" />
      </mesh>

      {/* ==================== STRUCTURAL ENGINEERING SKELETON ==================== */}
      <group name="structural-skeleton">
        {/* Pad Footings + Substructure Piers */}
        {columnCoords.map(([cx, cz], idx) => (
          <group key={`col-${idx}`} position={[cx, 0, cz]}>
            {/* Deep Reinforced Concrete Pad Footing */}
            <mesh position={[0, -0.62, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.15, 0.45, 1.15]} />
              <primitive object={foundationMat} attach="material" />
            </mesh>
            {/* Pedestal Collar */}
            <mesh position={[0, -0.24, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.56, 0.35, 0.56]} />
              <primitive object={foundationMat} attach="material" />
            </mesh>
            {/* Primary Reinforced Column (Ground + Upper) */}
            <mesh position={[0, 3.0, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.38, 6.1, 0.38]} />
              <primitive object={concreteStructMat} attach="material" />
            </mesh>
            {/* Structural Wireframe Accent */}
            <mesh position={[0, 3.0, 0]}>
              <boxGeometry args={[0.41, 6.12, 0.41]} />
              <primitive object={bronzeWireMat} attach="material" />
            </mesh>
          </group>
        ))}

        {/* Grade Beams connecting foundations */}
        {[-2.6, 2.2].map((gz, i) => (
          <mesh key={`grade-x-${i}`} position={[0.1, -0.35, gz]} receiveShadow>
            <boxGeometry args={[11.4, 0.32, 0.34]} />
            <primitive object={foundationMat} attach="material" />
          </mesh>
        ))}
        {[-5.4, -1.4, 2.6, 5.6].map((gx, i) => (
          <mesh key={`grade-z-${i}`} position={[gx, -0.35, -0.2]} receiveShadow>
            <boxGeometry args={[0.34, 0.32, 5.1]} />
            <primitive object={foundationMat} attach="material" />
          </mesh>
        ))}

        {/* First Floor Structural Slab + Cantilever Girders */}
        <mesh position={[-1.0, 3.12, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[14.2, 0.28, 5.8]} />
          <primitive object={concreteStructMat} attach="material" />
        </mesh>
        {/* Cantilever Twin Steel-Concrete Transfer Beams */}
        {[-2.4, 2.0].map((bz, idx) => (
          <mesh key={`cant-beam-${idx}`} position={[-3.2, 2.84, bz]} castShadow>
            <boxGeometry args={[9.8, 0.44, 0.34]} />
            <primitive object={charcoalSteelMat} attach="material" />
          </mesh>
        ))}

        {/* Roof Structural Slab */}
        <mesh position={[0.2, 6.08, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[12.8, 0.26, 5.7]} />
          <primitive object={concreteStructMat} attach="material" />
        </mesh>

        {/* Structural Secondary Ribs (Wireframe-enhanced in Scene 3) */}
        {[-4.2, -2.2, 0.2, 2.4, 4.4].map((rx, idx) => (
          <mesh key={`roof-rib-${idx}`} position={[rx, 5.85, -0.2]}>
            <boxGeometry args={[0.18, 0.28, 5.4]} />
            <primitive object={concreteStructMat} attach="material" />
          </mesh>
        ))}
        <mesh position={[-1.0, 3.12, -0.2]}>
          <boxGeometry args={[14.26, 0.3, 5.86]} />
          <primitive object={bronzeWireMat} attach="material" />
        </mesh>
      </group>

      {/* ==================== INTERIOR ARCHITECTURAL VOLUME ==================== */}
      <group name="interior-volume">
        {/* Ground Floor Honed Travertine Interior Slab */}
        <mesh position={[0.1, 0.06, -0.2]} receiveShadow>
          <boxGeometry args={[11.2, 0.1, 4.9]} />
          <primitive object={travertineMat} attach="material" />
        </mesh>

        {/* Monumental Travertine Monolith Hearth Wall */}
        <mesh position={[1.4, 1.7, -1.8]} castShadow receiveShadow>
          <boxGeometry args={[2.5, 3.2, 0.45]} />
          <primitive object={travertineMat} attach="material" />
        </mesh>
        {/* Recessed Fireplace Opening */}
        <mesh position={[1.4, 0.72, -1.55]}>
          <boxGeometry args={[1.35, 0.48, 0.12]} />
          <meshStandardMaterial
            color="#2b1e14"
            emissive="#d9934c"
            emissiveIntensity={1.15}
            roughness={0.4}
          />
        </mesh>

        {/* Fluted Walnut Feature Wall */}
        <mesh position={[-3.4, 1.55, -2.35]} castShadow receiveShadow>
          <boxGeometry args={[3.8, 2.95, 0.16]} />
          <primitive object={woodMat} attach="material" />
        </mesh>

        {/* Warm Timber Ceiling Soffit (Ground + Upper) */}
        <mesh position={[0.1, 2.94, -0.2]}>
          <boxGeometry args={[11.0, 0.06, 4.7]} />
          <primitive object={woodMat} attach="material" />
        </mesh>
        <mesh position={[-1.2, 5.9, -0.2]}>
          <boxGeometry args={[12.0, 0.06, 4.9]} />
          <primitive object={woodMat} attach="material" />
        </mesh>

        {/* Floating Architectural Staircase */}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh
            key={`stair-${i}`}
            position={[-0.6 + i * 0.38, 0.35 + i * 0.34, -1.6]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.42, 0.08, 1.05]} />
            <primitive object={woodMat} attach="material" />
          </mesh>
        ))}

        {/* Minimalist Lounge Seating + Stone Plinth Table */}
        <group position={[1.6, 0.08, 0.45]}>
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.5, 0.36, 1.0]} />
            <meshStandardMaterial color="#d8d1c5" roughness={0.92} />
          </mesh>
          <mesh position={[0, 0.48, 0.38]} castShadow>
            <boxGeometry args={[2.5, 0.36, 0.24]} />
            <meshStandardMaterial color="#d8d1c5" roughness={0.92} />
          </mesh>
          <mesh position={[0, 0.16, -1.15]} castShadow receiveShadow>
            <boxGeometry args={[1.3, 0.26, 0.72]} />
            <primitive object={travertineMat} attach="material" />
          </mesh>
        </group>

        {/* Suspended Linear Brass Luminaire */}
        <mesh position={[1.6, 2.52, 0.2]}>
          <boxGeometry args={[2.1, 0.04, 0.05]} />
          <meshStandardMaterial
            color="#d8b989"
            emissive="#ffcf96"
            emissiveIntensity={1.6}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Warm Interior Lighting */}
        <pointLight
          ref={interiorLightRef}
          position={[1.2, 2.3, 0.1]}
          color="#ffcf94"
          intensity={5.0}
          distance={12}
          decay={1.8}
        />
        <pointLight
          position={[-3.2, 4.9, 0.0]}
          color="#ffd8a6"
          intensity={3.4}
          distance={11}
          decay={1.8}
        />
      </group>

      {/* ==================== COMPLETED ARCHITECTURAL ENVELOPE ==================== */}
      <group name="architectural-envelope">
        {/* Ground Floor Rear & Side Board-Formed Shear Walls */}
        <mesh position={[0.1, 1.56, -2.55]} castShadow receiveShadow>
          <boxGeometry args={[11.4, 3.05, 0.34]} />
          <primitive object={envelopeMat} attach="material" />
        </mesh>
        <mesh position={[5.62, 1.56, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[0.34, 3.05, 5.1]} />
          <primitive object={envelopeMat} attach="material" />
        </mesh>

        {/* Cantilevered Upper Concrete Monolith Wing */}
        <mesh position={[-5.9, 4.58, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 2.82, 5.55]} />
          <primitive object={envelopeMat} attach="material" />
        </mesh>
        {/* Cantilevered Upper Soffit & Roof Fascia */}
        <mesh position={[-1.0, 6.08, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[14.5, 0.36, 5.9]} />
          <primitive object={envelopeMat} attach="material" />
        </mesh>

        {/* Anodized Dark Bronze Fascia Banding */}
        <mesh position={[-1.0, 6.18, 2.77]} castShadow>
          <boxGeometry args={[14.56, 0.22, 0.08]} />
          <primitive object={bronzeMat} attach="material" />
        </mesh>
        <mesh position={[-1.0, 3.16, 2.75]} castShadow>
          <boxGeometry args={[14.3, 0.2, 0.08]} />
          <primitive object={bronzeMat} attach="material" />
        </mesh>

        {/* Architectural Vertical Bronze Louvers on East Facade */}
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh key={`louver-${i}`} position={[3.3 + i * 0.36, 4.58, 2.52]} castShadow>
            <boxGeometry args={[0.06, 2.68, 0.22]} />
            <primitive object={bronzeMat} attach="material" />
          </mesh>
        ))}

        {/* Curtain Wall Mullions (Ground + Upper) */}
        {[-3.6, -1.4, 0.8, 3.0, 5.2].map((mx, idx) => (
          <mesh key={`mullion-g-${idx}`} position={[mx, 1.56, 2.24]} castShadow>
            <boxGeometry args={[0.07, 2.95, 0.1]} />
            <primitive object={charcoalSteelMat} attach="material" />
          </mesh>
        ))}
        {[-3.4, -1.2, 1.0, 3.2].map((mx, idx) => (
          <mesh key={`mullion-u-${idx}`} position={[mx, 4.58, 2.48]} castShadow>
            <boxGeometry args={[0.07, 2.68, 0.1]} />
            <primitive object={charcoalSteelMat} attach="material" />
          </mesh>
        ))}

        {/* Floor-to-Ceiling Low-Iron Glass Curtain Walls */}
        <mesh position={[0.2, 1.56, 2.22]}>
          <boxGeometry args={[10.4, 2.9, 0.04]} />
          <primitive object={glassMat} attach="material" />
        </mesh>
        <mesh position={[-0.2, 4.58, 2.46]}>
          <boxGeometry args={[8.2, 2.64, 0.04]} />
          <primitive object={glassMat} attach="material" />
        </mesh>
        {/* Cantilever End Corner Picture Window */}
        <mesh position={[-8.08, 4.58, -0.2]}>
          <boxGeometry args={[0.04, 2.4, 4.5]} />
          <primitive object={glassMat} attach="material" />
        </mesh>

        {/* Glass Balcony Balustrade */}
        <mesh position={[1.4, 3.68, 2.68]}>
          <boxGeometry args={[8.4, 0.82, 0.04]} />
          <primitive object={glassMat} attach="material" />
        </mesh>
      </group>

      {/* ==================== ARCHITECTURAL TREES (SUBTLE MOTION) ==================== */}
      <group name="landscape-trees">
        {TREE_SPECS.map((spec, idx) => (
          <group
            key={`tree-${idx}`}
            position={spec.position}
            scale={spec.scale}
            ref={(el) => {
              treeRefs.current[idx] = el;
            }}
          >
            {/* Trunk */}
            <mesh position={[0, 1.0, 0]} castShadow>
              <cylinderGeometry args={[0.09, 0.14, 2.0, lowDetail ? 6 : 10]} />
              <meshStandardMaterial color="#4b3e33" roughness={0.92} />
            </mesh>
            {spec.variant === "cypress" ? (
              <group position={[0, 3.2, 0]}>
                <mesh castShadow>
                  <coneGeometry args={[0.62, 3.8, lowDetail ? 7 : 12]} />
                  <meshStandardMaterial color="#2d3b2c" roughness={0.88} />
                </mesh>
                <mesh position={[0, 0.9, 0]} castShadow>
                  <coneGeometry args={[0.45, 2.5, lowDetail ? 7 : 12]} />
                  <meshStandardMaterial color="#354433" roughness={0.88} />
                </mesh>
              </group>
            ) : (
              <group position={[0, 2.2, 0]}>
                <mesh position={[0, 0.2, 0]} castShadow>
                  <icosahedronGeometry args={[0.95, lowDetail ? 0 : 1]} />
                  <meshStandardMaterial color="#5c6652" roughness={0.9} />
                </mesh>
                <mesh position={[0.45, -0.05, 0.25]} castShadow>
                  <icosahedronGeometry args={[0.65, lowDetail ? 0 : 1]} />
                  <meshStandardMaterial color="#67705c" roughness={0.9} />
                </mesh>
                <mesh position={[-0.4, 0.05, -0.25]} castShadow>
                  <icosahedronGeometry args={[0.7, lowDetail ? 0 : 1]} />
                  <meshStandardMaterial color="#535d49" roughness={0.9} />
                </mesh>
              </group>
            )}
          </group>
        ))}
      </group>

      {/* ==================== SCENE 6: PORTFOLIO CONSTELLATION PLINTH ==================== */}
      <group
        ref={portfolioGroupRef}
        position={[0, -1.4, 11.4]}
      >
        {/* Dark Slate Exhibition Table */}
        <mesh position={[0, 0.4, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[4.4, 4.6, 0.28, lowDetail ? 24 : 48]} />
          <meshStandardMaterial color="#181917" roughness={0.42} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[4.42, 4.42, 0.03, lowDetail ? 24 : 48]} />
          <primitive object={bronzeMat} attach="material" />
        </mesh>

        {/* 4 Miniature Architectural Massing Studies */}
        {/* 1. Monolith Cantilever */}
        <group position={[-2.1, 0.72, -1.2]}>
          <mesh castShadow>
            <boxGeometry args={[1.45, 0.34, 0.9]} />
            <primitive object={travertineMat} attach="material" />
          </mesh>
          <mesh position={[-0.35, 0.32, 0]} castShadow>
            <boxGeometry args={[1.65, 0.32, 0.78]} />
            <primitive object={envelopeMat} attach="material" />
          </mesh>
        </group>

        {/* 2. Commercial Atrium Tower */}
        <group position={[2.0, 0.72, -1.1]}>
          <mesh position={[0, 0.42, 0]} castShadow>
            <boxGeometry args={[1.1, 1.05, 1.1]} />
            <primitive object={bronzeMat} attach="material" />
          </mesh>
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[1.16, 0.9, 1.16]} />
            <primitive object={glassMat} attach="material" />
          </mesh>
        </group>

        {/* 3. Courtyard Pavilion */}
        <group position={[2.0, 0.68, 1.4]}>
          <mesh position={[0, 0.14, -0.45]} castShadow>
            <boxGeometry args={[1.5, 0.36, 0.34]} />
            <primitive object={travertineMat} attach="material" />
          </mesh>
          <mesh position={[-0.58, 0.14, 0.1]} castShadow>
            <boxGeometry args={[0.34, 0.36, 1.1]} />
            <primitive object={travertineMat} attach="material" />
          </mesh>
          <mesh position={[0.58, 0.14, 0.1]} castShadow>
            <boxGeometry args={[0.34, 0.36, 1.1]} />
            <primitive object={woodMat} attach="material" />
          </mesh>
        </group>

        {/* 4. Heritage Extension */}
        <group position={[-2.0, 0.7, 1.4]}>
          <mesh position={[-0.35, 0.25, 0]} castShadow>
            <boxGeometry args={[0.82, 0.62, 0.85]} />
            <primitive object={foundationMat} attach="material" />
          </mesh>
          <mesh position={[0.42, 0.2, 0]} castShadow>
            <boxGeometry args={[0.92, 0.52, 0.75]} />
            <primitive object={glassMat} attach="material" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
