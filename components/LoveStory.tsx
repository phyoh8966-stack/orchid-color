"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const milestones = [
  {
    dateMm: "၂၀၂၁ ခုနှစ် • ပထမဆုံး ဆုံတွေ့ခြင်း",
    dateEn: "2021 • FIRST MEETING",
    titleMm: "အမှတ်မထင် စတင်ခဲ့သော တွေ့ဆုံမှု",
    titleEn: "Where Our Story Began",
    descMm:
      "မိတ်ဆွေများ၏ ဆုံစည်းပွဲလေးတစ်ခုမှာ အမှတ်မထင် စတင်တွေ့ဆုံခဲ့ကြပြီး ရိုးရှင်းနွေးထွေးတဲ့ စကားဝိုင်းလေးတွေကနေ နှစ်ဦးသား ရင်းနှီးခင်မင်မှု စတင်ခဲ့ပါသည်။",
    descEn:
      "We met unexpectedly at a gathering of mutual friends, where simple, warm conversations sparked the beginning of a lifelong connection.",
    image: "/gallery-1.jpg",
  },
  {
    dateMm: "၂၀၂၂ ခုနှစ် • ချစ်သူဘဝ အစ",
    dateEn: "2022 • FELL IN LOVE",
    titleMm: "နှလုံးသားချင်း နီးစပ်ခဲ့သည့် နေ့ရက်",
    titleEn: "Two Hearts Became One",
    descMm:
      "တစ်ဦးအပေါ်တစ်ဦး နားလည်မှု၊ ဂရုစိုက်မှုတွေနဲ့အတူ ဘဝခရီးလမ်းကို လက်တွဲလျှောက်လှမ်းဖို့ ဆုံးဖြတ်ခဲ့ကြတဲ့ အမှတ်တရ နေ့ရက်လေး ဖြစ်ပါသည်။",
    descEn:
      "Through mutual understanding and genuine care, we decided to walk side by side through every chapter of life.",
    image: "/gallery-2.jpg",
  },
  {
    dateMm: "၂၀၂၅ ခုနှစ် • စေ့စပ်မင်္ဂလာ",
    dateEn: "2025 • THE ENGAGEMENT",
    titleMm: "ထာဝရအတွက် ကတိသစ္စာ",
    titleEn: "A Promise for Forever",
    descMm:
      "နှစ်ဖက်မိဘဆွေမျိုးများ၏ ရှေ့မှောက်မှာ တစ်သက်တာ လက်တွဲဖော်အဖြစ် ရှေ့ဆက်ကြဖို့ ခိုင်မာသော ကတိသစ္စာ ပြုခဲ့ကြပါသည်။",
    descEn:
      "In the presence of our beloved parents and families, we exchanged heartfelt promises to stand by each other forever.",
    image: "/gallery-3.jpg",
  },
  {
    dateMm: "ဒီဇင်ဘာ ၇၊ ၂၀၂၆ • မင်္ဂလာအခမ်းအနား",
    dateEn: "DEC 7, 2026 • THE WEDDING DAY",
    titleMm: "ဘဝသစ်တစ်ခု၏ အစ",
    titleEn: "Beginning of Our Forever",
    descMm:
      "ချစ်ခင်ရပါသော မိဘဆွေမျိုး မိတ်သင်္ဂဟများ၏ ကောင်းချီးမင်္ဂလာများနှင့်အတူ ကြည်နူးပျော်ရွှင်ဖွယ် မိသားစုဘဝသစ်လေးကို စတင်တည်ဆောက်တော့မှာ ဖြစ်ပါသည်။",
    descEn:
      "Surrounded by the blessings of family and friends, we joyfully begin our new chapter together as husband and wife.",
    image: "/gallery-4.jpg",
  },
];

type Milestone = (typeof milestones)[number];

