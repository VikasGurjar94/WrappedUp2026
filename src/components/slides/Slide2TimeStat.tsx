"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { storyConfig } from "@/data/storyConfig";
import { ChapterTitle } from "@/components/ChapterTitle";

export function Slide2TimeStat() {
  const { timeStat, theme, couple } = storyConfig;
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(count, timeStat.value, {
      duration: 2.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [count, timeStat.value]);

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-8 text-center">
      {/* Chapter masthead */}
      <ChapterTitle eyebrow="Chapter I" title={timeStat.label} className="mb-8" />

      {/* Giant sculptural serif numeral */}
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={{ opacity: [0.22, 0.38, 0.22], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -inset-x-12 -inset-y-8 rounded-full blur-3xl"
          style={{
            background: `radial-gradient(circle, ${theme.accentPrimary}66 0%, ${theme.accentSecondary}33 60%, transparent 80%)`,
          }}
        />

        <motion.span
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative font-serif text-[6rem] leading-[0.88] font-medium tracking-tight text-[#FAF3EA] tabular-nums"
          style={{ textShadow: "0 12px 42px rgba(217, 114, 123, 0.28)" }}
        >
          {displayValue.toLocaleString()}
        </motion.span>

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3 }}
          className="relative mt-2 font-serif text-[2rem] italic font-normal"
          style={{ color: "#f3c5c0" }}
        >
          {timeStat.unit}
        </motion.span>
      </div>

      {/* Delicate ornamental divider */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0.4 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="my-9 flex items-center gap-3"
      >
        <span className="h-[1px] w-14" style={{ backgroundColor: `${theme.accentSecondary}55` }} />
        <svg
          width="14"
          height="13"
          viewBox="0 0 24 22"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 20.5S2 14.2 2 7.2C2 3.8 4.7 1.5 7.8 1.5c1.9 0 3.4 1 4.2 2.4.8-1.4 2.3-2.4 4.2-2.4C19.3 1.5 22 3.8 22 7.2c0 7-10 13.3-10 13.3Z"
            stroke={theme.accentSecondary}
            strokeWidth="1.4"
          />
        </svg>
        <span className="h-[1px] w-14" style={{ backgroundColor: `${theme.accentSecondary}55` }} />
      </motion.div>

      {/* Poetic caption */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        className="max-w-[285px] font-serif text-[1.28rem] leading-[1.55] italic text-[#FAF3EA]/88"
      >
        {timeStat.caption}
      </motion.p>

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85 }}
        className="mt-8 font-mono text-[10px] tracking-[0.22em] text-[#FAF3EA]/40 uppercase"
      >
        Jan — Dec {couple.yearLabel}
      </motion.span>
    </div>
  );
}
