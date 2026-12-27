"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Flower2,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";

const photos = [
  {
    src: "/gallery-1.jpg",
    titleMm: "သစ်ခွပန်းလို လှပသော အစပြုခြင်း",
    titleEn: "A Graceful Beginning",
    captionMm: "ဘဝခရီးလမ်းရဲ့ အနွေးထွေးဆုံး အစပြုရာ နေ့ရက်လေး",
    captionEn: "The warmest start to our forever journey",
  },
  {
    src: "/gallery-2.jpg",
    titleMm: "လက်တွဲမဖြုတ်မယ့် နေ့ရက်များ",
    titleEn: "Hand in Hand",
    captionMm: "ဘယ်အချိန်မဆို အတူတူ ရင်ဆိုင်ကျော်ဖြတ်မယ့် ကတိ",
    captionEn: "Walking through every season side by side",
  },
  {
    src: "/gallery-3.jpg",
    titleMm: "အပြုံးတို့၏ နွေးထွေးမှု",
    titleEn: "Warmth in Your Smile",
    captionMm: "မင်းရဲ့ အပြုံးတစ်ပွင့်က ကိုယ့်ရဲ့ အလှဆုံး ကမ္ဘာလေးပါ",
    captionEn: "Your smile is my favorite place to rest",
  },
  {
    src: "/gallery-4.jpg",
    titleMm: "နှလုံးသားချင်း နားလည်မှု",
    titleEn: "Quiet Understanding",
    captionMm: "စကားလုံးမလိုဘဲ ရင်ခုန်သံချင်း နားလည်နိုင်ခဲ့ကြတယ်",
    captionEn: "A quiet love that speaks straight to the heart",
  },
  {
    src: "/gallery-5.jpg",
    titleMm: "နေဝင်ချိန် အမှတ်တရ",
    titleEn: "Softly Lit Memories",
    captionMm: "နေရောင်ခြည်လို နွေးထွေးပြီး တောက်ပနေတဲ့ အချစ်",
    captionEn: "Every memory with you glows with gentle grace",
  },
  {
    src: "/gallery-6.jpg",
    titleMm: "အတူတူ မက်ခဲ့တဲ့ အိပ်မက်",
    titleEn: "Our Shared Dream",
    captionMm: "နှစ်ဦးသား အတူတူ ပုံဖော်ထုဆစ်မယ့် အနာဂတ်",
    captionEn: "Turning our simplest dreams into our home",
  },
  {
    src: "/gallery-7.jpg",
    titleMm: "ရယ်မောသံတွေ ပြည့်တဲ့နေ့",
    titleEn: "Endless Laughter",
    captionMm: "ရိုးရှင်းပေမယ့် ပျော်ရွှင်မှုတွေ ပြည့်နှက်နေတဲ့ အခိုက်အတန့်",
    captionEn: "Finding pure joy in the smallest moments together",
  },
  {
    src: "/gallery-8.jpg",
    titleMm: "ယုံကြည်မှုနဲ့ မေတ္တာ",
    titleEn: "Safe in Your Arms",
    captionMm: "အမြဲတမ်း အနားမှာ ရှိနေပေးမယ့် အကောင်းဆုံး လက်တွဲဖော်",
    captionEn: "Always grateful to have you as my anchor",
  },
  {
    src: "/gallery-9.jpg",
    titleMm: "မင်္ဂလာနေ့ရက်ဆီသို့",
    titleEn: "Almost Forever",
    captionMm: "အလှပဆုံး မင်္ဂလာနေ့ရက်လေးကို ရင်ခုန်စွာ စောင့်မျှော်ရင်း",
    captionEn: "Counting down the moments until we say I do",
  },
  {
    src: "/gallery-10.jpg",
    titleMm: "ဒီနေ့မှစ၍ ထာဝရ",
    titleEn: "Today & Always",
    captionMm: "အချိန်တွေ ဘယ်လိုပြောင်းလဲလဲ မပြောင်းလဲမယ့် တို့နှစ်ဦး",
    captionEn: "From this day forward, my heart is yours",
  },
];

// စာမျက်နှာ ၂ ခုစီ တွဲထားတဲ့ Spreads
const spreads = Array.from({ length: Math.ceil(photos.length / 2) }, (_, i) => ({
  leftIndex: i * 2,
  rightIndex: i * 2 + 1,
}));

