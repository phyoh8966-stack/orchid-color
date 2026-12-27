"use client";

import { motion } from "framer-motion";
import { Flower2, MessageCircle, Phone, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const contacts = [
  {
    role: "THE GROOM",
    roleMm: "သတို့သား",
    nameMm: "မောင်ရှင်းသန့်ကိုကို",
    nameEn: "Mg Shin Thant Ko Ko",
    phoneDisplay: "09-790 123 456",
    phoneHref: "tel:+959790123456",
    viberHref: "viber://chat?number=%2B959790123456",
  },
  {
    role: "THE BRIDE",
    roleMm: "သတို့သမီး",
    nameMm: "မအေးမြတ်နိုးမင်း",
    nameEn: "Ma Aye Myat Noe Min",
    phoneDisplay: "09-790 654 321",
    phoneHref: "tel:+959790654321",
    viberHref: "viber://chat?number=%2B959790654321",
  },
];

export default function ContactUs() {
  const { lang } = useLanguage();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-[#EFE5F5] via-[#F5EEF8] to-[#FBF8FC] px-4 py-20 sm:px-8 sm:py-28"
    >
      {/* Subtle Orchid Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9B72AA]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6A4C7C]">
            <Sparkles className="h-3.5 w-3.5 text-[#9B72AA]" />
            <span>GET IN TOUCH</span>
          </p>
          <h2 className="font-display mt-2.5 text-3xl font-light tracking-wide text-[#3A2B42] sm:text-5xl">
            {lang === "mm" ? "ဆက်သွယ်ရန်" : "Contact Us"}
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-xs leading-relaxed text-[#6E5A7A] sm:text-sm">
            {lang === "mm"
              ? "မင်္ဂလာပွဲနှင့် ပတ်သက်၍ မေးမြန်းစုံစမ်းလိုပါက မင်္ဂလာမောင်နှံထံ တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်"
              : "For any inquiries regarding the wedding celebration, please feel free to reach out directly to the couple"}
          </p>
        </motion.div>

        {/* Orchid Petal Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-3xl overflow-hidden rounded-bl-xl rounded-br-[44px] rounded-tl-[44px] rounded-tr-xl border border-[#9B72AA]/35 bg-white/95 px-5 py-10 shadow-[0_22px_55px_rgba(106,76,124,0.14)] backdrop-blur-sm sm:px-10 sm:py-12"
        >
          {/* အတွင်းဘောင် နှစ်ထပ် (Orchid Card Style) */}
          <div className="pointer-events-none absolute inset-3 rounded-bl-lg rounded-br-[36px] rounded-tl-[36px] rounded-tr-lg border border-[#9B72AA]/20" />

          {/* ထောင့် ၂ ထောင့် အလှဆင် သစ်ခွပန်းပွင့် */}
          <Flower2
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-2 h-16 w-16 rotate-12 text-[#9B72AA]/15"
          />
          <Flower2
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 -left-3 h-14 w-14 -rotate-12 text-[#6A4C7C]/10"
          />

          {/* Top Header */}
          <div className="relative z-10 mb-8 text-center sm:mb-10">
            <p className="font-display text-lg font-light tracking-[0.22em] text-[#3A2B42] sm:text-2xl">
              SHIN THANT{" "}
              <span className="text-sm italic text-[#9B72AA]">&amp;</span> AYE
              MYAT
            </p>
            <div className="mx-auto mt-3 flex items-center justify-center gap-3">
              <span className="h-[1px] w-10 bg-[#9B72AA]/45" />
              <Flower2 className="h-3.5 w-3.5 text-[#9B72AA]" />
              <span className="h-[1px] w-10 bg-[#9B72AA]/45" />
            </div>
            <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6A4C7C]">
              07 . 12 . 2026 • MANDALAY
            </p>
          </div>

          {/* 2-Column Contacts */}
          <div className="relative z-10 grid grid-cols-1 gap-6 divide-y divide-[#9B72AA]/20 sm:grid-cols-2 sm:gap-8 sm:divide-x sm:divide-y-0">
            {contacts.map((person) => (
              <div
                key={person.role}
                className="pt-6 text-center first:pt-0 sm:px-4 sm:pt-0"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6A4C7C]">
                  {person.role}
                </p>
                {lang === "mm" && (
                  <span className="mt-1.5 inline-block rounded-full border border-[#9B72AA]/30 bg-[#F5EEF8] px-3 py-0.5 text-[10.5px] font-medium text-[#6A4C7C]">
                    {person.roleMm}
                  </span>
                )}

                <h3 className="font-display mt-3 text-xl font-semibold tracking-wide text-[#3A2B42] sm:text-2xl">
                  {lang === "mm" ? person.nameMm : person.nameEn}
                </h3>

                <p className="mt-1.5 font-mono text-sm font-medium tracking-wider text-[#6E5A7A]">
                  {person.phoneDisplay}
                </p>

                <div className="mt-5 flex items-center justify-center gap-2.5">
                  <a
                    href={person.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#6A4C7C] bg-[#6A4C7C] px-4 py-2 text-xs font-medium text-[#FBF8FC] shadow-[0_8px_18px_rgba(106,76,124,0.22)] transition hover:border-[#3A2B42] hover:bg-[#3A2B42] active:scale-95"
                  >
                    <Phone size={13} />
                    <span>{lang === "mm" ? "ဖုန်းခေါ်ရန်" : "Call"}</span>
                  </a>

                  <a
                    href={person.viberHref}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#9B72AA]/55 bg-[#FBF8FC] px-4 py-2 text-xs font-medium text-[#3A2B42] transition hover:border-[#6A4C7C] hover:bg-[#F5EEF8] active:scale-95"
                  >
                    <MessageCircle size={13} className="text-[#6A4C7C]" />
                    <span>Viber</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
