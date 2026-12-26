"use client";

import {
  BookOpen,
  Cpu,
  FileText,
  FolderKanban,
  Home,
  Mail,
  MousePointerClick,
  User,
} from "lucide-react";
import { useWorldStore, type DeskObjectId } from "@/store/useWorldStore";

interface DockItem {
  id: "home" | DeskObjectId;
  label: string;
  icon: typeof Home;
}

const MOBILE_DOCK_ITEMS: DockItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "book", label: "Journey", icon: BookOpen },
  { id: "macbook", label: "About", icon: User },
  { id: "imac", label: "Projects", icon: FolderKanban },
  { id: "ipad", label: "Skills", icon: Cpu },
  { id: "cv", label: "CV", icon: FileText },
  { id: "iphone", label: "Contact", icon: Mail },
];

export function BottomBar() {
  const focusedObject = useWorldStore((s) => s.focusedObject);
  const focusObject = useWorldStore((s) => s.focusObject);
  const resetToHome = useWorldStore((s) => s.resetToHome);

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 pointer-events-none">
      {/* Desktop / Landscape Footer */}
      <div className="hidden landscape:flex items-center justify-between gap-4 px-8 py-5">
        {focusedObject ? (
          <button
            type="button"
            onClick={resetToHome}
            className="pointer-events-auto glass-pill flex items-center gap-2 rounded-full px-4 py-2 text-xs text-white/85 hover:text-white hover:border-[#64D2FF]/55 transition-all cursor-pointer"
          >
            <span>Press</span>
            <kbd className="rounded border border-white/25 bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-white">
              Esc
            </kbd>
            <span>to close</span>
          </button>
        ) : (
          <div className="glass-pill flex items-center gap-2.5 rounded-full px-4 py-2 text-xs text-white/80">
            <MousePointerClick className="h-3.5 w-3.5 text-[#64D2FF] shrink-0" />
            <span>Click on any object to explore</span>
          </div>
        )}

        <div className="pointer-events-auto glass-pill rounded-full px-4 py-2 text-[11px] text-white/65 tracking-wide">
          2026 © sHabEel
        </div>
      </div>

      {/* Portrait Mobile & Tablet App Bottom Tab Dock (hidden when a panel is open) */}
      {focusedObject === null && (
        <div className="flex landscape:hidden justify-center px-3 sm:px-6 pb-3 sm:pb-5 md:pb-6 pt-1">
          <nav
            aria-label="Mobile navigation"
            className="pointer-events-auto glass-panel flex w-full max-w-md sm:max-w-xl md:max-w-2xl items-center justify-around rounded-2xl px-1.5 py-1.5 sm:px-3 sm:py-2.5 md:px-4 md:py-3"
          >
            {MOBILE_DOCK_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === "home";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    item.id === "home" ? resetToHome() : focusObject(item.id)
                  }
                  className={`flex flex-col items-center justify-center gap-0.5 sm:gap-1 rounded-xl px-2 py-1.5 sm:px-3.5 sm:py-2 md:px-4 md:py-2.5 transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#64D2FF]/20 text-[#64D2FF] border border-[#64D2FF]/45 shadow-[0_0_12px_rgba(100,210,255,0.25)]"
                      : "text-white/70 hover:text-white border border-transparent"
                  }`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6" />
                  <span className="text-[9px] sm:text-[11px] md:text-xs font-medium tracking-tight">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </footer>
  );
}
