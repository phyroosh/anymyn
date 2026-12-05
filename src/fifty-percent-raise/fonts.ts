import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadBebas } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadBodoni } from "@remotion/google-fonts/BodoniModa";
import { loadFont as loadYellowtail } from "@remotion/google-fonts/Yellowtail";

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

export const yellowtailFont = loadYellowtail("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export const FONTS = {
  primarySans: `${interFont.fontFamily}, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`,
  condensedGothic: `${bebasFont.fontFamily}, "Arial Narrow", Impact, sans-serif`,
  editorialSerif: `${bodoniFont.fontFamily}, Didot, "Bodoni MT", serif`,
  brushScript: `${yellowtailFont.fontFamily}, "Brush Script MT", cursive`,
};
