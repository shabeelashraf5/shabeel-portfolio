"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useWorldStore } from "@/store/useWorldStore";
import { HologramEmitter } from "./HologramEmitter";

export function CenterProjectorPad() {
  const focusedObject = useWorldStore((s) => s.focusedObject);
  const groupRef = useRef<THREE.Group>(null);
  const upperRingRef = useRef<THREE.Mesh>(null);
  const midRingRef = useRef<THREE.Mesh>(null);

  const isActive = focusedObject !== null;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      const targetScale = isActive ? 1.18 : 0.001;
      const s = THREE.MathUtils.lerp(
        groupRef.current.scale.x,
        targetScale,
        dt * 8
      );
      groupRef.current.scale.setScalar(s);
    }
    if (upperRingRef.current) {
      upperRingRef.current.rotation.z += dt * 0.7;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.z -= dt * 0.5;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, -0.658, 0.02]}
      scale={0.001}
      visible={isActive}
    >
      {/* Compact metallic circular emitter base on the table behind the chair */}
      <mesh receiveShadow position={[0, 0.006, 0]}>
        <cylinderGeometry args={[0.14, 0.165, 0.012, 48]} />
        <meshStandardMaterial
          color="#162130"
          metalness={0.88}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[0, 0.013, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.115, 0.138, 48]} />
        <meshStandardMaterial
          color="#64D2FF"
          emissive="#64D2FF"
          emissiveIntensity={1.25}
          roughness={0.2}
        />
      </mesh>

      {/* Core glowing emitter disc & volumetric fan */}
      <HologramEmitter radius={0.34} isHovered={true} isFocused={true} />

      {/* Floating layered cyan HUD rings */}
      <mesh
        ref={midRingRef}
        position={[0, 0.065, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[0.165, 0.185, 48]} />
        <meshBasicMaterial
          color="#64D2FF"
          transparent
          opacity={0.55}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh
        ref={upperRingRef}
        position={[0, 0.115, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[0.1, 0.118, 48]} />
        <meshBasicMaterial
          color="#9ce5ff"
          transparent
          opacity={0.65}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
