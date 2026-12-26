"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { useWorldStore } from "@/store/useWorldStore";

const KERALA_DIR_COLOR = new THREE.Color("#cde8ff");
const UAE_DIR_COLOR = new THREE.Color("#ffb668");

const KERALA_AMBIENT_COLOR = new THREE.Color("#8ec5e8");
const UAE_AMBIENT_COLOR = new THREE.Color("#e8a87c");

export function LocationLighting() {
  const location = useWorldStore((s) => s.location);
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const ambLightRef = useRef<THREE.AmbientLight>(null);
  const fillLightRef = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05) * 3;
    const isUae = location === "uae";

    if (dirLightRef.current) {
      dirLightRef.current.color.lerp(
        isUae ? UAE_DIR_COLOR : KERALA_DIR_COLOR,
        dt
      );
      dirLightRef.current.intensity = THREE.MathUtils.lerp(
        dirLightRef.current.intensity,
        isUae ? 2.1 : 1.45,
        dt
      );
    }

    if (ambLightRef.current) {
      ambLightRef.current.color.lerp(
        isUae ? UAE_AMBIENT_COLOR : KERALA_AMBIENT_COLOR,
        dt
      );
      ambLightRef.current.intensity = THREE.MathUtils.lerp(
        ambLightRef.current.intensity,
        isUae ? 0.85 : 0.72,
        dt
      );
    }

    if (fillLightRef.current) {
      fillLightRef.current.intensity = THREE.MathUtils.lerp(
        fillLightRef.current.intensity,
        isUae ? 0.9 : 1.2,
        dt
      );
    }
  });

  return (
    <>
      <ambientLight ref={ambLightRef} intensity={0.72} color="#8ec5e8" />
      <directionalLight
        ref={dirLightRef}
        position={[3.5, 4.2, 2.5]}
        intensity={1.45}
        color="#cde8ff"
        castShadow
      />
      <pointLight
        ref={fillLightRef}
        position={[0, 1.4, 2.2]}
        intensity={1.1}
        color="#64D2FF"
        distance={8}
      />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={location === "uae" ? 2.4 : 1.8}
          color={location === "uae" ? "#ffbe76" : "#d8eeff"}
          scale={[10, 4, 1]}
          position={[0, 3, -5]}
        />
        <Lightformer
          form="ring"
          intensity={0.9}
          color="#64D2FF"
          scale={4}
          position={[0, 4, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
      </Environment>
    </>
  );
}
