
import React, { useState } from "react";
import i18n from "../i18n/i18n";
import { LanguageContext } from "./LanguageContextValue";
import type { Lang } from "./LanguageContextValue";

/* -----------------------------
   Detect language based on domain
----------------------------- */
function detectLanguageFromDomain(): Lang {
  try {
    const hostname = window.location.hostname.toLowerCase();

    const domainLangMap: Record<string, Lang> = {
      "ae.web.app": "ar",
      "us.web.app": "en",
    };

    for (const key in domainLangMap) {
      if (hostname.includes(key)) {
        return domainLangMap[key];
      }
    }

    return "en";
  } catch {
    return "en";
  }
}

/* -----------------------------
   LanguageProvider Component
----------------------------- */
export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguage] = useState<Lang>(() => {
    try {
      const storedLanguage = localStorage.getItem("app-language");

      if (storedLanguage === "ar" || storedLanguage === "en") {
        return storedLanguage;
      }
    } catch {
      // Fall back to domain detection if localStorage is unavailable.
    }

    return detectLanguageFromDomain();
  });

  const changeLanguage = (lang: Lang) => {
    setLanguage(lang);

    try {
      localStorage.setItem("app-language", lang);
    } catch {
      // Continue if localStorage is unavailable.
    }

    void i18n.changeLanguage(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}