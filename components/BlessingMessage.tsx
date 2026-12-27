"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, Heart } from "lucide-react";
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
      "မင်္ဂလာမောင်နှံ နှစ်ဦးသား ပျားရည်လို ချိုမြိန်နွေးထွေးတဲ့ ဘဝခရီးလေးကို လျှောက်လှမ်းရင်း အိုအောင်မင်းအောင် ပေါင်းဖက်နိုင်ကြပါစေ။",
    time: "Just now",
  },
  {
    id: "2",
    name: "Htet Aung & Friends",
    message:
      "May your life together always be filled with gentle warmth, endless laughter, and quiet happiness. Congratulations!",
    time: "2 hours ago",
  },
  {
    id: "3",
    name: "ဆုမြတ်နိုး",
    message:
      "တစ်ဦးအပေါ်တစ်ဦး နားလည်မှု၊ ကြင်နာမှုတွေနဲ့ အမြဲတမ်း ပျော်ရွှင်အေးချမ်းတဲ့ မိသားစုဘဝလေး ဖြစ်ပါစေလို့ ဆုတောင်းပေးပါတယ်။",
    time: "5 hours ago",
  },
];

export default function BlessingMessage() {
  const { lang } = useLanguage();
  const [wishes, setWishes] = useState<WishItem[]>(DEFAULT_WISHES);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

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

  return (
    <section
      id="blessings"
      className="relative overflow-hidden bg-[#FAF6EF] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#C89B54]/40 bg-[#F3ECE1] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8C6239]">
            <Sparkles className="h-3 w-3 text-[#C89B54]" />
            <span>BLESSING MESSAGES</span>
          </div>
          <h2 className="font-display mt-2 text-3xl font-light italic tracking-wide text-[#3E3228] sm:text-5xl">
            {lang === "mm" ? "မင်္ဂလာဆုတောင်းစကားများ" : "Wedding Blessings"}
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#5A493A] sm:text-sm">
            {lang === "mm"
              ? "မင်္ဂလာမောင်နှံအတွက် အမှတ်တရ ဆုတောင်းစကားလေးများ ရေးသားပေးပို့နိုင်ပါသည်"
              : "Leave a heartfelt note or blessing for the newlyweds"}
          </p>
        </motion.div>

        {/* Wish Input Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75 }}
          onSubmit={handleSubmit}
          className="relative mx-auto mb-12 max-w-2xl rounded-xl border-[6px] border-[#EAE0D0] bg-[#FFFDF9] p-6 shadow-[0_18px_45px_rgba(140,98,57,0.10)] outline outline-1 -outline-offset-[10px] outline-[#C89B54]/35 sm:p-9"
        >
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#8C6239]">
                {lang === "mm" ? "လူကြီးမင်း၏ အမည် *" : "Your Name *"}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === "mm" ? "အမည် ထည့်သွင်းပါ" : "Enter your name"}
                className="w-full rounded-lg border border-[#C89B54]/35 bg-[#FAF6EF]/60 px-4 py-2.5 text-sm text-[#3E3228] placeholder-[#8C6239]/50 outline-none transition focus:border-[#8C6239] focus:bg-[#FFFDF9]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#8C6239]">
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
                className="w-full resize-y rounded-lg border border-[#C89B54]/35 bg-[#FAF6EF]/60 px-4 py-3 text-sm text-[#3E3228] placeholder-[#8C6239]/50 outline-none transition focus:border-[#8C6239] focus:bg-[#FFFDF9]"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            {submitted ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <Heart className="h-3.5 w-3.5 fill-emerald-600 text-emerald-600" />
                {lang === "mm"
                  ? "ဆုတောင်းစကား ပေးပို့ပြီးပါပြီ"
                  : "Thank you for your blessing!"}
              </span>
            ) : (
              <span className="text-[11px] text-[#8C6239]">
                {wishes.length}{" "}
                {lang === "mm" ? "ခု ရေးသားထားပါသည်" : "blessings shared"}
              </span>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full border border-[#8C6239] bg-[#8C6239] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FAF6EF] shadow-[0_8px_20px_rgba(140,98,57,0.2)] transition hover:scale-[1.03] hover:bg-[#3E3228] hover:border-[#3E3228] active:scale-95"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{lang === "mm" ? "ဆုတောင်းပို့မည်" : "Send Wish"}</span>
            </button>
          </div>
        </motion.form>

        {/* Horizontal Swipeable Wishes Carousel (ဖုန်း + လက်ပ်တော့ ဘေးတိုက်ပေါ်မည်) */}
        <div className="mb-3 flex items-center justify-center gap-2 text-[11px] text-[#8C6239]/80">
          <span>
            {lang === "mm"
              ? "← ဘေးတိုက်ပွတ်ဆွဲ၍ ဖတ်နိုင်ပါသည် →"
              : "← Swipe horizontally to read more →"}
          </span>
        </div>

        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 pt-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <AnimatePresence initial={false}>
            {wishes.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="relative w-[84%] shrink-0 snap-center overflow-hidden rounded-xl border-[6px] border-[#EAE0D0] bg-[#FFFDF9] px-7 py-8 text-center shadow-[0_12px_28px_rgba(140,98,57,0.09)] sm:w-[360px] sm:px-9 sm:py-9"
              >
                {/* Minted-inspired Inner Corner Frame */}
                <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#C89B54]/40" />

                {/* ထောင့် ၄ ထောင့် အဝိုက်အချိုင့် */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#C89B54]/40 bg-[#FAF6EF]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full border border-[#C89B54]/40 bg-[#FAF6EF]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-5 w-5 rounded-full border border-[#C89B54]/40 bg-[#FAF6EF]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-5 w-5 rounded-full border border-[#C89B54]/40 bg-[#FAF6EF]"
                />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <p className="text-sm leading-relaxed text-[#5A493A] sm:text-[15px] sm:leading-7">
                    “{item.message}”
                  </p>

                  <div className="mt-5">
                    <div className="mx-auto mb-3 h-[1px] w-10 bg-[#C89B54]/45" />
                    <p className="font-display text-base font-medium italic tracking-wide text-[#3E3228] sm:text-lg">
                      — {item.name}
                    </p>
                    <p className="mt-1 text-[10px] tracking-wider text-[#8C6239]/75">
                      {item.time}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
