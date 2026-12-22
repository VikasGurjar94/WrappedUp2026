"use client";

import { Volume2, VolumeX } from "lucide-react";
import { storyConfig } from "@/data/storyConfig";

interface AudioControlProps {
  isPlaying: boolean;
  isAvailable: boolean;
  onToggle: () => void;
}

export function AudioControl({
  isPlaying,
  isAvailable,
  onToggle,
}: AudioControlProps) {
  if (!isAvailable) return null;

  return (
    <button
      type="button"
      aria-label={isPlaying ? "Mute soundtrack" : "Unmute soundtrack"}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      onPointerDown={(e) => e.stopPropagation()}
      onPointerUp={(e) => e.stopPropagation()}
      className="absolute right-4 z-30 flex h-8.5 items-center gap-1.5 rounded-full border border-[#E6C28B]/30 bg-[#160E11]/55 px-2.5 text-[#FAF3EA] backdrop-blur-md transition-transform active:scale-95 hover:bg-[#160E11]/80"
      style={{ top: "calc(max(0.8rem, env(safe-area-inset-top)) + 14px)" }}
    >
      {isPlaying ? (
        <>
          <span className="flex h-2.5 items-end gap-[2px]" aria-hidden="true">
            <span
              className="w-[1.5px] animate-pulse rounded-full h-1.5"
              style={{ backgroundColor: storyConfig.theme.accentSecondary }}
            />
            <span
              className="w-[1.5px] animate-pulse rounded-full h-2.5"
              style={{
                backgroundColor: storyConfig.theme.accentSecondary,
                animationDelay: "160ms",
              }}
            />
            <span
              className="w-[1.5px] animate-pulse rounded-full h-1.5"
              style={{
                backgroundColor: storyConfig.theme.accentSecondary,
                animationDelay: "320ms",
              }}
            />
          </span>
          <Volume2 className="h-3.5 w-3.5 text-[#FAF3EA]/90" />
        </>
      ) : (
        <VolumeX className="h-3.5 w-3.5 text-[#FAF3EA]/60" />
      )}
    </button>
  );
}
