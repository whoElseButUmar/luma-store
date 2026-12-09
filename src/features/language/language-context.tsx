import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { LanguageCode, LanguageOption } from "./types";
import { getTranslation, languageOptions } from "./translations";
import { readStoredLanguage, writeStoredLanguage } from "./language-store";

type LanguageContextValue = {
  language: LanguageCode;
  direction: "ltr" | "rtl";
  options: LanguageOption[];
  setLanguage: (language: LanguageCode) => void;
  t: (key: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    return readStoredLanguage();
  });

  useEffect(() => {
    writeStoredLanguage(language);

    const selectedOption = languageOptions.find((option) => {
      return option.code === language;
    });

    const direction = selectedOption ? selectedOption.direction : "ltr";

    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => {
    const selectedOption = languageOptions.find((option) => {
      return option.code === language;
    });

    const direction = selectedOption ? selectedOption.direction : "ltr";

    return {
      language,
      direction,
      options: languageOptions,
      setLanguage: (nextLanguage) => {
        setLanguageState(nextLanguage);
      },
      t: (key: string) => {
        return getTranslation(language, key);
      },
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider.");
  }

  return context;
}
