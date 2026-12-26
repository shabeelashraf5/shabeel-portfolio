"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Cpu,
  FileText,
  FolderKanban,
  Globe2,
  Home,
  Mail,
  User,
  X,
} from "lucide-react";
import { DESK_OBJECTS } from "@/data/content";
import { useWorldStore, type DeskObjectId } from "@/store/useWorldStore";

const OBJECT_ICONS: Record<DeskObjectId, typeof BookOpen> = {
  book: BookOpen,
  macbook: User,
  imac: FolderKanban,
  ipad: Cpu,
  iphone: Mail,
  cv: FileText,
};

export function QuickMenu() {
  const quickMenuOpen = useWorldStore((s) => s.quickMenuOpen);
  const setQuickMenuOpen = useWorldStore((s) => s.setQuickMenuOpen);
  const focusObject = useWorldStore((s) => s.focusObject);
  const resetToHome = useWorldStore((s) => s.resetToHome);
  const location = useWorldStore((s) => s.location);
  const toggleLocation = useWorldStore((s) => s.toggleLocation);

  return (
    <AnimatePresence>
      {quickMenuOpen && (
        <motion.div
          key="quick-menu-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickMenuOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
        >
          <motion.div
            key="quick-menu-dialog"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation menu"
            className="glass-panel w-full max-w-md rounded-2xl p-5 text-white"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <h2 className="text-sm font-semibold tracking-wide text-white">
                  Quick Navigation
                </h2>
                <p className="text-xs text-white/60">
                  Jump directly to any desk object or scenery
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuickMenuOpen(false)}
                aria-label="Close quick menu"
                className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex flex-col gap-1.5">
              <button
                type="button"
                onClick={resetToHome}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Home className="h-4 w-4 text-[#F5B94A]" />
                  <div>
                    <div className="text-sm font-medium">Workspace Home</div>
                    <div className="text-xs text-white/55">
                      Reset camera to full desk view
                    </div>
                  </div>
                </div>
                <kbd className="text-[10px] text-white/45">Esc</kbd>
              </button>

              {DESK_OBJECTS.map((item) => {
                const Icon = OBJECT_ICONS[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => focusObject(item.id)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left hover:bg-[#64D2FF]/15 border border-transparent hover:border-[#64D2FF]/35 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-[#64D2FF]" />
                      <div>
                        <div className="text-sm font-medium">{item.title}</div>
                        <div className="text-xs text-white/55">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] text-[#64D2FF]/80">
                      {item.navLabel}
                    </span>
                  </button>
                );
              })}

              <div className="mt-1 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    toggleLocation();
                    setQuickMenuOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Globe2 className="h-4 w-4 text-[#64D2FF]" />
                    <div>
                      <div className="text-sm font-medium">
                        Switch Scenery to{" "}
                        {location === "kerala" ? "Dubai, UAE" : "Kerala, India"}
                      </div>
                      <div className="text-xs text-white/55">
                        Crossfade background & lighting
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
