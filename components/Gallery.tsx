"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import { useLanguage } from "./LanguageContext";

const photos = [
  {
    src: "/gallery-1.jpg",
    titleMm: "ပျားရည်ရောင် အစပြုခြင်း",
    titleEn: "A Golden Beginning",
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
    titleEn: "Sunlit Memories",
    captionMm: "နေရောင်ခြည်လို နွေးထွေးပြီး တောက်ပနေတဲ့ အချစ်",
    captionEn: "Every memory with you glows softly like golden hour",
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

  // အပြင်မှာ စာအုပ်လှန်သလိုမျိုး Animation (spine မဏ္ဍိုင်ထားပြီး လှန်)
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
      className="relative overflow-hidden bg-[#FAF6EF] px-3 py-20 sm:px-6 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center sm:mb-14"
        >
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8C6239]">
            <Sparkles className="h-3.5 w-3.5 text-[#C89B54]" />
            <span>PRE-WEDDING PHOTO BOOK</span>
          </p>
          <h2 className="font-display mt-2.5 text-3xl font-light tracking-wide text-[#3E3228] sm:text-5xl">
            {lang === "mm" ? "မင်္ဂလာအကြို အမှတ်တရ စာအုပ်" : "Our Photo Album"}
          </h2>
          <p className="mt-2 text-xs tracking-wide text-[#8C6239]/80 sm:text-sm">
            {lang === "mm"
              ? "ဘေးတိုက်ပွတ်၍ စာအုပ်ဖွင့်/လှန်ကြည့်နိုင်ပါသည်"
              : "Swipe to open and flip through the album"}
          </p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-[#C89B54]/50" />
            <span className="text-[10px] text-[#C89B54]">◆</span>
            <span className="h-[1px] w-12 bg-[#C89B54]/50" />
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
              /* ================= အရှေ့ဖုံး ပိတ်ထားသည့်ပုံစံ (Front Cover) ================= */
              <motion.div
                key="front-cover"
                custom={direction}
                variants={coverVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                onClick={goNext}
                className="mx-auto aspect-[3/4] w-full max-w-[300px] cursor-pointer rounded-r-2xl rounded-l-md border border-[#C89B54]/60 bg-gradient-to-br from-[#F3ECE1] via-[#E8DEC9] to-[#D9C9AE] p-5 shadow-[12px_20px_45px_rgba(62,50,40,0.22),-4px_0_12px_rgba(62,50,40,0.12)] sm:max-w-[350px] sm:p-6"
              >
                <div className="relative flex h-full w-full flex-col items-center justify-center rounded-xl border border-[#8C6239]/35 bg-[#FAF6EF]/45 px-5 text-center">
                  <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#C89B54]/30" />

                  <span className="text-xs tracking-[0.25em] text-[#8C6239]">
                    ❦
                  </span>
                  <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#8C6239]">
                    Pre-Wedding Album
                  </p>

                  <div className="font-display my-5 text-4xl font-light tracking-[0.16em] text-[#3E3228] sm:text-5xl">
                    S{" "}
                    <span className="text-2xl italic text-[#C89B54]">&amp;</span>{" "}
                    A
                  </div>

                  <p className="font-display text-lg font-medium tracking-wide text-[#3E3228] sm:text-xl">
                    {lang === "mm"
                      ? "ရှင်းသန့် နှင့် အေးမြတ်"
                      : "Shin Thant & Aye Myat"}
                  </p>
                  <p className="mt-1.5 text-[11px] tracking-[0.22em] text-[#8C6239]">
                    07 . 12 . 2026
                  </p>

                  <span className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-[#8C6239]/45 bg-[#8C6239] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FAF6EF] shadow-sm transition hover:bg-[#3E3228]">
                    <span>{lang === "mm" ? "စာအုပ်ဖွင့်ရန်" : "Open Album"}</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.div>
            ) : isBackCover ? (
              /* ================= အနောက်ဖုံး ပိတ်ထားသည့်ပုံစံ (Back Cover) ================= */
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
                className="mx-auto aspect-[3/4] w-full max-w-[300px] cursor-pointer rounded-l-2xl rounded-r-md border border-[#C89B54]/60 bg-gradient-to-bl from-[#F3ECE1] via-[#E8DEC9] to-[#D9C9AE] p-5 shadow-[-12px_20px_45px_rgba(62,50,40,0.22),4px_0_12px_rgba(62,50,40,0.12)] sm:max-w-[350px] sm:p-6"
              >
                <div className="relative flex h-full w-full flex-col items-center justify-center rounded-xl border border-[#8C6239]/35 bg-[#FAF6EF]/45 px-5 text-center">
                  <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#C89B54]/30" />

                  <Heart className="h-5 w-5 fill-[#C89B54]/80 text-[#C89B54]" />
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8C6239]">
                    The End
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-medium tracking-wide text-[#3E3228] sm:text-3xl">
                    {lang === "mm" ? "ကျေးဇူးတင်ပါသည်" : "Thank You"}
                  </h3>
                  <p className="mt-2.5 max-w-[210px] text-[11px] leading-relaxed text-[#5A493A] sm:text-xs">
                    {lang === "mm"
                      ? "အမှတ်တရ စာအုပ်လေးကို ကြည့်ရှုပေးတဲ့အတွက် ကျေးဇူးအထူးတင်ရှိပါသည်။"
                      : "Thank you for being part of our love story and memories."}
                  </p>

                  <span className="mt-8 inline-flex items-center gap-1.5 rounded-full border border-[#C89B54]/65 bg-[#FFFDF9] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3E3228] shadow-sm transition hover:bg-[#F3ECE1]">
                    <ChevronLeft className="h-3.5 w-3.5 text-[#8C6239]" />
                    <span>
                      {lang === "mm" ? "အစမှ ပြန်ကြည့်ရန်" : "Read Again"}
                    </span>
                  </span>
                </div>
              </motion.div>
            ) : (
              /* ================= ဖွင့်ထားသည့် ၂ မျက်နှာ (Real Page-Flip Spread) ================= */
              <motion.div
                key={`book-open`}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="mx-auto max-w-3xl rounded-xl border border-[#C89B54]/45 bg-[#EAE0D0] p-1.5 shadow-[0_24px_60px_rgba(62,50,40,0.18)] sm:rounded-2xl sm:p-2.5"
              >
                <div className="relative overflow-hidden rounded-lg border border-[#C89B54]/30 bg-[#FFFDF9]">
                  {/* Center Book Spine Shadow (စာအုပ်အလယ်ခေါက်) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#3E3228]/16 to-transparent sm:w-12"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-[1px] -translate-x-1/2 bg-[#8C6239]/35"
                  />

                  <div className="grid grid-cols-2 [perspective:1400px]">
                    {/* Left Page (အလယ်ခေါက် origin-right ကနေ လှန်ကျလာမယ်) */}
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
                          className="group relative flex cursor-pointer flex-col justify-between bg-gradient-to-r from-[#FAF6EF] to-[#FFFDF9] p-3 text-center sm:p-6"
                        >
                          <div className="relative aspect-[3/4] w-full overflow-hidden rounded border border-[#C89B54]/30 bg-[#F3ECE1] p-1 shadow-sm sm:p-1.5">
                            <img
                              src={leftPhoto.src}
                              alt={
                                lang === "mm"
                                  ? leftPhoto.titleMm
                                  : leftPhoto.titleEn
                              }
                              draggable={false}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#3E3228]/65 text-[#FAF6EF] opacity-0 transition group-hover:opacity-100 sm:h-7 sm:w-7">
                              <ZoomIn className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            </div>
                          </div>

                          <div className="mt-2.5 sm:mt-4">
                            <h3 className="font-display text-[11px] font-semibold tracking-wide text-[#3E3228] sm:text-base">
                              {lang === "mm"
                                ? leftPhoto.titleMm
                                : leftPhoto.titleEn}
                            </h3>
                            <p className="mt-0.5 line-clamp-2 text-[9px] leading-relaxed text-[#5A493A] sm:text-xs">
                              {lang === "mm"
                                ? leftPhoto.captionMm
                                : leftPhoto.captionEn}
                            </p>
                            <p className="mt-1.5 text-[9px] font-medium tracking-[0.22em] text-[#8C6239]/75 sm:mt-2 sm:text-[10px]">
                              {String(currentSpread.leftIndex + 1).padStart(
                                2,
                                "0"
                              )}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Right Page (အလယ်ခေါက် origin-left ကနေ ဘယ်ဘက်သို့ လှန်တက်သွားမယ်) */}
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
                          className="group relative flex cursor-pointer flex-col justify-between bg-gradient-to-l from-[#FAF6EF] to-[#FFFDF9] p-3 text-center sm:p-6"
                        >
                          <div className="relative aspect-[3/4] w-full overflow-hidden rounded border border-[#C89B54]/30 bg-[#F3ECE1] p-1 shadow-sm sm:p-1.5">
                            <img
                              src={rightPhoto.src}
                              alt={
                                lang === "mm"
                                  ? rightPhoto.titleMm
                                  : rightPhoto.titleEn
                              }
                              draggable={false}
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#3E3228]/65 text-[#FAF6EF] opacity-0 transition group-hover:opacity-100 sm:h-7 sm:w-7">
                              <ZoomIn className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                            </div>
                          </div>

                          <div className="mt-2.5 sm:mt-4">
                            <h3 className="font-display text-[11px] font-semibold tracking-wide text-[#3E3228] sm:text-base">
                              {lang === "mm"
                                ? rightPhoto.titleMm
                                : rightPhoto.titleEn}
                            </h3>
                            <p className="mt-0.5 line-clamp-2 text-[9px] leading-relaxed text-[#5A493A] sm:text-xs">
                              {lang === "mm"
                                ? rightPhoto.captionMm
                                : rightPhoto.captionEn}
                            </p>
                            <p className="mt-1.5 text-[9px] font-medium tracking-[0.22em] text-[#8C6239]/75 sm:mt-2 sm:text-[10px]">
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
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B54]/60 bg-[#FFFDF9] px-4 py-2 text-[11px] font-medium text-[#3E3228] shadow-sm transition hover:border-[#8C6239] hover:bg-[#F3ECE1] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4 text-[#8C6239]" />
              <span>{lang === "mm" ? "ရှေ့သို့" : "Prev"}</span>
            </button>

            <span className="text-xs font-medium tracking-[0.18em] text-[#8C6239]">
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
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C89B54]/60 bg-[#FFFDF9] px-4 py-2 text-[11px] font-medium text-[#3E3228] shadow-sm transition hover:border-[#8C6239] hover:bg-[#F3ECE1] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>{lang === "mm" ? "နောက်သို့" : "Next"}</span>
              <ChevronRight className="h-4 w-4 text-[#8C6239]" />
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Honey Natural Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#2A2018]/92 p-4 backdrop-blur-md"
            onClick={closeLightbox}
          >
            <div
              className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 text-[#FAF6EF]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="rounded-full border border-[#C89B54]/45 bg-[#3E3228]/80 px-3.5 py-1 text-xs font-medium tracking-widest text-[#FAF6EF]">
                {selectedIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C89B54]/45 bg-[#3E3228]/80 text-[#FAF6EF] transition hover:border-[#FAF6EF] hover:bg-[#8C6239]"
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
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#C89B54]/50 bg-[#3E3228]/80 text-[#FAF6EF] backdrop-blur-sm transition hover:border-[#FAF6EF] hover:bg-[#8C6239] sm:-left-14"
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
                  className="max-h-[70vh] w-auto rounded-xl border border-[#C89B54]/45 object-contain shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                />
                <p className="font-display mt-4 text-lg tracking-wide text-[#FAF6EF]">
                  {lang === "mm"
                    ? photos[selectedIndex].titleMm
                    : photos[selectedIndex].titleEn}
                </p>
                <p className="mt-0.5 text-xs text-[#E5D5BA]">
                  {lang === "mm"
                    ? photos[selectedIndex].captionMm
                    : photos[selectedIndex].captionEn}
                </p>
              </div>

              <button
                type="button"
                onClick={showNextPhoto}
                aria-label="Next photo"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#C89B54]/50 bg-[#3E3228]/80 text-[#FAF6EF] backdrop-blur-sm transition hover:border-[#FAF6EF] hover:bg-[#8C6239] sm:-right-14"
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
