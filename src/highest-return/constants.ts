export const COLORS = {
  // Dark Void
  darkBg: "#080808",
  darkText: "#FFFFFF",
  darkSecondary: "#9CA3AF",
  darkCrimson: "#D32F2F",
  darkMint: "#22A06B",
  darkCyan: "#00E5FF",
  darkGold: "#F5BA42",

  // Light Studio
  lightBg: "#EBEBEB",
  lightText: "#191919",
  lightSecondary: "#4B5563",
  lightCrimson: "#D32F2F",
  lightMint: "#22A06B",

  // Accent Canvas (Deep Emerald)
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#A7F3D0",
  accentMint: "#22A06B",
  accentCyan: "#00E5FF",
  accentGold: "#F5BA42",
};

export const SAFE_ZONE = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 3540, // 59.00 seconds
  audioSrc: "audio/highest-return/master_audio.mp3",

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

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 3540,
};

export type LuminanceType = "dark" | "light" | "accent";

export type TransitionType =
  | "diagonal_slice"
  | "black_hole_iris"
  | "whip_pan_right"
  | "whip_pan_left"
  | "whip_tilt_down"
  | "floor_dive"
  | "z_tumble"
  | "epiphany_flash"
  | "resolving_fade";

export interface SceneLine {
  line1: string;
  line2?: string;
  line3?: string;
  font1?: "authority" | "prestige" | "human" | "monument";
  font2?: "authority" | "prestige" | "human" | "monument";
  font3?: "authority" | "prestige" | "human" | "monument";
  size1?: number;
  size2?: number;
  size3?: number;
  color1?: string;
  color2?: string;
  color3?: string;
  tracking1?: string;
  tracking2?: string;
  tracking3?: string;
  highlightWord?: string;
  highlightColor?: string;
  highlightTextColor?: string;
  highlightLineIndex?: 1 | 2 | 3;
}

export interface SceneMeta {
  id: number;
  slug: string;
  startFrame: number;
  durationFrames: number;
  luminance: LuminanceType;
  transitionOut: TransitionType;
  transitionDuration: number;
  lines: SceneLine;
  secondaryBeat?: {
    startFrameOffset: number;
    lines: SceneLine;
  };
}

