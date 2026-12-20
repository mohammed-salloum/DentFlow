
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { FontContext } from "./FontContextValue";

const DEFAULT_FONT_SIZE = 16;
const DEFAULT_FONT_FAMILY = "'Inter', sans-serif";

interface FontProviderProps {
  children: ReactNode;
}

export const FontProvider = ({ children }: FontProviderProps) => {
  const [fontSize, setFontSize] = useState<number>(() => {
    try {
      const storedSize = localStorage.getItem("fontSize");

      if (storedSize) {
        const parsedSize = parseFloat(storedSize);

        if (!isNaN(parsedSize) && parsedSize > 8 && parsedSize < 24) {
          return parsedSize;
        }
      }
    } catch {
      // Use the default font size if localStorage is unavailable.
    }

    return DEFAULT_FONT_SIZE;
  });

  const [fontFamily, setFontFamily] = useState<string>(() => {
    try {
      return localStorage.getItem("fontFamily") || DEFAULT_FONT_FAMILY;
    } catch {
      return DEFAULT_FONT_FAMILY;
    }
  });

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--main-font-size",
      `${fontSize}px`
    );

    document.documentElement.style.setProperty("--main-font", fontFamily);

    try {
      localStorage.setItem("fontSize", fontSize.toString());
      localStorage.setItem("fontFamily", fontFamily);
    } catch {
      // Continue without persistence if localStorage is unavailable.
    }
  }, [fontSize, fontFamily]);

  return (
    <FontContext.Provider
      value={{ fontSize, setFontSize, fontFamily, setFontFamily }}
    >
      {children}
    </FontContext.Provider>
  );
};