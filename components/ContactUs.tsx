"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, Sparkles } from "lucide-react";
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
      className="relative overflow-hidden bg-[#FAF6EF] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8C6239]">
            <Sparkles className="h-3.5 w-3.5 text-[#C89B54]" />
            <span>GET IN TOUCH</span>
          </p>
          <h2 className="font-display mt-2.5 text-3xl font-light tracking-wide text-[#3E3228] sm:text-5xl">
            {lang === "mm" ? "ဆက်သွယ်ရန်" : "Contact Us"}
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-xs leading-relaxed text-[#5A493A] sm:text-sm">
            {lang === "mm"
              ? "မင်္ဂလာပွဲနှင့် ပတ်သက်၍ မေးမြန်းစုံစမ်းလိုပါက မင်္ဂလာမောင်နှံထံ တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်"
              : "For any inquiries regarding the wedding celebration, please feel free to reach out directly to the couple"}
          </p>
        </motion.div>

        {/* Minted-inspired Tablet / Phone Device Frame */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl rounded-[28px] border-[10px] border-[#2A2018] bg-[#2A2018] shadow-[0_28px_65px_rgba(62,50,40,0.22)] sm:rounded-[34px] sm:border-[12px]"
        >
          {/* Inner Screen */}
          <div className="relative overflow-hidden rounded-[18px] bg-[#FFFDF9] px-5 py-8 sm:rounded-[22px] sm:px-10 sm:py-12">
            {/* Subtle Inner Hairline Border */}
            <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#C89B54]/30" />

            {/* Top Mockup Header (Like Minted Example) */}
            <div className="relative z-10 mb-7 text-center sm:mb-9">
              <p className="font-display text-lg font-light tracking-[0.22em] text-[#3E3228] sm:text-2xl">
                SHIN THANT <span className="text-sm italic text-[#C89B54]">&amp;</span> AYE MYAT
              </p>
              <div className="mx-auto mt-3 flex items-center justify-center gap-3">
                <span className="h-[1px] w-10 bg-[#C89B54]/45" />
                <span className="text-[10px] text-[#C89B54]">◆</span>
                <span className="h-[1px] w-10 bg-[#C89B54]/45" />
              </div>
              <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8C6239]">
                07 . 12 . 2026 • MANDALAY
              </p>
            </div>

            {/* 2-Column Contacts inside the Screen */}
            <div className="relative z-10 grid grid-cols-1 gap-6 divide-y divide-[#C89B54]/25 sm:grid-cols-2 sm:gap-8 sm:divide-x sm:divide-y-0">
              {contacts.map((person) => (
                <div
                  key={person.role}
                  className="pt-6 text-center first:pt-0 sm:px-4 sm:pt-0"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#8C6239]">
                    {person.role}
                  </p>
                  {lang === "mm" && (
                    <span className="mt-1.5 inline-block rounded-full border border-[#C89B54]/35 bg-[#FAF6EF] px-3 py-0.5 text-[10.5px] font-medium text-[#8C6239]">
                      {person.roleMm}
                    </span>
                  )}

                  <h3 className="font-display mt-3 text-xl font-semibold tracking-wide text-[#3E3228] sm:text-2xl">
                    {lang === "mm" ? person.nameMm : person.nameEn}
                  </h3>

                  <p className="mt-1.5 font-mono text-sm font-medium tracking-wider text-[#5A493A]">
                    {person.phoneDisplay}
                  </p>

                  <div className="mt-5 flex items-center justify-center gap-2.5">
                    <a
                      href={person.phoneHref}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#8C6239] bg-[#8C6239] px-4 py-2 text-xs font-medium text-[#FAF6EF] shadow-sm transition hover:border-[#3E3228] hover:bg-[#3E3228] active:scale-95"
                    >
                      <Phone size={13} />
                      <span>{lang === "mm" ? "ဖုန်းခေါ်ရန်" : "Call"}</span>
                    </a>

                    <a
                      href={person.viberHref}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#C89B54]/60 bg-[#FAF6EF] px-4 py-2 text-xs font-medium text-[#3E3228] transition hover:border-[#8C6239] hover:bg-[#F3ECE1] active:scale-95"
                    >
                      <MessageCircle size={13} className="text-[#8C6239]" />
                      <span>Viber</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
