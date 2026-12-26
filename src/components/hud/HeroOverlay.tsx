"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import { useWorldStore } from "@/store/useWorldStore";

export function HeroOverlay() {
  const focusedObject = useWorldStore((s) => s.focusedObject);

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
          {/* Centered on Portrait (Mobile/Tablet) | Top-Left on Landscape (Desktop) */}
          <div className="fixed inset-0 flex flex-col items-center justify-center px-6 text-center pb-16 landscape:block landscape:inset-auto landscape:left-12 landscape:top-[18%] landscape:px-0 landscape:pb-0 landscape:text-left landscape:max-w-md pointer-events-auto">
            <h1
              className="text-2xl sm:text-3xl font-light tracking-tight text-white/95 leading-tight"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              A Day in the World of
              <span className="block text-5xl sm:text-6xl font-bold text-[#F5B94A] tracking-tight mt-0.5 drop-shadow-[0_4px_24px_rgba(245,185,74,0.28)]">
                Shabeel
              </span>
            </h1>

            <p className="mt-3 sm:mt-3.5 text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-xs sm:max-w-sm">
              Understanding business problems.
              <br />
              Building practical software solutions.
            </p>

            <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[#F5B94A]/70 bg-[#1a1408]/60 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FCE3A6] backdrop-blur-md gold-cta-glow">
              <Compass className="h-4 w-4 text-[#F5B94A]" />
              <span>Explore My Workspace</span>
              <ArrowRight className="h-4 w-4 text-[#F5B94A]" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
