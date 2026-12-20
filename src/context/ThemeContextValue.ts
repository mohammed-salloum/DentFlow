
import { createContext } from "react";

export type ThemeName = "light" | "dark";

export interface ThemeContextProps {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  themes: ThemeName[];
}

export const ThemeContext = createContext<ThemeContextProps>({
  theme: "light",
  setTheme: () => {},
  themes: ["light", "dark"],
});