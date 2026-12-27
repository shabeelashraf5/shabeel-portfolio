"use client";

import { useHotkeys } from "@/hooks/useHotkeys";
import { VideoBackground } from "./background/VideoBackground";
import { SceneLoader } from "./scene/SceneLoader";
import { TopBar } from "./hud/TopBar";
import { HeroOverlay } from "./hud/HeroOverlay";
import { DeskLabelsOverlay } from "./hud/DeskLabelsOverlay";
import { BottomBar } from "./hud/BottomBar";
import { IntroLoader } from "./hud/IntroLoader";
import { DetailPanel } from "./panels/DetailPanel";

export function WorkspaceShell() {
  useHotkeys();

  return (
    <main className="relative h-[100dvh] w-screen overflow-hidden bg-[#040811]">
      {/* Layer 1: Full-Bleed Looping Video Background */}
      <VideoBackground />

      {/* Layer 2: Transparent 3D Desk Overlay (Desktop / Landscape only) */}
      <div className="hidden landscape:block">
        <SceneLoader />
      </div>

      {/* Layer 3: Glassmorphic HUD & Detail Panels */}
      <TopBar />
      <HeroOverlay />
      <DeskLabelsOverlay />
      <DetailPanel />
      <BottomBar />
      <IntroLoader />
    </main>
  );
}
