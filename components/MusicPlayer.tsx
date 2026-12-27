"use client";

import { useEffect, useRef, useState } from "react";
import { Guitar, MapPin } from "lucide-react";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/xASwtFoJ8qmdb3J59?g_st=iv";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showLabel, setShowLabel] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => {
      setIsPlaying(true);
      setTimeout(() => setShowLabel(false), 3000);
    };
    const handlePause = () => {
      setIsPlaying(false);
      setShowLabel(true);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().catch((err) => {
        console.error("Audio playback error:", err);
      });
    } else {
      audio.pause();
    }
  };

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5">
      <audio
        id="bg-audio"
        ref={audioRef}
        src="/music.mp3?v=thawn_cherry_v3"
        loop
        preload="auto"
        playsInline
      />

      {/* အပေါ်ဘက် Google Maps GPS ခလုတ် (Honey Natural Theme) */}
      <div className="rounded-full border border-[#C89B54]/60 bg-[#FFFDF9]/90 p-1.5 shadow-[0_8px_24px_rgba(140,98,57,0.18)] backdrop-blur-md">
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open venue location in Google Maps"
          title="မင်္ဂလာခန်းမ တည်နေရာကြည့်ရန်"
          className="pointer-events-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C89B54]/40 bg-[#8C6239] text-[#FAF6EF] shadow-sm transition hover:scale-105 hover:bg-[#3E3228] active:scale-95"
        >
          <MapPin size={18} />
        </a>
      </div>

      {/* အောက်ဘက် ဂစ်တာပုံ သီချင်းခလုတ် (Playing Indicator ပါဝင်) */}
      <div
        className={`flex items-center gap-2 rounded-full border p-1.5 shadow-[0_8px_24px_rgba(140,98,57,0.18)] backdrop-blur-md transition-all duration-300 ${
          isPlaying
            ? "border-[#C89B54] bg-[#FFFDF9]/95"
            : "border-[#C89B54]/60 bg-[#FFFDF9]/90"
        }`}
      >
        {/* သီချင်းဖွင့်ထားချိန် အတက်အကျ လှုပ်ရှားနေမယ့် Equalizer Bars လေး ၃ တိုင် */}
        {isPlaying && (
          <div className="flex items-end gap-[2px] pl-2 pr-0.5">
            <span
              className="h-3 w-[2.5px] animate-bounce rounded-full bg-[#C89B54]"
              style={{ animationDuration: "0.7s" }}
            />
            <span
              className="h-4 w-[2.5px] animate-bounce rounded-full bg-[#8C6239]"
              style={{ animationDuration: "0.5s", animationDelay: "0.15s" }}
            />
            <span
              className="h-2.5 w-[2.5px] animate-bounce rounded-full bg-[#C89B54]"
              style={{ animationDuration: "0.8s", animationDelay: "0.3s" }}
            />
          </div>
        )}

        {showLabel && (
          <span className="sr-only text-[11px] font-medium text-[#3E3228] sm:not-sr-only sm:pl-2 sm:pr-1">
            {isPlaying ? "မင်္ဂလာတေးသံ ဖွင့်ထားပါသည်" : "မင်္ဂလာတေးသံ နားဆင်ရန်"}
          </span>
        )}

        <div className="relative">
          {/* ဖွင့်ထားချိန် အပြင်ဘက် ပျံ့ထွက်နေမယ့် ရွှေရောင်လှိုင်းကွင်း */}
          {isPlaying && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-[#C89B54]/45"
              style={{ animationDuration: "1.8s" }}
            />
          )}

          <button
            type="button"
            onClick={toggleMusic}
            className={`pointer-events-auto relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border shadow-sm transition hover:scale-105 active:scale-95 ${
              isPlaying
                ? "border-[#C89B54] bg-[#3E3228] text-[#E5C27D]"
                : "border-[#C89B54]/40 bg-[#8C6239] text-[#FAF6EF] hover:bg-[#3E3228]"
            }`}
            aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
          >
            <Guitar
              size={18}
              className={isPlaying ? "animate-pulse" : ""}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
