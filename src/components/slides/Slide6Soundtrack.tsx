"use client";

import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { storyConfig } from "@/data/storyConfig";
import { ChapterTitle } from "@/components/ChapterTitle";

interface Slide6SoundtrackProps {
  isPlaying: boolean;
  audioAvailable: boolean;
  onToggleAudio: () => void;
}

export function Slide6Soundtrack({
  isPlaying,
  audioAvailable,
  onToggleAudio,
}: Slide6SoundtrackProps) {
  const { audio, couple, theme } = storyConfig;

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center">
      <ChapterTitle
        eyebrow="Chapter V"
        title={`If ${couple.yearLabel} had a song`}
        className="mb-5"
      />

      {/* Vintage 7-inch record & linen sleeve presentation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full max-w-[330px] flex-col items-center border px-6 pt-8 pb-7"
        style={{
          borderColor: `${theme.accentSecondary}30`,
          backgroundColor: "rgba(26, 15, 19, 0.62)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-[5px] border"
          style={{ borderColor: `${theme.accentSecondary}14` }}
        />

        {/* Turntable vinyl */}
        <div className="relative mb-6 flex h-56 w-56 items-center justify-center">
          {/* Warm candle halo */}
          <div
            className="absolute inset-5 rounded-full blur-2xl transition-opacity duration-700"
            style={{
              background: `radial-gradient(circle, ${theme.accentSecondary}55, ${theme.accentPrimary}33, transparent)`,
              opacity: isPlaying ? 0.55 : 0.25,
            }}
          />

          {/* Spinning vinyl disc */}
          <div
            className={`relative h-52 w-52 rounded-full shadow-[0_20px_48px_rgba(0,0,0,0.72)] ${
              isPlaying ? "animate-vinyl" : "animate-vinyl-paused"
            }`}
            style={{
              background:
                "repeating-radial-gradient(circle at center, #141012 0px, #141012 2px, #211a1d 3px, #120d0f 4px)",
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background:
                  "conic-gradient(from 45deg, transparent 0deg, rgba(230,194,139,0.16) 28deg, transparent 62deg, transparent 180deg, rgba(230,194,139,0.11) 210deg, transparent 248deg)",
              }}
            />

            {/* Cream-rimmed vinyl label */}
            <div
              className="absolute top-1/2 left-1/2 h-22 w-22 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[3px] p-[2px]"
              style={{ borderColor: theme.paperSurface }}
            >
              <img
                src={couple.coverPhoto}
                alt={audio.title}
                className="h-full w-full rounded-full object-cover sepia-[.18]"
              />
            </div>

            <div className="absolute top-1/2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E6C28B]/40 bg-[#160E11]" />
          </div>

          {/* Antique brass tonearm */}
          <div
            className="pointer-events-none absolute -top-1 right-2 h-28 w-16 origin-top-right transition-transform duration-700 ease-out"
            style={{ transform: isPlaying ? "rotate(20deg)" : "rotate(-4deg)" }}
          >
            <div className="absolute top-0 right-1 h-6 w-6 rounded-full border border-[#E6C28B]/40 bg-[#3a2a24] shadow-md" />
            <div
              className="absolute top-3 right-3.5 h-24 w-[2.5px] rounded-full shadow"
              style={{
                background: "linear-gradient(180deg, #E6C28B, #9e7e4f, #E6C28B)",
              }}
            />
            <div
              className="absolute right-2.5 bottom-0 h-5 w-2.5 rounded-[2px] shadow"
              style={{ backgroundColor: theme.accentPrimary }}
            />
          </div>
        </div>

        {/* Song info */}
        <h2 className="font-serif text-[2rem] leading-tight font-medium text-[#FAF3EA]">
          {audio.title}
        </h2>
        <p
          className="mt-0.5 font-serif text-[15px] italic tracking-wide"
          style={{ color: theme.accentSecondary }}
        >
          {audio.artist}
        </p>

        <div className="my-4 h-[1px] w-10" style={{ backgroundColor: `${theme.accentSecondary}35` }} />

        <p className="max-w-[250px] font-hand text-[1.42rem] leading-snug text-[#FAF3EA]/80">
          “{audio.caption}”
        </p>

        {audioAvailable ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleAudio();
            }}
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            className="mt-6 flex items-center gap-2.5 rounded-full border px-6 py-2.5 font-serif text-[1rem] italic text-[#FAF3EA] transition-all hover:bg-[#FAF3EA]/10 active:scale-95"
            style={{
              borderColor: `${theme.accentSecondary}70`,
              backgroundColor: isPlaying ? `${theme.accentPrimary}35` : "transparent",
            }}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 fill-current" />
                <span>Pause record</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Play record</span>
              </>
            )}
          </button>
        ) : (
          <p className="mt-5 font-serif text-xs italic text-[#FAF3EA]/45">
            add your song inside public/assets
          </p>
        )}
      </motion.div>
    </div>
  );
}
