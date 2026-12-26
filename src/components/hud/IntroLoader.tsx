"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1750;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const statusText =
    progress < 40
      ? "INITIALIZING WORKSPACE..."
      : progress < 82
        ? "CALIBRATING HOLOGRAPHIC HUD..."
        : "SYSTEM READY";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040811] overflow-hidden"
        >
          {/* Ambient radial cyan glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(100, 210, 255, 0.14) 0%, rgba(4, 8, 17, 0.92) 48%, #040811 100%)",
            }}
          />

          {/* Subtle HUD scanlines */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(100,210,255,0.06) 0px, rgba(100,210,255,0.06) 1px, transparent 1px, transparent 4px)",
            }}
          />

          {/* Center Rotating Rings + SA Logo */}
          <div className="relative flex h-44 w-44 items-center justify-center">
            {/* Outer dashed ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-[#64D2FF]/45 shadow-[0_0_25px_rgba(100,210,255,0.18)]"
            />

            {/* Middle counter-rotating arc ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="absolute inset-3 rounded-full border-2 border-transparent border-t-[#64D2FF] border-b-[#64D2FF]/60 shadow-[0_0_20px_rgba(100,210,255,0.35)]"
            />

            {/* Inner gold/cyan pulse ring */}
            <motion.div
              animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.55, 0.95, 0.55] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-7 rounded-full border border-[#F5B94A]/40 bg-[#64D2FF]/[0.06] backdrop-blur-sm"
            />

            {/* SA Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative z-10 flex items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/image/logo.png"
                alt="SA Logo"
                className="h-14 w-auto object-contain drop-shadow-[0_0_22px_rgba(100,210,255,0.75)]"
              />
            </motion.div>
          </div>

          {/* Identity & Progress Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="relative z-10 mt-6 flex flex-col items-center gap-2.5"
          >
            <div
              className="text-sm font-semibold tracking-[0.22em] text-white uppercase"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Mohamed Shabeel Ashraf
            </div>

            <div className="h-1 w-52 overflow-hidden rounded-full bg-white/10 border border-[#64D2FF]/25">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#64D2FF] via-[#9ce5ff] to-[#F5B94A] shadow-[0_0_12px_#64D2FF] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center gap-3 text-[10px] font-mono tracking-widest text-[#9ce5ff]/85">
              <span>{statusText}</span>
              <span className="text-[#F5B94A]">{progress}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
