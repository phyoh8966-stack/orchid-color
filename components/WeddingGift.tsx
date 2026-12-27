"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Copy, Flower2, Gift } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function WeddingGift() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copyDemoGiftInfo() {
    try {
      await navigator.clipboard.writeText(
        "KBZPay recipient: Aung Ko & May Thu (Demo)\nPhone: 09-XXXXXXXXX"
      );
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 3000);
    } catch (error) {
      console.error("Unable to copy demo gift information.", error);
      setCopyError(true);
    }
  }

  return (
    <section
      id="wedding-gift"
      className="relative overflow-hidden bg-gradient-to-b from-[#FBF8FC] via-[#F5EEF8] to-[#EFE5F5] px-4 py-20 text-center sm:px-6 sm:py-28"
    >
      {/* Subtle Orchid Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9B72AA]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-bl-xl rounded-br-[44px] rounded-tl-[44px] rounded-tr-xl border border-[#9B72AA]/35 bg-white/95 px-7 py-12 shadow-[0_22px_55px_rgba(106,76,124,0.14)] backdrop-blur-sm sm:px-10 sm:py-14"
        >
          {/* အတွင်းဘောင် နှစ်ထပ် (Orchid Card Style) */}
          <div className="pointer-events-none absolute inset-3 rounded-bl-lg rounded-br-[36px] rounded-tl-[36px] rounded-tr-lg border border-[#9B72AA]/25" />
          <div className="pointer-events-none absolute inset-4 rounded-bl-md rounded-br-[30px] rounded-tl-[30px] rounded-tr-md border border-[#9B72AA]/15" />

          {/* ထောင့် ၂ ထောင့် အလှဆင် သစ်ခွပန်းပွင့် */}
          <Flower2
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-2 h-16 w-16 rotate-12 text-[#9B72AA]/15"
          />
          <Flower2
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 -left-3 h-14 w-14 -rotate-12 text-[#6A4C7C]/10"
          />

          <div className="relative z-10">
            {/* Icon */}
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#9B72AA]/40 bg-[#F5EEF8] text-[#6A4C7C]">
              <Gift className="h-5 w-5" />
            </div>

            {/* Heading */}
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6A4C7C]">
              With Love &amp; Gratitude
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-wide text-[#3A2B42] sm:text-3xl">
              {lang === "mm" ? "မင်္ဂလာလက်ဖွဲ့" : "Wedding Gift"}
            </h2>

            {/* Divider */}
            <div className="my-5 flex items-center justify-center gap-3">
              <span className="h-[1px] w-10 bg-[#9B72AA]/45" />
              <Flower2 className="h-3.5 w-3.5 text-[#9B72AA]" />
              <span className="h-[1px] w-10 bg-[#9B72AA]/45" />
            </div>

            {/* Message */}
            <p className="text-xs leading-relaxed text-[#6E5A7A] sm:text-sm sm:leading-7">
              {lang === "mm"
                ? "ချစ်ခင်ရပါသော မိတ်ဆွေများ၏ ကြွရောက်ချီးမြှင့်မှုသည် ကျွန်ုပ်တို့အတွက် အကောင်းဆုံး မင်္ဂလာလက်ဆောင် ဖြစ်ပါသည်။ မေတ္တာလက်ဆောင် ပေးပို့လိုပါက အောက်ပါ KBZPay ဖြင့် scan ဖတ်၍ ပေးပို့နိုင်ပါသည်။"
                : "Your presence and blessings are the greatest gift we could ask for. Should you wish to honor us with a wedding gift, you may kindly scan the KBZPay QR code below."}
            </p>

            {/* Clean Orchid QR Code Frame */}
            <div className="mx-auto mt-7 max-w-[230px] rounded-2xl border border-[#9B72AA]/35 bg-[#FBF8FC] p-3 shadow-[0_10px_28px_rgba(106,76,124,0.12)]">
              <div className="overflow-hidden rounded-xl border border-[#9B72AA]/20 bg-white">
                <Image
                  src="/demo-kpay.png"
                  alt="Demo KBZPay QR code"
                  width={1792}
                  height={2400}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            {/* Account Info */}
            <div className="mt-5 space-y-1">
              <p className="text-sm font-semibold tracking-wide text-[#3A2B42]">
                Aung Ko &amp; May Thu (Demo)
              </p>
              <p className="text-xs tracking-wider text-[#6A4C7C]">
                09-XXXXXXXXX
              </p>
            </div>

            {/* Copy Button */}
            <button
              type="button"
              onClick={copyDemoGiftInfo}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#6A4C7C]/40 bg-[#6A4C7C] px-6 py-2.5 text-xs font-medium tracking-wide text-[#FBF8FC] shadow-[0_8px_20px_rgba(106,76,124,0.25)] transition duration-300 hover:scale-[1.03] hover:bg-[#3A2B42] active:scale-95"
            >
              {copied ? (
                <Check size={14} className="text-emerald-200" />
              ) : (
                <Copy size={14} className="text-[#FBF8FC]" />
              )}
              <span>
                {lang === "mm"
                  ? "အကောင့်အချက်အလက် ကူးယူရန်"
                  : "Copy gift account info"}
              </span>
            </button>

            {copied && (
              <p aria-live="polite" className="mt-2.5 text-xs text-emerald-700">
                {lang === "mm"
                  ? "အကောင့်အချက်အလက် ကူးယူပြီးပါပြီ။"
                  : "Gift account info copied."}
              </p>
            )}

            {copyError && (
              <p aria-live="polite" className="mt-2.5 text-xs text-[#6A4C7C]">
                {lang === "mm"
                  ? "ကူးယူ၍မရပါ။ အကောင့်အမည်နှင့် ဖုန်းနံပါတ်ကို ကိုယ်တိုင်ရွေးချယ်ကူးယူပေးပါ။"
                  : "Copy is unavailable. Please select the account name and phone number to copy them."}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
