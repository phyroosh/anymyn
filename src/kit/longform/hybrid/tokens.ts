import { ESSAY_EASING } from "../essay";

export type HybridSurface = "void" | "studio" | "emerald" | "sage" | "cream" | "sky";

export interface HybridPalette {
  bg: string;
  grid: string;
  text: string;
  secondary: string;
  axis: string;
  gold: string;
  blue: string;
  coral: string;
  emerald: string;
  cardBg: string;
  cardBorder: string;
}

const LIGHT_BASE_ACCENTS = {
  text: "#121622",
  secondary: "#4F586E",
  axis: "#8A94AA",
  gold: "#B86E00",
  blue: "#0284C7",
  coral: "#D32F2F",
  emerald: "#15803D",
  cardBg: "rgba(255, 255, 255, 0.94)",
  cardBorder: "rgba(18, 22, 34, 0.10)",
} as const;

export const HYBRID_THEMES: Record<HybridSurface, HybridPalette> = {
  void: {
    bg: "#090C18",
    grid: "#171C30",
    text: "#FFFFFF",
    secondary: "#A6B0C6",
    axis: "#646E8A",
    gold: "#EFC565",
    blue: "#59C0DF",
    coral: "#E07890",
    emerald: "#22A06B",
    cardBg: "rgba(17, 23, 42, 0.88)",
    cardBorder: "rgba(255, 255, 255, 0.12)",
  },
  studio: {
    bg: "#F4F6FA",
    grid: "#E2E7F0",
    ...LIGHT_BASE_ACCENTS,
  },
  sage: {
    bg: "#EDF6F1",
    grid: "#D7EAE0",
    ...LIGHT_BASE_ACCENTS,
    text: "#0F291E",
    secondary: "#3F6251",
  },
  cream: {
    bg: "#FAF7F0",
    grid: "#EAE3D5",
    ...LIGHT_BASE_ACCENTS,
    text: "#1C1917",
    secondary: "#57534E",
  },
  sky: {
    bg: "#EEF5FB",
    grid: "#DAE7F3",
    ...LIGHT_BASE_ACCENTS,
    text: "#0F172A",
    secondary: "#475569",
  },
  emerald: {
    bg: "#073E29",
    grid: "#0F553A",
    text: "#FFFFFF",
    secondary: "#B7E4CE",
    axis: "#589D80",
    gold: "#EFC565",
    blue: "#59C0DF",
    coral: "#FF7B89",
    emerald: "#34D399",
    cardBg: "rgba(5, 42, 28, 0.88)",
    cardBorder: "rgba(239, 197, 101, 0.28)",
  },
};

export const HYBRID_STAGE = {
  width: 1920,
  height: 1080,
  fps: 60,
  breadcrumbX: 96,
  breadcrumbY: 66,
  leftPane: { x: 96, y: 120, width: 840, height: 840 },
  rightPane: { x: 1008, y: 120, width: 816, height: 840 },
  fullStage: { x: 112, y: 120, width: 1696, height: 840 },
} as const;

export const HYBRID_EASING = ESSAY_EASING;