// page = 0 (အရှေ့ဖုံးပိတ်), 1..spreads.length (အတွင်းစာမျက်နှာ), spreads.length + 1 (အနောက်ဖုံးပိတ်)
const TOTAL_PAGES = spreads.length + 2;

export default function Gallery() {
  const { lang } = useLanguage();
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const minSwipeDistance = 40;

  const isFrontCover = page === 0;
  const isBackCover = page === TOTAL_PAGES - 1;
  const currentSpread = !isFrontCover && !isBackCover ? spreads[page - 1] : null;
  const leftPhoto = currentSpread ? photos[currentSpread.leftIndex] : null;
  const rightPhoto = currentSpread ? photos[currentSpread.rightIndex] : null;

  const goPrev = () => {
    setDirection(-1);
    setPage((prev) => (prev === 0 ? 0 : prev - 1));
  };

  const goNext = () => {
    setDirection(1);
    setPage((prev) => (prev === TOTAL_PAGES - 1 ? TOTAL_PAGES - 1 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;

    if (distance > minSwipeDistance && page < TOTAL_PAGES - 1) {
      goNext();
    } else if (distance < -minSwipeDistance && page > 0) {
      goPrev();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const closeLightbox = () => setSelectedIndex(null);

  const showPrevPhoto = () =>
    setSelectedIndex((prev) =>
      prev === null ? null : prev === 0 ? photos.length - 1 : prev - 1
    );

  const showNextPhoto = () =>
    setSelectedIndex((prev) =>
      prev === null ? null : prev === photos.length - 1 ? 0 : prev + 1
    );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIndex !== null) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") showPrevPhoto();
        if (e.key === "ArrowRight") showNextPhoto();
      } else {
        if (e.key === "ArrowLeft") goPrev();
        if (e.key === "ArrowRight") goNext();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, page]);

  const coverVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? 48 : -48,
      scale: 0.98,
    }),
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir > 0 ? -48 : 48,
      scale: 0.98,
    }),
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-gradient-to-b from-[#FBF8FC] via-[#F5EEF8] to-[#EFE5F5] px-3 py-20 sm:px-6 sm:py-28"
    >
      {/* Subtle Orchid Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9B72AA]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center sm:mb-14"
        >
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6A4C7C]">
            <Sparkles className="h-3.5 w-3.5 text-[#9B72AA]" />
            <span>PRE-WEDDING PHOTO BOOK</span>
          </p>
          <h2 className="font-display mt-3 text-3xl font-light leading-[1.45] tracking-wide text-[#3A2B42] sm:text-5xl sm:leading-[1.4]">
            {lang === "mm" ? "မင်္ဂလာအကြို အမှတ်တရ စာအုပ်" : "Our Photo Album"}
          </h2>
          <p className="mt-4 text-xs tracking-wide text-[#6E5A7A] sm:mt-5 sm:text-sm">
            {lang === "mm"
              ? "ဘေးတိုက်ပွတ်၍ စာအုပ်ဖွင့်/လှန်ကြည့်နိုင်ပါသည်"
              : "Swipe to open and flip through the album"}
          </p>
          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-[#9B72AA]/50" />
            <Flower2 className="h-3.5 w-3.5 text-[#9B72AA]" />
            <span className="h-[1px] w-12 bg-[#9B72AA]/50" />
          </div>
        </motion.div>

        {/* Book Stage (Swipe Supported) */}
        <div
          className="relative mx-auto touch-pan-y select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence mode="wait" custom={direction}>
            {isFrontCover ? (
              /* ================= အရှေ့ဖုံး ပိတ်ထားသည့်ပုံစံ (Orchid Front Cover) ================= */
              <motion.div
                key="front-cover"
                custom={direction}
                variants={coverVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                onClick={goNext}
                className="mx-auto aspect-[3/4] w-full max-w-[300px] cursor-pointer rounded-l-md rounded-r-2xl border border-[#9B72AA]/50 bg-gradient-to-br from-[#FBF8FC] via-[#EDE1F3] to-[#DECBE8] p-5 shadow-[12px_20px_45px_rgba(106,76,124,0.22),-4px_0_12px_rgba(106,76,124,0.12)] sm:max-w-[350px] sm:p-6"
              >
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#6A4C7C]/30 bg-white/55 px-5 text-center backdrop-blur-sm">
                  <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#9B72AA]/30" />
                  <Flower2 className="pointer-events-none absolute -right-2 -top-2 h-14 w-14 rotate-12 text-[#9B72AA]/20" />
                  <Flower2 className="pointer-events-none absolute -bottom-2 -left-2 h-14 w-14 -rotate-12 text-[#6A4C7C]/15" />

                  <Flower2 className="h-4 w-4 text-[#9B72AA]" />
                  <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#6A4C7C]">
                    Pre-Wedding Album
                  </p>

                  <div className="font-display my-5 text-4xl font-light tracking-[0.16em] text-[#3A2B42] sm:text-5xl">
                    S{" "}
                    <span className="text-2xl italic text-[#9B72AA]">&amp;</span>{" "}
                    A
                  </div>

                  <p className="font-display text-lg font-medium tracking-wide text-[#3A2B42] sm:text-xl">
                    {lang === "mm"
                      ? "ရှင်းသန့် နှင့် အေးမြတ်"
                      : "Shin Thant & Aye Myat"}
                  </p>
                  <p className="mt-2 text-[11px] tracking-[0.22em] text-[#6A4C7C]">
                    07 . 12 . 2026
                  </p>

                  <span className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-[#6A4C7C]/40 bg-[#6A4C7C] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FBF8FC] shadow-sm transition hover:bg-[#3A2B42]">
                    <span>{lang === "mm" ? "စာအုပ်ဖွင့်ရန်" : "Open Album"}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.div>
            ) : isBackCover ? (
              /* ================= အနောက်ဖုံး ပိတ်ထားသည့်ပုံစံ (Orchid Back Cover) ================= */
              <motion.div
                key="back-cover"
                custom={direction}
                variants={coverVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => {
                  setDirection(-1);
                  setPage(0);
                }}
                className="mx-auto aspect-[3/4] w-full max-w-[300px] cursor-pointer rounded-l-2xl rounded-r-md border border-[#9B72AA]/50 bg-gradient-to-bl from-[#FBF8FC] via-[#EDE1F3] to-[#DECBE8] p-5 shadow-[-12px_20px_45px_rgba(106,76,124,0.22),4px_0_12px_rgba(106,76,124,0.12)] sm:max-w-[350px] sm:p-6"
              >
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#6A4C7C]/30 bg-white/55 px-5 text-center backdrop-blur-sm">
                  <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#9B72AA]/30" />
                  <Flower2 className="pointer-events-none absolute -left-2 -top-2 h-14 w-14 -rotate-12 text-[#9B72AA]/20" />
                  <Flower2 className="pointer-events-none absolute -bottom-2 -right-2 h-14 w-14 rotate-12 text-[#6A4C7C]/15" />

                  <Flower2 className="h-5 w-5 text-[#9B72AA]" />
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6A4C7C]">
                    The End
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-medium tracking-wide text-[#3A2B42] sm:text-3xl">
                    {lang === "mm" ? "ကျေးဇူးတင်ပါသည်" : "Thank You"}
                  </h3>
                  <p className="mt-2.5 max-w-[210px] text-[11px] leading-relaxed text-[#6E5A7A] sm:text-xs">
                    {lang === "mm"
                      ? "အမှတ်တရ စာအုပ်လေးကို ကြည့်ရှုပေးတဲ့အတွက် ကျေးဇူးအထူးတင်ရှိပါသည်။"
                      : "Thank you for being part of our love story and memories."}
                  </p>

                  <span className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-[#9B72AA]/55 bg-white px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3A2B42] shadow-sm transition hover:bg-[#F5EEF8]">
                    <ChevronLeft className="h-3.5 w-3.5 text-[#6A4C7C]" />
                    <span>
                      {lang === "mm" ? "အစမှ ပြန်ကြည့်ရန်" : "Read Again"}
                    </span>
                  </span>
                </div>
              </motion.div>
            ) : (
              /* ================= ဖွင့်ထားသည့် ၂ မျက်နှာ (Real Page-Flip Spread) ================= */
              <motion.div
                key="book-open"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="mx-auto max-w-3xl rounded-xl border border-[#9B72AA]/40 bg-[#E7DCF0] p-1.5 shadow-[0_24px_60px_rgba(106,76,124,0.2)] sm:rounded-2xl sm:p-2.5"
              >
                <div className="relative overflow-hidden rounded-lg border border-[#9B72AA]/30 bg-white">
                  {/* Center Book Spine Shadow (စာအုပ်အလယ်ခေါက်) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#3A2B42]/16 to-transparent sm:w-12"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-[1px] -translate-x-1/2 bg-[#6A4C7C]/35"
                  />

                  <div className="grid grid-cols-2 [perspective:1400px]">
                    {/* Left Page */}
                    <AnimatePresence mode="wait" custom={direction}>
                      {leftPhoto && currentSpread && (
                        <motion.div
                          key={`left-${page}`}
                          custom={direction}
                          initial={{
                            opacity: 0.4,
                            rotateY: direction < 0 ? 55 : -18,
                          }}
                          animate={{ opacity: 1, rotateY: 0 }}
                          exit={{
                            opacity: 0.2,
                            rotateY: direction < 0 ? 60 : -12,
                          }}
                          transition={{
                            duration: 0.45,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ transformOrigin: "right center" }}
                          onClick={() =>
                            setSelectedIndex(currentSpread.leftIndex)
                          }
                          className="group relative flex cursor-pointer flex-col justify-between bg-gradient-to-r from-[#FBF8FC] to-white p-3 text-center sm:p-6"
                        >
                          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md border border-[#9B72AA]/30 bg-[#F5EEF8] p-1 shadow-sm sm:p-1.5">
                            <img
                              src={leftPhoto.src}
                              alt={
                                lang === "mm"
                                  ? leftPhoto.titleMm
                                  : leftPhoto.titleEn
                              }
                              draggable={false}
                              className="h-full w-full rounded-sm object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#3A2B42]/70 text-[#FBF8FC] opacity-0 transition group-hover:opacity-100 sm:h-7 sm:w-7">
                              <ZoomIn className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            </div>
                          </div>

                          <div className="mt-2.5 sm:mt-4">
                            <h3 className="font-display text-[11px] font-semibold tracking-wide text-[#3A2B42] sm:text-base">
                              {lang === "mm"
                                ? leftPhoto.titleMm
                                : leftPhoto.titleEn}
                            </h3>
                            <p className="mt-0.5 line-clamp-2 text-[9px] leading-relaxed text-[#6E5A7A] sm:text-xs">
                              {lang === "mm"
                                ? leftPhoto.captionMm
                                : leftPhoto.captionEn}
                            </p>
                            <p className="mt-1.5 text-[9px] font-medium tracking-[0.22em] text-[#6A4C7C]/75 sm:mt-2 sm:text-[10px]">
                              {String(currentSpread.leftIndex + 1).padStart(
                                2,
                                "0"
                              )}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Right Page */}
                    <AnimatePresence mode="wait" custom={direction}>
                      {rightPhoto && currentSpread && (
                        <motion.div
                          key={`right-${page}`}
                          custom={direction}
                          initial={{
                            opacity: 0.4,
                            rotateY: direction > 0 ? -55 : 18,
                          }}
                          animate={{ opacity: 1, rotateY: 0 }}
                          exit={{
                            opacity: 0.2,
                            rotateY: direction > 0 ? -60 : 12,
                          }}
                          transition={{
                            duration: 0.45,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{ transformOrigin: "left center" }}
                          onClick={() =>
                            setSelectedIndex(currentSpread.rightIndex)
                          }
                          className="group relative flex cursor-pointer flex-col justify-between bg-gradient-to-l from-[#FBF8FC] to-white p-3 text-center sm:p-6"
                        >
                          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md border border-[#9B72AA]/30 bg-[#F5EEF8] p-1 shadow-sm sm:p-1.5">
                            <img
                              src={rightPhoto.src}
                              alt={
                                lang === "mm"
                                  ? rightPhoto.titleMm
                                  : rightPhoto.titleEn
                              }
                              draggable={false}
                              className="h-full w-full rounded-sm object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#3A2B42]/70 text-[#FBF8FC] opacity-0 transition group-hover:opacity-100 sm:h-7 sm:w-7">
                              <ZoomIn className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            </div>
                          </div>

                          <div className="mt-2.5 sm:mt-4">
                            <h3 className="font-display text-[11px] font-semibold tracking-wide text-[#3A2B42] sm:text-base">
                              {lang === "mm"
                                ? rightPhoto.titleMm
                                : rightPhoto.titleEn}
                            </h3>
                            <p className="mt-0.5 line-clamp-2 text-[9px] leading-relaxed text-[#6E5A7A] sm:text-xs">
                              {lang === "mm"
                                ? rightPhoto.captionMm
                                : rightPhoto.captionEn}
                            </p>
                            <p className="mt-1.5 text-[9px] font-medium tracking-[0.22em] text-[#6A4C7C]/75 sm:mt-2 sm:text-[10px]">
                              {String(currentSpread.rightIndex + 1).padStart(
                                2,
                                "0"
                              )}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Page Flip Controls */}
          <div className="mt-7 flex items-center justify-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={goPrev}
              disabled={isFrontCover}
              aria-label="Previous page"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#9B72AA]/55 bg-white px-4 py-2 text-[11px] font-medium text-[#3A2B42] shadow-sm transition hover:border-[#6A4C7C] hover:bg-[#F5EEF8] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4 text-[#6A4C7C]" />
              <span>{lang === "mm" ? "ရှေ့သို့" : "Prev"}</span>
            </button>

            <span className="text-xs font-medium tracking-[0.18em] text-[#6A4C7C]">
              {isFrontCover
                ? lang === "mm"
                  ? "အရှေ့ဖုံး"
                  : "Cover"
                : isBackCover
                ? lang === "mm"
                  ? "အနောက်ဖုံး"
                  : "Back"
                : `${page} / ${spreads.length}`}
            </span>

            <button
              type="button"
              onClick={goNext}
              disabled={isBackCover}
              aria-label="Next page"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#9B72AA]/55 bg-white px-4 py-2 text-[11px] font-medium text-[#3A2B42] shadow-sm transition hover:border-[#6A4C7C] hover:bg-[#F5EEF8] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>{lang === "mm" ? "နောက်သို့" : "Next"}</span>
              <ChevronRight className="h-4 w-4 text-[#6A4C7C]" />
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Orchid Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#23182A]/92 p-4 backdrop-blur-md"
            onClick={closeLightbox}
          >
            <div
              className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 text-[#FBF8FC]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="rounded-full border border-[#9B72AA]/45 bg-[#3A2B42]/80 px-3.5 py-1 text-xs font-medium tracking-widest text-[#FBF8FC]">
                {selectedIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#9B72AA]/45 bg-[#3A2B42]/80 text-[#FBF8FC] transition hover:border-[#FBF8FC] hover:bg-[#6A4C7C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className="relative flex w-full max-w-4xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrevPhoto}
                aria-label="Previous photo"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#9B72AA]/50 bg-[#3A2B42]/80 text-[#FBF8FC] backdrop-blur-sm transition hover:border-[#FBF8FC] hover:bg-[#6A4C7C] sm:-left-14"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <div className="flex flex-col items-center">
                <motion.img
                  key={selectedIndex}
                  src={photos[selectedIndex].src}
                  alt={
                    lang === "mm"
                      ? photos[selectedIndex].titleMm
                      : photos[selectedIndex].titleEn
                  }
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="max-h-[70vh] w-auto rounded-xl border border-[#9B72AA]/45 object-contain shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                />
                <p className="font-display mt-4 text-lg tracking-wide text-[#FBF8FC]">
                  {lang === "mm"
                    ? photos[selectedIndex].titleMm
                    : photos[selectedIndex].titleEn}
                </p>
                <p className="mt-0.5 text-xs text-[#DFCBEB]">
                  {lang === "mm"
                    ? photos[selectedIndex].captionMm
                    : photos[selectedIndex].captionEn}
                </p>
              </div>

              <button
                type="button"
                onClick={showNextPhoto}
                aria-label="Next photo"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#9B72AA]/50 bg-[#3A2B42]/80 text-[#FBF8FC] backdrop-blur-sm transition hover:border-[#FBF8FC] hover:bg-[#6A4C7C] sm:-right-14"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
