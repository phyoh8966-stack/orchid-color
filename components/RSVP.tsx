"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Flower2, Send } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbwTWYW00HkYvJobJ0jitTAen06L47uJHKnwSrrmo3Gbo9m_HHb7v40aAR1evkhckfW-1Q/exec";

export type RSVPEntry = {
  id: string;
  name: string;
  attendance: string;
  guests: string;
  food?: string;
  phone: string;
  wish: string;
  submittedAt: string;
};

export default function RSVP() {
  const { lang } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasError(false);
    setSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newEntry: RSVPEntry = {
      id: String(Date.now()),
      name: String(formData.get("name") ?? "").trim(),
      attendance: String(formData.get("attendance") ?? ""),
      guests: String(formData.get("guests") ?? "1"),
      phone: String(formData.get("phone") ?? "").trim(),
      wish: String(formData.get("wish") ?? "").trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(newEntry),
      });

      form.reset();
      setSubmitted(true);
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.72 },
        colors: ["#9B72AA", "#6A4C7C", "#FBF8FC", "#DECBE8"],
      });
    } catch (submitError) {
      console.error("Unable to save wedding RSVP.", submitError);
      setHasError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-gradient-to-b from-[#EFE5F5] via-[#F5EEF8] to-[#FBF8FC] px-4 py-20 sm:px-8 sm:py-28"
    >
      {/* Subtle Orchid Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#9B72AA]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-xl">
        {/* Orchid Petal Stationery Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-bl-xl rounded-br-[44px] rounded-tl-[44px] rounded-tr-xl border border-[#9B72AA]/35 bg-white/95 px-7 py-12 shadow-[0_22px_55px_rgba(106,76,124,0.12)] backdrop-blur-sm sm:px-14 sm:py-16"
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

          <div className="relative z-10">
            {/* အပေါ်ပိုင်း Heading */}
            <div className="text-center">
              <p className="font-display text-2xl font-light tracking-[0.22em] text-[#3A2B42] sm:text-3xl">
                {lang === "mm" ? "RSVP • နိုဝင်ဘာ ၃၀" : "RSVP BY 11.30"}
              </p>
              <p className="mt-2.5 text-[11px] uppercase tracking-[0.2em] text-[#6A4C7C] sm:text-xs">
                {lang === "mm"
                  ? "ကြွရောက်နိုင်ခြင်း ရှိ/မရှိ အကြောင်းပြန်ကြားပေးပါရန်"
                  : "Kindly respond by November 30, 2026"}
              </p>

              {/* Orchid Divider */}
              <div className="mx-auto my-7 flex items-center justify-center gap-3">
                <span className="h-[1px] w-10 bg-[#9B72AA]/45" />
                <Flower2 className="h-3.5 w-3.5 text-[#9B72AA]" />
                <span className="h-[1px] w-10 bg-[#9B72AA]/45" />
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6A4C7C]">
                {lang === "mm" ? "အမည်အပြည့်အစုံ *" : "Full Name *"}
                <input
                  required
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  className="mt-1.5 w-full border-b border-[#9B72AA]/40 bg-transparent px-0 py-2.5 text-sm font-normal normal-case tracking-normal text-[#3A2B42] placeholder-[#6E5A7A]/50 outline-none transition focus:border-[#6A4C7C]"
                  placeholder={
                    lang === "mm" ? "အမည် ထည့်သွင်းပါ" : "Enter your full name"
                  }
                />
              </label>

              {/* Attendance Radio */}
              <fieldset className="pt-1 text-center">
                <legend className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6A4C7C]">
                  {lang === "mm" ? "တက်ရောက်မှု အတည်ပြုချက် *" : "Attendance *"}
                </legend>
                <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
                  <label className="flex cursor-pointer items-center gap-2 border-b border-transparent pb-1 text-xs uppercase tracking-[0.1em] text-[#6E5A7A] transition hover:text-[#3A2B42] has-[:checked]:border-[#6A4C7C] has-[:checked]:font-semibold has-[:checked]:text-[#3A2B42]">
                    <input
                      required
                      type="radio"
                      name="attendance"
                      value="Joyfully accepts"
                      className="accent-[#6A4C7C]"
                    />
                    <span>
                      {lang === "mm"
                        ? "ဝမ်းမြောက်စွာ တက်ရောက်ပါမည်"
                        : "Happily Accepts"}
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-center gap-2 border-b border-transparent pb-1 text-xs uppercase tracking-[0.1em] text-[#6E5A7A] transition hover:text-[#3A2B42] has-[:checked]:border-[#6A4C7C] has-[:checked]:font-semibold has-[:checked]:text-[#3A2B42]">
                    <input
                      required
                      type="radio"
                      name="attendance"
                      value="Regretfully declines"
                      className="accent-[#6A4C7C]"
                    />
                    <span>
                      {lang === "mm" ? "မတက်ရောက်နိုင်ပါ" : "Sadly Declines"}
                    </span>
                  </label>
                </div>
              </fieldset>

              {/* Guests & Phone 2-Column Row */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6A4C7C]">
                  {lang === "mm" ? "လူဦးရေ" : "Guests"}
                  <select
                    name="guests"
                    defaultValue="1"
                    className="mt-1.5 w-full border-b border-[#9B72AA]/40 bg-transparent py-2.5 text-sm font-normal normal-case tracking-normal text-[#3A2B42] outline-none transition focus:border-[#6A4C7C]"
                  >
                    {[1, 2, 3, 4, 5, 6].map((number) => (
                      <option
                        key={number}
                        value={number}
                        className="bg-white text-[#3A2B42]"
                      >
                        {lang === "mm"
                          ? `${number} ဦး`
                          : `${number} ${number === 1 ? "Guest" : "Guests"}`}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6A4C7C]">
                  {lang === "mm" ? "ဖုန်းနံပါတ်" : "Phone"}
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={30}
                    className="mt-1.5 w-full border-b border-[#9B72AA]/40 bg-transparent px-0 py-2.5 text-sm font-normal normal-case tracking-normal text-[#3A2B42] placeholder-[#6E5A7A]/50 outline-none transition focus:border-[#6A4C7C]"
                    placeholder={lang === "mm" ? "09-..." : "Optional"}
                  />
                </label>
              </div>

              {/* Wishes */}
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6A4C7C]">
                {lang === "mm"
                  ? "ဆုမွန်ကောင်းစကား"
                  : "Wishes for the Couple"}
                <textarea
                  name="wish"
                  rows={3}
                  maxLength={500}
                  className="mt-1.5 w-full resize-y border-b border-[#9B72AA]/40 bg-transparent px-0 py-2.5 text-sm font-normal normal-case leading-relaxed tracking-normal text-[#3A2B42] placeholder-[#6E5A7A]/50 outline-none transition focus:border-[#6A4C7C]"
                  placeholder={
                    lang === "mm"
                      ? "ကြည်နူးဖွယ် ဆုမွန်ကောင်းစကားလေး ရေးသားပေးပါ..."
                      : "Write your warm wishes..."
                  }
                />
              </label>

              {/* Error / Success Messages */}
              {hasError && (
                <p
                  role="alert"
                  className="text-center text-xs leading-relaxed text-rose-700"
                >
                  {lang === "mm"
                    ? "ပေးပို့၍မရပါ။ အင်တာနက်လိုင်း စစ်ဆေးပြီး ထပ်မံကြိုးစားကြည့်ပါ။"
                    : "Unable to send your RSVP. Please try again."}
                </p>
              )}
              {submitted && (
                <p
                  role="status"
                  className="rounded-lg border border-[#9B72AA]/35 bg-[#F5EEF8] px-4 py-3 text-center text-xs leading-relaxed text-[#3A2B42]"
                >
                  {lang === "mm"
                    ? "ကျေးဇူးတင်ပါသည်! လူကြီးမင်း၏ အကြောင်းပြန်ကြားချက်ကို လက်ခံရရှိပါပြီ။"
                    : "Thank you! Your RSVP and warm wishes have been received."}
                </p>
              )}

              {/* Submit Button */}
              <div className="pt-4 text-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#6A4C7C] bg-[#6A4C7C] px-10 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FBF8FC] shadow-[0_8px_22px_rgba(106,76,124,0.25)] transition duration-300 hover:scale-[1.02] hover:bg-[#3A2B42] hover:border-[#3A2B42] active:scale-95 disabled:opacity-50"
                >
                  <span>
                    {submitting
                      ? lang === "mm"
                        ? "ပေးပို့နေပါသည်..."
                        : "Sending..."
                      : lang === "mm"
                      ? "အတည်ပြုပေးပို့မည်"
                      : "Confirm RSVP"}
                  </span>
                  <Send size={13} />
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
