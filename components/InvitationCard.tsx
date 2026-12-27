"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function InvitationCard() {
  const { lang } = useLanguage();

  return (
    <section className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#FBF8FC] px-3 py-12 sm:px-6 sm:py-16">
      <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto w-full max-w-[440px] overflow-hidden rounded-2xl bg-[#FBF8FC] shadow-[0_20px_55px_rgba(106,76,124,0.16)] md:max-w-[960px] lg:max-w-[1060px]"
      >
        {/* ================= MOBILE BACKGROUND (3:4) ================= */}
        <img
          src="/invitation-card-mobile.jpg"
          alt="Orchid Wedding Invitation Card"
          className="block h-auto w-full select-none object-cover md:hidden"
        />

        {/* ================= DESKTOP BACKGROUND (16:9) ================= */}
        <img
          src="/invitation-card-desktop.jpg"
          alt="Orchid Wedding Invitation Card"
          className="hidden h-auto w-full select-none object-cover md:block"
        />

        {/* ================= CONTENT OVERLAY ================= */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-[14%] pb-[18%] pt-[19%] text-center md:px-[13%] md:pb-[11%] md:pt-[13%]">
          {/* Monogram (ပုံထဲက ရွှေရောင်သစ်ခွဝိုင်းလေး အလယ်တည့်တည့်မှာ ကျအောင် ချိန်ထား) */}
          <div className="mb-3 flex h-[48px] items-center justify-center md:mb-4 md:h-[58px]">
            <span className="font-display text-lg font-semibold tracking-[0.14em] text-[#6A4C7C] sm:text-xl md:text-2xl">
              S <span className="text-sm italic text-[#9B72AA] md:text-base">&amp;</span> A
            </span>
          </div>

          {/* ================= ဖုန်းမှာ အပေါ်/အောက် ၊ လက်တော့မှာ ဘယ်/ညာ ================= */}
          <div className="flex w-full flex-col items-center justify-center gap-4 md:grid md:grid-cols-2 md:items-center md:gap-8">
            {/* ---------- 1. COUPLE & PARENTS (Mobile: အပေါ် ၊ Desktop: ညာ) ---------- */}
            <div className="order-1 flex flex-col items-center justify-center md:order-2 md:border-l md:border-[#9B72AA]/25 md:pl-8">
              {lang === "mm" ? (
                <div className="space-y-1.5 text-[#3A2B42] md:space-y-2.5">
                  <h2 className="text-[11px] font-bold tracking-wide text-[#6A4C7C] sm:text-xs md:text-sm">
                    နှစ်ဖက်မိဘများ နှင့် အတူ
                  </h2>

                  <div className="mx-auto h-[1px] w-10 bg-[#9B72AA]/50" />

                  {/* Groom */}
                  <div className="space-y-0.5 text-[9.5px] leading-relaxed text-[#6E5A7A] sm:text-[10.5px] md:text-xs">
                    <p>ဦးမင်းသိန်း + ဒေါ်ခင်သီတာ တို့၏ ညီ/မောင်၊</p>
                    <p>မောင်ကောင်းခန့်သူ ၏ အစ်ကို</p>
                    <p className="font-semibold text-[#3A2B42]">
                      ဦးကျော်ဇော + ဒေါ်အေးမြတ်မွန် တို့၏သား
                    </p>
                  </div>

                  <div className="py-0.5">
                    <h3 className="text-sm font-bold tracking-wide text-[#3A2B42] sm:text-base md:text-xl">
                      မောင်ရှင်းသန့်ကိုကို
                    </h3>
                    <p className="text-[9.5px] text-[#6A4C7C] sm:text-[10.5px] md:text-xs">
                      B.E. (Civil)
                    </p>
                  </div>

                  <p className="text-[10px] font-medium text-[#9B72AA] md:text-xs">
                    နှင့်
                  </p>

                  {/* Bride */}
                  <div className="space-y-0.5 text-[9.5px] leading-relaxed text-[#6E5A7A] sm:text-[10.5px] md:text-xs">
                    <p>ဦးသီဟစိုး + ဒေါ်နွယ်နီအောင် တို့၏ညီမ</p>
                    <p className="font-semibold text-[#3A2B42]">
                      ဦးတင်မောင် + ဒေါ်မေသူဇာ တို့၏ သမီး
                    </p>
                  </div>

                  <div className="py-0.5">
                    <h3 className="text-sm font-bold tracking-wide text-[#3A2B42] sm:text-base md:text-xl">
                      မအေးမြတ်နိုးမင်း
                    </h3>
                    <p className="text-[9.5px] text-[#6A4C7C] sm:text-[10.5px] md:text-xs">
                      B.Com. (Hons)
                    </p>
                  </div>

                  <p className="mx-auto max-w-[260px] pt-0.5 text-[9px] leading-relaxed text-[#6E5A7A] sm:text-[10px] md:max-w-[300px] md:text-[11px]">
                    တို့၏ ထိမ်းမြားမင်္ဂလာဆောင်ခြင်း အခမ်းအနားသို့
                    တက်ရောက်အားပေးကြပါရန် ဖိတ်ကြားအပ်ပါသည်။
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5 text-[#3A2B42] md:space-y-2.5">
                  <h2 className="font-serif text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6A4C7C] sm:text-xs md:text-sm">
                    Together with their parents
                  </h2>

                  <div className="mx-auto h-[1px] w-10 bg-[#9B72AA]/50" />

                  {/* Groom */}
                  <div className="space-y-0.5 text-[9px] leading-relaxed text-[#6E5A7A] sm:text-[10px] md:text-xs">
                    <p>Brother of U Min Thein &amp; Daw Khin Thidar</p>
                    <p className="font-semibold text-[#3A2B42]">
                      Son of U Kyaw Zaw &amp; Daw Aye Myat Mon
                    </p>
                  </div>

                  <div className="py-0.5">
                    <h3 className="font-serif text-sm font-bold tracking-wide text-[#3A2B42] sm:text-base md:text-xl">
                      Mg Shin Thant Ko Ko
                    </h3>
                    <p className="text-[9px] italic text-[#6A4C7C] sm:text-[10px] md:text-xs">
                      B.E. (Civil)
                    </p>
                  </div>

                  <p className="font-serif text-[10px] italic text-[#9B72AA] md:text-xs">
                    and
                  </p>

                  {/* Bride */}
                  <div className="space-y-0.5 text-[9px] leading-relaxed text-[#6E5A7A] sm:text-[10px] md:text-xs">
                    <p>Sister of U Thiha Soe &amp; Daw Nwe Ni Aung</p>
                    <p className="font-semibold text-[#3A2B42]">
                      Daughter of U Tin Maung &amp; Daw May Thuzar
                    </p>
                  </div>

                  <div className="py-0.5">
                    <h3 className="font-serif text-sm font-bold tracking-wide text-[#3A2B42] sm:text-base md:text-xl">
                      Ma Aye Myat Noe Min
                    </h3>
                    <p className="text-[9px] italic text-[#6A4C7C] sm:text-[10px] md:text-xs">
                      B.Com. (Hons)
                    </p>
                  </div>

                  <p className="mx-auto max-w-[260px] pt-0.5 text-[9px] leading-relaxed text-[#6E5A7A] sm:text-[10px] md:max-w-[300px] md:text-[11px]">
                    cordially invite you to grace their wedding ceremony with
                    your presence and blessings.
                  </p>
                </div>
              )}
            </div>

            {/* ---------- 2. DATE, TIME & VENUE (Mobile: အောက် ၊ Desktop: ဘယ်) ---------- */}
            <div className="order-2 flex flex-col items-center justify-center border-t border-[#9B72AA]/25 pt-3 md:order-1 md:border-t-0 md:pr-8 md:pt-0">
              {lang === "mm" ? (
                <div className="space-y-2 text-[#3A2B42] md:space-y-4">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#6A4C7C] sm:text-[10px] md:text-xs">
                      Save The Date
                    </p>
                    <p className="font-display mt-0.5 text-3xl font-light leading-none text-[#6A4C7C] sm:text-4xl md:text-6xl">
                      07
                    </p>
                    <p className="mt-1 text-[10px] font-semibold tracking-wide text-[#3A2B42] sm:text-xs md:text-sm">
                      ဒီဇင်ဘာ • ၂၀၂၆ (တနင်္လာနေ့)
                    </p>
                  </div>

                  <div className="mx-auto h-[1px] w-12 bg-[#9B72AA]/50" />

                  <div className="space-y-0.5 text-[9.5px] leading-relaxed text-[#3A2B42] sm:text-[10.5px] md:text-xs">
                    <p className="font-semibold text-[#6A4C7C]">အချိန်</p>
                    <p>နံနက် (၀၉:၀၀) မှ နေ့လယ် (၁၂:၀၀) ထိ</p>
                  </div>

                  <div className="space-y-0.5 text-[9.5px] leading-relaxed text-[#3A2B42] sm:text-[10.5px] md:text-xs">
                    <p className="font-semibold text-[#6A4C7C]">နေရာ</p>
                    <p className="font-semibold">Ceremon Ballroom</p>
                    <p className="text-[#6E5A7A]">
                      ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးမြို့။
                    </p>
                  </div>

                  <div className="mx-auto max-w-[230px] border-t border-[#9B72AA]/25 pt-2 text-[8.5px] italic leading-relaxed text-[#6E5A7A] sm:text-[9.5px] md:max-w-[260px] md:text-[11px]">
                    <p className="font-semibold not-italic text-[#6A4C7C]">
                      ရှင်မဿဲခရစ်ဝင် ၁၉:၆
                    </p>
                    <p>
                      “ဘုရားသခင်ဘက်စပ်၍ ထမ်းဘိုးတင်တော်မူသောအရာကို လူမခွဲမခွါစေနှင့်။”
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-[#3A2B42] md:space-y-4">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#6A4C7C] sm:text-[10px] md:text-xs">
                      Save The Date
                    </p>
                    <p className="font-display mt-0.5 text-3xl font-light leading-none text-[#6A4C7C] sm:text-4xl md:text-6xl">
                      07
                    </p>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#3A2B42] sm:text-xs md:text-sm">
                      December 2026 • Monday
                    </p>
                  </div>

                  <div className="mx-auto h-[1px] w-12 bg-[#9B72AA]/50" />

                  <div className="space-y-0.5 text-[9.5px] leading-relaxed text-[#3A2B42] sm:text-[10.5px] md:text-xs">
                    <p className="font-semibold uppercase tracking-[0.14em] text-[#6A4C7C]">
                      Time
                    </p>
                    <p>9:00 AM – 12:00 PM</p>
                  </div>

                  <div className="space-y-0.5 text-[9.5px] leading-relaxed text-[#3A2B42] sm:text-[10.5px] md:text-xs">
                    <p className="font-semibold uppercase tracking-[0.14em] text-[#6A4C7C]">
                      Venue
                    </p>
                    <p className="font-semibold">Ceremon Ballroom</p>
                    <p className="text-[#6E5A7A]">
                      Chanayethazan Township, Mandalay.
                    </p>
                  </div>

                  <div className="mx-auto max-w-[230px] border-t border-[#9B72AA]/25 pt-2 text-[8.5px] italic leading-relaxed text-[#6E5A7A] sm:text-[9.5px] md:max-w-[260px] md:text-[11px]">
                    <p className="font-semibold not-italic text-[#6A4C7C]">
                      Matthew 19:6
                    </p>
                    <p>“What God has joined together, let no one separate.”</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
