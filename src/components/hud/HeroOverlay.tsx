"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";

export function HeroOverlay() {
  const focusedObject = useWorldStore((s) => s.focusedObject);
  const focusObject = useWorldStore((s) => s.focusObject);

  return (
    <AnimatePresence>
      {focusedObject === null && (
        <motion.div
          key="hero-overlay"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="fixed inset-0 z-20 pointer-events-none"
        >
          {/* Centered on Portrait (Mobile/Tablet) | Balanced Top-Left on Landscape (Desktop) */}
          <div className="fixed inset-0 flex flex-col items-center justify-center px-6 text-center pb-16 landscape:block landscape:inset-auto landscape:left-12 landscape:top-[18%] landscape:px-0 landscape:pb-0 landscape:text-left landscape:max-w-md pointer-events-auto">
            {/* Soft radial contrast scrim on portrait so hero text pops over bright window areas */}
            <div
              className="pointer-events-none absolute inset-0 landscape:hidden"
              style={{
                background:
                  "radial-gradient(ellipse 85% 45% at 50% 46%, rgba(4, 8, 17, 0.58) 0%, rgba(4, 8, 17, 0.25) 55%, transparent 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col items-center landscape:items-start">
              <h1
                className="text-2xl sm:text-4xl md:text-5xl landscape:text-3xl font-light tracking-tight text-white/95 leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                A Day in the World of
                <span className="block text-5xl sm:text-7xl md:text-8xl landscape:text-6xl font-bold text-[#F5B94A] tracking-tight mt-0.5 drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
                  Shabeel
                </span>
              </h1>

              <p className="mt-3 sm:mt-4 md:mt-5 landscape:mt-3.5 text-sm sm:text-lg md:text-xl landscape:text-[15px] text-white/90 leading-relaxed max-w-xs sm:max-w-md md:max-w-lg landscape:max-w-sm drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
                Understanding business problems.
                <br />
                Building practical software solutions.
              </p>

              {/* Interactive on Portrait (Mobile/Tablet) -> starts My Journey */}
              <button
                type="button"
                onClick={() => focusObject("book")}
                className="mt-5 sm:mt-6 md:mt-7 inline-flex landscape:hidden items-center gap-2.5 rounded-full border border-[#F5B94A]/70 bg-[#1a1408]/75 px-5 py-2.5 sm:px-6 sm:py-3 md:px-7 md:py-3.5 text-xs sm:text-base md:text-lg font-medium text-[#FCE3A6] backdrop-blur-md gold-cta-glow active:scale-95 transition-transform cursor-pointer"
              >
                <Compass className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-[#F5B94A]" />
                <span>Explore My Workspace</span>
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-[#F5B94A]" />
              </button>

              {/* Static visual callout on Landscape (Desktop) */}
              <div className="mt-5 hidden landscape:inline-flex items-center gap-2.5 rounded-full border border-[#F5B94A]/70 bg-[#1a1408]/75 px-5 py-2.5 text-sm font-medium text-[#FCE3A6] backdrop-blur-md gold-cta-glow">
                <Compass className="h-4 w-4 text-[#F5B94A]" />
                <span>Explore My Workspace</span>
                <ArrowRight className="h-4 w-4 text-[#F5B94A]" />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
