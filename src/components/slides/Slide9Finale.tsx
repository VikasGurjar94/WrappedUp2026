"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { toPng } from "html-to-image";
import { Download, RotateCcw, Check, Loader2 } from "lucide-react";
import { storyConfig } from "@/data/storyConfig";

interface Slide9FinaleProps {
  onReplay: () => void;
}

export function Slide9Finale({ onReplay }: Slide9FinaleProps) {
  const { meta, couple, theme, finaleStats } = storyConfig;
  const cardRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      confetti({
        particleCount: 42,
        angle: 60,
        spread: 50,
        origin: { x: 0.12, y: 0.72 },
        colors: [theme.accentPrimary, theme.accentSecondary, "#FAF3EA"],
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 42,
        angle: 120,
        spread: 50,
        origin: { x: 0.88, y: 0.72 },
        colors: [theme.accentPrimary, theme.accentSecondary, "#FAF3EA"],
        disableForReducedMotion: true,
      });
    }, 400);
    return () => window.clearTimeout(timer);
  }, [theme.accentPrimary, theme.accentSecondary]);

  const handleSaveCard = async () => {
    if (!cardRef.current || saving) return;
    setSaving(true);
    setSaved(false);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 3,
      });
      const link = document.createElement("a");
      link.download = `${couple.fromName}-${couple.partnerName}-${couple.yearLabel}-keepsake.png`
        .toLowerCase()
        .replace(/\s+/g, "-");
      link.href = dataUrl;
      link.click();
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2600);
    } catch {
      // Fail gracefully
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-5 pt-12 pb-8">
      {/* Heirloom portrait keepsake postcard for Instagram Stories */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full max-w-[336px] flex-col items-center overflow-hidden rounded-[6px] border px-6 pt-7 pb-6 text-center shadow-[0_32px_75px_rgba(0,0,0,0.7)]"
        style={{
          borderColor: `${theme.accentSecondary}55`,
          background: `radial-gradient(circle at 50% 0%, #3a1c24 0%, #1d1115 58%, #130b0e 100%)`,
        }}
      >
        {/* Inner double gold hairline frame */}
        <div
          className="pointer-events-none absolute inset-[7px] rounded-[2px] border"
          style={{ borderColor: `${theme.accentSecondary}28` }}
        />

        <div className="relative flex items-center gap-2.5">
          <span
            className="h-[1px] w-6"
            style={{ background: `linear-gradient(90deg, transparent, ${theme.accentSecondary}b0)` }}
          />
          <p className="font-sans text-[9.5px] font-medium tracking-[0.3em] text-[#F5DCBA] uppercase">
            {meta.title}
          </p>
          <span
            className="h-[1px] w-6"
            style={{ background: `linear-gradient(90deg, ${theme.accentSecondary}b0, transparent)` }}
          />
        </div>

        {/* Romantic Arch-Framed Couple Portrait */}
        <div
          className="relative mt-4 h-44 w-36 overflow-hidden rounded-t-full border p-[3px] shadow-xl"
          style={{ borderColor: `${theme.accentSecondary}70` }}
        >
          <div className="h-full w-full overflow-hidden rounded-t-full bg-[#160E11]">
            <img
              src={couple.coverPhoto}
              alt={`${couple.fromName} and ${couple.partnerName}`}
              className="h-full w-full object-cover sepia-[.12]"
            />
          </div>
        </div>

        {/* Couple Names */}
        <h2 className="relative mt-4 font-serif text-[2.15rem] leading-tight font-medium text-[#FAF3EA]">
          {couple.fromName}{" "}
          <span className="italic font-normal" style={{ color: theme.accentPrimary }}>
            &amp;
          </span>{" "}
          {couple.partnerName}
        </h2>

        {/* Gold hairline stats row */}
        <div
          className="relative mt-4 grid w-full grid-cols-3 border-y py-3.5"
          style={{ borderColor: `${theme.accentSecondary}30` }}
        >
          {finaleStats.slice(0, 3).map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center px-1 ${
                i !== 0 ? "border-l border-[#E6C28B]/20" : ""
              }`}
            >
              <span className="font-serif text-[1.12rem] leading-tight font-semibold text-[#FAF3EA]">
                {stat.value}
              </span>
              <span className="mt-0.5 font-mono text-[8.5px] tracking-[0.14em] text-[#E6C28B]/75 uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Emotional closing line */}
        <p className="relative mt-4 font-hand text-[1.9rem] leading-tight text-[#f3c5c0]">
          Happy {couple.nextYearLabel}, {couple.partnerName}
        </p>

        {/* Discreet footer watermark */}
        <p className="relative mt-3 font-serif text-[10.5px] italic tracking-wider text-[#FAF3EA]/42">
          made with love by {meta.brandHandle}
        </p>
      </motion.div>

      {/* Action buttons outside capture card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.25 }}
        className="mt-5 flex w-full max-w-[336px] items-center gap-3"
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onReplay();
          }}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#E6C28B]/38 bg-transparent px-4 py-3 font-serif text-[0.98rem] italic text-[#FAF3EA] transition-all hover:bg-[#FAF3EA]/8 active:scale-95"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Replay story</span>
        </button>

        <button
          type="button"
          disabled={saving}
          onClick={(e) => {
            e.stopPropagation();
            handleSaveCard();
          }}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border px-4 py-3 font-serif text-[0.98rem] italic font-medium text-[#2C1C1B] shadow-lg transition-all active:scale-95 disabled:opacity-70"
          style={{
            backgroundColor: theme.paperSurface,
            borderColor: theme.accentSecondary,
          }}
        >
          {saving ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Saving...</span>
            </>
          ) : saved ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Saved!</span>
            </>
          ) : (
            <>
              <Download className="h-3.5 w-3.5" />
              <span>Save card</span>
            </>
          )}
        </button>
      </motion.div>
    </div>
  );
}
