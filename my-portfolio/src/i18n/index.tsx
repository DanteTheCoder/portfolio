import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import en, { type Dict } from "./en";
import de from "./de";
import tr from "./tr";

export type Lang = "en" | "de" | "tr";
export const LANGS: Lang[] = ["en", "de", "tr"];

const DICTS: Record<Lang, Dict> = { en, de, tr };
const isLang = (v: string | null): v is Lang => !!v && (LANGS as string[]).includes(v);
const STORAGE_KEY = "lang";

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (isLang(fromUrl)) return fromUrl;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (isLang(stored)) return stored;
  const browser = navigator.language?.toLowerCase().slice(0, 2) ?? null;
  return isLang(browser) ? browser : "en";
}

type Ctx = { lang: Lang; t: Dict; setLang: (l: Lang) => void };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const t = DICTS[lang];

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem(STORAGE_KEY, l);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [lang, t]);

  return <I18nContext.Provider value={{ lang, t, setLang }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
