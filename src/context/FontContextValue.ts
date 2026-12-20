
import { createContext } from "react";

const DEFAULT_FONT_SIZE = 16;
const DEFAULT_FONT_FAMILY = "'Inter', sans-serif";

export interface FontContextType {
  fontSize: number;
  setFontSize: (size: number) => void;
  fontFamily: string;
  setFontFamily: (font: string) => void;
}

export const FontContext = createContext<FontContextType>({
  fontSize: DEFAULT_FONT_SIZE,
  setFontSize: () => {},
  fontFamily: DEFAULT_FONT_FAMILY,
  setFontFamily: () => {},
});