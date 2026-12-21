import { createContext, useContext, useEffect, useMemo, useState } from "react";

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem("dilab-lang") || localStorage.getItem("m4u-lang");
      return saved === "ko" ? "ko" : "vi";
    } catch {
      return "vi";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("dilab-lang", lang);
    } catch {
      /* private mode */
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const value = useContext(LangContext);
  if (!value) throw new Error("useLang needs LangProvider");
  return value;
}
