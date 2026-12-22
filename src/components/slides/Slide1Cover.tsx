"use client";

import { motion } from "framer-motion";
import { storyConfig } from "@/data/storyConfig";

interface Slide1CoverProps {
  onStart: () => void;
}

export function Slide1Cover({ onStart }: Slide1CoverProps) {
  const { meta, couple, theme } = storyConfig;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden">
      {/* Full-bleed moody romantic film cover photo */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0.65 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={couple.coverPhoto}
          alt={`${couple.fromName} and ${couple.partnerName}`}
          className="h-full w-full object-cover object-center sepia-[.12]"
        />
        {/* Soft editorial gradient scrim fading into velvet espresso */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, rgba(22,14,17,0.52) 0%, rgba(22,14,17,0.08) 38%, rgba(22,14,17,0.68) 72%, ${theme.backgroundBase} 98%)`,
          }}
        />
      </motion.div>

      {/* Delicate corner film-frame hairlines */}
      <div className="pointer-events-none absolute inset-5 z-10">
        <span
          className="absolute top-0 left-0 h-5 w-5 border-t border-l"
          style={{ borderColor: `${theme.accentSecondary}70` }}
        />
        <span
          className="absolute top-0 right-0 h-5 w-5 border-t border-r"
          style={{ borderColor: `${theme.accentSecondary}70` }}
        />
        <span
          className="absolute bottom-0 left-0 h-5 w-5 border-b border-l"
          style={{ borderColor: `${theme.accentSecondary}70` }}
        />
        <span
          className="absolute bottom-0 right-0 h-5 w-5 border-b border-r"
          style={{ borderColor: `${theme.accentSecondary}70` }}
        />
      </div>

      {/* Top luxury masthead */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative z-10 flex flex-col items-center px-7 pt-14 text-center"
      >
        <div className="flex items-center gap-3">
          <span
            className="h-[1px] w-7"
            style={{ background: `linear-gradient(90deg, transparent, ${theme.accentSecondary}cc)` }}
          />
          <p
            className="font-sans text-[10.5px] font-medium tracking-[0.32em] text-[#FFF4E2] uppercase"
            style={{ textShadow: "0 2px 14px rgba(0,0,0,0.75)" }}
          >
            {meta.title}
          </p>
          <span
            className="h-[1px] w-7"
            style={{ background: `linear-gradient(90deg, ${theme.accentSecondary}cc, transparent)` }}
          />
        </div>
      </motion.div>

      {/* Bottom movie-poster title stack */}
      <div className="relative z-10 flex flex-col items-center px-8 pb-12 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[3.1rem] leading-[0.98] font-medium tracking-tight text-[#FAF3EA]"
          style={{ textShadow: "0 4px 24px rgba(0,0,0,0.45)" }}
        >
          Hey {couple.partnerName},
          <br />
          <span
            className="italic font-normal"
            style={{ color: "#f3c5c0" }}
          >
            ready for our {couple.yearLabel}?
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-4 font-hand text-[1.55rem] leading-tight text-[#FAF3EA]/85"
        >
          a quiet little film made for you by {couple.fromName}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.6 }}
          className="mt-8 w-full flex justify-center"
        >
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={(e) => {
              e.stopPropagation();
              onStart();
            }}
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            className="group inline-flex items-center gap-3 rounded-full border px-8 py-3.5 font-serif text-[1.05rem] italic font-medium tracking-wide text-[#2C1C1B] shadow-xl transition-transform hover:scale-[1.02]"
            style={{
              backgroundColor: theme.paperSurface,
              borderColor: theme.accentSecondary,
              boxShadow: "0 14px 36px rgba(0, 0, 0, 0.45)",
            }}
          >
            <span>Open our year</span>
            <span
              className="inline-block h-[1px] w-5 transition-all duration-300 group-hover:w-7"
              style={{ backgroundColor: theme.paperInk }}
            />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
