import { create } from "zustand";

export type LocationId = "kerala" | "uae";

export type DeskObjectId =
  | "book"
  | "macbook"
  | "imac"
  | "ipad"
  | "iphone"
  | "cv";

export type SectionId =
  | "home"
  | "experience"
  | "about"
  | "projects"
  | "skills"
  | "contact";

interface WorldState {
  location: LocationId;
  focusedObject: DeskObjectId | null;
  hoveredObject: DeskObjectId | null;
  selectedProjectId: string | null;
  quickMenuOpen: boolean;
  audioEnabled: boolean;
  cameraTransitioning: boolean;

  setLocation: (location: LocationId) => void;
  toggleLocation: () => void;
  focusObject: (id: DeskObjectId | null) => void;
  setHoveredObject: (id: DeskObjectId | null) => void;
  setSelectedProjectId: (id: string | null) => void;
  setQuickMenuOpen: (open: boolean) => void;
  toggleQuickMenu: () => void;
  setAudioEnabled: (enabled: boolean) => void;
  toggleAudio: () => void;
  setCameraTransitioning: (busy: boolean) => void;
  resetToHome: () => void;
}

export const useWorldStore = create<WorldState>((set) => ({
  location: "kerala",
  focusedObject: null,
  hoveredObject: null,
  selectedProjectId: null,
  quickMenuOpen: false,
  audioEnabled: false,
  cameraTransitioning: false,

  setLocation: (location) => set({ location }),
  toggleLocation: () =>
    set((state) => ({
      location: state.location === "kerala" ? "uae" : "kerala",
    })),
  focusObject: (id) =>
    set({
      focusedObject: id,
      quickMenuOpen: false,
      selectedProjectId: null,
    }),
  setHoveredObject: (id) => set({ hoveredObject: id }),
  setSelectedProjectId: (id) => set({ selectedProjectId: id }),
  setQuickMenuOpen: (open) => set({ quickMenuOpen: open }),
  toggleQuickMenu: () =>
    set((state) => ({ quickMenuOpen: !state.quickMenuOpen })),
  setAudioEnabled: (enabled) => set({ audioEnabled: enabled }),
  toggleAudio: () =>
    set((state) => ({ audioEnabled: !state.audioEnabled })),
  setCameraTransitioning: (busy) => set({ cameraTransitioning: busy }),
  resetToHome: () =>
    set({
      focusedObject: null,
      selectedProjectId: null,
      quickMenuOpen: false,
    }),
}));
