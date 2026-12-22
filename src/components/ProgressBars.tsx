"use client";

import { storyConfig } from "@/data/storyConfig";

interface ProgressBarsProps {
  totalSlides: number;
  currentIndex: number;
  progress: number;
  isPaused: boolean;
}

export function ProgressBars({
  totalSlides,
  currentIndex,
  progress,
  isPaused,
}: ProgressBarsProps) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-0 z-30 px-4 pb-2"
      style={{ paddingTop: "max(0.8rem, env(safe-area-inset-top))" }}
    >
      <div className="flex items-center gap-1.5">
        {Array.from({ length: totalSlides }).map((_, idx) => {
          const width =
            idx < currentIndex ? 100 : idx === currentIndex ? progress : 0;

          return (
            <div
              key={idx}
              className="h-[2px] flex-1 overflow-hidden rounded-full bg-[#FAF3EA]/22"
            >
              <div
                className="h-full rounded-full transition-[width] duration-75 ease-linear"
                style={{
                  width: `${width}%`,
                  backgroundColor:
                    idx === currentIndex
                      ? storyConfig.theme.accentSecondary
                      : "#FAF3EA",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Subtle paused indicator */}
      <div
        className={`mt-2 flex justify-center transition-opacity duration-200 ${
          isPaused ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="rounded-full border border-[#E6C28B]/30 bg-[#160E11]/70 px-3 py-0.5 font-serif text-[11px] italic tracking-wider text-[#FAF3EA]/85 backdrop-blur-sm">
          holding this moment
        </span>
      </div>
    </div>
  );
}
