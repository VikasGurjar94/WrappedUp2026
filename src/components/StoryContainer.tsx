"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { storyConfig } from "@/data/storyConfig";
import { AmbientBackground } from "./AmbientBackground";
import { ProgressBars } from "./ProgressBars";
import { AudioControl } from "./AudioControl";
import { Slide0Lock } from "./slides/Slide0Lock";
import { Slide1Cover } from "./slides/Slide1Cover";
import { Slide2TimeStat } from "./slides/Slide2TimeStat";
import { Slide3Location } from "./slides/Slide3Location";
import { Slide4Receipts } from "./slides/Slide4Receipts";
import { Slide5Quiz } from "./slides/Slide5Quiz";
import { Slide6Soundtrack } from "./slides/Slide6Soundtrack";
import { Slide7Memories } from "./slides/Slide7Memories";
import { Slide8LoveNotes } from "./slides/Slide8LoveNotes";
import { Slide9Finale } from "./slides/Slide9Finale";

const TOTAL_STORY_SLIDES = 9; // Slides 1..9

/** Auto-advance durations (ms) for passive visual slides; null = wait for user */
const SLIDE_DURATIONS: Record<number, number | null> = {
  1: null, // Cover waits for open button or tap
  2: 6500, // Time Stat
  3: 7000, // Top Location ticket
  4: 8500, // Café Receipts
  5: null, // Interactive Quiz
  6: null, // Vinyl Soundtrack
  7: null, // Swipeable Polaroid Stack
  8: null, // Wax-seal Love Notes & Full Letter
  9: null, // Heirloom Finale Card
};

