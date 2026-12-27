"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Send } from "lucide-react";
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
        colors: ["#C89B54", "#8C6239", "#FAF6EF", "#E5D5BA"],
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
      className="relative overflow-hidden bg-[#FAF6EF] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-xl">
        {/* Minimalist Stationery Card (The Knot Style) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden border border-[#C89B54]/35 bg-[#FFFDF9] px-7 py-12 shadow-[0_20px_50px_rgba(140,98,57,0.10)] sm:px-14 sm:py-16"
        >
          {/* အပေါ်ပိုင်း Heading */}
          <div className="text-center">
            <p className="font-display text-2xl font-light tracking-[0.22em] text-[#3E3228] sm:text-3xl">
              {lang === "mm" ? "RSVP • နိုဝင်ဘာ ၃၀" : "RSVP BY 11.30"}
            </p>
            <p className="mt-2.5 text-[11px] uppercase tracking-[0.2em] text-[#8C6239] sm:text-xs">
              {lang === "mm"
                ? "ကြွရောက်နိုင်ခြင်း ရှိ/မရှိ အကြောင်းပြန်ကြားပေးပါရန်"
                : "Kindly respond by November 30, 2026"}
            </p>

            {/* Minimalist Divider Line */}
            <div className="mx-auto my-7 h-[1px] w-16 bg-[#C89B54]/45" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
              {lang === "mm" ? "အမည်အပြည့်အစုံ *" : "Full Name *"}
              <input
                required
                name="name"
                autoComplete="name"
                maxLength={100}
                className="mt-1.5 w-full border-b border-[#C89B54]/40 bg-transparent px-0 py-2.5 text-sm font-normal normal-case tracking-normal text-[#3E3228] placeholder-[#8C6239]/45 outline-none transition focus:border-[#3E3228]"
                placeholder={
                  lang === "mm" ? "အမည် ထည့်သွင်းပါ" : "Enter your full name"
                }
              />
            </label>

            {/* Attendance Radio (The Knot Minimalist Horizontal Style) */}
            <fieldset className="pt-1 text-center">
              <legend className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
                {lang === "mm" ? "တက်ရောက်မှု အတည်ပြုချက် *" : "Attendance *"}
              </legend>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
                <label className="flex cursor-pointer items-center gap-2 border-b border-transparent pb-1 text-xs uppercase tracking-[0.1em] text-[#5A493A] transition hover:text-[#3E3228] has-[:checked]:border-[#8C6239] has-[:checked]:font-semibold has-[:checked]:text-[#3E3228]">
                  <input
                    required
                    type="radio"
                    name="attendance"
                    value="Joyfully accepts"
                    className="accent-[#8C6239]"
                  />
                  <span>
                    {lang === "mm"
                      ? "ဝမ်းမြောက်စွာ တက်ရောက်ပါမည်"
                      : "Happily Accepts"}
                  </span>
                </label>

                <label className="flex cursor-pointer items-center gap-2 border-b border-transparent pb-1 text-xs uppercase tracking-[0.1em] text-[#5A493A] transition hover:text-[#3E3228] has-[:checked]:border-[#8C6239] has-[:checked]:font-semibold has-[:checked]:text-[#3E3228]">
                  <input
                    required
                    type="radio"
                    name="attendance"
                    value="Regretfully declines"
                    className="accent-[#8C6239]"
                  />
                  <span>
                    {lang === "mm" ? "မတက်ရောက်နိုင်ပါ" : "Sadly Declines"}
                  </span>
                </label>
              </div>
            </fieldset>

            {/* Guests & Phone 2-Column Row */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
                {lang === "mm" ? "လူဦးရေ" : "Guests"}
                <select
                  name="guests"
                  defaultValue="1"
                  className="mt-1.5 w-full border-b border-[#C89B54]/40 bg-transparent py-2.5 text-sm font-normal normal-case tracking-normal text-[#3E3228] outline-none transition focus:border-[#3E3228]"
                >
                  {[1, 2, 3, 4, 5, 6].map((number) => (
                    <option
                      key={number}
                      value={number}
                      className="bg-[#FFFDF9] text-[#3E3228]"
                    >
                      {lang === "mm"
                        ? `${number} ဦး`
                        : `${number} ${number === 1 ? "Guest" : "Guests"}`}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
                {lang === "mm" ? "ဖုန်းနံပါတ်" : "Phone"}
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  className="mt-1.5 w-full border-b border-[#C89B54]/40 bg-transparent px-0 py-2.5 text-sm font-normal normal-case tracking-normal text-[#3E3228] placeholder-[#8C6239]/45 outline-none transition focus:border-[#3E3228]"
                  placeholder={lang === "mm" ? "09-..." : "Optional"}
                />
              </label>
            </div>

            {/* Wishes */}
            <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C6239]">
              {lang === "mm"
                ? "ဆုမွန်ကောင်းစကား"
                : "Wishes for the Couple"}
              <textarea
                name="wish"
                rows={3}
                maxLength={500}
                className="mt-1.5 w-full resize-y border-b border-[#C89B54]/40 bg-transparent px-0 py-2.5 text-sm font-normal normal-case leading-relaxed tracking-normal text-[#3E3228] placeholder-[#8C6239]/45 outline-none transition focus:border-[#3E3228]"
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
                className="border border-[#C89B54]/40 bg-[#FAF6EF] px-4 py-3 text-center text-xs leading-relaxed text-[#3E3228]"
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
                className="inline-flex items-center gap-2.5 border border-[#3E3228] bg-[#3E3228] px-10 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FAF6EF] transition duration-300 hover:bg-[#8C6239] hover:border-[#8C6239] active:scale-95 disabled:opacity-50"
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
        </motion.div>
      </div>
    </section>
  );
}
