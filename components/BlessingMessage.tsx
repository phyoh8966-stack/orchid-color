"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Flower2, Heart, Send, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface WishItem {
  id: string;
  name: string;
  message: string;
  time: string;
}

const DEFAULT_WISHES: WishItem[] = [
  {
    id: "1",
    name: "ဦးကျော်စွာ နှင့် ဒေါ်ခင်မာ",
    message:
      "မင်္ဂလာမောင်နှံ နှစ်ဦးသား သစ်ခွပန်းလို ကျက်သရေရှိပြီး နွေးထွေးအေးချမ်းတဲ့ ဘဝခရီးလေးကို လျှောက်လှမ်းရင်း အိုအောင်မင်းအောင် ပေါင်းဖက်နိုင်ကြပါစေ။",
    time: "Just now",
  },
  {
    id: "2",
    name: "Htet Aung & Friends",
    message:
      "May your life together always be filled with gentle grace, endless laughter, and quiet happiness. Congratulations!",
    time: "2 hours ago",
  },
  {
    id: "3",
    name: "ဆုမြတ်နိုး",
    message:
      "တစ်ဦးအပေါ်တစ်ဦး နားလည်မှု၊ ကြင်နာမှုတွေနဲ့ အမြဲတမ်း ပျော်ရွှင်အေးချမ်းတဲ့ မိသားစုဘဝလေး ဖြစ်ပါစေလို့ ဆုတောင်းပေးပါတယ်။",
    time: "5 hours ago",
  },
  {
    id: "4",
    name: "Kyaw Min & Su",
    message:
      "Wishing you a lifetime of love, understanding, and endless happy moments together.",
    time: "1 day ago",
  },
];

const INITIAL_VISIBLE = 4;

