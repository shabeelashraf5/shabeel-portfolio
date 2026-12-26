"use client";

import { useEffect } from "react";
import { useWorldStore } from "@/store/useWorldStore";

export function useHotkeys() {
  const toggleQuickMenu = useWorldStore((s) => s.toggleQuickMenu);
  const quickMenuOpen = useWorldStore((s) => s.quickMenuOpen);
  const setQuickMenuOpen = useWorldStore((s) => s.setQuickMenuOpen);
  const focusedObject = useWorldStore((s) => s.focusedObject);
  const selectedProjectId = useWorldStore((s) => s.selectedProjectId);
  const setSelectedProjectId = useWorldStore((s) => s.setSelectedProjectId);
  const resetToHome = useWorldStore((s) => s.resetToHome);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "Escape") {
        e.preventDefault();
        if (selectedProjectId) {
          setSelectedProjectId(null);
        } else if (focusedObject) {
          resetToHome();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    toggleQuickMenu,
    quickMenuOpen,
    setQuickMenuOpen,
    focusedObject,
    selectedProjectId,
    setSelectedProjectId,
    resetToHome,
  ]);
}
