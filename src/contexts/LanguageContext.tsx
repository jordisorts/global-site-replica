import React, { createContext, useContext, useMemo } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import ca from "@/i18n/ca.json";
import es from "@/i18n/es.json";
import en from "@/i18n/en.json";

export type Lang = "ca" | "es" | "en";

const translations: Record<Lang, typeof en> = { ca, es, en };

interface LanguageContextType {
  lang: Lang;
  t: typeof en;
  setLang: (lang: Lang) => void;
  langLabel: Record<Lang, string>;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { lang: paramLang } = useParams<{ lang: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const lang: Lang = (["ca", "es", "en"].includes(paramLang || "") ? paramLang : "en") as Lang;
  const t = useMemo(() => translations[lang], [lang]);

  const setLang = (newLang: Lang) => {
    const newPath = location.pathname.replace(`/${lang}`, `/${newLang}`);
    navigate(newPath);
  };

  const langLabel: Record<Lang, string> = { ca: "CAT", es: "ESP", en: "ENG" };

  return (
    <LanguageContext.Provider value={{ lang, t, setLang, langLabel }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
