import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadBebas } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadBodoni } from "@remotion/google-fonts/BodoniModa";
import { loadFont as loadDancingScript } from "@remotion/google-fonts/DancingScript";

export const interFont = loadInter("normal", {
  weights: ["400", "700", "800"],
  subsets: ["latin"],
});

export const bebasFont = loadBebas("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export const bodoniFont = loadBodoni("normal", {
  weights: ["700", "900"],
  subsets: ["latin"],
});

export const dancingScriptFont = loadDancingScript("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

export const FONTS = {
  authority: `${interFont.fontFamily}, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,
  prestige: `${bodoniFont.fontFamily}, Didot, "Bodoni MT", serif`,
  human: `${dancingScriptFont.fontFamily}, "Brush Script MT", cursive`,
  monument: `${bebasFont.fontFamily}, "Arial Narrow", Impact, sans-serif`,
} as const;
