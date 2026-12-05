export const COLORS = {
  // Dark Void
  darkBg: "#080808",
  darkText: "#FFFFFF",
  darkSecondary: "#9E9E9E",
  darkCrimson: "#D32F2F",
  darkMint: "#22A06B",
  darkCyan: "#00E5FF",
  darkResolutionCyan: "#38E1E5",
  darkGold: "#F5BA42",
  darkMonitorGlow: "#FFF0BD",

  // Light Studio Cyc
  lightBg: "#EBEBEB",
  lightText: "#191919",
  lightSecondary: "#525252",
  lightCrimson: "#D32F2F",
  lightMint: "#22A06B",
  lightMutedGray: "#757575",

  // Jewel-Tone Accent Canvas (Deep Emerald)
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentDarkBox: "#053D26",
  accentMint: "#22A06B",
  accentCyan: "#00E5FF",
};

export const SAFE_ZONE = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 4314, // 71.90 seconds @ 60 FPS
  audioSrc: "audio/roth-orchard/master_audio.mp3",

  // Golden Action Box (Y: 280 to 1280)
  minX: 90,
  maxX: 930,
  actionWidth: 840,

  // Vertical Zones (Strict YouTube Shorts Clearing)
  topDeadZoneMaxY: 260,
  bottomDeadZoneMinY: 1300,

  heroVisualTop: 300,
  heroVisualHeight: 460, // 300px to 760px

  typographyTop: 820,
  typographyHeight: 420, // 820px to 1240px (comfortably below 1280px and above 1300px!)
};

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 4314,
};

export type LuminanceType = "dark" | "light" | "accent";

export type TransitionType =
  | "diagonal_slice"
  | "black_hole_iris"
  | "whip_pan_right"
  | "whip_pan_left"
  | "whip_pan_up"
  | "floor_dive"
  | "z_tumble"
  | "epiphany_flash"
  | "resolving_fade";

export interface TextSpan {
  text: string;
  font: "authority" | "prestige" | "human" | "monument";
  size?: number;
  color?: string;
  tracking?: string;
  weight?: string | number;
}

export interface SceneLine {
  line1?: string;
  line2?: string;
  line3?: string;
  spans1?: TextSpan[];
  spans2?: TextSpan[];
  spans3?: TextSpan[];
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
  strikethrough?: boolean;
  strikethroughStartFrame?: number;
  hairlineRule?: boolean;
}

export interface SubBeat {
  startFrameOffset: number; // offset from scene startFrame
  lines: SceneLine;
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
  subBeats?: SubBeat[];
}

