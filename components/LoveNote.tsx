"use client";

import { motion } from "framer-motion";
import { Flower2 } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function LoveNote() {
  const { lang } = useLanguage();

  return (
    <section
      id="love-note"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#FBF8FC] px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto w-full max-w-[400px] overflow-hidden rounded-3xl shadow-[0_22px_55px_rgba(106,76,124,0.18)] sm:max-w-[440px]"
      >
        {/* Background Image (Glass Card ပါပြီးသားပုံ) */}
        <img
          src="/lovenote-bg.jpg"
          alt="Lavender Floral Glass Card"
          className="block h-auto w-full select-none object-cover"
        />

        {/* Glass Card အလယ်အကွက်အတိအကျထဲ စာသားထည့်ထားသည့်အလွှာ */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-[18%] pb-[22%] pt-[20%] text-center">
          <Flower2 className="mb-3 h-5 w-5 text-[#6A4C7C]" />

          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6A4C7C]">
            {lang === "mm" ? "မင်္ဂလာအမှတ်တရစကား" : "A Note of Love"}
          </p>

          <h2 className="font-display mt-2 text-2xl font-light italic tracking-wide text-[#3A2B42] sm:text-3xl">
            Love Note
          </h2>

          <div className="my-4 flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-8 bg-[#6A4C7C]/45" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#9B72AA]" />
            <span className="h-[1px] w-8 bg-[#6A4C7C]/45" />
          </div>

          {lang === "mm" ? (
            <div className="space-y-3 text-[#3A2B42]">
              <p className="text-[12.5px] leading-[1.9] text-[#3A2B42] sm:text-[13.5px]">
                “လူ့ဘဝခရီးလမ်းမှာ အချစ်ဆုံးလူနဲ့ လက်တွဲခွင့်ရတာ အလှပဆုံး
                ကောင်းချီးမင်္ဂလာပါပဲ။ ကျွန်ုပ်တို့နှစ်ဦး၏ မင်္ဂလာနေ့ရက်မြတ်မှာ
                ပါဝင်ချီးမြှင့်ပေးကြတဲ့ တစ်ဦးချင်းစီတိုင်းကို
                နှလုံးသားထဲက ကျေးဇူးအထူးတင်ရှိပါသည်။”
              </p>

              <p className="pt-2 font-serif text-sm font-semibold tracking-wide text-[#6A4C7C]">
                — ရှင်းသန့် &amp; အေးမြတ် —
              </p>
            </div>
          ) : (
            <div className="space-y-3 text-[#3A2B42]">
              <p className="font-serif text-[13px] italic leading-[1.85] text-[#3A2B42] sm:text-[14.5px]">
                “In all the world, there is no heart for me like yours. Thank
                you for sharing in our joy and blessing the beginning of our
                forever together.”
              </p>

              <p className="pt-2 font-serif text-sm font-semibold tracking-wide text-[#6A4C7C]">
                — Shin Thant &amp; Aye Myat —
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
