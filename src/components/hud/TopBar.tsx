"use client";

import {
  Home,
  Briefcase,
  FolderKanban,
  Sparkles,
  Mail,
  MapPin,
} from "lucide-react";
import { useWorldStore, type DeskObjectId } from "@/store/useWorldStore";

interface NavItem {
  id: "home" | DeskObjectId;
  label: string;
  icon: typeof Home;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "book", label: "Experience", icon: Briefcase },
  { id: "imac", label: "Projects", icon: FolderKanban },
  { id: "ipad", label: "Skills", icon: Sparkles },
  { id: "iphone", label: "Contact", icon: Mail },
];

export function TopBar() {
  const focusedObject = useWorldStore((s) => s.focusedObject);
  const focusObject = useWorldStore((s) => s.focusObject);
  const resetToHome = useWorldStore((s) => s.resetToHome);
  const location = useWorldStore((s) => s.location);

  return (
    <header className="fixed top-0 left-0 right-0 z-30 flex flex-nowrap items-center justify-between gap-2 px-4 py-3.5 sm:px-8 sm:py-5 pointer-events-none">
      {/* Top Left: Monogram & Identity */}
      <button
        type="button"
        onClick={resetToHome}
        className="pointer-events-auto flex items-center gap-2 sm:gap-3.5 text-left group cursor-pointer min-w-0"
        aria-label="Return to workspace home"
      >
        <div className="flex h-8 w-10 sm:h-11 sm:w-14 shrink-0 items-center justify-center transition-all group-hover:drop-shadow-[0_0_14px_rgba(100,210,255,0.55)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/image/logo.png"
            alt="SA Monogram"
            className="h-9 sm:h-12 w-auto object-contain scale-115 sm:scale-125 select-none"
          />
        </div>
        <div className="h-5 sm:h-7 w-px bg-white/20 shrink-0" />
        <div className="flex flex-col min-w-0">
          <span className="text-[11px] sm:text-sm font-semibold tracking-wide text-white leading-tight truncate">
            Mohamed Shabeel Ashraf
          </span>
          <span className="text-[8.5px] sm:text-[11px] text-white/70 leading-tight truncate">
            Full Stack Developer | AI Application Developer
          </span>
        </div>
      </button>

      {/* Top Right: Frosted Glass Nav Pill (Landscape/Desktop) + UAE Badge + Audio */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2.5 shrink-0 justify-end">
        <nav
          aria-label="Primary navigation"
          className="glass-pill hidden landscape:flex items-center gap-1 rounded-full px-2 py-1.5"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.id === "home"
                ? focusedObject === null
                : focusedObject === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.id === "home" ? resetToHome() : focusObject(item.id)
                }
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#F5B94A]/15 text-[#F5B94A] border border-[#F5B94A]/40 shadow-[0_0_14px_rgba(245,185,74,0.22)]"
                    : "text-white/80 hover:text-white hover:bg-white/10 border border-transparent"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Current Location Badge */}
        <div
          className="glass-pill flex items-center gap-1 rounded-full px-2.5 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#64D2FF]"
          aria-label={`Current location: ${location === "kerala" ? "Kerala" : "UAE"}`}
        >
          <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#64D2FF]" />
          <span>{location === "kerala" ? "Kerala" : "UAE"}</span>
        </div>
      </div>
    </header>
  );
}
