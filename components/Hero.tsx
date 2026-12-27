"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";

const weddingDate = "2026-12-07T09:00:00+06:30"; // Dec 7, 2026 9:00 AM (Myanmar Time)

interface HeroProps {
  onOpenInvitation?: () => void;
  isOpen?: boolean;
  onStartMusic?: () => void;
  onVideoEnded?: () => void;
}

export default function Hero({
  onStartMusic,
  onVideoEnded,
}: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, index) => ({
        left: `${(index * 37 + 8) % 100}%`,
        delay: `${(index % 8) * -1.7}s`,
        duration: `${13 + (index % 5) * 2}s`,
      })),
    []
  );

  function revealContent() {
    setShowContent(true);
    onVideoEnded?.();
  }

  function handlePlayVideo() {
    if (hasStarted) return;
    setHasStarted(true);

    if (onStartMusic) {
      onStartMusic();
    } else {
      const audio = document.getElementById("bg-audio") as HTMLAudioElement | null;
      if (audio) {
        if (audio.currentTime < 10) audio.currentTime = 10;
        audio.play().catch((err) => console.log("Play error:", err));
      }
    }

    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        revealContent();
      });
    } else {
      revealContent();
    }
  }

  return (
    <section
      onClick={handlePlayVideo}
      className="relative flex min-h-[100dvh] w-full cursor-pointer flex-col overflow-hidden bg-[#FBF8FC] text-center text-[#3A2B42]"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        src="/envelope.mp4"
        playsInline
        muted
        preload="auto"
        onEnded={revealContent}
        onError={revealContent}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* Video ပြီးသွားမှ ပေါ်မယ့် နောက်ခံအလွှာပါးပါး + Petals */}
      {showContent && (
        <>
          <div className="pointer-events-none absolute inset-0 z-[1] bg-[#FBF8FC]/55 backdrop-blur-[1px] transition-opacity duration-700" />
          {petals.map((petal, index) => (
            <span
              key={index}
              aria-hidden="true"
              className="petal pointer-events-none z-[2]"
              style={{
                left: petal.left,
                animationDelay: petal.delay,
                animationDuration: petal.duration,
              }}
            />
          ))}
        </>
      )}

      {/* Video မဖွင့်ရသေးခင် အောက်ခြေခလုတ် (Orchid Theme) */}
      {!hasStarted && !showContent && (
        <div className="pointer-events-none absolute inset-x-0 bottom-16 z-10 flex justify-center">
          <span className="rounded-full border border-[#9B72AA]/70 bg-[#6A4C7C]/90 px-8 py-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#FBF8FC] shadow-[0_12px_30px_rgba(106,76,124,0.28)] backdrop-blur-md transition duration-300">
            TAP TO OPEN
          </span>
        </div>
      )}

      {/* English Only Hero Content */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-10 pt-16"
          >
            {/* 1. "The Wedding of" */}
            <motion.p
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-sm italic tracking-[0.22em] text-[#6A4C7C] sm:text-base"
            >
              The Wedding of
            </motion.p>

            {/* 2. Monogram Initials "S & A" */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="my-4 flex items-center justify-center gap-2 sm:my-6"
            >
              <span className="font-display text-7xl font-light italic leading-none text-[#6A4C7C] drop-shadow-[0_6px_18px_rgba(155,114,170,0.28)] sm:text-8xl md:text-9xl">
                S
              </span>
              <span className="font-display -mx-1 text-3xl italic text-[#9B72AA] sm:text-4xl">
                &amp;
              </span>
              <span className="font-display text-7xl font-light italic leading-none text-[#6A4C7C] drop-shadow-[0_6px_18px_rgba(155,114,170,0.28)] sm:text-8xl md:text-9xl">
                A
              </span>
            </motion.div>

            {/* 3. Couple Names */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-base font-medium uppercase tracking-[0.28em] text-[#3A2B42] sm:text-xl sm:tracking-[0.34em]"
            >
              Shin Thant &amp; Aye Myat
            </motion.h1>

            {/* 4. Divider + Date */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.8, ease: "easeOut" }}
              className="mt-5 flex flex-col items-center sm:mt-6"
            >
              <div className="mb-3 flex items-center justify-center gap-3">
                <span className="h-[1px] w-10 bg-[#9B72AA]/55" />
                <Heart className="h-3.5 w-3.5 fill-[#9B72AA] text-[#9B72AA]" />
                <span className="h-[1px] w-10 bg-[#9B72AA]/55" />
              </div>

              <p className="font-serif text-sm font-medium tracking-[0.32em] text-[#6A4C7C] sm:text-base">
                07 . 12 . 2026
              </p>

              <p className="mt-4 max-w-xs text-[11px] leading-6 tracking-[0.1em] text-[#6E5A7A] sm:max-w-sm sm:text-xs">
                Request the pleasure of your company as we begin our forever
              </p>
            </motion.div>

            {/* 5. Countdown Timer */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.3, ease: "easeOut" }}
              className="mt-6 sm:mt-8"
            >
              <CountdownTimer date={weddingDate} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Indicator (အောက်သို့ scroll လုပ်ရမည့်ပုံစံ animation) */}
      {showContent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.8 }}
          onClick={(e) => {
            e.stopPropagation();
            document.getElementById("main-content")?.scrollIntoView({
              behavior: "smooth",
            });
          }}
          className="relative z-10 flex cursor-pointer flex-col items-center gap-1.5 pb-6"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#6A4C7C]">
            Scroll
          </span>

          {/* Mouse Wheel Animation */}
          <div className="flex h-7 w-4 items-start justify-center rounded-full border border-[#9B72AA]/80 bg-[#FBF8FC]/50 p-1">
            <motion.span
              animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1 rounded-full bg-[#6A4C7C]"
            />
          </div>

          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-4 w-4 text-[#9B72AA]" />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
