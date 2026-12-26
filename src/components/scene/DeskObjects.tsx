"use client";

import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import { useGLTF } from "@react-three/drei";
import { ThreeEvent, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { DESK_OBJECTS, type DeskObjectMeta } from "@/data/content";
import { useWorldStore, type DeskObjectId } from "@/store/useWorldStore";
import { HologramEmitter } from "./HologramEmitter";
import { renderDevicePlaceholder } from "./placeholders/DevicePlaceholders";

const FOCUSED_OFFSETS: Record<
  DeskObjectId,
  { x: number; z: number; scaleMult: number }
> = {
  book: { x: -1.78, z: -0.04, scaleMult: 0.92 },
  macbook: { x: -1.24, z: -0.18, scaleMult: 0.9 },
  imac: { x: 0.24, z: -0.7, scaleMult: 0.001 },
  ipad: { x: 1.46, z: -0.14, scaleMult: 0.92 },
  iphone: { x: 1.96, z: 0.02, scaleMult: 0.94 },
  cv: { x: 0.94, z: 0.2, scaleMult: 0.9 },
};

const DRACO_DECODER_PATH =
  "https://www.gstatic.com/draco/versioned/decoders/1.5.7/";

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ModelErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function DracoGltfModel({ url, scale }: { url: string; scale: number }) {
  const { scene } = useGLTF(url, DRACO_DECODER_PATH);
  return <primitive object={scene} scale={scale} />;
}

interface ModelSlotProps {
  meta: DeskObjectMeta;
  modelExists: boolean;
}

export function ModelSlot({ meta, modelExists }: ModelSlotProps) {
  const groupRef = useRef<THREE.Group>(null);
  const focusedObject = useWorldStore((s) => s.focusedObject);
  const hoveredObject = useWorldStore((s) => s.hoveredObject);
  const focusObject = useWorldStore((s) => s.focusObject);
  const setHoveredObject = useWorldStore((s) => s.setHoveredObject);

  const isHovered = hoveredObject === meta.id;
  const isFocused = focusedObject === meta.id;
  const anyFocused = focusedObject !== null;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const dt = Math.min(delta, 0.05) * 7;
    const target = anyFocused
      ? FOCUSED_OFFSETS[meta.id]
      : { x: meta.position[0], z: meta.position[2], scaleMult: 1 };

    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      target.x,
      dt
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      target.z,
      dt
    );
    const s = THREE.MathUtils.lerp(
      groupRef.current.scale.x,
      target.scaleMult,
      dt
    );
    groupRef.current.scale.setScalar(s);
    groupRef.current.visible = s > 0.02;
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHoveredObject(meta.id);
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (hoveredObject === meta.id) {
      setHoveredObject(null);
    }
    document.body.style.cursor = "auto";
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    focusObject(meta.id);
  };

  const placeholder = (
    <group scale={meta.scale}>
      {renderDevicePlaceholder(meta.id, isHovered || isFocused)}
    </group>
  );

  return (
    <group
      ref={groupRef}
      position={meta.position}
      rotation={meta.rotation}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      <HologramEmitter
        radius={meta.ringRadius}
        isHovered={isHovered}
        isFocused={isFocused}
      />

      {modelExists ? (
        <ModelErrorBoundary fallback={placeholder}>
          <Suspense fallback={placeholder}>
            <DracoGltfModel url={meta.modelPath} scale={meta.scale} />
          </Suspense>
        </ModelErrorBoundary>
      ) : (
        placeholder
      )}
    </group>
  );
}

export function DeskObjects() {
  const [availableModels, setAvailableModels] = useState<
    Record<string, boolean>
  >({});

  useEffect(() => {
    let active = true;
    fetch("/api/models")
      .then((res) => (res.ok ? res.json() : {}))
      .then((data: Record<string, boolean>) => {
        if (active) setAvailableModels(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <group>
      {DESK_OBJECTS.map((meta) => (
        <ModelSlot
          key={meta.id}
          meta={meta}
          modelExists={Boolean(availableModels[meta.id])}
        />
      ))}
    </group>
  );
}