export const SCENES_DATA: SceneMeta[] = [
  // SCENE 01: The Identical Input (f0000 - f0162, 162f, 2.70s, Dark Void)
  {
    id: 1,
    slug: "identical-input",
    startFrame: 0,
    durationFrames: 162,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    lines: {
      line1: "two people",
      font1: "authority",
      size1: 96,
      tracking1: "-0.03em",
      color1: "#FFFFFF",
      line2: "invest",
      font2: "human",
      size2: 88,
      color2: "#E0E0E0",
    },
    subBeats: [
      {
        startFrameOffset: 73,
        lines: {
          line1: "exact same",
          font1: "authority",
          size1: 68,
          tracking1: "-0.02em",
          color1: "#A8A8A8",
          line2: "$500/mo",
          font2: "prestige",
          size2: 140,
          tracking2: "-0.02em",
          color2: "#FFFFFF",
        },
      },
    ],
  },

  // SCENE 02: The Identical Vessels (f0162 - f0318, 156f, 2.60s, Light Studio Cyc)
  {
    id: 2,
    slug: "identical-vessels",
    startFrame: 162,
    durationFrames: 156,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 8,
    lines: {
      line1: "into the exact same",
      spans1: [
        { text: "into ", font: "human", size: 58, color: "#525252" },
        { text: "the exact same", font: "authority", size: 52, color: "#525252" },
      ],
      line2: "index fund",
      font2: "prestige",
      size2: 124,
      tracking2: "-0.02em",
      color2: "#191919",
    },
  },

  // SCENE 03: The $100,000 Chasm (f0318 - f0612, 294f, 4.90s, Dark Void)
  {
    id: 3,
    slug: "hundred-thousand-chasm",
    startFrame: 318,
    durationFrames: 294,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    lines: {
      line1: "yet one",
      font1: "authority",
      size1: 98,
      tracking1: "-0.03em",
      color1: "#FFFFFF",
    },
    subBeats: [
      {
        startFrameOffset: 98,
        lines: {
          line1: "+$100,000",
          font1: "prestige",
          size1: 148,
          tracking1: "-0.02em",
          color1: "#F5BA42", // Amber Gold accent
          line2: "more cash at retirement",
          font2: "authority",
          size2: 50,
          tracking2: "-0.02em",
          color2: "#FFFFFF",
        },
      },
    ],
  },

  // SCENE 04: The Vessel, Not The Asset (f0612 - f0876, 264f, 4.40s, Light Studio Cyc)
  {
    id: 4,
    slug: "vessel-not-asset",
    startFrame: 612,
    durationFrames: 264,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    lines: {
      line1: "the difference",
      font1: "authority",
      size1: 54,
      color1: "#525252",
      line2: "isn't what they bought",
      font2: "authority",
      size2: 68,
      color2: "#191919",
      highlightWord: "isn't",
      highlightColor: "transparent",
      highlightTextColor: "#D32F2F", // Crimson
      highlightLineIndex: 2,
    },
    subBeats: [
      {
        startFrameOffset: 128,
        lines: {
          line1: "it's the",
          font1: "human",
          size1: 64,
          color1: "#525252",
          line2: "account",
          font2: "prestige",
          size2: 136,
          color2: "#FFFFFF",
          highlightWord: "account",
          highlightColor: "#191919",
          highlightTextColor: "#FFFFFF",
          highlightLineIndex: 2,
        },
      },
    ],
  },

  // SCENE 05: The Jewel-Tone Pivot — Roth IRA (f0876 - f1284, 408f, 6.80s, Deep Emerald)
  {
    id: 5,
    slug: "jewel-tone-pivot",
    startFrame: 876,
    durationFrames: 408,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    lines: {
      line1: "claim your",
      font1: "authority",
      size1: 52,
      color1: "#C8E6D9",
      line2: "401(k) match",
      font2: "prestige",
      size2: 120,
      color2: "#FFFFFF",
    },
    subBeats: [
      {
        startFrameOffset: 176,
        lines: {
          line1: "the most powerful tool",
          font1: "authority",
          size1: 76,
          tracking1: "-0.03em",
          color1: "#FFFFFF",
        },
      },
      {
        startFrameOffset: 334,
        lines: {
          line1: "ROTH IRA",
          font1: "monument",
          size1: 160,
          tracking1: "0.15em",
          color1: "#FFFFFF",
        },
      },
    ],
  },

  // SCENE 06: The Apple Orchard Analogy (f1284 - f1434, 150f, 2.50s, Light Studio Cyc)
  {
    id: 6,
    slug: "apple-orchard-analogy",
    startFrame: 1284,
    durationFrames: 150,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    lines: {
      line1: "think of it like",
      spans1: [
        { text: "think of it ", font: "authority", size: 50, color: "#525252" },
        { text: "like", font: "human", size: 64, color: "#525252" },
      ],
      line2: "apple orchard",
      font2: "prestige",
      size2: 118,
      tracking2: "-0.02em",
      color2: "#191919",
    },
  },

  // SCENE 07: The 30-Year Tax Slice (f1434 - f1782, 348f, 5.80s, Dark Void)
  {
    id: 7,
    slug: "thirty-year-tax-slice",
    startFrame: 1434,
    durationFrames: 348,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    lines: {
      line1: "normal account",
      font1: "authority",
      size1: 50,
      color1: "#8C8C8C",
      line2: "pay taxes",
      spans2: [
        { text: "pay ", font: "authority", size: 84, color: "#FFFFFF" },
        { text: "taxes", font: "prestige", size: 108, color: "#FFFFFF" },
      ],
      highlightWord: "taxes",
      highlightColor: "#D32F2F", // Crimson
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
      line3: "on every single apple",
      font3: "authority",
      size3: 54,
      color3: "#E0E0E0",
    },
    subBeats: [
      {
        startFrameOffset: 224,
        lines: {
          line1: "30 years later",
          font1: "authority",
          size1: 98,
          tracking1: "-0.03em",
          color1: "#FFFFFF",
          highlightWord: "30",
          highlightColor: "transparent",
          highlightTextColor: "#D32F2F", // Crimson
          highlightLineIndex: 1,
        },
      },
    ],
  },

  // SCENE 08: The Seed On The Scale (f1782 - f2094, 312f, 5.20s, Light Studio Cyc)
  {
    id: 8,
    slug: "seed-on-scale",
    startFrame: 1782,
    durationFrames: 312,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    lines: {
      line1: "with a",
      font1: "human",
      size1: 58,
      color1: "#525252",
      line2: "ROTH IRA",
      font2: "monument",
      size2: 118,
      tracking2: "0.14em",
      color2: "#191919",
    },
    subBeats: [
      {
        startFrameOffset: 82,
        lines: {
          line1: "pay taxes on the",
          font1: "authority",
          size1: 52,
          color1: "#525252",
          line2: "seed today",
          font2: "prestige",
          size2: 120,
          color2: "#191919",
          highlightWord: "seed",
          highlightColor: "transparent",
          highlightTextColor: "#22A06B", // Mint Green
          highlightLineIndex: 2,
        },
      },
    ],
  },

  // SCENE 09: The Tax-Free Canopy (f2094 - f2388, 294f, 4.90s, Dark Void)
  {
    id: 9,
    slug: "tax-free-canopy",
    startFrame: 2094,
    durationFrames: 294,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    lines: {
      line1: "when that seed grows",
      font1: "authority",
      size1: 76,
      tracking1: "-0.03em",
      color1: "#FFFFFF",
    },
    subBeats: [
      {
        startFrameOffset: 106,
        lines: {
          line1: "every apple is",
          spans1: [
            { text: "every apple ", font: "authority", size: 56, color: "#D0D0D0" },
            { text: "is", font: "human", size: 62, color: "#D0D0D0" },
          ],
          line2: "tax-free",
          font2: "prestige",
          size2: 142,
          tracking2: "-0.02em",
          color2: "#00E5FF", // Electric Cyan
        },
      },
    ],
  },

  // SCENE 10: The Clinical Proof ($180,000 Base) (f2388 - f2874, 486f, 8.10s, Light Studio Cyc)
  {
    id: 10,
    slug: "clinical-proof-base",
    startFrame: 2388,
    durationFrames: 486,
    luminance: "light",
    transitionOut: "whip_pan_up",
    transitionDuration: 10,
    lines: {
      line1: "here is the math.",
      font1: "authority",
      size1: 88,
      tracking1: "-0.03em",
      color1: "#191919",
    },
    subBeats: [
      {
        startFrameOffset: 82,
        lines: {
          line1: "$500/mo × 30 yrs",
          font1: "authority",
          size1: 82,
          tracking1: "-0.02em",
          color1: "#191919",
        },
      },
      {
        startFrameOffset: 264,
        lines: {
          line1: "you put in",
          font1: "authority",
          size1: 50,
          color1: "#666666",
          line2: "$180,000",
          font2: "prestige",
          size2: 138,
          tracking2: "-0.02em",
          color2: "#191919",
          line3: "of your own money",
          font3: "authority",
          size3: 46,
          color3: "#525252",
        },
      },
    ],
  },

  // SCENE 11: The Compounding Spire ($745,000) (f2874 - f3168, 294f, 4.90s, Deep Emerald)
  {
    id: 11,
    slug: "compounding-spire",
    startFrame: 2874,
    durationFrames: 294,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    lines: {
      line1: "but compounding",
      font1: "authority",
      size1: 84,
      tracking1: "-0.03em",
      color1: "#FFFFFF",
    },
    subBeats: [
      {
        startFrameOffset: 90,
        lines: {
          line1: "into over",
          spans1: [
            { text: "into ", font: "human", size: 62, color: "#C8E6D9" },
            { text: "over", font: "authority", size: 52, color: "#C8E6D9" },
          ],
          line2: "+$745,000",
          font2: "prestige",
          size2: 154,
          tracking2: "-0.02em",
          color2: "#FFFFFF",
        },
      },
    ],
  },

  // SCENE 12: The $113,000 Amputation (f3168 - f3534, 366f, 6.10s, Dark Void)
  {
    id: 12,
    slug: "hundred-thirteen-amputation",
    startFrame: 3168,
    durationFrames: 366,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    lines: {
      line1: "standard account",
      font1: "authority",
      size1: 50,
      color1: "#8C8C8C",
      line2: "taxes take",
      font2: "authority",
      size2: 92,
      tracking2: "-0.03em",
      color2: "#FFFFFF",
    },
    subBeats: [
      {
        startFrameOffset: 186,
        lines: {
          line1: "-$113,000",
          font1: "prestige",
          size1: 148,
          tracking1: "-0.02em",
          color1: "#FFFFFF",
          highlightWord: "-$113,000",
          highlightColor: "#D32F2F", // Crimson
          highlightTextColor: "#FFFFFF",
          highlightLineIndex: 1,
          line2: "of your profit",
          font2: "authority",
          size2: 52,
          color2: "#D0D0D0",
        },
      },
    ],
  },

  // SCENE 13: Zero Taxes, Every Penny (f3534 - f3906, 372f, 6.20s, Light Studio Cyc)
  {
    id: 13,
    slug: "zero-taxes-every-penny",
    startFrame: 3534,
    durationFrames: 372,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 14,
    lines: {
      line1: "ROTH IRA",
      font1: "monument",
      size1: 54,
      tracking1: "0.15em",
      color1: "#525252",
      line2: "keep every penny",
      spans2: [
        { text: "keep every ", font: "authority", size: 74, color: "#191919" },
        { text: "penny", font: "prestige", size: 98, color: "#191919" },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 210,
        lines: {
          line1: "$0",
          font1: "prestige",
          size1: 172,
          tracking1: "-0.02em",
          color1: "#22A06B", // Mint Green
          line2: "in taxes",
          spans2: [
            { text: "in ", font: "human", size: 64, color: "#191919" },
            { text: "taxes", font: "authority", size: 58, color: "#191919" },
          ],
        },
      },
    ],
  },

  // SCENE 14: The Final Maxim — Tomorrow's Orchard (f3906 - f4314, 408f, 6.80s, Dark Void)
  {
    id: 14,
    slug: "tomorrows-orchard",
    startFrame: 3906,
    durationFrames: 408,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    lines: {
      line1: "pay the tax on",
      spans1: [
        { text: "pay the tax ", font: "authority", size: 52, color: "#B8B8B8" },
        { text: "on", font: "human", size: 60, color: "#B8B8B8" },
      ],
      line2: "the seed today",
      font2: "authority",
      size2: 92,
      tracking2: "-0.03em",
      color2: "#FFFFFF",
    },
    subBeats: [
      {
        startFrameOffset: 152,
        lines: {
          line1: "keep the entire",
          font1: "authority",
          size1: 52,
          color1: "#D8D8D8",
          line2: "ORCHARD",
          font2: "monument",
          size2: 154,
          tracking2: "0.20em",
          color2: "#38E1E5", // Resolution Cyan
          line3: "tomorrow",
          font3: "human",
          size3: 72,
          color3: "#FFF0BD", // Monitor Glow
        },
      },
    ],
  },
];
