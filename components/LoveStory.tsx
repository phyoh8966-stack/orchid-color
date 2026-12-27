"use client";

import { motion } from "framer-motion";
import { Flower2, Sparkles } from "lucide-react";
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

export default function LoveStory() {
  const { lang } = useLanguage();

  return (
    <section
      id="love-story"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FBF8FC] via-[#F5EEF8] to-[#EFE5F5] px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Subtle Orchid Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#9B72AA]/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center sm:mb-20"
        >
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6A4C7C]">
            <Sparkles className="h-3 w-3 text-[#9B72AA]" />
            <span>
              {lang === "mm" ? "ကျွန်တော်တို့၏ အချစ်ခရီး" : "OUR JOURNEY OF LOVE"}
            </span>
          </p>
          <h2 className="font-display mt-2 text-3xl font-light tracking-wide text-[#3A2B42] sm:text-5xl">
            Our Love Story
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-3">
            <span className="h-[1px] w-10 bg-[#9B72AA]/50" />
            <Flower2 className="h-4 w-4 text-[#9B72AA]" />
            <span className="h-[1px] w-10 bg-[#9B72AA]/50" />
          </div>
        </motion.div>

        {/* Blooming Vine Timeline */}
        <div className="relative">
          {/* Vertical Vine Line */}
          <div className="absolute bottom-2 left-[20px] top-2 w-[1.5px] bg-gradient-to-b from-transparent via-[#9B72AA]/60 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-16">
            {milestones.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.titleEn}
                  className="relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-12"
                >
                  {/* Orchid Node on the Vine */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className="absolute left-[20px] top-6 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-[#9B72AA]/55 bg-[#FBF8FC] shadow-[0_0_0_6px_rgba(245,238,248,0.95)] md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  >
                    <Flower2 className="h-4 w-4 text-[#6A4C7C]" />
                  </motion.div>

                  {/* Image Side */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className={`pl-12 md:pl-0 ${
                      isEven ? "md:order-1 md:pr-8" : "md:order-2 md:pl-8"
                    }`}
                  >
                    <div className="overflow-hidden rounded-bl-xl rounded-br-[36px] rounded-tl-[36px] rounded-tr-xl border border-[#9B72AA]/30 bg-white p-2 shadow-[0_14px_34px_rgba(106,76,124,0.12)]">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-bl-lg rounded-br-[28px] rounded-tl-[28px] rounded-tr-lg bg-[#F5EEF8]">
                        <img
                          src={item.image}
                          alt={lang === "mm" ? item.titleMm : item.titleEn}
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Text Side (ပန်းပွင့်ပွင့်ဖတ်ပုံစံ ဘောက်စ်) */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`mt-4 pl-12 text-left md:mt-0 md:pl-0 ${
                      isEven
                        ? "md:order-2 md:pl-8 md:text-left"
                        : "md:order-1 md:pr-8 md:text-right"
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-bl-lg rounded-br-[44px] rounded-tl-[44px] rounded-tr-lg border border-[#9B72AA]/35 bg-white/90 p-6 shadow-[0_12px_32px_rgba(106,76,124,0.1)] backdrop-blur-sm sm:p-7">
                      {/* အပေါ်ညာထောင့် ပန်းပွင့်အလှ */}
                      <Flower2 className="pointer-events-none absolute -right-2 -top-2 h-14 w-14 rotate-12 text-[#9B72AA]/15" />
                      {/* အောက်ဘယ်ထောင့် ပန်းပွင့်အလှ */}
                      <Flower2 className="pointer-events-none absolute -bottom-3 -left-3 h-12 w-12 -rotate-12 text-[#6A4C7C]/10" />

                      <div className="relative z-10">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9B72AA]/25 bg-[#F5EEF8] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#6A4C7C]">
                          <Flower2 className="h-3 w-3 text-[#9B72AA]" />
                          <span>{lang === "mm" ? item.dateMm : item.dateEn}</span>
                        </span>

                        <h3 className="font-display mt-3 text-[19px] font-bold leading-snug tracking-wide text-[#3A2B42] sm:text-[23px]">
                          {lang === "mm" ? item.titleMm : item.titleEn}
                        </h3>

                        <p className="mt-2 text-[12px] leading-[1.85] text-[#6E5A7A] sm:text-[13.5px]">
                          {lang === "mm" ? item.descMm : item.descEn}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
