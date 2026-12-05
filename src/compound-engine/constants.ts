export const COLORS = {
  // Dark Scene
  darkBg: "#0A0A0E",
  darkText: "#FFFFFF",
  darkSecondary: "#E2E8F0",
  darkCrimson: "#EF4444",
  darkMint: "#10B981",
  darkAmber: "#F59E0B",
  darkCyan: "#06B6D4",

  // Light Scene
  lightBg: "#F4F4F6",
  lightText: "#111827",
  lightSecondary: "#1E293B",
  lightCrimson: "#DC2626",
  lightMint: "#059669",

  // Accent Scene (Emerald)
  accentBg: "#064E3B",
  accentText: "#FFFFFF",
  accentSecondary: "#A7F3D0",
  accentGold: "#FBBF24",
  accentWhite: "#FFFFFF",
};

export const SAFE_ZONE = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 3450, // 57.50 seconds
  audioSrc: "audio/compound-engine/master_audio.mp3",

  // Golden Action Box
  minX: 90,
  maxX: 930,
  actionWidth: 840,

  // Vertical Zones
  topDeadZoneMaxY: 260,
  bottomDeadZoneMinY: 1300,

  heroVisualTop: 320,
  heroVisualHeight: 460, // 320px to 780px

  typographyTop: 840,
  typographyHeight: 380, // 840px to 1220px (well above 1300px!)
};

export type LuminanceType = "dark" | "light" | "accent";

export interface SceneLine {
  line1: string;
  line2: string;
  line3?: string;
  highlightWord?: string;
  highlightColor: string;
  highlightTextColor: string;
  highlightLineIndex: 1 | 2 | 3;
}

export interface SceneMeta {
  id: number;
  slug: string;
  startFrame: number;
  durationFrames: number;
  luminance: LuminanceType;
  lines: SceneLine;
}

