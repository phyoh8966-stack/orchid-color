"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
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
    <section className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#EAE2D3] px-2 py-10 sm:px-6 sm:py-16">
      {/* ပုံနဲ့ စာသား တစ်သားတည်း တွဲထားတဲ့ Wrapper (ဖုန်းရော လက်ပ်တော့ပါ ဘယ်/ညာ ကွက်တိကျမယ်) */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative mx-auto w-full max-w-[460px] overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(62,50,40,0.18)] md:max-w-[520px]"
      >
        {/* နောက်ခံ စာမျက်နှာနှစ်ခုပုံ (9:16) */}
        <img
          src="/invitation-section-bg.jpg"
          alt="Honey Natural Invitation Card"
          className="block h-auto w-full select-none object-contain"
        />

        {/* စာမျက်နှာနှစ်ခု အပေါ်မှာ ထပ်ထားတဲ့ စာသားအလွှာ (Left: Date, Right: Data) */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* ပုံထဲက အဖြူရောင် စာမျက်နှာ ၂ ခု အကွက်အတိအကျ (အပေါ်/အောက်/ဘေး ချိန်ထား) */}
          <div className="grid h-[47%] w-[85%] grid-cols-2 items-center text-center">
            {/* ================= ဘယ်ဘက်စာမျက်နှာ: DATE & VENUE ================= */}
            <div className="flex h-full flex-col items-center justify-center px-2 sm:px-3">
              <span className="text-[7px] tracking-[0.2em] text-[#8C6239] sm:text-[9px]">
                ❦
              </span>

              {lang === "mm" ? (
                <div className="mt-1 space-y-1.5 text-[#3E3228] sm:mt-2 sm:space-y-2.5">
                  <div>
                    <p className="text-[6.5px] font-semibold uppercase tracking-[0.18em] text-[#8C6239] sm:text-[8px]">
                      Save The Date
                    </p>
                    <p className="font-display mt-0.5 text-[28px] font-light leading-none text-[#8C6239] sm:text-[38px]">
                      07
                    </p>
                    <p className="mt-0.5 text-[7.5px] font-semibold tracking-wide text-[#3E3228] sm:text-[9.5px]">
                      ဒီဇင်ဘာ • ၂၀၂၆
                    </p>
                    <p className="text-[6.5px] text-[#6B5744] sm:text-[8px]">
                      ( တနင်္လာနေ့ )
                    </p>
                  </div>

                  <div className="mx-auto h-[1px] w-7 bg-[#C89B54]/60 sm:w-10" />

                  <div className="space-y-0.5 text-[6.5px] leading-snug text-[#3E3228] sm:text-[8px]">
                    <p className="font-semibold text-[#8C6239]">အချိန်</p>
                    <p>နံနက် (၀၉:၀၀) မှ နေ့လယ် (၁၂:၀၀) ထိ</p>
                  </div>

                  <div className="space-y-0.5 text-[6.5px] leading-snug text-[#3E3228] sm:text-[8px]">
                    <p className="font-semibold text-[#8C6239]">နေရာ</p>
                    <p className="font-semibold">Ceremon Ballroom</p>
                    <p className="text-[#6B5744]">
                      ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးမြို့။
                    </p>
                  </div>

                  <div className="mx-auto mt-1 max-w-[125px] border-t border-[#C89B54]/35 pt-1 text-[5.8px] italic leading-relaxed text-[#5A493A] sm:max-w-[155px] sm:pt-1.5 sm:text-[7px]">
                    <p className="font-semibold not-italic text-[#8C6239]">
                      ရှင်မဿဲခရစ်ဝင် ၁၉:၆
                    </p>
                    <p>
                      “ဘုရားသခင်ဘက်စပ်၍ ထမ်းဘိုးတင်တော်မူသောအရာကို လူမခွဲမခွါစေနှင့်။”
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-1 space-y-1.5 text-[#3E3228] sm:mt-2 sm:space-y-2.5">
                  <div>
                    <p className="text-[6.5px] font-semibold uppercase tracking-[0.18em] text-[#8C6239] sm:text-[8px]">
                      Save The Date
                    </p>
                    <p className="font-display mt-0.5 text-[28px] font-light leading-none text-[#8C6239] sm:text-[38px]">
                      07
                    </p>
                    <p className="mt-0.5 text-[7px] font-semibold uppercase tracking-[0.14em] text-[#3E3228] sm:text-[8.5px]">
                      December 2026
                    </p>
                    <p className="text-[6px] uppercase tracking-[0.12em] text-[#6B5744] sm:text-[7.5px]">
                      Monday
                    </p>
                  </div>

                  <div className="mx-auto h-[1px] w-7 bg-[#C89B54]/60 sm:w-10" />

                  <div className="space-y-0.5 text-[6.5px] leading-snug text-[#3E3228] sm:text-[8px]">
                    <p className="font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
                      Time
                    </p>
                    <p>9:00 AM – 12:00 PM</p>
                  </div>

                  <div className="space-y-0.5 text-[6.5px] leading-snug text-[#3E3228] sm:text-[8px]">
                    <p className="font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
                      Venue
                    </p>
                    <p className="font-semibold">Ceremon Ballroom</p>
                    <p className="text-[#6B5744]">
                      Chanayethazan Township, Mandalay.
                    </p>
                  </div>

                  <div className="mx-auto mt-1 max-w-[125px] border-t border-[#C89B54]/35 pt-1 text-[5.8px] italic leading-relaxed text-[#5A493A] sm:max-w-[155px] sm:pt-1.5 sm:text-[7px]">
                    <p className="font-semibold not-italic text-[#8C6239]">
                      Matthew 19:6
                    </p>
                    <p>“What God has joined together, let no one separate.”</p>
                  </div>
                </div>
              )}
            </div>

            {/* ================= ညာဘက်စာမျက်နှာ: DATA (COUPLE & PARENTS) ================= */}
            <div className="flex h-full flex-col items-center justify-center px-2 sm:px-3">
              <span className="font-display text-[11px] font-semibold tracking-[0.15em] text-[#8C6239] sm:text-[14px]">
                S <span className="text-[9px] italic text-[#C89B54]">&amp;</span> A
              </span>

              {lang === "mm" ? (
                <div className="mt-1 space-y-1 text-[#3E3228] sm:mt-1.5 sm:space-y-1.5">
                  <h2 className="text-[7.5px] font-bold tracking-wide text-[#8C6239] sm:text-[9.5px]">
                    နှစ်ဖက်မိဘများ နှင့် အတူ
                  </h2>

                  <div className="mx-auto h-[1px] w-7 bg-[#C89B54]/50 sm:w-10" />

                  {/* Groom */}
                  <div className="space-y-0.5 text-[5.8px] leading-[1.35] text-[#5A493A] sm:text-[7px]">
                    <p>ဦးမင်းသိန်း + ဒေါ်ခင်သီတာ တို့၏ ညီ/မောင်၊</p>
                    <p>မောင်ကောင်းခန့်သူ ၏ အစ်ကို</p>
                    <p className="font-semibold text-[#3E3228]">
                      ဦးကျော်ဇော + ဒေါ်အေးမြတ်မွန် တို့၏သား
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[9.5px] font-bold tracking-wide text-[#3E3228] sm:text-[12px]">
                      မောင်ရှင်းသန့်ကိုကို
                    </h3>
                    <p className="text-[5.8px] text-[#8C6239] sm:text-[7px]">
                      B.E. (Civil)
                    </p>
                  </div>

                  <p className="text-[6.5px] font-medium text-[#8C6239] sm:text-[8px]">
                    နှင့်
                  </p>

                  {/* Bride */}
                  <div className="space-y-0.5 text-[5.8px] leading-[1.35] text-[#5A493A] sm:text-[7px]">
                    <p>ဦးသီဟစိုး + ဒေါ်နွယ်နီအောင် တို့၏ညီမ</p>
                    <p className="font-semibold text-[#3E3228]">
                      ဦးတင်မောင် + ဒေါ်မေသူဇာ တို့၏ သမီး
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[9.5px] font-bold tracking-wide text-[#3E3228] sm:text-[12px]">
                      မအေးမြတ်နိုးမင်း
                    </h3>
                    <p className="text-[5.8px] text-[#8C6239] sm:text-[7px]">
                      B.Com. (Hons)
                    </p>
                  </div>

                  <p className="mx-auto max-w-[130px] pt-0.5 text-[5.8px] leading-[1.4] text-[#5A493A] sm:max-w-[160px] sm:pt-1 sm:text-[7px]">
                    တို့၏ ထိမ်းမြားမင်္ဂလာဆောင်ခြင်း အခမ်းအနားသို့
                    တက်ရောက်အားပေးကြပါရန် ဖိတ်ကြားအပ်ပါသည်။
                  </p>
                </div>
              ) : (
                <div className="mt-1 space-y-1 text-[#3E3228] sm:mt-1.5 sm:space-y-1.5">
                  <h2 className="font-serif text-[7.5px] font-semibold tracking-wide text-[#8C6239] sm:text-[9.5px]">
                    Together with their parents
                  </h2>

                  <div className="mx-auto h-[1px] w-7 bg-[#C89B54]/50 sm:w-10" />

                  {/* Groom */}
                  <div className="space-y-0.5 text-[5.6px] leading-[1.35] text-[#5A493A] sm:text-[6.8px]">
                    <p>Brother of U Min Thein &amp; Daw Khin Thidar</p>
                    <p className="font-semibold text-[#3E3228]">
                      Son of U Kyaw Zaw &amp; Daw Aye Myat Mon
                    </p>
                  </div>

                  <div>
                    <h3 className="font-serif text-[9.5px] font-bold tracking-wide text-[#3E3228] sm:text-[12px]">
                      Mg Shin Thant Ko Ko
                    </h3>
                    <p className="text-[5.8px] italic text-[#8C6239] sm:text-[7px]">
                      B.E. (Civil)
                    </p>
                  </div>

                  <p className="font-serif text-[6.5px] italic text-[#8C6239] sm:text-[8px]">
                    and
                  </p>

                  {/* Bride */}
                  <div className="space-y-0.5 text-[5.6px] leading-[1.35] text-[#5A493A] sm:text-[6.8px]">
                    <p>Sister of U Thiha Soe &amp; Daw Nwe Ni Aung</p>
                    <p className="font-semibold text-[#3E3228]">
                      Daughter of U Tin Maung &amp; Daw May Thuzar
                    </p>
                  </div>

                  <div>
                    <h3 className="font-serif text-[9.5px] font-bold tracking-wide text-[#3E3228] sm:text-[12px]">
                      Ma Aye Myat Noe Min
                    </h3>
                    <p className="text-[5.8px] italic text-[#8C6239] sm:text-[7px]">
                      B.Com. (Hons)
                    </p>
                  </div>

                  <p className="mx-auto max-w-[130px] pt-0.5 text-[5.6px] leading-[1.4] text-[#5A493A] sm:max-w-[160px] sm:pt-1 sm:text-[6.8px]">
                    cordially invite you to grace their wedding ceremony with
                    your presence and blessings.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
