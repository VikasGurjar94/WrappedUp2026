"use client";

import { motion } from "framer-motion";
import { storyConfig } from "@/data/storyConfig";

interface ChapterTitleProps {
  eyebrow: string;
  title?: string;
  italicTitle?: boolean;
  className?: string;
}

/**
 * High-contrast luxury editorial masthead:
 * upright wide-tracked champagne sans eyebrow flanked by gold hairlines,
 * paired with luminous warm ivory Cormorant Garamond display title.
 */
export function ChapterTitle({
  eyebrow,
  title,
  italicTitle = false,
  className = "",
}: ChapterTitleProps) {
  const { accentSecondary } = storyConfig.theme;

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col items-center text-center ${className}`}
    >
      {/* Flanked crisp upright eyebrow */}
      <div className="flex items-center gap-3">
        <span
          className="h-[1px] w-7"
          style={{
            background: `linear-gradient(90deg, transparent, ${accentSecondary}99)`,
          }}
        />
        <span
          className="font-sans text-[10px] font-medium tracking-[0.32em] text-[#F5DCBA] uppercase"
          style={{ textShadow: "0 1px 10px rgba(0, 0, 0, 0.55)" }}
        >
          {eyebrow}
        </span>
        <span
          className="h-[1px] w-7"
          style={{
            background: `linear-gradient(90deg, ${accentSecondary}99, transparent)`,
          }}
        />
      </div>

      {/* Luminous ivory serif display title */}
      {title && (
        <h2
          className={`mt-1.5 font-serif text-[1.95rem] leading-[1.08] font-medium tracking-[-0.01em] text-[#FFF8F0] ${
            italicTitle ? "italic font-normal" : ""
          }`}
          style={{ textShadow: "0 2px 20px rgba(0, 0, 0, 0.5)" }}
        >
          {title}
        </h2>
      )}
    </motion.div>
  );
}
