
import { createContext } from "react";

export type Lang = "ar" | "en";

export interface LanguageContextType {
  language: Lang;
  changeLanguage: (lang: Lang) => void;
}

export const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  changeLanguage: () => {},
});