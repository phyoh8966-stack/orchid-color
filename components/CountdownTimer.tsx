"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(target: string): CountdownParts {
  const difference = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
  };
}

export default function CountdownTimer({ date }: { date: string }) {
  const [timeLeft, setTimeLeft] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft(date));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [date]);

  const units: {
    label: string;
    value: number;
    desktopPos: string;
    mobilePos: string;
  }[] = [
    {
      label: "Days",
      value: timeLeft?.days ?? 0,
      desktopPos: "left-[33.1%] top-[53.5%]",
      mobilePos: "left-[20.8%] top-[44.5%]",
    },
    {
      label: "Hours",
      value: timeLeft?.hours ?? 0,
      desktopPos: "left-[44.1%] top-[56.8%]",
      mobilePos: "left-[39.6%] top-[46.0%]",
    },
    {
      label: "Minutes",
      value: timeLeft?.minutes ?? 0,
      desktopPos: "left-[55.9%] top-[55.0%]",
      mobilePos: "left-[60.2%] top-[45.2%]",
    },
    {
      label: "Seconds",
      value: timeLeft?.seconds ?? 0,
      desktopPos: "left-[66.6%] top-[57.5%]",
      mobilePos: "left-[79.2%] top-[46.5%]",
    },
  ];

  return (
    <div
      aria-label="Countdown to the wedding"
      className="relative mx-auto w-full max-w-[1200px] overflow-hidden rounded-2xl bg-[#FBF8FC] shadow-[0_14px_38px_rgba(106,76,124,0.12)]"
    >
      {/* Mobile Background (9:16) */}
      <div className="relative aspect-[9/16] w-full md:hidden">
        <img
          src="/countdown-bg-mobile.jpg"
          alt="Wedding countdown background"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {units.map(({ label, value, mobilePos }) => (
          <div
            key={label}
            className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 text-center ${mobilePos}`}
          >
            <motion.div
              key={value}
              initial={{ y: 4, opacity: 0.4 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="font-display text-2xl font-light leading-none tabular-nums text-[#3A2B42]"
            >
              {String(value).padStart(2, "0")}
            </motion.div>
            <div className="mt-1 font-serif text-[10px] italic tracking-wide text-[#6A4C7C]">
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop Background (16:9) */}
      <div className="relative hidden aspect-[16/9] w-full md:block">
        <img
          src="/countdown-bg.jpg"
          alt="Wedding countdown background"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {units.map(({ label, value, desktopPos }) => (
          <div
            key={label}
            className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 text-center ${desktopPos}`}
          >
            <motion.div
              key={value}
              initial={{ y: 5, opacity: 0.4 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="font-display text-3xl font-light leading-none tabular-nums text-[#3A2B42] lg:text-4xl"
            >
              {String(value).padStart(2, "0")}
            </motion.div>
            <div className="mt-1.5 font-serif text-xs italic tracking-wider text-[#6A4C7C] lg:text-sm">
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