export const SCENES_DATA: SceneMeta[] = [
  // Scene 01 (0.00s – 2.10s | Frames 0 – 126) — DARK
  {
    id: 1,
    slug: "safest-place",
    startFrame: 0,
    durationFrames: 126,
    luminance: "dark",
    lines: {
      line1: "THE SAFEST PLACE",
      line2: "you keep your money",
      highlightWord: "THE SAFEST PLACE",
      highlightColor: COLORS.darkMint,
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 1,
    },
  },

  // Scene 02 (2.10s – 5.00s | Frames 126 – 300) — LIGHT
  {
    id: 2,
    slug: "iron-cage",
    startFrame: 126,
    durationFrames: 174,
    luminance: "light",
    lines: {
      line1: "exact reason you",
      line2: "NEVER build wealth.",
      highlightWord: "NEVER",
      highlightColor: COLORS.lightCrimson,
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
  },

  // Scene 03 (5.00s – 7.38s | Frames 300 – 443) — DARK
  {
    id: 3,
    slug: "emergency-buffer",
    startFrame: 300,
    durationFrames: 143,
    luminance: "dark",
    lines: {
      line1: "emergency buffer",
      line2: "is FULL",
      highlightWord: "FULL",
      highlightColor: COLORS.darkMint,
      highlightTextColor: "#0A0A0E",
      highlightLineIndex: 2,
    },
  },

  // Scene 04 (7.38s – 10.82s | Frames 443 – 649) — LIGHT
  {
    id: 4,
    slug: "normal-bank",
    startFrame: 443,
    durationFrames: 206,
    luminance: "light",
    lines: {
      line1: "extra cash in a",
      line2: "BANK feels safe.",
      highlightWord: "BANK",
      highlightColor: "#E2E8F0",
      highlightTextColor: COLORS.lightText,
      highlightLineIndex: 2,
    },
  },

  // Scene 05 (10.82s – 13.12s | Frames 649 – 787) — DARK
  {
    id: 5,
    slug: "prices-rising",
    startFrame: 649,
    durationFrames: 138,
    luminance: "dark",
    lines: {
      line1: "But with prices",
      line2: "RISING every year",
      highlightWord: "RISING",
      highlightColor: COLORS.darkCrimson,
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
  },

  // Scene 06 (13.12s – 17.18s | Frames 787 – 1031) — LIGHT
  {
    id: 6,
    slug: "ice-block",
    startFrame: 787,
    durationFrames: 244,
    luminance: "light",
    lines: {
      line1: "like an ICE BLOCK",
      line2: "silently MELTING",
      highlightWord: "MELTING",
      highlightColor: COLORS.lightCrimson,
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
  },

  // Scene 07 (17.18s – 20.62s | Frames 1031 – 1237) — DARK
  {
    id: 7,
    slug: "hot-stock",
    startFrame: 1031,
    durationFrames: 206,
    luminance: "dark",
    lines: {
      line1: "So what do you do?",
      line2: "Pick the next HOT stock?",
      highlightWord: "HOT",
      highlightColor: COLORS.darkAmber,
      highlightTextColor: "#0A0A0E",
      highlightLineIndex: 2,
    },
  },

  // Scene 08 (20.62s – 23.83s | Frames 1237 – 1430) — LIGHT
  {
    id: 8,
    slug: "nine-out-of-ten",
    startFrame: 1237,
    durationFrames: 193,
    luminance: "light",
    lines: {
      line1: "9 OUT OF 10 people",
      line2: "who trade stocks",
      highlightWord: "9 OUT OF 10",
      highlightColor: COLORS.lightCrimson,
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 1,
    },
  },

  // Scene 09 (23.83s – 27.08s | Frames 1430 – 1625) — DARK
  {
    id: 9,
    slug: "lose-money",
    startFrame: 1430,
    durationFrames: 195,
    luminance: "dark",
    lines: {
      line1: "LOSE money to",
      line2: "fees, guesses & panic.",
      highlightWord: "LOSE",
      highlightColor: COLORS.darkCrimson,
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 1,
    },
  },

  // Scene 10 (27.08s – 32.60s | Frames 1625 – 1956) — ACCENT
  {
    id: 10,
    slug: "entire-economy",
    startFrame: 1625,
    durationFrames: 331,
    luminance: "accent",
    lines: {
      line1: "Buy the ENTIRE economy:",
      line2: "LOW-COST INDEX FUND",
      highlightWord: "LOW-COST INDEX FUND",
      highlightColor: COLORS.accentWhite,
      highlightTextColor: COLORS.accentBg,
      highlightLineIndex: 2,
    },
  },

  // Scene 11 (32.60s – 38.17s | Frames 1956 – 2290) — LIGHT
  {
    id: 11,
    slug: "one-horse-slice",
    startFrame: 1956,
    durationFrames: 334,
    luminance: "light",
    lines: {
      line1: "Not one horse — own a",
      line2: "SLICE of top 500",
      highlightWord: "SLICE",
      highlightColor: COLORS.lightMint,
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
  },

  // Scene 12 (38.17s – 42.30s | Frames 2290 – 2538) — DARK
  {
    id: 12,
    slug: "automate-500",
    startFrame: 2290,
    durationFrames: 248,
    luminance: "dark",
    lines: {
      line1: "AUTOMATE $500",
      line2: "into index fund monthly.",
      highlightWord: "AUTOMATE $500",
      highlightColor: COLORS.darkMint,
      highlightTextColor: "#0A0A0E",
      highlightLineIndex: 1,
    },
  },

  // Scene 13 (42.30s – 48.50s | Frames 2538 – 2910) — LIGHT
  {
    id: 13,
    slug: "builds-100k",
    startFrame: 2538,
    durationFrames: 372,
    luminance: "light",
    lines: {
      line1: "In 10 years, your engine",
      line2: "BUILDS $100,000+",
      highlightWord: "BUILDS $100,000+",
      highlightColor: COLORS.lightMint,
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
  },

  // Scene 14 (48.50s – 50.45s | Frames 2910 – 3027) — DARK
  {
    id: 14,
    slug: "cash-for-emergencies",
    startFrame: 2910,
    durationFrames: 117,
    luminance: "dark",
    lines: {
      line1: "Keep your cash",
      line2: "for EMERGENCIES",
      highlightWord: "EMERGENCIES",
      highlightColor: COLORS.darkCrimson,
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
  },

  // Scene 15 (50.45s – 52.50s | Frames 3027 – 3150) — LIGHT
  {
    id: 15,
    slug: "work-for-you",
    startFrame: 3027,
    durationFrames: 123,
    luminance: "light",
    lines: {
      line1: "let your wealth",
      line2: "WORK for you.",
      highlightWord: "WORK",
      highlightColor: COLORS.lightMint,
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
  },

  // Scene 16 (52.50s – 57.50s | Frames 3150 – 3450) — DARK
  {
    id: 16,
    slug: "compound-lifting",
    startFrame: 3150,
    durationFrames: 300,
    luminance: "dark",
    lines: {
      line1: "Turn on the engine.",
      line2: "COMPOUNDING",
      line3: "does the heavy lifting.",
      highlightWord: "COMPOUNDING",
      highlightColor: COLORS.darkCyan,
      highlightTextColor: "#0A0A0E",
      highlightLineIndex: 2,
    },
  },
];

export const SCENES = SCENES_DATA;
export const VIDEO_CONFIG = SAFE_ZONE;
export type SceneConfig = SceneMeta;

