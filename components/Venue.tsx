"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Flower2, MapPin, Navigation } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const VENUE_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Ceremon+Ballroom+Chanayethazan+Mandalay";

export default function Venue() {
  const { lang } = useLanguage();

  return (
    <section
      id="venue"
      className="relative w-full overflow-hidden bg-[#FBF8FC] px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Subtle Orchid Background Glow */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#F5EEF8] blur-3xl" />

      <div className="relative mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center sm:mb-16"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9B72AA] sm:text-xs">
            {lang === "mm" ? "မင်္ဂလာအခမ်းအနား ကျင်းပရာနေရာ" : "Wedding Location"}
          </p>
          <h2 className="font-display mt-2 text-3xl font-light tracking-wide text-[#3A2B42] sm:text-5xl">
            {lang === "mm" ? "The Venue" : "The Venue"}
          </h2>
          <div className="mx-auto mt-3 flex items-center justify-center gap-3">
            <span className="h-[1px] w-10 bg-[#9B72AA]/45" />
            <Flower2 className="h-4 w-4 text-[#9B72AA]" />
            <span className="h-[1px] w-10 bg-[#9B72AA]/45" />
          </div>
        </motion.div>

        {/* Split Layout: Arch Image (Left) + Orchid Petal Card (Right) */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Left: Arch Venue Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-[380px]"
          >
            <div className="overflow-hidden rounded-t-full border border-[#9B72AA]/35 bg-white p-2.5 shadow-[0_16px_40px_rgba(106,76,124,0.12)]">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-t-full bg-[#F5EEF8]">
                <img
                  src="/venue.jpg"
                  alt="Ceremon Ballroom Mandalay"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Orchid Petal Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-bl-xl rounded-br-[44px] rounded-tl-[44px] rounded-tr-xl border border-[#9B72AA]/35 bg-white/90 p-7 text-center shadow-[0_14px_36px_rgba(106,76,124,0.1)] backdrop-blur-sm sm:p-9 md:text-left"
          >
            {/* Corner Floral Accents */}
            <Flower2 className="pointer-events-none absolute -right-2 -top-2 h-16 w-16 rotate-12 text-[#9B72AA]/15" />
            <Flower2 className="pointer-events-none absolute -bottom-3 -left-3 h-14 w-14 -rotate-12 text-[#6A4C7C]/10" />

            <div className="relative z-10 space-y-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9B72AA]">
                  {lang === "mm" ? "မင်္ဂလာခန်းမ" : "Reception Hall"}
                </p>
                <h3 className="font-serif mt-1.5 text-2xl font-semibold text-[#3A2B42] sm:text-3xl">
                  Ceremon Ballroom
                </h3>
              </div>

              <div className="mx-auto h-[1px] w-14 bg-[#9B72AA]/35 md:mx-0" />

              {/* Details List */}
              <div className="space-y-3.5 text-xs text-[#6E5A7A] sm:text-sm">
                <div className="flex flex-col items-center gap-1.5 md:flex-row md:items-start md:gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#6A4C7C]" />
                  <span>
                    {lang === "mm"
                      ? "၂၀၂၆ ခုနှစ်၊ ဒီဇင်ဘာလ (၇) ရက် (တနင်္လာနေ့)"
                      : "Monday, December 7, 2026"}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5 md:flex-row md:items-start md:gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#6A4C7C]" />
                  <span>
                    {lang === "mm"
                      ? "နံနက် (၀၉:၀၀) မှ နေ့လယ် (၁၂:၀၀) နာရီထိ"
                      : "9:00 AM – 12:00 PM"}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1.5 md:flex-row md:items-start md:gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6A4C7C]" />
                  <span>
                    {lang === "mm"
                      ? "ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးမြို့။"
                      : "Chanayethazan Township, Mandalay."}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <a
                  href={VENUE_MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#6A4C7C] px-6 py-2.5 text-xs font-medium tracking-wide text-white shadow-[0_8px_20px_rgba(106,76,124,0.28)] transition hover:bg-[#573D67] sm:text-sm"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>
                    {lang === "mm"
                      ? "Google Map ဖြင့် လမ်းညွှန်ကြည့်မည်"
                      : "Get Directions"}
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
