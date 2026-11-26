import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { L, Lang } from "@/data/profile";

interface Prefs {
  lang: Lang;
  setLang: (l: Lang) => void;
  dark: boolean;
  toggleDark: () => void;
  t: (v: L) => string;
}

const PrefsContext = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("lang");
    const stored = window.localStorage.getItem("lang");
    const next = fromUrl === "de" || fromUrl === "en" ? fromUrl : stored === "de" || stored === "en" ? stored : null;
    if (next) setLangState(next);
    if (window.localStorage.getItem("theme") === "light") setDark(false);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    window.localStorage.setItem("lang", l);
  };
  const toggleDark = () => {
    setDark((d) => {
      window.localStorage.setItem("theme", d ? "light" : "dark");
      return !d;
    });
  };

  return (
    <PrefsContext.Provider value={{ lang, setLang, dark, toggleDark, t: (v) => v[lang] }}>
      {children}
    </PrefsContext.Provider>
  );
}

export function usePrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("usePrefs must be used inside PrefsProvider");
  return ctx;
}
