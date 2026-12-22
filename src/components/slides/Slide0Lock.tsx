"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Delete } from "lucide-react";
import { storyConfig } from "@/data/storyConfig";

interface Slide0LockProps {
  onUnlock: () => void;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "hint", "0", "del"];

export function Slide0Lock({ onUnlock }: Slide0LockProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const { passcode, prompt, hint } = storyConfig.lock;
  const { accentPrimary, accentSecondary } = storyConfig.theme;

  const verifyPin = useCallback(
    (candidate: string) => {
      if (candidate === passcode) {
        setUnlocked(true);
        setError(false);
        onUnlock();
      } else {
        setError(true);
        if (typeof navigator !== "undefined" && navigator.vibrate) {
          navigator.vibrate([35, 30, 35]);
        }
        window.setTimeout(() => {
          setPin("");
          setError(false);
        }, 550);
      }
    },
    [passcode, onUnlock]
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (unlocked || error || pin.length >= 4) return;
      const next = pin + digit;
      setPin(next);
      if (next.length === 4) {
        verifyPin(next);
      }
    },
    [unlocked, error, pin, verifyPin]
  );

  const handleDelete = useCallback(() => {
    if (unlocked || error) return;
    setPin((prev) => prev.slice(0, -1));
  }, [unlocked, error]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) handleDigit(e.key);
      else if (e.key === "Backspace") handleDelete();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleDigit, handleDelete]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-6">
      {/* Blurred warm film cover photo */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={storyConfig.couple.coverPhoto}
          alt=""
          className="h-full w-full scale-110 object-cover opacity-28 blur-2xl sepia-[.25]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(22,14,17,0.72) 0%, rgba(22,14,17,0.58) 50%, rgba(16,9,12,0.88) 100%)",
          }}
        />
      </div>

      {/* Delicate double hairline keepsake frame */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{
          opacity: unlocked ? 0 : 1,
          y: unlocked ? -10 : 0,
          x: error ? [0, -8, 8, -6, 6, -3, 3, 0] : 0,
        }}
        transition={
          error
            ? { duration: 0.42, ease: "easeInOut" }
            : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
        }
        className="relative z-10 w-full max-w-[328px] border px-7 pt-9 pb-7 text-center"
        style={{
          borderColor: `${accentSecondary}38`,
          backgroundColor: "rgba(22, 14, 17, 0.62)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* Subtle inner hairline */}
        <div
          className="pointer-events-none absolute inset-[5px] border"
          style={{ borderColor: `${accentSecondary}1a` }}
        />

        {/* Wax seal emblem */}
        <div className="relative mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full shadow-lg"
          style={{
            background: `radial-gradient(circle at 35% 30%, #e58891, ${accentPrimary} 55%, #8f3a44 100%)`,
            boxShadow: `0 6px 20px rgba(0,0,0,0.45), inset 0 1px 2px rgba(255,255,255,0.28)`,
          }}
        >
          <Heart className="h-4.5 w-4.5 fill-[#FAF3EA]/90 text-[#FAF3EA]" />
        </div>

        <div className="mb-2 flex items-center justify-center gap-2.5">
          <span
            className="h-[1px] w-5"
            style={{ background: `linear-gradient(90deg, transparent, ${accentSecondary}99)` }}
          />
          <p className="font-sans text-[9.5px] font-medium tracking-[0.3em] text-[#F5DCBA] uppercase">
            Private Keepsake
          </p>
          <span
            className="h-[1px] w-5"
            style={{ background: `linear-gradient(90deg, ${accentSecondary}99, transparent)` }}
          />
        </div>

        <h1 className="font-serif text-[1.72rem] leading-[1.18] font-medium text-[#FFF8F0]">
          {prompt}
        </h1>

        <div className="mx-auto my-5 h-[1px] w-12" style={{ backgroundColor: `${accentSecondary}45` }} />

        {/* 4 delicate diamond/circle PIN marks */}
        <div className="mb-4 flex items-center justify-center gap-5">
          {[0, 1, 2, 3].map((i) => {
            const filled = i < pin.length;
            return (
              <motion.span
                key={i}
                animate={{
                  scale: filled ? 1.25 : 1,
                }}
                transition={{ type: "spring", stiffness: 450, damping: 24 }}
                className="block h-2.5 w-2.5 rounded-full border transition-colors duration-150"
                style={{
                  borderColor: error
                    ? "#e57373"
                    : filled
                    ? accentSecondary
                    : `${accentSecondary}55`,
                  backgroundColor: error
                    ? "#e57373"
                    : filled
                    ? accentSecondary
                    : "transparent",
                }}
              />
            );
          })}
        </div>

        {/* Hint / error message */}
        <div className="mb-5 flex min-h-[20px] items-center justify-center">
          <AnimatePresence mode="wait">
            {error ? (
              <motion.p
                key="error"
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-serif text-[13px] italic text-[#f1a1a8]"
              >
                That&apos;s not our date — try again
              </motion.p>
            ) : showHint ? (
              <motion.p
                key="hint"
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-serif text-[13px] italic text-[#FAF3EA]/80"
              >
                {hint}
              </motion.p>
            ) : (
              <motion.button
                key="hint-btn"
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowHint(true)}
                className="font-serif text-[13px] italic text-[#FAF3EA]/55 underline decoration-[#E6C28B]/35 underline-offset-4 transition-colors hover:text-[#FAF3EA]"
              >
                forgot the date?
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Minimal serif dial pad */}
        <div className="relative z-10 grid grid-cols-3 gap-x-2 gap-y-2.5 place-items-center">
          {KEYS.map((key) => {
            if (key === "hint") {
              return (
                <button
                  key={key}
                  type="button"
                  aria-label="Show hint"
                  onClick={() => setShowHint((p) => !p)}
                  className="flex h-12 w-12 items-center justify-center font-serif text-sm italic text-[#FAF3EA]/45 transition-colors hover:text-[#E6C28B]"
                >
                  hint
                </button>
              );
            }
            if (key === "del") {
              return (
                <button
                  key={key}
                  type="button"
                  aria-label="Delete digit"
                  onClick={handleDelete}
                  className="flex h-12 w-12 items-center justify-center text-[#FAF3EA]/60 transition-colors hover:text-[#FAF3EA] active:scale-90"
                >
                  <Delete className="h-4 w-4" />
                </button>
              );
            }
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleDigit(key)}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-transparent font-serif text-[1.45rem] font-medium text-[#FAF3EA] transition-all hover:border-[#E6C28B]/35 hover:bg-[#FAF3EA]/6 active:scale-90 active:bg-[#E6C28B]/15"
              >
                {key}
              </button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
