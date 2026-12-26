"use client";

import { useState } from "react";
import { useWorldStore, type LocationId } from "@/store/useWorldStore";

const VIDEO_SOURCES: Record<LocationId, string> = {
  kerala: "/videos/kerala-loop.mp4",
  uae: "/videos/uae-loop.mp4",
};

const FALLBACK_GRADIENTS: Record<LocationId, string> = {
  kerala:
    "radial-gradient(circle at 60% 35%, #1d4e5f 0%, #0d2433 48%, #040a14 100%)",
  uae:
    "radial-gradient(circle at 55% 38%, #7c4a1d 0%, #2a1810 48%, #070910 100%)",
};

export function VideoBackground() {
  const location = useWorldStore((s) => s.location);
  const [failed, setFailed] = useState<Record<LocationId, boolean>>({
    kerala: false,
    uae: false,
  });
  const [mobileFailed, setMobileFailed] = useState(false);

  const handleVideoError = (loc: LocationId) => {
    setFailed((prev) => ({ ...prev, [loc]: true }));
  };

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden bg-[#040811] pointer-events-none"
      aria-hidden="true"
    >
      {/* Desktop / Landscape 16:9 Video Layer */}
      <div className="hidden landscape:block absolute inset-0">
        {(["kerala", "uae"] as LocationId[]).map((loc) => {
          const isActive = location === loc;
          return (
            <div
              key={loc}
              className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
              style={{ background: FALLBACK_GRADIENTS[loc] }}
            >
              {!failed[loc] && (
                <video
                  src={VIDEO_SOURCES[loc]}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onError={() => handleVideoError(loc)}
                  className="h-full w-full object-cover scale-[1.08] origin-[15%_15%]"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Portrait Mobile & Tablet 9:16 Video Layer */}
      <div
        className="block landscape:hidden absolute inset-0"
        style={{ background: FALLBACK_GRADIENTS[location] }}
      >
        {!mobileFailed && (
          <video
            src={
              location === "uae"
                ? "/videos/mobile-dubai.mp4"
                : "/videos/kerala-mobile.mp4"
            }
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onError={() => setMobileFailed(true)}
            className="h-full w-full object-cover scale-[1.08] origin-[15%_15%]"
          />
        )}
      </div>

      {/* Bottom-right corner vignette to cleanly conceal any remaining edge mark */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 24% 26% at 96% 94%, rgba(6, 9, 15, 0.98) 0%, rgba(6, 9, 15, 0.78) 48%, transparent 100%)",
        }}
      />

      {/* Subtle atmospheric vignette for HUD readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 55% 50%, rgba(4,8,17,0.08) 0%, rgba(4,8,17,0.42) 72%, rgba(4,8,17,0.68) 100%)",
        }}
      />
      <div
        className="absolute inset-y-0 left-0 w-1/2"
        style={{
          background:
            "linear-gradient(90deg, rgba(4,8,17,0.52) 0%, rgba(4,8,17,0.18) 55%, transparent 100%)",
        }}
      />
    </div>
  );
}