export const SCENES_DATA: SceneMeta[] = [
  // Scene 01 (0.00s – 5.20s | Frames 0 – 312) — DARK VOID
  {
    id: 1,
    slug: "financial-illusion",
    startFrame: 0,
    durationFrames: 312,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    lines: {
      line1: "highest guaranteed",
      line2: "return",
      font1: "authority",
      font2: "prestige",
      size1: 76,
      size2: 118,
      tracking1: "-3%",
      tracking2: "-1%",
      highlightWord: "return",
      highlightColor: "transparent",
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
    secondaryBeat: {
      startFrameOffset: 171, // 2.85s (Beat 1B)
      lines: {
        line1: "not stocks.",
        line2: "not real estate.",
        font1: "authority",
        font2: "authority",
        size1: 72,
        size2: 72,
        color1: "#FFFFFF",
        color2: "#FFFFFF",
        tracking1: "-3%",
        tracking2: "-3%",
      },
    },
  },

  // Scene 02 (5.20s – 7.60s | Frames 312 – 456) — LIGHT STUDIO
  {
    id: 2,
    slug: "plastic-truth",
    startFrame: 312,
    durationFrames: 144,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 8,
    lines: {
      line1: "paying off your",
      line2: "credit card.",
      font1: "authority",
      font2: "prestige",
      size1: 54,
      size2: 108,
      tracking1: "-2%",
      tracking2: "-2%",
      highlightWord: "credit card.",
      highlightColor: "transparent",
      highlightTextColor: "#191919",
      highlightLineIndex: 2,
    },
  },

  // Scene 03 (7.60s – 11.60s | Frames 456 – 696) — DEEP EMERALD ACCENT
  {
    id: 3,
    slug: "lure-of-growth",
    startFrame: 456,
    durationFrames: 240,
    luminance: "accent",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    lines: {
      line1: "index funds",
      line2: "feel",
      line3: "exciting.",
      font1: "authority",
      font2: "human",
      font3: "prestige",
      size1: 76,
      size2: 64,
      size3: 114,
      tracking1: "-3%",
      tracking2: "0%",
      tracking3: "-1%",
      color2: "rgba(255, 255, 255, 0.88)",
    },
  },

  // Scene 04 (11.60s – 16.20s | Frames 696 – 972) — DARK VOID
  {
    id: 4,
    slug: "twenty-four-bleed",
    startFrame: 696,
    durationFrames: 276,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    lines: {
      line1: "credit card balance",
      line2: "24%",
      line3: "interest",
      font1: "authority",
      font2: "monument",
      font3: "authority",
      size1: 58,
      size2: 180,
      size3: 56,
      color1: "#FFFFFF",
      color2: "#D32F2F",
      color3: "#D32F2F",
      tracking1: "-3%",
      tracking2: "+4%",
      tracking3: "-2%",
    },
  },

  // Scene 05 (16.20s – 20.45s | Frames 972 – 1227) — LIGHT STUDIO
  {
    id: 5,
    slug: "iron-anchor",
    startFrame: 972,
    durationFrames: 255,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 8,
    lines: {
      line1: "sprint with an",
      line2: "iron anchor.",
      font1: "authority",
      font2: "prestige",
      size1: 60,
      size2: 104,
      tracking1: "-2%",
      tracking2: "-1%",
      highlightWord: "iron anchor.",
      highlightColor: "#D32F2F",
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
  },

  // Scene 06 (20.45s – 22.10s | Frames 1227 – 1326) — DARK VOID
  {
    id: 6,
    slug: "ledger-opens",
    startFrame: 1227,
    durationFrames: 99,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    lines: {
      line1: "here is the",
      line2: "math.",
      font1: "authority",
      font2: "prestige",
      size1: 58,
      size2: 128,
      color1: "rgba(255, 255, 255, 0.75)",
      color2: "#FFFFFF",
      tracking1: "-2%",
      tracking2: "-1%",
    },
  },

  // Scene 07 (22.10s – 27.05s | Frames 1326 – 1623) — LIGHT STUDIO
  {
    id: 7,
    slug: "index-gain",
    startFrame: 1326,
    durationFrames: 297,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    lines: {
      line1: "$5,000 index fund",
      line2: "+$500",
      font1: "authority",
      font2: "prestige",
      size1: 60,
      size2: 148,
      tracking1: "-3%",
      tracking2: "-2%",
      highlightWord: "+$500",
      highlightColor: "#22A06B",
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
  },

  // Scene 08 (27.05s – 32.35s | Frames 1623 – 1941) — DARK VOID
  {
    id: 8,
    slug: "interest-drain",
    startFrame: 1623,
    durationFrames: 318,
    luminance: "dark",
    transitionOut: "whip_tilt_down",
    transitionDuration: 10,
    lines: {
      line1: "$5,000 credit card",
      line2: "-$1,200",
      font1: "authority",
      font2: "prestige",
      size1: 60,
      size2: 156,
      color1: "rgba(255, 255, 255, 0.7)",
      color2: "#D32F2F",
      tracking1: "-3%",
      tracking2: "-2%",
    },
  },

  // Scene 09 (32.35s – 36.20s | Frames 1941 – 2172) — LIGHT STUDIO
  {
    id: 9,
    slug: "tilted-scale",
    startFrame: 1941,
    durationFrames: 231,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    lines: {
      line1: "net losing",
      line2: "-$700",
      line3: "every single year.",
      font1: "authority",
      font2: "monument",
      font3: "human",
      size1: 54,
      size2: 168,
      size3: 56,
      color1: "#191919",
      color2: "#D32F2F",
      color3: "#191919",
      tracking1: "-2%",
      tracking2: "+4%",
      tracking3: "0%",
    },
  },

  // Scene 10 (36.20s – 42.25s | Frames 2172 – 2535) — DARK VOID
  {
    id: 10,
    slug: "seventeen-year-trap",
    startFrame: 2172,
    durationFrames: 363,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 14,
    lines: {
      line1: "pay the minimum",
      line2: "that debt drags on",
      font1: "authority",
      font2: "authority",
      size1: 64,
      size2: 52,
      color1: "#FFFFFF",
      color2: "rgba(255, 255, 255, 0.7)",
      tracking1: "-3%",
      tracking2: "-2%",
    },
    secondaryBeat: {
      startFrameOffset: 207, // 39.65s (Beat 10B)
      lines: {
        line1: "17 YEARS",
        line2: "$12,000",
        font1: "monument",
        font2: "prestige",
        size1: 142,
        size2: 128,
        color1: "#D32F2F",
        color2: "#D32F2F",
        tracking1: "+8%",
        tracking2: "-2%",
      },
    },
  },

  // Scene 11 (42.25s – 47.00s | Frames 2535 – 2820) — DEEP EMERALD ACCENT
  {
    id: 11,
    slug: "instant-twenty-four",
    startFrame: 2535,
    durationFrames: 285,
    luminance: "accent",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    lines: {
      line1: "instant. risk-free.",
      line2: "24% return.",
      font1: "authority",
      font2: "prestige",
      size1: 58,
      size2: 136,
      color1: "rgba(255, 255, 255, 0.88)",
      color2: "#FFFFFF",
      tracking1: "-2%",
      tracking2: "-2%",
    },
  },

  // Scene 12 (47.00s – 50.00s | Frames 2820 – 3000) — DARK VOID
  {
    id: 12,
    slug: "nothing-on-earth",
    startFrame: 2820,
    durationFrames: 180,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    lines: {
      line1: "nothing on earth",
      line2: "guarantee that.",
      font1: "authority",
      font2: "prestige",
      size1: 64,
      size2: 88,
      color1: "#FFFFFF",
      color2: "#00E5FF",
      tracking1: "-3%",
      tracking2: "-2%",
      highlightWord: "guarantee",
      highlightColor: "transparent",
      highlightTextColor: "#00E5FF",
      highlightLineIndex: 2,
    },
  },

  // Scene 13 (50.00s – 53.50s | Frames 3000 – 3210) — LIGHT STUDIO
  {
    id: 13,
    slug: "cut-the-anchor",
    startFrame: 3000,
    durationFrames: 210,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 8,
    lines: {
      line1: "cut the anchor.",
      font1: "prestige",
      size1: 104,
      tracking1: "-2%",
      highlightWord: "cut",
      highlightColor: "#22A06B",
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 1,
    },
  },

  // Scene 14 (53.50s – 59.00s | Frames 3210 – 3540) — DARK VOID + WARM HORIZON
  {
    id: 14,
    slug: "let-wealth-fly",
    startFrame: 3210,
    durationFrames: 330,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    lines: {
      line1: "destroy high-interest",
      line2: "debt first.",
      font1: "authority",
      font2: "authority",
      size1: 62,
      size2: 62,
      color1: "#FFFFFF",
      color2: "#FFFFFF",
      tracking1: "-3%",
      tracking2: "-3%",
    },
    secondaryBeat: {
      startFrameOffset: 153, // 56.05s (Beat 14B)
      lines: {
        line1: "let your",
        line2: "WEALTH FLY",
        font1: "human",
        font2: "monument",
        size1: 54,
        size2: 120,
        color1: "rgba(255, 255, 255, 0.85)",
        color2: "#38E1E5",
        tracking1: "0%",
        tracking2: "+14%",
      },
    },
  },
];
