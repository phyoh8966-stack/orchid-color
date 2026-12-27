"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, Navigation, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function Venue() {
  const { lang } = useLanguage();

  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Ceremon+Ballroom+Chanayethazan+Mandalay";

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-[#FAF6EF] px-3 py-16 sm:px-8 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center sm:mb-20"
        >
          <p className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#8C6239] sm:text-[10px] sm:tracking-[0.28em]">
            <Sparkles className="h-3 w-3 text-[#C89B54]" />
            <span>Wedding Schedule &amp; Location</span>
          </p>
          <h2 className="font-display mt-2 text-2xl font-light tracking-wide text-[#3E3228] sm:mt-2.5 sm:text-5xl">
            {lang === "mm" ? "မင်္ဂလာအခမ်းအနားနှင့် တည်နေရာ" : "Ceremony & Location"}
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-3 sm:mt-4">
            <span className="h-[1px] w-10 bg-[#C89B54]/50 sm:w-12" />
            <span className="text-[10px] text-[#C89B54]">◆</span>
            <span className="h-[1px] w-10 bg-[#C89B54]/50 sm:w-12" />
          </div>
        </motion.div>

        {/* 1st Row: Left Arch Photo + Right Ceremony Details (Mobile မှာပါ ဘေးချင်းယှဉ်) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 items-center gap-4 sm:gap-8 md:gap-12"
        >
          {/* Left: Arch Photo */}
          <div className="mx-auto w-full max-w-[165px] sm:max-w-[340px]">
            <div className="overflow-hidden rounded-t-full border border-[#C89B54]/40 bg-[#F3ECE1] p-1.5 shadow-[0_16px_40px_rgba(140,98,57,0.12)] sm:p-2">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-t-full">
                <img
                  src="/gallery-2.jpg"
                  alt="Wedding Ceremony"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Ceremony Time & Date */}
          <div className="flex flex-col items-start text-left">
            <span className="text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#8C6239] sm:text-[10px] sm:tracking-[0.26em]">
              {lang === "mm" ? "မင်္ဂလာအခမ်းအနား" : "The Ceremony"}
            </span>
            <h3 className="font-display mt-1.5 text-lg font-light leading-tight text-[#3E3228] sm:mt-2 sm:text-4xl">
              {lang === "mm" ? "ဒီဇင်ဘာ ၇၊ ၂၀၂၆" : "December 7, 2026"}
            </h3>
            <p className="mt-1 text-[10px] font-medium tracking-wider text-[#8C6239] sm:text-xs">
              {lang === "mm" ? "( တနင်္လာနေ့ )" : "MONDAY"}
            </p>

            <div className="my-3 h-[1px] w-10 bg-[#C89B54]/55 sm:my-5 sm:w-14" />

            <div className="flex items-start gap-1.5 text-[10.5px] leading-snug text-[#3E3228] sm:items-center sm:gap-2 sm:text-base">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C89B54] sm:mt-0 sm:h-4 sm:w-4" />
              <span>
                {lang === "mm"
                  ? "နံနက် (၀၉:၀၀) မှ နေ့လယ် (၁၂:၀၀) ထိ"
                  : "9:00 AM – 12:00 PM"}
              </span>
            </div>

            <p className="mt-2 max-w-xs text-[10px] leading-relaxed text-[#5A493A] sm:mt-3 sm:text-sm">
              {lang === "mm"
                ? "ကျွန်ုပ်တို့နှစ်ဦး၏ မင်္ဂလာနေ့ရက်မြတ်သို့ မေတ္တာဖြင့် ကြွရောက်ချီးမြှင့်ပေးပါရန် ဖိတ်ကြားအပ်ပါသည်။"
                : "We joyfully invite you to witness and celebrate the beginning of our forever together."}
            </p>
          </div>
        </motion.div>

        {/* 2nd Row: Left Venue Details & Map Button + Right Square Photo (Mobile မှာပါ ဘေးချင်းယှဉ်) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="mt-12 grid grid-cols-2 items-center gap-4 sm:mt-20 sm:gap-8 md:mt-24 md:gap-12"
        >
          {/* Left: Location & Map Button */}
          <div className="flex flex-col items-end text-right">
            <span className="text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#8C6239] sm:text-[10px] sm:tracking-[0.26em]">
              {lang === "mm" ? "ကျင်းပမည့် နေရာ" : "The Venue"}
            </span>
            <h3 className="font-display mt-1.5 text-lg font-light leading-tight text-[#3E3228] sm:mt-2 sm:text-4xl">
              Ceremon Ballroom
            </h3>

            <div className="my-3 h-[1px] w-10 bg-[#C89B54]/55 sm:my-5 sm:w-14" />

            <div className="flex items-start justify-end gap-1.5 text-[10.5px] leading-snug text-[#3E3228] sm:items-center sm:gap-2 sm:text-base">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C89B54] sm:mt-0 sm:h-4 sm:w-4" />
              <span>
                {lang === "mm"
                  ? "ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးမြို့။"
                  : "Chanayethazan Township, Mandalay."}
              </span>
            </div>

            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#8C6239]/50 bg-[#8C6239] px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FAF6EF] shadow-[0_10px_24px_rgba(140,98,57,0.22)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#3E3228] active:scale-95 sm:mt-7 sm:gap-2.5 sm:px-7 sm:py-2.5 sm:text-[11px] sm:tracking-[0.2em]"
            >
              <Navigation className="h-3 w-3 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-3.5 sm:w-3.5" />
              <span>
                {lang === "mm" ? "လမ်းညွှန်ကြည့်ရန်" : "Get Directions"}
              </span>
            </a>
          </div>

          {/* Right: Square Venue Photo */}
          <div className="mx-auto w-full max-w-[165px] sm:max-w-[340px]">
            <div className="overflow-hidden border border-[#C89B54]/40 bg-[#F3ECE1] p-1.5 shadow-[0_16px_40px_rgba(140,98,57,0.12)] sm:p-2">
              <div className="aspect-[4/4] w-full overflow-hidden">
                <img
                  src="/gallery-1.jpg"
                  alt="Ceremon Ballroom Mandalay"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
