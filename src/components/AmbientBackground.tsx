"use client";

import { storyConfig } from "@/data/storyConfig";

interface AmbientBackgroundProps {
  activeSlide: number;
}

/** Deterministic floating candlelight dust motes */
const MOTES = [
  { left: "12%", top: "78%", size: 2.5, dur: "11s", delay: "0s" },
  { left: "28%", top: "62%", size: 2, dur: "13s", delay: "2.4s" },
  { left: "44%", top: "84%", size: 3, dur: "10s", delay: "1.1s" },
  { left: "63%", top: "70%", size: 2, dur: "12s", delay: "4.2s" },
  { left: "78%", top: "80%", size: 2.5, dur: "14s", delay: "0.7s" },
  { left: "88%", top: "55%", size: 1.8, dur: "11.5s", delay: "3.1s" },
  { left: "19%", top: "38%", size: 1.8, dur: "13.5s", delay: "5s" },
  { left: "72%", top: "32%", size: 2, dur: "12.5s", delay: "1.8s" },
];

export function AmbientBackground({ activeSlide }: AmbientBackgroundProps) {
  const { accentPrimary, accentSecondary, backgroundBase } = storyConfig.theme;
  const isWarmGlowHigh = activeSlide === 1 || activeSlide === 2 || activeSlide === 9;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ backgroundColor: backgroundBase }}
      aria-hidden="true"
    >
      {/* Subtle deep wine base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, #2c161d 0%, ${backgroundBase} 58%, #10090c 100%)`,
        }}
      />

      {/* Candlelight rose glow */}
      <div
        className="animate-candle-a absolute -top-20 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full blur-[110px] transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle, ${accentPrimary} 0%, transparent 72%)`,
          opacity: isWarmGlowHigh ? 0.42 : 0.28,
        }}
      />

      {/* Antique gold warmth near bottom */}
      <div
        className="animate-candle-b absolute -bottom-24 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full blur-[120px] transition-opacity duration-1000"
        style={{
          background: `radial-gradient(circle, ${accentSecondary} 0%, transparent 72%)`,
          opacity: isWarmGlowHigh ? 0.32 : 0.2,
        }}
      />

      {/* Drifting golden dust motes */}
      {MOTES.map((m, i) => (
        <span
          key={i}
          className="animate-mote absolute rounded-full"
          style={
            {
              left: m.left,
              top: m.top,
              width: `${m.size}px`,
              height: `${m.size}px`,
              backgroundColor: i % 2 === 0 ? accentSecondary : "#f7dfd9",
              boxShadow: `0 0 6px ${accentSecondary}88`,
              "--dur": m.dur,
              "--delay": m.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Soft cinematic vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, transparent 32%, rgba(16, 8, 11, 0.72) 100%)",
        }}
      />

      {/* 35mm film grain */}
      <div className="film-grain" />
    </div>
  );
}