function StickyStorySlide({
  item,
  index,
  total,
  scrollYProgress,
  lang,
}: {
  item: Milestone;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  lang: "mm" | "en";
}) {
  const step = 1 / total;
  const start = index * step;
  const end = start + step;
  const fade = step * 0.2;

  const opacity = useTransform(
    scrollYProgress,
    index === 0
      ? [0, end - fade, end]
      : index === total - 1
      ? [start, start + fade, 1]
      : [start, start + fade, end - fade, end],
    index === 0 ? [1, 1, 0] : index === total - 1 ? [0, 1, 1] : [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    index === 0
      ? [0, end - fade, end]
      : index === total - 1
      ? [start, start + fade, 1]
      : [start, start + fade, end - fade, end],
    index === 0 ? [0, 0, -24] : index === total - 1 ? [24, 0, 0] : [24, 0, 0, -24]
  );

  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5"
    >
      {/* ပုံကိုပဲ ဇာဘောင်ထဲ ထည့်ထားတဲ့ အပိုင်း (Honey Natural Shadow) */}
      <div className="relative h-[235px] w-[235px] shrink-0 sm:h-[295px] sm:w-[295px]">
        <div className="absolute inset-[19%] overflow-hidden bg-[#F3ECE1] shadow-inner">
          <img
            src={item.image}
            alt={lang === "mm" ? item.titleMm : item.titleEn}
            className="h-full w-full object-cover"
          />
        </div>

        <img
          src="/lace-frame.png"
          alt="Lace photo frame"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_14px_26px_rgba(140,98,57,0.22)]"
        />
      </div>

      {/* စာသား (Honey Natural Typography) */}
      <div className="mt-4 w-full max-w-[360px] text-center sm:mt-5 sm:max-w-[440px]">
        <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8C6239] sm:text-[11px]">
          <span className="h-[1px] w-5 bg-[#C89B54]/70 sm:w-7" />
          <span>{lang === "mm" ? item.dateMm : item.dateEn}</span>
          <span className="h-[1px] w-5 bg-[#C89B54]/70 sm:w-7" />
        </p>

        <h3 className="font-display mt-2.5 text-[19px] font-bold leading-snug tracking-wide text-[#3E3228] sm:text-[25px]">
          {lang === "mm" ? item.titleMm : item.titleEn}
        </h3>

        <p className="mx-auto mt-2 max-w-[330px] text-[12px] leading-[1.85] text-[#5A493A] sm:max-w-[400px] sm:text-[13.5px]">
          {lang === "mm" ? item.descMm : item.descEn}
        </p>
      </div>
    </motion.div>
  );
}

export default function LoveStory() {
  const { lang } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="love-story"
      ref={containerRef}
      style={{ height: `${milestones.length * 100}vh` }}
      className="relative w-full bg-[#FAF6EF]"
    >
      {/* Honey Natural Sticky Container */}
      <div className="sticky top-0 flex h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FAF6EF] via-[#F3ECE1] to-[#ECE2D0]">
        {/* Section Heading */}
        <div className="absolute top-6 z-20 px-4 text-center sm:top-8">
          <p className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#8C6239]">
            <Sparkles className="h-3 w-3 text-[#C89B54]" />
            <span>OUR JOURNEY OF LOVE</span>
          </p>
          <h2 className="font-display mt-1 text-2xl font-light tracking-wide text-[#3E3228] sm:text-4xl">
            Our Love Story
          </h2>
          <div className="mx-auto mt-1.5 flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-8 bg-[#C89B54]/60" />
            <Heart className="h-2.5 w-2.5 fill-[#C89B54] text-[#C89B54]" />
            <span className="h-[1px] w-8 bg-[#C89B54]/60" />
          </div>
        </div>

        {/* Sticky Scroll Slides */}
        <div className="relative z-10 h-full w-full max-w-lg pt-20 sm:pt-24">
          {milestones.map((item, index) => (
            <StickyStorySlide
              key={item.titleEn}
              item={item}
              index={index}
              total={milestones.length}
              scrollYProgress={scrollYProgress}
              lang={lang}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
