
import React, { useState, useEffect } from "react";
import { ThemeContext } from "./ThemeContextValue";
import type { ThemeName } from "./ThemeContextValue";

/* -----------------------------
   ThemeProvider Component
----------------------------- */
export const ThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [theme, setTheme] = useState<ThemeName>(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      return savedTheme === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);

    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Continue without persistence if localStorage is unavailable.
    }
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        themes: ["light", "dark"],
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};