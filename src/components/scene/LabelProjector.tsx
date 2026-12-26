"use client";

import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { DESK_OBJECTS } from "@/data/content";
import type { DeskObjectId } from "@/store/useWorldStore";

export const LABEL_Y_OFFSET: Record<DeskObjectId, number> = {
  book: 0.36,
  macbook: 0.72,
  imac: 1.12,
  ipad: 0.52,
  iphone: 0.46,
  cv: 0.14,
};

const tempVec = new THREE.Vector3();

export function LabelProjector() {
  const { camera, size } = useThree();

  useFrame(() => {
    for (const obj of DESK_OBJECTS) {
      const el = document.getElementById(`desk-label-${obj.id}`);
      if (!el) continue;

      tempVec.set(
        obj.position[0],
        obj.position[1] + LABEL_Y_OFFSET[obj.id],
        obj.position[2]
      );
      tempVec.project(camera);

      // Hide if behind camera
      if (tempVec.z > 1) {
        el.style.visibility = "hidden";
        continue;
      }

      const x = (tempVec.x * 0.5 + 0.5) * size.width;
      const y = (-tempVec.y * 0.5 + 0.5) * size.height;

      el.style.visibility = "visible";
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -100%)`;
    }
  });

  return null;
}
