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
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FBF8FC] via-[#F5EEF8] to-[#EFE5F5] px-2.5 py-16 sm:px-6 sm:py-24"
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
          className="mb-12 text-center sm:mb-20"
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

        {/* Blooming Vine Timeline (ဖုန်းမှာပါ အလယ်တည့်တည့် လမ်းကြောင်း + ဘယ်/ညာ ယှဉ်) */}
        <div className="relative">
          {/* Vertical Vine Line */}
          <div className="absolute bottom-2 left-1/2 top-2 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#9B72AA]/60 to-transparent" />

          <div className="space-y-8 sm:space-y-14 md:space-y-16">
            {milestones.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={item.titleEn}
                  className="relative grid grid-cols-2 items-center gap-4 sm:gap-8 md:gap-12"
                >
                  {/* Orchid Node on the Vine (ဖုန်းမှာရော လက်တော့မှာပါ အလယ်တည့်တည့်) */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className="absolute left-1/2 top-1/2 z-10 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#9B72AA]/55 bg-[#FBF8FC] shadow-[0_0_0_4px_rgba(245,238,248,0.95)] sm:h-9 sm:w-9 sm:shadow-[0_0_0_6px_rgba(245,238,248,0.95)]"
                  >
                    <Flower2 className="h-3 w-3 text-[#6A4C7C] sm:h-4 sm:w-4" />
                  </motion.div>

                  {/* Image Side */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className={
                      isEven
                        ? "order-1 pr-2.5 sm:pr-6 md:pr-8"
                        : "order-2 pl-2.5 sm:pl-6 md:pl-8"
                    }
                  >
                    <div className="overflow-hidden rounded-bl-lg rounded-br-[22px] rounded-tl-[22px] rounded-tr-lg border border-[#9B72AA]/30 bg-white p-1 shadow-[0_10px_24px_rgba(106,76,124,0.12)] sm:rounded-bl-xl sm:rounded-br-[36px] sm:rounded-tl-[36px] sm:rounded-tr-xl sm:p-2 sm:shadow-[0_14px_34px_rgba(106,76,124,0.12)]">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-bl-md rounded-br-[18px] rounded-tl-[18px] rounded-tr-md bg-[#F5EEF8] sm:rounded-bl-lg sm:rounded-br-[28px] sm:rounded-tl-[28px] sm:rounded-tr-lg">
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
                    className={
                      isEven
                        ? "order-2 pl-2.5 text-left sm:pl-6 md:pl-8"
                        : "order-1 pr-2.5 text-right sm:pr-6 md:pr-8"
                    }
                  >
                    <div className="relative overflow-hidden rounded-bl-md rounded-br-[24px] rounded-tl-[24px] rounded-tr-md border border-[#9B72AA]/35 bg-white/90 p-3 shadow-[0_10px_24px_rgba(106,76,124,0.1)] backdrop-blur-sm sm:rounded-bl-lg sm:rounded-br-[44px] sm:rounded-tl-[44px] sm:rounded-tr-lg sm:p-7 sm:shadow-[0_12px_32px_rgba(106,76,124,0.1)]">
                      {/* အပေါ်ညာထောင့် ပန်းပွင့်အလှ */}
                      <Flower2 className="pointer-events-none absolute -right-2 -top-2 h-8 w-8 rotate-12 text-[#9B72AA]/15 sm:h-14 sm:w-14" />
                      {/* အောက်ဘယ်ထောင့် ပန်းပွင့်အလှ */}
                      <Flower2 className="pointer-events-none absolute -bottom-2 -left-2 h-7 w-7 -rotate-12 text-[#6A4C7C]/10 sm:-bottom-3 sm:-left-3 sm:h-12 sm:w-12" />

                      <div className="relative z-10">
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#9B72AA]/25 bg-[#F5EEF8] px-2 py-0.5 text-[7.5px] font-semibold uppercase tracking-[0.1em] text-[#6A4C7C] sm:gap-1.5 sm:px-3.5 sm:py-1 sm:text-[10px] sm:tracking-[0.15em]">
                          <Flower2 className="h-2.5 w-2.5 shrink-0 text-[#9B72AA] sm:h-3 sm:w-3" />
                          <span>{lang === "mm" ? item.dateMm : item.dateEn}</span>
                        </span>

                        <h3 className="font-display mt-2 text-[12px] font-bold leading-snug tracking-wide text-[#3A2B42] sm:mt-3 sm:text-[23px]">
                          {lang === "mm" ? item.titleMm : item.titleEn}
                        </h3>

                        <p className="mt-1 text-[9.5px] leading-[1.6] text-[#6E5A7A] sm:mt-2 sm:text-[13.5px] sm:leading-[1.85]">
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
