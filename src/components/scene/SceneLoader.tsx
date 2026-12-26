"use client";

import dynamic from "next/dynamic";

const SceneCanvasDynamic = dynamic(
  () => import("./SceneCanvas").then((mod) => mod.SceneCanvas),
  { ssr: false }
);

export function SceneLoader() {
  return <SceneCanvasDynamic />;
}
