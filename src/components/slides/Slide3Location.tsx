"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { storyConfig } from "@/data/storyConfig";
import { ChapterTitle } from "@/components/ChapterTitle";

export function Slide3Location() {
  const { topLocation, couple, theme } = storyConfig;

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-6">
      <ChapterTitle
        eyebrow="Chapter II"
        title="Where we kept returning"
        className="mb-5"
      />

      {/* Vintage cream cinema/train ticket */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: -1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="paper-cream relative w-full max-w-[332px] overflow-hidden rounded-[6px] shadow-[0_28px_60px_rgba(0,0,0,0.65)]"
        style={{ color: theme.paperInk }}
      >
        {/* Inner thin border frame */}
        <div
          className="pointer-events-none absolute inset-[6px] z-20 rounded-[3px] border"
          style={{ borderColor: "rgba(44,28,27,0.18)" }}
        />

        {/* Framed film photo */}
        <div className="relative h-60 w-full overflow-hidden p-3 pb-0">
          <div className="relative h-full w-full overflow-hidden rounded-[2px]">
            {topLocation.photo ? (
              <img
                src={topLocation.photo}
                alt={topLocation.name}
                className="h-full w-full object-cover sepia-[.16] contrast-[1.04]"
              />
            ) : (
              <div
                className="h-full w-full"
                style={{
                  background: `linear-gradient(135deg, ${theme.accentPrimary}66, #2C1C1B)`,
                }}
              />
            )}
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_28px_rgba(22,14,17,0.35)]" />

            {/* Admit Two vintage stamp */}
            <div
              className="absolute top-3 left-3 rotate-[-4deg] rounded-[2px] border border-[#FAF3EA]/80 bg-[#160E11]/55 px-2.5 py-0.5 backdrop-blur-sm"
            >
              <span className="font-mono text-[9.5px] font-semibold tracking-[0.2em] text-[#FAF3EA] uppercase">
                {topLocation.stampText}
              </span>
            </div>

            {/* Subtle pin badge */}
            <div className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#F6EFE6]/92 shadow">
              <MapPin className="h-4 w-4" style={{ color: "#9e434d" }} />
            </div>
          </div>
        </div>

        {/* Ticket text */}
        <div className="px-6 pt-5 pb-4 text-center">
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#2C1C1B]/55 uppercase">
            {topLocation.badge}
          </p>
          <h2 className="mt-1.5 font-serif text-[2rem] leading-[1.08] font-semibold text-[#2C1C1B]">
            {topLocation.name}
          </h2>
          <p className="mt-2.5 font-serif text-[1.02rem] leading-snug italic text-[#2C1C1B]/78">
            {topLocation.subtext}
          </p>
        </div>

        {/* Perforation line with real cutout notches */}
        <div className="relative flex items-center py-1">
          <span
            className="absolute -left-3 h-6 w-6 rounded-full"
            style={{ backgroundColor: theme.backgroundBase }}
          />
          <div className="mx-6 w-full border-t border-dashed border-[#2C1C1B]/25" />
          <span
            className="absolute -right-3 h-6 w-6 rounded-full"
            style={{ backgroundColor: theme.backgroundBase }}
          />
        </div>

        {/* Ticket stub footer */}
        <div className="flex items-center justify-between px-6 pt-2 pb-5 font-mono text-[10px] tracking-[0.16em] text-[#2C1C1B]/60 uppercase">
          <span>
            {couple.fromName} &amp; {couple.partnerName}
          </span>
          <span className="font-semibold text-[#9e434d]">NO. {couple.yearLabel}</span>
        </div>
      </motion.div>
    </div>
  );
}
