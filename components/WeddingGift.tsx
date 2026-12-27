"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Copy, Gift, Heart } from "lucide-react";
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
      className="relative overflow-hidden bg-[#FAF6EF] px-4 py-20 text-center sm:px-6 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-[#C89B54]/45 bg-[#FFFDF9] px-7 py-12 shadow-[0_22px_55px_rgba(140,98,57,0.12)] sm:px-10 sm:py-14"
        >
          {/* အတွင်းဘောင် နှစ်ထပ် (Botanical Card Style) */}
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#C89B54]/35" />
          <div className="pointer-events-none absolute inset-4 rounded-lg border border-[#C89B54]/20" />

          {/* ထောင့် ၄ ထောင့် အလှဆင် သစ်ရွက်/ပန်းနွယ် (Honey Gold) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-2.5 text-lg text-[#C89B54]/70"
          >
            ❧
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-2.5 -scale-x-100 text-lg text-[#C89B54]/70"
          >
            ❧
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 left-3 -scale-y-100 text-lg text-[#C89B54]/70"
          >
            ❧
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 right-3 -scale-x-100 -scale-y-100 text-lg text-[#C89B54]/70"
          >
            ❧
          </span>

          <div className="relative z-10">
            {/* Icon */}
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#C89B54]/45 bg-[#F3ECE1] text-[#8C6239]">
              <Gift className="h-5 w-5" />
            </div>

            {/* Heading */}
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8C6239]">
              With Love &amp; Gratitude
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-wide text-[#3E3228] sm:text-3xl">
              {lang === "mm" ? "မင်္ဂလာလက်ဖွဲ့" : "Wedding Gift"}
            </h2>

            {/* Divider */}
            <div className="my-5 flex items-center justify-center gap-3">
              <span className="h-[1px] w-10 bg-[#C89B54]/45" />
              <Heart className="h-3 w-3 fill-[#C89B54] text-[#C89B54]" />
              <span className="h-[1px] w-10 bg-[#C89B54]/45" />
            </div>

            {/* Message */}
            <p className="text-xs leading-relaxed text-[#5A493A] sm:text-sm sm:leading-7">
              {lang === "mm"
                ? "ချစ်ခင်ရပါသော မိတ်ဆွေများ၏ ကြွရောက်ချီးမြှင့်မှုသည် ကျွန်ုပ်တို့အတွက် အကောင်းဆုံး မင်္ဂလာလက်ဆောင် ဖြစ်ပါသည်။ မေတ္တာလက်ဆောင် ပေးပို့လိုပါက အောက်ပါ KBZPay ဖြင့် scan ဖတ်၍ ပေးပို့နိုင်ပါသည်။"
                : "Your presence and blessings are the greatest gift we could ask for. Should you wish to honor us with a wedding gift, you may kindly scan the KBZPay QR code below."}
            </p>

            {/* Clean Linen QR Code Frame */}
            <div className="mx-auto mt-7 max-w-[230px] rounded-xl border border-[#C89B54]/40 bg-[#FAF6EF] p-3 shadow-[0_10px_28px_rgba(140,98,57,0.1)]">
              <div className="overflow-hidden rounded-lg border border-[#C89B54]/20 bg-white">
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
              <p className="text-sm font-semibold tracking-wide text-[#3E3228]">
                Aung Ko &amp; May Thu (Demo)
              </p>
              <p className="text-xs tracking-wider text-[#8C6239]">
                09-XXXXXXXXX
              </p>
            </div>

            {/* Copy Button */}
            <button
              type="button"
              onClick={copyDemoGiftInfo}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#8C6239]/50 bg-[#8C6239] px-6 py-2.5 text-xs font-medium tracking-wide text-[#FAF6EF] shadow-[0_8px_20px_rgba(140,98,57,0.2)] transition duration-300 hover:scale-[1.03] hover:bg-[#3E3228] active:scale-95"
            >
              {copied ? (
                <Check size={14} className="text-emerald-200" />
              ) : (
                <Copy size={14} className="text-[#FAF6EF]" />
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
              <p aria-live="polite" className="mt-2.5 text-xs text-[#8C6239]">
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
