"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Check, Heart } from "lucide-react";
import { storyConfig } from "@/data/storyConfig";
import { ChapterTitle } from "@/components/ChapterTitle";

export function Slide5Quiz() {
  const { quiz, theme } = storyConfig;
  const [selected, setSelected] = useState<number | null>(null);

  const hasAnswered = selected !== null;
  const isCorrect = selected === quiz.correctIndex;

  const handleSelect = (idx: number) => {
    if (hasAnswered) return;
    setSelected(idx);

    confetti({
      particleCount: idx === quiz.correctIndex ? 65 : 30,
      spread: 68,
      origin: { y: 0.58 },
      colors: ["#D9727B", "#E6C28B", "#F6EFE6", "#b84e5a"],
      disableForReducedMotion: true,
    });
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-6">
      <ChapterTitle eyebrow="Chapter IV" title="Be honest now" className="mb-5" />

      {/* Cream letterpress stationery quiz card */}
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="paper-cream relative w-full max-w-[338px] rounded-[8px] p-7 shadow-[0_28px_60px_rgba(0,0,0,0.62)]"
        style={{ color: theme.paperInk }}
      >
        <div
          className="pointer-events-none absolute inset-[6px] rounded-[4px] border"
          style={{ borderColor: "rgba(44,28,27,0.14)" }}
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <Heart
            className="mb-3 h-4.5 w-4.5 fill-[#c4656e] text-[#c4656e]"
            aria-hidden="true"
          />

          <h2 className="font-serif text-[1.75rem] leading-[1.18] font-semibold text-[#2C1C1B]">
            {quiz.question}
          </h2>

          <div className="my-4 h-[1px] w-10 bg-[#2C1C1B]/18" />

          {/* Tactile option buttons */}
          <div className="flex w-full flex-col gap-2.5">
            {quiz.options.map((option, idx) => {
              const isPicked = selected === idx;
              const isAnswer = idx === quiz.correctIndex;

              let classes =
                "border-[#2C1C1B]/20 bg-white/45 text-[#2C1C1B] hover:border-[#9e434d]/60 hover:bg-white/75";

              if (hasAnswered) {
                if (isAnswer) {
                  classes = "border-[#9e434d] bg-[#9e434d] text-[#FAF3EA] shadow-md";
                } else if (isPicked && !isAnswer) {
                  classes = "border-[#2C1C1B]/25 bg-[#2C1C1B]/10 text-[#2C1C1B]/65 line-through";
                } else {
                  classes = "border-[#2C1C1B]/10 bg-transparent text-[#2C1C1B]/38";
                }
              }

              return (
                <motion.button
                  key={option}
                  type="button"
                  whileTap={!hasAnswered ? { scale: 0.98 } : undefined}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelect(idx);
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  onPointerUp={(e) => e.stopPropagation()}
                  disabled={hasAnswered}
                  className={`flex w-full items-center justify-between rounded-full border px-5 py-3 text-left font-serif text-[1.08rem] font-medium transition-all duration-300 ${classes}`}
                >
                  <span>{option}</span>
                  {hasAnswered && isAnswer && (
                    <Check className="h-4 w-4 stroke-[2.5] text-[#FAF3EA]" />
                  )}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence>
            {hasAnswered && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: 6 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="mt-5 font-hand text-[1.48rem] leading-snug text-[#9e434d]">
                  {isCorrect ? "Knew you'd admit it — " : "Nice try, love — "}
                  {quiz.revealText}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {!hasAnswered && (
            <p className="mt-4 font-serif text-[12px] italic text-[#2C1C1B]/45">
              pick one gently
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
