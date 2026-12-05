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
  lightSecondary: "#555555",
  lightCrimson: "#D32F2F",
  lightMint: "#22A06B",
  lightMutedGray: "#757575",

  // Jewel-Tone Accent Canvas (Deep Emerald)
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D7",
  accentDarkBox: "#053D26",
  accentMint: "#22A06B",
  accentCyan: "#00E5FF",
};

export const SAFE_ZONE = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 3822, // 63.70 seconds @ 60 FPS
  audioSrc: "audio/legal-double/master_audio.mp3",

  // Golden Action Box
  minX: 90,
  maxX: 930,
  actionWidth: 840,

  // Vertical Zones (Strict YouTube Shorts Clearing)
  topDeadZoneMaxY: 260,
  bottomDeadZoneMinY: 1300,

  heroVisualTop: 320,
  heroVisualHeight: 460, // 320px to 780px

  typographyTop: 840,
  typographyHeight: 380, // 840px to 1220px (comfortably above 1300px!)
};

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 3822,
};

export type LuminanceType = "dark" | "light" | "accent";

export type TransitionType =
  | "diagonal_slice"
  | "black_hole_iris"
  | "whip_pan_right"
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
  // =========================================================================
  // SCENE 01: The Legal Double (Hook)
  // Frames: 0000 – 0323 (323f, 5.38s) | Dark Void #080808
  // =========================================================================
  {
    id: 1,
    slug: "The Legal Double",
    startFrame: 0,
    durationFrames: 323,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    lines: {
      line1: "company",
      font1: "authority",
      size1: 64,
      color1: "#9E9E9E",
      tracking1: "-3%",
      spans2: [
        { text: "a ", font: "authority", size: 68, color: "#9E9E9E" },
        { text: "legal", font: "prestige", size: 84, color: "#FFFFFF" },
        { text: " way", font: "authority", size: 68, color: "#FFFFFF" },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 141, // Sub-beat 1B (2.35s / f141)
        lines: {
          line1: "double",
          font1: "prestige",
          size1: 145,
          color1: "#FFFFFF",
          tracking1: "-2%",
          line2: "your money",
          font2: "authority",
          size2: 76,
          color2: "#E0E0E0",
          tracking2: "-3%",
        },
      },
      {
        startFrameOffset: 210, // Sub-beat 1C (3.50s / f210)
        lines: {
          line1: "the exact second",
          font1: "authority",
          size1: 72,
          color1: "#FFFFFF",
          tracking1: "-3%",
          spans2: [
            { text: "you got ", font: "human", size: 68, color: "#BDBDBD" },
            { text: "paid?", font: "authority", size: 82, color: "#FFFFFF" },
          ],
        },
      },
    ],
  },

  // =========================================================================
  // SCENE 02: The Waiting Game (Bridge / Misconception)
  // Frames: 0323 – 0649 (326f, 5.44s) | Light Studio Cyc #EBEBEB
  // =========================================================================
  {
    id: 2,
    slug: "The Waiting Game",
    startFrame: 323,
    durationFrames: 326,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    lines: {
      line1: "investing",
      font1: "authority",
      size1: 64,
      color1: "#757575",
      tracking1: "-3%",
      line2: "picking stocks",
      font2: "authority",
      size2: 96,
      color2: "#191919",
      tracking2: "-4%",
    },
    subBeats: [
      {
        startFrameOffset: 171, // Sub-beat 2B (8.23s -> offset 171f from f323)
        lines: {
          spans1: [
            { text: "or ", font: "human", size: 60, color: "#666666" },
            { text: "waiting a year", font: "authority", size: 68, color: "#191919" },
          ],
          spans2: [
            { text: "10% ", font: "prestige", size: 120, color: "#191919" },
            { text: "return", font: "authority", size: 68, color: "#555555" },
          ],
        },
      },
    ],
  },

  // =========================================================================
  // SCENE 03: The Day-One Multiplier (Pivot)
  // Frames: 0649 – 1056 (407f, 6.78s) | Deep Emerald #085B3A
  // =========================================================================
  {
    id: 3,
    slug: "The Day-One Multiplier",
    startFrame: 649,
    durationFrames: 407,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 8,
    lines: {
      line1: "first step",
      font1: "authority",
      size1: 76,
      color1: "#C8E6D7",
      tracking1: "-3%",
      spans2: [
        { text: "is ", font: "human", size: 64, color: "#C8E6D7" },
        { text: "much ", font: "authority", size: 76, color: "#FFFFFF" },
        { text: "simpler", font: "prestige", size: 118, color: "#FFFFFF" },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 253, // Sub-beat 3B (15.03s -> offset 253f from f649)
        lines: {
          line1: "guaranteed",
          font1: "authority",
          size1: 54,
          color1: "#C8E6D7",
          tracking1: "+6%",
          line2: "100%",
          font2: "prestige",
          size2: 185,
          color2: "#FFFFFF",
          tracking2: "-3%",
          hairlineRule: true,
          spans3: [
            { text: "return ", font: "authority", size: 58, color: "#FFFFFF" },
            { text: "on ", font: "human", size: 56, color: "#C8E6D7" },
            { text: "day one", font: "authority", size: 64, color: "#FFFFFF" },
          ],
        },
      },
    ],
  },

  // =========================================================================
  // SCENE 04: Naming the Mechanism (Revelation — Thesis Reveal)
  // Frames: 1056 – 1246 (190f, 3.16s) | Dark Void #080808
  // =========================================================================
  {
    id: 4,
    slug: "Naming the Mechanism",
    startFrame: 1056,
    durationFrames: 190,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    lines: {
      line1: "employer",
      font1: "authority",
      size1: 64,
      color1: "#FFFFFF",
      tracking1: "-2%",
      spans2: [
        { text: "401(k) ", font: "monument", size: 140, color: "#00E5FF", tracking: "+10%" },
        { text: "match", font: "prestige", size: 112, color: "#00E5FF", tracking: "-2%" },
      ],
    },
  },

  // =========================================================================
  // SCENE 05: Your Monthly Stake (Climb — Mechanic Setup)
  // Frames: 1246 – 1644 (398f, 6.64s) | Light Studio Cyc #EBEBEB
  // =========================================================================
  {
    id: 5,
    slug: "Your Monthly Stake",
    startFrame: 1246,
    durationFrames: 398,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    lines: {
      spans1: [
        { text: "earn ", font: "authority", size: 56, color: "#6E6E6E" },
        { text: "$60,000", font: "authority", size: 88, color: "#191919" },
      ],
      spans2: [
        { text: "matches ", font: "human", size: 60, color: "#6E6E6E" },
        { text: "5%", font: "prestige", size: 108, color: "#191919" },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 232, // Sub-beat 5B (24.63s -> offset 232f from f1246)
        lines: {
          line1: "you put in",
          font1: "authority",
          size1: 54,
          color1: "#555555",
          tracking1: "-2%",
          line2: "$250",
          font2: "prestige",
          size2: 138,
          color2: "#22A06B", // Mint Green
          tracking2: "-3%",
          line3: "every month",
          font3: "authority",
          size3: 52,
          color3: "#191919",
          tracking3: "-2%",
        },
      },
    ],
  },

  // =========================================================================
  // SCENE 06: The Automatic Mirror (Climb — The Employer Drop)
  // Frames: 1644 – 1998 (354f, 5.90s) | Dark Void #080808
  // =========================================================================
  {
    id: 6,
    slug: "The Automatic Mirror",
    startFrame: 1644,
    durationFrames: 354,
    luminance: "dark",
    transitionOut: "whip_pan_up",
    transitionDuration: 10,
    lines: {
      line1: "hits your account",
      font1: "authority",
      size1: 76,
      color1: "#FFFFFF",
      tracking1: "-3%",
    },
    subBeats: [
      {
        startFrameOffset: 154, // Sub-beat 6B (29.97s -> offset 154f from f1644)
        lines: {
          line1: "employer drops",
          font1: "authority",
          size1: 54,
          color1: "#A8A8A8",
          tracking1: "-2%",
          line2: "+$250",
          font2: "prestige",
          size2: 136,
          color2: "#22A06B", // Mint Green
          tracking2: "-3%",
          spans3: [
            { text: "right ", font: "authority", size: 48, color: "#FFFFFF" },
            { text: "beside it", font: "human", size: 56, color: "#E0E0E0" },
          ],
        },
      },
    ],
  },

  // =========================================================================
  // SCENE 07: The Instant Double (Pivot / Payoff Peak)
  // Frames: 1998 – 2216 (218f, 3.64s) | Deep Emerald #085B3A
  // =========================================================================
  {
    id: 7,
    slug: "The Instant Double",
    startFrame: 1998,
    durationFrames: 218,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 8,
    lines: {
      line1: "instantly",
      font1: "authority",
      size1: 54,
      color1: "#C8E6D7",
      tracking1: "+4%",
      spans2: [
        { text: "$250 ", font: "authority", size: 86, color: "#C8E6D7" },
        { text: "into ", font: "human", size: 72, color: "#FFFFFF" },
        { text: "$500", font: "prestige", size: 168, color: "#FFFFFF" },
      ],
      highlightWord: "$500",
      highlightColor: "#053D26",
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
  },

  // =========================================================================
  // SCENE 08: The Illusion of Saving (Tension)
  // Frames: 2216 – 2405 (189f, 3.14s) | Dark Void #080808
  // =========================================================================
  {
    id: 8,
    slug: "The Illusion of Saving",
    startFrame: 2216,
    durationFrames: 189,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    lines: {
      line1: "skip this",
      font1: "authority",
      size1: 52,
      color1: "#7A7A7A",
      tracking1: "-2%",
      spans2: [
        { text: "not ", font: "prestige", size: 114, color: "#FFFFFF" },
        { text: "saving money", font: "authority", size: 82, color: "#FFFFFF" },
      ],
      highlightWord: "not",
      highlightColor: "#D32F2F", // Crimson Red
      highlightTextColor: "#FFFFFF",
      highlightLineIndex: 2,
    },
  },

  // =========================================================================
  // SCENE 09: Cash on the Boss's Desk (Tension — Tangible Loss)
  // Frames: 2405 – 2687 (282f, 4.70s) | Light Studio Cyc #EBEBEB
  // =========================================================================
  {
    id: 9,
    slug: "Cash on the Boss's Desk",
    startFrame: 2405,
    durationFrames: 282,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    lines: {
      line1: "leaving",
      font1: "authority",
      size1: 54,
      color1: "#555555",
      tracking1: "-2%",
      line2: "$3,000",
      font2: "prestige",
      size2: 134,
      color2: "#D32F2F", // Crimson Red
      tracking2: "-3%",
      spans3: [
        { text: "on ", font: "human", size: 56, color: "#666666" },
        { text: "boss's desk", font: "authority", size: 64, color: "#191919" },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 246, // f2651 -> replaced by "every year"
        lines: {
          line1: "every year",
          font1: "authority",
          size1: 54,
          color1: "#555555",
          tracking1: "-2%",
          line2: "$3,000",
          font2: "prestige",
          size2: 134,
          color2: "#D32F2F",
          tracking2: "-3%",
          spans3: [
            { text: "on ", font: "human", size: 56, color: "#666666" },
            { text: "boss's desk", font: "authority", size: 64, color: "#191919" },
          ],
        },
      },
    ],
  },

  // =========================================================================
  // SCENE 10: The Compounding Engine (Climb → Revelation Build)
  // Frames: 2687 – 2964 (277f, 4.62s) | Dark Void #080808
  // =========================================================================
  {
    id: 10,
    slug: "The Compounding Engine",
    startFrame: 2687,
    durationFrames: 277,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    lines: {
      line1: "free match",
      font1: "authority",
      size1: 58,
      color1: "#D6D6D6",
      tracking1: "-2%",
      line2: "compound",
      font2: "prestige",
      size2: 126,
      color2: "#F5BA42", // Amber Gold
      tracking2: "-2%",
      spans3: [
        { text: "in ", font: "human", size: 54, color: "#A8A8A8" },
        { text: "index fund", font: "authority", size: 62, color: "#FFFFFF" },
      ],
    },
  },

  // =========================================================================
  // SCENE 11: The $370,000 Monument (Revelation — Proliferation)
  // Frames: 2964 – 3245 (281f, 4.68s) | Light Studio Cyc #EBEBEB
  // =========================================================================
  {
    id: 11,
    slug: "The $370,000 Monument",
    startFrame: 2964,
    durationFrames: 281,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    lines: {
      line1: "free money grows",
      font1: "authority",
      size1: 54,
      color1: "#555555",
      tracking1: "-2%",
      spans2: [
        { text: "over ", font: "authority", size: 48, color: "#191919" },
        { text: "$370,000", font: "prestige", size: 146, color: "#22A06B" }, // Mint Green
      ],
      spans3: [
        { text: "by ", font: "human", size: 56, color: "#666666" },
        { text: "retirement", font: "authority", size: 62, color: "#191919" },
      ],
    },
  },

  // =========================================================================
  // SCENE 12: The First Directive (Pivot — Actionable Rule)
  // Frames: 3245 – 3502 (257f, 4.28s) | Deep Emerald #085B3A
  // =========================================================================
  {
    id: 12,
    slug: "The First Directive",
    startFrame: 3245,
    durationFrames: 257,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 8,
    lines: {
      line1: "before you buy",
      font1: "authority",
      size1: 54,
      color1: "#C8E6D7",
      tracking1: "-2%",
      line2: "a single stock",
      font2: "authority",
      size2: 92,
      color2: "#FFFFFF",
      tracking2: "-3%",
      strikethrough: true,
      strikethroughStartFrame: 91, // f3336 -> offset 91f from f3245
    },
    subBeats: [
      {
        startFrameOffset: 119, // Sub-beat 12B (f3364 / 56.07s)
        lines: {
          line1: "capture",
          font1: "prestige",
          size1: 134,
          color1: "#FFFFFF",
          tracking1: "-2%",
          highlightWord: "capture",
          highlightColor: "#053D26",
          highlightTextColor: "#FFFFFF",
          highlightLineIndex: 1,
          line2: "full company match",
          font2: "authority",
          size2: 68,
          color2: "#FFFFFF",
          tracking2: "-3%",
        },
      },
    ],
  },

  // =========================================================================
  // SCENE 13: The Only Place on Earth (Resolution)
  // Frames: 3502 – 3822 (320f, 5.34s) | Dark Void #080808
  // =========================================================================
  {
    id: 13,
    slug: "The Only Place on Earth",
    startFrame: 3502,
    durationFrames: 320,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    lines: {
      line1: "only place",
      font1: "authority",
      size1: 76,
      color1: "#FFFFFF",
      tracking1: "-3%",
      spans2: [
        { text: "on ", font: "human", size: 62, color: "#A8A8A8" },
        { text: "earth", font: "authority", size: 76, color: "#FFFFFF" },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 137, // Sub-beat 13B (f3639 / 60.65s)
        lines: {
          line1: "free money",
          font1: "authority",
          size1: 54,
          color1: "#D6D6D6",
          tracking1: "+4%",
          line2: "GUARANTEED",
          font2: "monument",
          size2: 112,
          color2: "#38E1E5", // Resolution Cyan
          tracking2: "+200%",
        },
      },
    ],
  },
];