export function StoryContainer() {
  const startSlide = storyConfig.lock.enabled ? 0 : 1;
  const [activeSlide, setActiveSlide] = useState(startSlide);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioAvailable, setAudioAvailable] = useState(
    Boolean(storyConfig.audio.src)
  );

  const frameRef = useRef<HTMLDivElement>(null);
  const holdTimerRef = useRef<number | null>(null);
  const didHoldRef = useRef(false);
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null);

  const preloadImages = useCallback(() => {
    const urls = [
      storyConfig.couple.coverPhoto,
      storyConfig.topLocation.photo,
      ...storyConfig.memories.map((m) => m.photo),
    ].filter((u): u is string => Boolean(u));

    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (!storyConfig.lock.enabled) {
      preloadImages();
    }
  }, [preloadImages]);

  const goToSlide = useCallback(
    (next: number) => {
      const clamped = Math.max(1, Math.min(TOTAL_STORY_SLIDES, next));
      if (clamped === activeSlide) return;
      setDirection(clamped > activeSlide ? 1 : -1);
      setActiveSlide(clamped);
      setProgress(0);
    },
    [activeSlide]
  );

  const goNext = useCallback(() => {
    if (activeSlide < TOTAL_STORY_SLIDES) {
      goToSlide(activeSlide + 1);
    }
  }, [activeSlide, goToSlide]);

  const goPrev = useCallback(() => {
    if (activeSlide > 1) {
      goToSlide(activeSlide - 1);
    }
  }, [activeSlide, goToSlide]);

  const handleReplay = useCallback(() => {
    setDirection(-1);
    setActiveSlide(1);
    setProgress(0);
  }, []);

  const handleToggleAudio = useCallback(() => {
    const el = audioRef.current;
    if (!el || !audioAvailable) return;

    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  }, [audioAvailable]);

  const handleUnlock = useCallback(() => {
    preloadImages();

    const el = audioRef.current;
    if (el && storyConfig.audio.src) {
      el.volume = 0.7;
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    setDirection(1);
    window.setTimeout(() => {
      setActiveSlide(1);
      setProgress(0);
    }, 320);
  }, [preloadImages]);

  useEffect(() => {
    if (activeSlide === 0) return;
    const duration = SLIDE_DURATIONS[activeSlide];
    if (!duration) {
      setProgress(100);
      return;
    }
    if (isPaused) return;

    const tickMs = 50;
    const step = (tickMs / duration) * 100;

    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          window.clearInterval(id);
          goToSlide(activeSlide + 1);
          return 100;
        }
        return prev + step;
      });
    }, tickMs);

    return () => window.clearInterval(id);
  }, [activeSlide, isPaused, goToSlide]);

  useEffect(() => {
    if (activeSlide === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === " ") {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSlide, goNext, goPrev]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeSlide === 0) return;
    didHoldRef.current = false;
    pointerDownRef.current = { x: e.clientX, y: e.clientY };

    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    holdTimerRef.current = window.setTimeout(() => {
      didHoldRef.current = true;
      setIsPaused(true);
    }, 220);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeSlide === 0) return;
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    const wasHolding = didHoldRef.current;
    didHoldRef.current = false;
    setIsPaused(false);

    if (wasHolding || !pointerDownRef.current || !frameRef.current) {
      pointerDownRef.current = null;
      return;
    }

    const dx = Math.abs(e.clientX - pointerDownRef.current.x);
    const dy = Math.abs(e.clientY - pointerDownRef.current.y);
    pointerDownRef.current = null;
    if (dx > 14 || dy > 14) return;

    const rect = frameRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;

    if (relX < 0.35) goPrev();
    else goNext();
  };

  const handlePointerCancel = () => {
    if (holdTimerRef.current) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    didHoldRef.current = false;
    pointerDownRef.current = null;
    setIsPaused(false);
  };

  const renderSlide = () => {
    switch (activeSlide) {
      case 0:
        return <Slide0Lock onUnlock={handleUnlock} />;
      case 1:
        return <Slide1Cover onStart={goNext} />;
      case 2:
        return <Slide2TimeStat />;
      case 3:
        return <Slide3Location />;
      case 4:
        return <Slide4Receipts />;
      case 5:
        return <Slide5Quiz />;
      case 6:
        return (
          <Slide6Soundtrack
            isPlaying={isPlaying}
            audioAvailable={audioAvailable}
            onToggleAudio={handleToggleAudio}
          />
        );
      case 7:
        return <Slide7Memories />;
      case 8:
        return <Slide8LoveNotes />;
      case 9:
        return <Slide9Finale onReplay={handleReplay} />;
      default:
        return <Slide1Cover onStart={goNext} />;
    }
  };

  return (
    <main
      className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#0e080a" }}
    >
      {/* Subtle warm desktop backdrop halo */}
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block"
        aria-hidden="true"
      >
        <div
          className="absolute top-1/2 left-1/2 h-[660px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-18 blur-[140px]"
          style={{
            background: `radial-gradient(circle, ${storyConfig.theme.accentPrimary} 0%, ${storyConfig.theme.accentSecondary} 55%, transparent 75%)`,
          }}
        />
      </div>

      {/* Audio element */}
      {storyConfig.audio.src && (
        <audio
          ref={audioRef}
          src={storyConfig.audio.src}
          loop
          preload="auto"
          playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() => {
            setAudioAvailable(false);
            setIsPlaying(false);
          }}
        />
      )}

      {/* 9:16 mobile-first story frame */}
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerCancel}
        className="relative h-[100dvh] w-full max-w-[430px] overflow-hidden sm:h-[min(100dvh-28px,880px)] sm:rounded-[30px] sm:border sm:border-[#E6C28B]/18"
        style={{
          backgroundColor: storyConfig.theme.backgroundBase,
          boxShadow: "0 35px 100px rgba(0, 0, 0, 0.8)",
        }}
      >
        <AmbientBackground activeSlide={activeSlide} />

        {activeSlide > 0 && (
          <>
            <ProgressBars
              totalSlides={TOTAL_STORY_SLIDES}
              currentIndex={activeSlide - 1}
              progress={progress}
              isPaused={isPaused}
            />
            <AudioControl
              isPlaying={isPlaying}
              isAvailable={audioAvailable}
              onToggle={handleToggleAudio}
            />
          </>
        )}

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeSlide}
            custom={direction}
            initial={{ opacity: 0, x: direction * 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -20 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-full"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>

        {/* Whisper navigation hint on Slide 2 */}
        {activeSlide === 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.4, duration: 0.7 }}
            className="pointer-events-none absolute inset-x-0 bottom-7 z-20 flex justify-center"
          >
            <span className="font-serif text-[12px] italic tracking-wider text-[#FAF3EA]">
              tap softly to turn the page
            </span>
          </motion.div>
        )}
      </div>
    </main>
  );
}
