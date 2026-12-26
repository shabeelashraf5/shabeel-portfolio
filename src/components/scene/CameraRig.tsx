"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";
import { DEFAULT_CAMERA } from "@/data/content";
import { useWorldStore } from "@/store/useWorldStore";

export function CameraRig() {
  const { pointer, size } = useThree();
  const focusedObject = useWorldStore((s) => s.focusedObject);
  const setCameraTransitioning = useWorldStore(
    (s) => s.setCameraTransitioning
  );

  const targetRef = useRef(new THREE.Vector3(...DEFAULT_CAMERA.target));
  const posProxy = useRef({
    x: DEFAULT_CAMERA.position[0],
    y: DEFAULT_CAMERA.position[1],
    z: DEFAULT_CAMERA.position[2],
  });
  const lookProxy = useRef({
    x: DEFAULT_CAMERA.target[0],
    y: DEFAULT_CAMERA.target[1],
    z: DEFAULT_CAMERA.target[2],
  });

  useEffect(() => {
    const isFocused = focusedObject !== null;
    const destPos = isFocused
      ? ([0, 1.16, 3.74] as [number, number, number])
      : DEFAULT_CAMERA.position;
    const destTarget = isFocused
      ? ([0, 0.12, 0.1] as [number, number, number])
      : DEFAULT_CAMERA.target;

    setCameraTransitioning(true);

    const tl = gsap.timeline({
      onComplete: () => setCameraTransitioning(false),
    });

    tl.to(
      posProxy.current,
      {
        x: destPos[0],
        y: destPos[1],
        z: destPos[2],
        duration: 1.15,
        ease: "power3.inOut",
      },
      0
    ).to(
      lookProxy.current,
      {
        x: destTarget[0],
        y: destTarget[1],
        z: destTarget[2],
        duration: 1.15,
        ease: "power3.inOut",
      },
      0
    );

    return () => {
      tl.kill();
    };
  }, [focusedObject, setCameraTransitioning]);

  useFrame((state, delta) => {
    const cam = state.camera;
    if (cam instanceof THREE.PerspectiveCamera) {
      const targetFov =
        size.width < 640 ? 56 : size.width < 1024 ? 48 : DEFAULT_CAMERA.fov;
      if (Math.abs(cam.fov - targetFov) > 0.05) {
        cam.fov = THREE.MathUtils.lerp(cam.fov, targetFov, Math.min(delta * 8, 1));
        cam.updateProjectionMatrix();
      }
    }

    const parallaxX = focusedObject ? 0 : pointer.x * 0.08;
    const parallaxY = focusedObject ? 0 : pointer.y * 0.04;

    cam.position.lerp(
      new THREE.Vector3(
        posProxy.current.x + parallaxX,
        posProxy.current.y + parallaxY,
        posProxy.current.z
      ),
      Math.min(delta * 10, 1)
    );

    targetRef.current.set(
      lookProxy.current.x,
      lookProxy.current.y,
      lookProxy.current.z
    );
    cam.lookAt(targetRef.current);
  });

  return null;
}
