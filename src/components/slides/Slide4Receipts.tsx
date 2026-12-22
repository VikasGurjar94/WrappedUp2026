"use client";

import { motion } from "framer-motion";
import { storyConfig } from "@/data/storyConfig";
import { ChapterTitle } from "@/components/ChapterTitle";

const BARCODE_WIDTHS = [
  2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1,
  2, 1, 1, 2, 1, 3, 1, 2, 2, 1, 1, 2, 1, 3,
];

export function Slide4Receipts() {
  const { receipts, couple, theme } = storyConfig;

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-6">
      <ChapterTitle eyebrow="Chapter III" title="The honest bill" className="mb-5" />

      {/* Vintage café check sliding in from top */}
      <motion.div
        initial={{ opacity: 0, y: -110, rotate: -5, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, rotate: 1.5, scale: 1 }}
        transition={{ type: "spring", stiffness: 145, damping: 18 }}
        className="relative w-full max-w-[324px] drop-shadow-[0_26px_50px_rgba(0,0,0,0.62)]"
      >
        <div className="receipt-edge-top h-[10px] w-full" />

        <div
          className="paper-cream relative px-6 py-5"
          style={{ color: theme.paperInk }}
        >
          {/* Café Header */}
          <div className="text-center">
            <p className="font-serif text-[1.45rem] leading-tight font-semibold text-[#2C1C1B]">
              {receipts.header}
            </p>
            <p className="mt-1 font-mono text-[9.5px] tracking-[0.18em] text-[#2C1C1B]/55 uppercase">
              {couple.fromName} &amp; {couple.partnerName} • Table 02
            </p>
          </div>

          <div className="my-3.5 border-t border-dashed border-[#2C1C1B]/25" />

          {/* Items */}
          <div className="space-y-2.5 font-mono text-[11.5px]">
            {receipts.items.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + idx * 0.1, duration: 0.35 }}
                className="flex items-baseline gap-2 leading-snug"
              >
                <span className="max-w-[74%] text-[#2C1C1B]/88">{item.label}</span>
                <span className="min-w-[10px] flex-1 border-b border-dotted border-[#2C1C1B]/30" />
                <span className="shrink-0 font-semibold text-[#2C1C1B] tabular-nums">
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="my-4 border-t border-dashed border-[#2C1C1B]/25" />

          {/* Vintage tilted ink stamp */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-hand text-[1.35rem] leading-none text-[#9e434d] -rotate-2">
              {receipts.scribble}
            </span>
            <span className="shrink-0 rotate-[-6deg] rounded-[2px] border-[1.5px] border-[#9e434d]/80 px-2 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#9e434d] uppercase">
              {receipts.stampText}
            </span>
          </div>

          {/* Barcode */}
          <div className="mt-5 flex flex-col items-center">
            <div className="flex h-10 items-stretch justify-center gap-[1.8px]">
              {BARCODE_WIDTHS.map((w, i) => (
                <div
                  key={i}
                  className={i % 2 === 0 ? "bg-[#2C1C1B]" : "bg-transparent"}
                  style={{ width: `${w * 1.45}px` }}
                />
              ))}
            </div>
            <p className="mt-2.5 text-center font-mono text-[9.5px] font-medium tracking-[0.14em] text-[#2C1C1B]/60 uppercase">
              {receipts.footerNote}
            </p>
          </div>
        </div>

        <div className="receipt-edge-bottom h-[10px] w-full" />
      </motion.div>
    </div>
  );
}
