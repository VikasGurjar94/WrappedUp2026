"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, MailOpen, X } from "lucide-react";
import { storyConfig } from "@/data/storyConfig";
import { ChapterTitle } from "@/components/ChapterTitle";

const ROMAN = ["i", "ii", "iii", "iv", "v", "vi"];

export function Slide8LoveNotes() {
  const { loveNotes, theme } = storyConfig;
  const [opened, setOpened] = useState<number[]>([]);
  const [letterOpen, setLetterOpen] = useState(false);

  const toggleNote = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!opened.includes(idx)) {
      setOpened((prev) => [...prev, idx]);

      const rect = e.currentTarget.getBoundingClientRect();
      confetti({
        particleCount: 18,
        spread: 48,
        startVelocity: 18,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
        colors: [theme.accentPrimary, theme.accentSecondary, "#FAF3EA"],
        disableForReducedMotion: true,
      });
    }
  };

  const allOpened = opened.length === loveNotes.reasons.length;

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-6 pt-12 pb-8">
      {/* Header */}
      <div className="mb-5 text-center">
        <ChapterTitle eyebrow={loveNotes.eyebrow} title={loveNotes.title} />
        <p className="mt-1.5 font-serif text-[14px] italic text-[#FAF3EA]/65">
          {allOpened
            ? "Every little piece of you matters to me"
            : loveNotes.subtitle}
        </p>
      </div>

      {/* Interactive Wax-Seal Folded Love Notes */}
      <div
        className="flex w-full max-w-[344px] flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
      >
        {loveNotes.reasons.map((reason, idx) => {
          const isOpen = opened.includes(idx);

          return (
            <motion.button
              key={idx}
              type="button"
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + idx * 0.08, duration: 0.45 }}
              onClick={(e) => toggleNote(idx, e)}
              className={`relative w-full overflow-hidden rounded-[6px] border px-4 py-3.5 text-left transition-all duration-400 ${
                isOpen
                  ? "paper-cream border-[#E6C28B]/70 shadow-[0_12px_28px_rgba(0,0,0,0.4)]"
                  : "border-[#E6C28B]/28 bg-[#241419]/75 hover:border-[#E6C28B]/55"
              }`}
              style={{
                color: isOpen ? theme.paperInk : "#FAF3EA",
              }}
            >
              <div className="flex items-start gap-3.5">
                {/* Wax Seal / Roman Numeral */}
                <span
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300"
                  style={
                    isOpen
                      ? {
                          backgroundColor: "rgba(158, 67, 77, 0.12)",
                          color: "#9e434d",
                        }
                      : {
                          background: `radial-gradient(circle at 35% 30%, #e58891, ${theme.accentPrimary} 55%, #8f3a44 100%)`,
                          boxShadow: "0 4px 12px rgba(0,0,0,0.35)",
                        }
                  }
                >
                  {isOpen ? (
                    <span className="font-serif text-sm italic font-semibold">
                      {ROMAN[idx] ?? idx + 1}
                    </span>
                  ) : (
                    <Heart className="h-3.5 w-3.5 fill-[#FAF3EA]/90 text-[#FAF3EA]" />
                  )}
                </span>

                {/* Sealed vs Unfolded Text */}
                <div className="flex-1 min-w-0">
                  {isOpen ? (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                      className="font-serif text-[1.03rem] leading-[1.45] italic text-[#2C1C1B]"
                    >
                      {reason}
                    </motion.p>
                  ) : (
                    <div className="flex h-8 items-center justify-between">
                      <span className="font-serif text-[1rem] italic text-[#FAF3EA]/78">
                        Note {ROMAN[idx] ?? idx + 1} — sealed for you
                      </span>
                      <span
                        className="font-mono text-[9px] tracking-[0.16em] uppercase"
                        style={{ color: theme.accentSecondary }}
                      >
                        open
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Button to unfold full personal letter */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        onClick={(e) => {
          e.stopPropagation();
          setLetterOpen(true);
        }}
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        className="mt-5 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-serif text-[0.98rem] italic text-[#FAF3EA] transition-all hover:bg-[#FAF3EA]/10 active:scale-95"
        style={{ borderColor: `${theme.accentSecondary}55` }}
      >
        <MailOpen className="h-3.5 w-3.5" style={{ color: theme.accentSecondary }} />
        <span>{loveNotes.letterButtonLabel}</span>
      </motion.button>

      {/* Cream Letterpress Full Letter Modal */}
      <AnimatePresence>
        {letterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              e.stopPropagation();
              setLetterOpen(false);
            }}
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            onTouchStart={(e) => e.stopPropagation()}
            className="absolute inset-0 z-50 flex items-center justify-center bg-[#0f080a]/82 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.96, rotate: -1 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="paper-cream relative flex max-h-[82%] w-full max-w-[350px] flex-col rounded-[6px] shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
              style={{ color: theme.paperInk }}
            >
              <div
                className="pointer-events-none absolute inset-[6px] rounded-[3px] border"
                style={{ borderColor: "rgba(44,28,27,0.14)" }}
              />

              <button
                type="button"
                aria-label="Close letter"
                onClick={(e) => {
                  e.stopPropagation();
                  setLetterOpen(false);
                }}
                className="absolute top-3.5 right-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full text-[#2C1C1B]/55 transition-colors hover:bg-[#2C1C1B]/10 hover:text-[#2C1C1B]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="scrollbar-warm select-text-safe overflow-y-auto px-7 pt-8 pb-7">
                <p className="mb-3 font-mono text-[9.5px] tracking-[0.22em] text-[#9e434d] uppercase">
                  For your eyes only
                </p>
                <p className="whitespace-pre-line font-serif text-[1.12rem] leading-[1.68] text-[#2C1C1B]">
                  {loveNotes.letter}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
