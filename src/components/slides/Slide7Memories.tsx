"use client";

import { useState } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { storyConfig } from "@/data/storyConfig";
import { ChapterTitle } from "@/components/ChapterTitle";

const ROTATIONS = [-3.2, 2.5, -1.8, 3.4, -3.8];

export function Slide7Memories() {
  const { memories, theme } = storyConfig;
  const [step, setStep] = useState(0);
  const [exitDir, setExitDir] = useState<1 | -1>(1);

  const total = memories.length;
  const activeIndex = step % total;

  const advance = (dir: 1 | -1 = 1) => {
    setExitDir(dir);
    setStep((prev) => prev + 1);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (Math.abs(info.offset.x) > 75 || Math.abs(info.velocity.x) > 380) {
      advance(info.offset.x >= 0 ? 1 : -1);
    }
  };

  const stackOffsets = [2, 1, 0].filter((offset) => offset < total);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-6">
      <ChapterTitle
        eyebrow="Chapter VI"
        title="Frames I'll never forget"
        className="mb-8"
      />

      {/* Stacked scrapbook Polaroids with washi tape */}
      <div
        className="relative h-[372px] w-full max-w-[298px]"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {stackOffsets.map((offset) => {
            const cardIdx = (step + offset) % total;
            const memory = memories[cardIdx];
            const isTop = offset === 0;
            const baseRotate = ROTATIONS[cardIdx % ROTATIONS.length];

            return (
              <motion.div
                key={step + offset}
                layout
                initial={
                  isTop
                    ? { scale: 0.94, opacity: 0.9, y: 12, rotate: baseRotate }
                    : {
                        scale: 1 - offset * 0.04,
                        opacity: 1 - offset * 0.14,
                        y: offset * 9,
                        rotate: baseRotate,
                      }
                }
                animate={{
                  scale: 1 - offset * 0.04,
                  y: offset * 9,
                  opacity: isTop ? 1 : 0.88 - offset * 0.14,
                  rotate: baseRotate,
                  x: 0,
                  zIndex: total - offset,
                }}
                exit={{
                  x: exitDir * 350,
                  rotate: exitDir * 16,
                  opacity: 0,
                  transition: { duration: 0.36, ease: "easeIn" },
                }}
                transition={{ type: "spring", stiffness: 250, damping: 24 }}
                drag={isTop ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.8}
                onDragEnd={isTop ? handleDragEnd : undefined}
                whileTap={isTop ? { scale: 0.985 } : undefined}
                onClick={
                  isTop
                    ? (e) => {
                        e.stopPropagation();
                        advance(1);
                      }
                    : undefined
                }
                className={`absolute inset-x-0 top-0 select-none rounded-[3px] bg-[#FAF4EC] p-3 pb-5 shadow-[0_24px_55px_rgba(0,0,0,0.62)] ${
                  isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
                }`}
              >
                {/* Translucent masking tape strip on top edge */}
                <span
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-1.5deg] rounded-[1px]"
                />

                {/* 35mm Photo */}
                <div className="relative aspect-square w-full overflow-hidden rounded-[1px] bg-[#dfd4c5]">
                  <img
                    src={memory.photo}
                    alt={memory.caption}
                    draggable={false}
                    className="h-full w-full object-cover sepia-[.1] contrast-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(22,14,17,0.22)]" />
                </div>

                {/* Date stamp & handwritten caption */}
                <div className="mt-3 px-1">
                  <p className="font-mono text-[9.5px] tracking-[0.16em] text-[#6d5852] uppercase">
                    {memory.date}
                  </p>
                  <p className="mt-0.5 font-hand text-[1.52rem] leading-tight font-semibold text-[#2C1C1B]">
                    {memory.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Scrapbook indicator */}
      <div className="mt-7 flex flex-col items-center gap-2.5">
        <div className="flex items-center gap-2">
          {memories.map((_, idx) => (
            <span
              key={idx}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: idx === activeIndex ? "18px" : "6px",
                backgroundColor:
                  idx === activeIndex
                    ? theme.accentSecondary
                    : "rgba(250, 243, 234, 0.25)",
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            advance(1);
          }}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 font-serif text-[13px] italic text-[#FAF3EA]/68 transition-colors hover:text-[#FAF3EA]"
        >
          <span>
            tap or swipe for the next photo ({activeIndex + 1} of {total})
          </span>
          {activeIndex === total - 1 && <RotateCcw className="h-3 w-3" />}
        </button>
      </div>
    </div>
  );
}
