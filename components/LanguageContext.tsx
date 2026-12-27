"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Globe } from "lucide-react";

export type Language = "mm" | "en";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "mm",
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("mm");

  const toggleLang = () => {
    setLang((prev) => (prev === "mm" ? "en" : "mm"));
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageToggleButton() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label="Switch language between Myanmar and English"
      className="fixed right-4 top-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-[#C89B54]/60 bg-[#FFFDF9]/90 px-3.5 py-1.5 text-xs font-semibold shadow-[0_8px_24px_rgba(140,98,57,0.16)] backdrop-blur-md transition hover:scale-105 hover:border-[#8C6239] hover:bg-[#FAF6EF] active:scale-95"
    >
      <Globe className="h-3.5 w-3.5 text-[#C89B54]" />
      <span
        className={
          lang === "mm"
            ? "font-bold text-[#3E3228]"
            : "font-normal text-[#8C6239]/60"
        }
      >
        မြန်မာ
      </span>
      <span className="text-[#C89B54]/50">|</span>
      <span
        className={
          lang === "en"
            ? "font-bold text-[#3E3228]"
            : "font-normal text-[#8C6239]/60"
        }
      >
        EN
      </span>
    </button>
  );
}
