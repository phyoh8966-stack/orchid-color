"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/components/Hero";
import CountdownTimer from "@/components/CountdownTimer";
import InvitationCard from "@/components/InvitationCard";
import LoveStory from "@/components/LoveStory";
import Venue from "@/components/Venue";
import WeddingGift from "@/components/WeddingGift";
import Gallery from "@/components/Gallery";
import LoveNote from "@/components/LoveNote";
import BlessingMessage from "@/components/BlessingMessage";
import MusicPlayer from "@/components/MusicPlayer";
import RSVP from "@/components/RSVP";
import { Phone } from "lucide-react";
import ContactUs from "@/components/ContactUs";
import GoldParticles from "@/components/GoldParticles";
import {
  LanguageProvider,
  LanguageToggleButton,
} from "@/components/LanguageContext";

const WEDDING_DATE = "2026-12-07T09:00:00+06:30";

function WeddingContent() {
  const [isOpen, setIsOpen] = useState(false);
  const [showControls, setShowControls] = useState(false);

  const startBackgroundMusic = () => {
    const audio = (document.getElementById("bg-audio") ||
      document.querySelector("audio")) as HTMLAudioElement | null;
    if (audio) {
      if (audio.currentTime < 10) {
        audio.currentTime = 10;
      }
      audio.play().catch((err) => {
        console.log("Audio play error:", err);
      });
    }
  };

  const handleOpenInvitation = () => {
    setIsOpen(true);
    startBackgroundMusic();

    setTimeout(() => {
      document.getElementById("main-content")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 150);
  };

  return (
    <main className="min-h-screen bg-[#FBF8FC] text-[#3A2B42] transition-colors duration-500 selection:bg-[#9B72AA]/30 selection:text-[#3A2B42]">
      {/* Video ပြီးလို့ စာပေါ်လာမှ ဘေးကဟာတွေ ပေါ်မယ် */}
      {showControls && (
        <>
          <GoldParticles />
          <LanguageToggleButton />
        </>
      )}

      {/* MusicPlayer (audio element ရှိနေအောင် hidden နဲ့ ဖွက်ထားမယ်၊ showControls မှ ပြမယ်) */}
      <div className={showControls ? "block" : "hidden"}>
        <MusicPlayer />
      </div>

      {/* MAIN CONTENT */}
      <Hero
        onOpenInvitation={handleOpenInvitation}
        isOpen={isOpen}
        onStartMusic={startBackgroundMusic}
        onVideoEnded={() => {
          setShowControls(true);
          setIsOpen(true);
        }}
      />

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="main-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Hero နဲ့ InvitationCard ကြား Countdown Timer Section (Orchid Theme) */}
            <section className="relative flex flex-col items-center justify-center border-y border-[#9B72AA]/20 bg-[#F5EEF8]/70 px-5 py-12 text-center sm:py-16">
              <p className="font-serif text-[10px] font-semibold uppercase tracking-[0.3em] text-[#6A4C7C] sm:text-xs">
                Counting Down to Our Forever
              </p>
              <div className="mx-auto mb-6 mt-2.5 h-[1px] w-14 bg-[#9B72AA]/45" />
              <CountdownTimer date={WEDDING_DATE} />
            </section>

            <InvitationCard />
            <LoveStory />
            <Venue />
            <WeddingGift />
            <Gallery />
            <RSVP />
            <BlessingMessage />
            <ContactUs />
            <LoveNote />

            <footer className="border-t border-[#9B72AA]/25 bg-[#F5EEF8] py-12 text-center">
              <p className="font-serif text-sm italic tracking-widest text-[#6A4C7C]">
                Design By{" "}
                <span className="font-semibold not-italic text-[#3A2B42]">
                  Surprise Handmade
                </span>
              </p>
              <div className="mt-2.5">
                <a
                  href="tel:09970360380"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6A4C7C] transition-colors duration-200 hover:text-[#3A2B42]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#9B72AA]" />
                  <span>09-970360380</span>
                </a>
              </div>
              <div className="mx-auto mt-4 h-0.5 w-8 rounded-full bg-[#9B72AA]/50" />
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function WeddingPage() {
  return (
    <LanguageProvider>
      <WeddingContent />
    </LanguageProvider>
  );
}
