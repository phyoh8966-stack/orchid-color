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
      className="fixed right-4 top-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-[#9B72AA]/55 bg-white/90 px-3.5 py-1.5 text-xs font-semibold shadow-[0_8px_24px_rgba(106,76,124,0.16)] backdrop-blur-md transition hover:scale-105 hover:border-[#6A4C7C] hover:bg-[#F5EEF8] active:scale-95"
    >
      <Globe className="h-3.5 w-3.5 text-[#9B72AA]" />
      <span
        className={
          lang === "mm"
            ? "font-bold text-[#3A2B42]"
            : "font-normal text-[#6A4C7C]/60"
        }
      >
        မြန်မာ
      </span>
      <span className="text-[#9B72AA]/50">|</span>
      <span
        className={
          lang === "en"
            ? "font-bold text-[#3A2B42]"
            : "font-normal text-[#6A4C7C]/60"
        }
      >
        EN
      </span>
    </button>
  );
}
