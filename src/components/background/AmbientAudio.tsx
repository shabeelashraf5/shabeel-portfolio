"use client";

import { useEffect, useRef } from "react";
import { useWorldStore } from "@/store/useWorldStore";

export function AmbientAudio() {
  const audioEnabled = useWorldStore((s) => s.audioEnabled);
  const setAudioEnabled = useWorldStore((s) => s.setAudioEnabled);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/audio/ambient.mp3");
    audio.loop = true;
    audio.volume = 0.28;
    audioRef.current = audio;

    const handleError = () => {
      // Gracefully disable if ambient audio file is not yet provided
      setAudioEnabled(false);
    };

    audio.addEventListener("error", handleError);
    return () => {
      audio.removeEventListener("error", handleError);
      audio.pause();
      audioRef.current = null;
    };
  }, [setAudioEnabled]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audioEnabled) {
      audio.play().catch(() => {
        setAudioEnabled(false);
      });
    } else {
      audio.pause();
    }
  }, [audioEnabled, setAudioEnabled]);

  return null;
}
