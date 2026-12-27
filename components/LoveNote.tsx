"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function LoveNote() {
  const { lang } = useLanguage();

  return (
    <section
      id="love-note"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#FAF6EF] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-md">
        {/* Wedding Letter Keepsake Card with love-note-bg.jpg */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            backgroundImage: "url('/love-note-bg.jpg')",
          }}
          className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-[#C89B54]/35 bg-[#FFFDF9] bg-cover bg-center shadow-[0_22px_55px_rgba(140,98,57,0.12)]"
        >
          <div className="absolute inset-0 flex flex-col justify-between px-8 py-12 text-center sm:px-12 sm:py-14">
            {/* Top Heading */}
            <div className="mt-4 sm:mt-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8C6239]">
                {lang === "mm" ? "မေတ္တာဖြင့် ကျေးဇူးတင်လွှာ" : "A Note of Gratitude"}
              </p>

              <h2 className="font-display mt-2 text-2xl font-light italic tracking-wide text-[#3E3228] sm:text-3xl">
                {lang === "mm" ? "ကျေးဇူးအထူးတင်ရှိပါသည်" : "Thank You"}
              </h2>

              <div className="mx-auto mt-3 flex items-center justify-center gap-3">
                <span className="h-[1px] w-10 bg-[#C89B54]/50" />
                <Heart className="h-3 w-3 fill-[#C89B54]/80 text-[#C89B54]" />
                <span className="h-[1px] w-10 bg-[#C89B54]/50" />
              </div>
            </div>

            {/* Body Message */}
            <div className="my-auto max-w-[290px] self-center">
              <p className="text-xs leading-[1.95] text-[#5A493A] sm:text-sm sm:leading-[2]">
                {lang === "mm"
                  ? "ကျွန်ုပ်တို့နှစ်ဦး၏ ဘဝခရီးသစ်ကို စတင်မည့် ဤအမှတ်တရနေ့ရက်လေးတွင် မေတ္တာအပြည့်ဖြင့် ကြွရောက်ချီးမြှင့် ဆုတောင်းမေတ္တာပို့သပေးကြပါသော နှစ်ဖက်မိဘဆွေမျိုး မိတ်သင်္ဂဟအပေါင်းတို့အား လှိုက်လှဲစွာ ကျေးဇူးအထူးတင်ရှိအပ်ပါသည်။"
                  : "As we begin our new chapter together, your presence, warm wishes, and blessings mean the world to us. Thank you for celebrating our love and making this day truly unforgettable."}
              </p>
            </div>

            {/* Bottom Signature */}
            <div className="mb-3 border-t border-[#C89B54]/30 pt-4 sm:mb-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8C6239]">
                {lang === "mm" ? "ထာဝရ မေတ္တာဖြင့်" : "With Endless Love,"}
              </p>
              <p className="font-display mt-1.5 text-lg font-medium italic tracking-wide text-[#3E3228] sm:text-xl">
                {lang === "mm"
                  ? "ရှင်းသန့် နှင့် အေးမြတ်"
                  : "Shin Thant & Aye Myat"}
              </p>
              <p className="mt-1 text-[10px] tracking-[0.22em] text-[#8C6239]/80">
                07 . 12 . 2026
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