export default function BlessingMessage() {
  const { lang } = useLanguage();
  const [wishes, setWishes] = useState<WishItem[]>(DEFAULT_WISHES);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  useEffect(() => {
    const saved = localStorage.getItem("vvip_blessing_wishes");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed);
        }
      } catch {
        // ignore parse error
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish: WishItem = {
      id: Date.now().toString(),
      name: name.trim(),
      message: message.trim(),
      time: lang === "mm" ? "ယခုလေးတင်" : "Just now",
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    localStorage.setItem("vvip_blessing_wishes", JSON.stringify(updated));

    setName("");
    setMessage("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const visibleWishes = wishes.slice(0, visibleCount);
  const hasMore = visibleCount < wishes.length;

  return (
    <section
      id="blessings"
      className="relative overflow-hidden bg-[#FBF8FC] px-4 py-20 sm:px-8 sm:py-28"
    >
      {/* Background Video */}
      <video
        src="/blessing-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
      />

      {/* Soft Orchid Overlay (စာသားရှင်းလင်းစေရန်) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FBF8FC]/40 backdrop-blur-[1px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#9B72AA]/35 bg-white/80 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#6A4C7C] backdrop-blur-sm">
            <Sparkles className="h-3 w-3 text-[#9B72AA]" />
            <span>BLESSING MESSAGES</span>
          </div>
          <h2 className="font-display mt-2 text-3xl font-light italic leading-[1.4] tracking-wide text-[#3A2B42] sm:text-5xl">
            {lang === "mm" ? "မင်္ဂလာဆုတောင်းစကားများ" : "Wedding Blessings"}
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#6E5A7A] sm:text-sm">
            {lang === "mm"
              ? "မင်္ဂလာမောင်နှံအတွက် အမှတ်တရ ဆုတောင်းစကားလေးများ ရေးသားပေးပို့နိုင်ပါသည်"
              : "Leave a heartfelt note or blessing for the newlyweds"}
          </p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-[1px] w-10 bg-[#9B72AA]/45" />
            <Flower2 className="h-3.5 w-3.5 text-[#9B72AA]" />
            <span className="h-[1px] w-10 bg-[#9B72AA]/45" />
          </div>
        </motion.div>

        {/* Wish Input Form (Orchid Petal Card) */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75 }}
          onSubmit={handleSubmit}
          className="relative mx-auto mb-12 max-w-2xl overflow-hidden rounded-bl-xl rounded-br-[44px] rounded-tl-[44px] rounded-tr-xl border border-[#9B72AA]/35 bg-white/90 p-6 shadow-[0_18px_45px_rgba(106,76,124,0.12)] backdrop-blur-md sm:p-9"
        >
          <div className="pointer-events-none absolute inset-3 rounded-bl-lg rounded-br-[36px] rounded-tl-[36px] rounded-tr-lg border border-[#9B72AA]/20" />
          <Flower2
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-2 h-14 w-14 rotate-12 text-[#9B72AA]/15"
          />

          <div className="relative z-10 space-y-4">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#6A4C7C]">
                {lang === "mm" ? "လူကြီးမင်း၏ အမည် *" : "Your Name *"}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === "mm" ? "အမည် ထည့်သွင်းပါ" : "Enter your name"}
                className="w-full rounded-lg border border-[#9B72AA]/35 bg-[#FBF8FC]/80 px-4 py-2.5 text-sm text-[#3A2B42] placeholder-[#6E5A7A]/50 outline-none transition focus:border-[#6A4C7C] focus:bg-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#6A4C7C]">
                {lang === "mm" ? "ဆုတောင်းစကား *" : "Blessing Message *"}
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === "mm"
                    ? "ကြည်နူးဖွယ် ဆုတောင်းစကားလေး ရေးသားပေးပါ..."
                    : "Write your warm wishes for Shin Thant & Aye Myat..."
                }
                className="w-full resize-y rounded-lg border border-[#9B72AA]/35 bg-[#FBF8FC]/80 px-4 py-3 text-sm text-[#3A2B42] placeholder-[#6E5A7A]/50 outline-none transition focus:border-[#6A4C7C] focus:bg-white"
              />
            </div>
          </div>

          <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-4">
            {submitted ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <Heart className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600" />
                {lang === "mm"
                  ? "ဆုတောင်းစကား ပေးပို့ပြီးပါပြီ"
                  : "Thank you for your blessing!"}
              </span>
            ) : (
              <span className="text-[11px] text-[#6A4C7C]">
                {wishes.length}{" "}
                {lang === "mm" ? "ခု ရေးသားထားပါသည်" : "blessings shared"}
              </span>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full border border-[#6A4C7C] bg-[#6A4C7C] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FBF8FC] shadow-[0_8px_20px_rgba(106,76,124,0.25)] transition hover:scale-[1.03] hover:bg-[#3A2B42] hover:border-[#3A2B42] active:scale-95"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{lang === "mm" ? "ဆုတောင်းပို့မည်" : "Send Wish"}</span>
            </button>
          </div>
        </motion.form>

        {/* 2-Column Grid Wishes (Mobile: 1 col, Tablet/Desktop: 2 cols) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <AnimatePresence initial={false}>
            {visibleWishes.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="relative overflow-hidden rounded-bl-xl rounded-br-[36px] rounded-tl-[36px] rounded-tr-xl border border-[#9B72AA]/35 bg-white/88 px-6 py-7 text-center shadow-[0_12px_28px_rgba(106,76,124,0.1)] backdrop-blur-md sm:px-8 sm:py-8"
              >
                <div className="pointer-events-none absolute inset-2.5 rounded-bl-lg rounded-br-[28px] rounded-tl-[28px] rounded-tr-lg border border-[#9B72AA]/20" />
                <Flower2
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-2 h-11 w-11 rotate-12 text-[#9B72AA]/15"
                />
                <Flower2
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -left-2 h-10 w-10 -rotate-12 text-[#6A4C7C]/10"
                />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <p className="text-[13px] leading-relaxed text-[#6E5A7A] sm:text-sm sm:leading-7">
                    “{item.message}”
                  </p>

                  <div className="mt-5">
                    <div className="mx-auto mb-3 h-[1px] w-10 bg-[#9B72AA]/45" />
                    <p className="font-display text-base font-medium italic tracking-wide text-[#3A2B42]">
                      — {item.name}
                    </p>
                    <p className="mt-1 text-[10px] tracking-wider text-[#6A4C7C]/75">
                      {item.time}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Show More / Show Less Button */}
        {wishes.length > INITIAL_VISIBLE && (
          <div className="mt-8 text-center">
            {hasMore ? (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#9B72AA]/50 bg-white/90 px-6 py-2.5 text-xs font-medium text-[#6A4C7C] shadow-sm backdrop-blur-sm transition hover:border-[#6A4C7C] hover:bg-[#F5EEF8]"
              >
                <span>
                  {lang === "mm"
                    ? `ဆုတောင်းစာများ ထပ်ကြည့်ရန် (${wishes.length - visibleCount})`
                    : `Show More (${wishes.length - visibleCount} more)`}
                </span>
                <ChevronDown className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setVisibleCount(INITIAL_VISIBLE)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#9B72AA]/50 bg-white/90 px-6 py-2.5 text-xs font-medium text-[#6A4C7C] shadow-sm backdrop-blur-sm transition hover:border-[#6A4C7C] hover:bg-[#F5EEF8]"
              >
                <span>{lang === "mm" ? "ပြန်လည်သိမ်းဆည်းရန်" : "Show Less"}</span>
                <ChevronUp className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
