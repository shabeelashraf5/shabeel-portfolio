"use client";

import { BookOpen, Cpu, FileText, FolderKanban, Mail, User } from "lucide-react";
import { DESK_OBJECTS } from "@/data/content";
import { useWorldStore, type DeskObjectId } from "@/store/useWorldStore";

const ICONS: Record<DeskObjectId, typeof BookOpen> = {
  book: BookOpen,
  macbook: User,
  imac: FolderKanban,
  ipad: Cpu,
  iphone: Mail,
  cv: FileText,
};

export function DeskLabelsOverlay() {
  const focusedObject = useWorldStore((s) => s.focusedObject);
  const hoveredObject = useWorldStore((s) => s.hoveredObject);
  const focusObject = useWorldStore((s) => s.focusObject);
  const setHoveredObject = useWorldStore((s) => s.setHoveredObject);

  const hidden = focusedObject !== null;

  return (
    <div
      className={`fixed inset-0 z-20 hidden landscape:block pointer-events-none transition-opacity duration-300 ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      {DESK_OBJECTS.map((obj) => {
        const Icon = ICONS[obj.id];
        const isHovered = hoveredObject === obj.id;

        return (
          <div
            key={obj.id}
            id={`desk-label-${obj.id}`}
            style={{ visibility: "hidden", left: 0, top: 0 }}
            className={`absolute flex flex-col items-center will-change-transform ${
              hidden ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            <button
              type="button"
              onMouseEnter={() => setHoveredObject(obj.id)}
              onMouseLeave={() => {
                if (hoveredObject === obj.id) setHoveredObject(null);
              }}
              onClick={() => focusObject(obj.id)}
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(100,210,255,0.05) 0px, rgba(100,210,255,0.05) 1px, transparent 1px, transparent 3px)",
              }}
              className={`relative group flex items-center gap-3 rounded-xl px-4 py-2.5 text-left transition-all duration-300 cursor-pointer whitespace-nowrap border backdrop-blur-[6px] ${
                isHovered
                  ? "bg-[#64D2FF]/20 border-[#64D2FF]/90 shadow-[0_0_28px_rgba(100,210,255,0.55),inset_0_0_14px_rgba(100,210,255,0.24)] scale-105"
                  : "bg-[#64D2FF]/[0.08] border-[#64D2FF]/50 shadow-[0_0_18px_rgba(100,210,255,0.22),inset_0_0_10px_rgba(100,210,255,0.1)] hover:bg-[#64D2FF]/15 hover:border-[#64D2FF]/80"
              }`}
            >
              {/* Jarvis corner HUD ticks */}
              <span className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2 border-[#64D2FF]/90 rounded-tl-xl" />
              <span className="pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-t-2 border-r-2 border-[#64D2FF]/90 rounded-tr-xl" />
              <span className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-[#64D2FF]/90 rounded-bl-xl" />
              <span className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-[#64D2FF]/90 rounded-br-xl" />

              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#64D2FF]/20 text-[#9CE5FF] border border-[#64D2FF]/45 shadow-[0_0_10px_rgba(100,210,255,0.3)]">
                <Icon className="h-4 w-4" />
              </span>
              <span className="flex flex-col leading-tight">
                <span
                  className="text-[13px] font-semibold tracking-wider text-white drop-shadow-[0_0_8px_rgba(100,210,255,0.55)]"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {obj.title}
                </span>
                <span className="text-[10.5px] tracking-wide text-[#bceaff]/90">
                  {obj.subtitle}
                </span>
              </span>
            </button>

            {/* Vertical holographic projector tether */}
            <div
              className={`w-[1.5px] transition-all duration-300 ${
                isHovered
                  ? "h-8 bg-gradient-to-b from-[#64D2FF] via-[#64D2FF]/60 to-transparent shadow-[0_0_8px_#64D2FF]"
                  : "h-6 bg-gradient-to-b from-[#64D2FF]/75 via-[#64D2FF]/30 to-transparent"
              }`}
            />
          </div>
        );
      })}
    </div>
  );
}
