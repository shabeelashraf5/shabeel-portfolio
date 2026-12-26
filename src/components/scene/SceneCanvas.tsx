"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { DEFAULT_CAMERA } from "@/data/content";
import { useWorldStore } from "@/store/useWorldStore";
import { DeskObjects } from "./DeskObjects";
import { LocationLighting } from "./LocationLighting";
import { CameraRig } from "./CameraRig";
import { CenterProjectorPad } from "./CenterProjectorPad";
import { LabelProjector } from "./LabelProjector";

export function SceneCanvas() {
  const resetToHome = useWorldStore((s) => s.resetToHome);
  const focusedObject = useWorldStore((s) => s.focusedObject);

  return (
    <div className="fixed inset-0 z-10">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{
          position: DEFAULT_CAMERA.position,
          fov: DEFAULT_CAMERA.fov,
          near: 0.1,
          far: 40,
        }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
        onPointerMissed={() => {
          if (focusedObject) {
            resetToHome();
          }
        }}
      >
        <LocationLighting />
        <CameraRig />
        <LabelProjector />
        <DeskObjects />
        <CenterProjectorPad />

        {/* Grounded ambient occlusion contact shadows + directional shadow catcher */}
        <ContactShadows
          position={[0, -0.658, 0.14]}
          opacity={0.88}
          scale={6}
          blur={1.2}
          far={0.85}
          resolution={512}
          color="#040201"
        />
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.662, 0.14]}
          receiveShadow
        >
          <planeGeometry args={[10, 4]} />
          <shadowMaterial opacity={0.45} />
        </mesh>

        <EffectComposer multisampling={0}>
          <Bloom
            intensity={0.45}
            luminanceThreshold={0.75}
            luminanceSmoothing={0.3}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
