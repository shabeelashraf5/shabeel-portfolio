"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  hologramBeamFragmentShader,
  hologramBeamVertexShader,
  hologramRingFragmentShader,
  hologramRingVertexShader,
} from "./shaders/hologram";

interface HologramEmitterProps {
  radius?: number;
  isHovered: boolean;
  isFocused: boolean;
}

export function HologramEmitter({
  radius = 0.5,
  isHovered,
  isFocused,
}: HologramEmitterProps) {
  const ringMatRef = useRef<THREE.ShaderMaterial>(null);
  const beamMatRef = useRef<THREE.ShaderMaterial>(null);
  const hoverValue = useRef(0);
  const activeValue = useRef(0);

  const ringUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uActive: { value: 0 },
      uColor: { value: new THREE.Color("#64D2FF") },
    }),
    []
  );

  const beamUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uActive: { value: 0 },
      uColor: { value: new THREE.Color("#64D2FF") },
    }),
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    hoverValue.current = THREE.MathUtils.lerp(
      hoverValue.current,
      isHovered ? 1 : 0,
      dt * 8
    );
    activeValue.current = THREE.MathUtils.lerp(
      activeValue.current,
      isFocused ? 1 : 0,
      dt * 6
    );

    if (ringMatRef.current) {
      ringMatRef.current.uniforms.uTime.value += dt;
      ringMatRef.current.uniforms.uHover.value = hoverValue.current;
      ringMatRef.current.uniforms.uActive.value = activeValue.current;
    }

    if (beamMatRef.current) {
      beamMatRef.current.uniforms.uTime.value += dt;
      beamMatRef.current.uniforms.uHover.value = hoverValue.current;
      beamMatRef.current.uniforms.uActive.value = activeValue.current;
    }
  });

  return (
    <group position={[0, 0.004, 0]}>
      {/* Base HUD emitter ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[radius * 2, radius * 2]} />
        <shaderMaterial
          ref={ringMatRef}
          vertexShader={hologramRingVertexShader}
          fragmentShader={hologramRingFragmentShader}
          uniforms={ringUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Soft vertical volumetric beam */}
      <mesh position={[0, 0.16, 0]}>
        <cylinderGeometry
          args={[radius * 0.62, radius * 0.44, 0.32, 32, 1, true]}
        />
        <shaderMaterial
          ref={beamMatRef}
          vertexShader={hologramBeamVertexShader}
          fragmentShader={hologramBeamFragmentShader}
          uniforms={beamUniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}
