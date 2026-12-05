export const COLORS = {
  // Dark Void
  darkBg: "#080808",
  darkText: "#FFFFFF",
  darkSecondary: "#B8B8B8",
  darkCrimson: "#D32F2F",
  darkMint: "#22A06B",
  darkCyan: "#00E5FF",
  darkResolutionCyan: "#38E1E5",
  darkMonitorGlow: "#FFF0BD",

  // Light Studio Cyc
  lightBg: "#EBEBEB",
  lightText: "#191919",
  lightSecondary: "#525252",
  lightCrimson: "#D32F2F",
  lightMint: "#22A06B",

  // Jewel-Tone Accent Canvas (Deep Emerald)
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
};

export const SAFE_ZONE = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 3690, // 61.50 seconds @ 60 FPS
  audioSrc: "audio/one-percent-fee/master_audio.mp3",

  // Golden Action Box (Y: 280 to 1280, X: 90 to 990)
  minX: 90,
  maxX: 990,
  actionWidth: 900,

  // Vertical Dead Zones
  topDeadZoneMaxY: 260,
  bottomDeadZoneMinY: 1350,

  heroVisualTop: 300,
  heroVisualHeight: 460, // Y: 300 to 760

  typographyTop: 820,
  typographyHeight: 420, // Y: 820 to 1240
};

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 3690,
};

export type LuminanceType = "dark" | "light" | "accent";

export type TransitionType =
  | "diagonal_slice"
  | "black_hole_iris"
  | "whip_pan_right"
  | "whip_pan_left"
  | "floor_dive"
  | "epiphany_flash"
  | "z_tumble"
  | "resolving_fade";

export interface TextSpan {
  text: string;
  font: "authority" | "prestige" | "human" | "monument";
  size?: number;
  color?: string;
  tracking?: string;
  sceneFrameOffset?: number;
  highlightBoxColor?: string;
  highlightTextColor?: string;
  highlightFrameOffset?: number;
  underlineColor?: string;
  underlineFrameOffset?: number;
  strikethroughColor?: string;
  strikethroughFrameOffset?: number;
  noTrailingSpace?: boolean;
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
  exitFrameOffset?: number;
}

export interface SubBeat {
  startFrameOffset: number;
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
  // SCENE 01: The 1% Illusion (f0000 - f0234, 234f, Dark Void)
  {
    id: 1,
    slug: "one-percent-illusion",
    startFrame: 0,
    durationFrames: 234,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 15,
    lines: {
      spans1: [
        {
          text: "1%",
          font: "authority",
          size: 98,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 8,
        },
        {
          text: "investment",
          font: "authority",
          size: 76,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 41,
        },
        {
          text: "fee",
          font: "authority",
          size: 82,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 71,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "doesn't",
          font: "prestige",
          size: 96,
          color: "#FFFFFF",
          tracking: "-0.02em",
          sceneFrameOffset: 89,
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 89,
        },
        {
          text: "take",
          font: "authority",
          size: 78,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 118,
        },
        {
          text: "1%",
          font: "authority",
          size: 92,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 130,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 02: The Missing Quarter (f0234 - f0495, 261f, Light Studio)
  {
    id: 2,
    slug: "missing-quarter",
    startFrame: 234,
    durationFrames: 261,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 16,
    lines: {
      exitFrameOffset: 110,
      spans1: [
        {
          text: "career,",
          font: "authority",
          size: 76,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 20,
        },
        {
          text: "quietly",
          font: "authority",
          size: 76,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 71,
        },
        {
          text: "takes",
          font: "authority",
          size: 76,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 94,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 116,
        lines: {
          spans1: [
            {
              text: "nearly",
              font: "authority",
              size: 68,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 116,
            },
            {
              text: "a",
              font: "authority",
              size: 68,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 128,
            },
            {
              text: "quarter",
              font: "prestige",
              size: 92,
              color: "#191919",
              tracking: "-0.02em",
              sceneFrameOffset: 142,
              highlightBoxColor: "#191919",
              highlightTextColor: "#EBEBEB",
              highlightFrameOffset: 142,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "everything",
              font: "authority",
              size: 64,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 177,
            },
            {
              text: "you",
              font: "authority",
              size: 64,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 203,
            },
            {
              text: "build.",
              font: "authority",
              size: 64,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 216,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 03: The Hidden Tax (f0495 - f0858, 363f, Dark Void)
  {
    id: 3,
    slug: "hidden-tax",
    startFrame: 495,
    durationFrames: 363,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 15,
    lines: {
      exitFrameOffset: 160,
      spans1: [
        {
          text: "401(k)",
          font: "authority",
          size: 102,
          color: "#FFFFFF",
          tracking: "-0.02em",
          sceneFrameOffset: 24,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "or",
          font: "human",
          size: 72,
          color: "#B8B8B8",
          tracking: "0em",
          sceneFrameOffset: 66,
          noTrailingSpace: true,
        },
      ],
      spans3: [
        {
          text: "Roth",
          font: "authority",
          size: 92,
          color: "#FFFFFF",
          tracking: "-0.02em",
          sceneFrameOffset: 93,
        },
        {
          text: "IRA",
          font: "authority",
          size: 92,
          color: "#FFFFFF",
          tracking: "-0.02em",
          sceneFrameOffset: 110,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 168,
        lines: {
          spans1: [
            {
              text: "fund",
              font: "authority",
              size: 68,
              color: "#CCCCCC",
              tracking: "-0.03em",
              sceneFrameOffset: 168,
            },
            {
              text: "charges",
              font: "authority",
              size: 68,
              color: "#CCCCCC",
              tracking: "-0.03em",
              sceneFrameOffset: 183,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "expense",
              font: "prestige",
              size: 94,
              color: "#080808",
              tracking: "-0.01em",
              sceneFrameOffset: 294,
              highlightBoxColor: "#00E5FF",
              highlightTextColor: "#080808",
              highlightFrameOffset: 294,
            },
            {
              text: "ratio",
              font: "prestige",
              size: 94,
              color: "#080808",
              tracking: "-0.01em",
              sceneFrameOffset: 311,
              highlightBoxColor: "#00E5FF",
              highlightTextColor: "#080808",
              highlightFrameOffset: 311,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 04: Weightless on Paper (f0858 - f1023, 165f, Light Studio)
  {
    id: 4,
    slug: "weightless-on-paper",
    startFrame: 858,
    durationFrames: 165,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 16,
    lines: {
      spans1: [
        {
          text: "On",
          font: "authority",
          size: 74,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
        },
        {
          text: "paper,",
          font: "authority",
          size: 74,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 6,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "1%",
          font: "authority",
          size: 88,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 47,
        },
        {
          text: "like",
          font: "human",
          size: 76,
          color: "#525252",
          tracking: "0em",
          sceneFrameOffset: 98,
        },
        {
          text: "nothing.",
          font: "authority",
          size: 82,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 110,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 05: The Trap (f1023 - f1134, 111f, Deep Emerald)
  {
    id: 5,
    slug: "the-trap",
    startFrame: 1023,
    durationFrames: 111,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 15,
    lines: {
      spans1: [
        {
          text: "Here",
          font: "authority",
          size: 66,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
        },
        {
          text: "is",
          font: "authority",
          size: 66,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 19,
        },
        {
          text: "the",
          font: "authority",
          size: 66,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 32,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "trap.",
          font: "prestige",
          size: 152,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 41,
          underlineColor: "#FFFFFF",
          underlineFrameOffset: 41,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 06: The Annual Bleed (f1134 - f1425, 291f, Dark Void)
  {
    id: 6,
    slug: "annual-bleed",
    startFrame: 1134,
    durationFrames: 291,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 16,
    lines: {
      exitFrameOffset: 124,
      spans1: [
        {
          text: "isn't",
          font: "authority",
          size: 74,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 26,
        },
        {
          text: "taken",
          font: "authority",
          size: 74,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 52,
        },
        {
          text: "once.",
          font: "authority",
          size: 74,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 77,
          strikethroughColor: "#D32F2F",
          strikethroughFrameOffset: 101,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 132,
        lines: {
          spans1: [
            {
              text: "drains",
              font: "prestige",
              size: 112,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 132,
              highlightBoxColor: "#D32F2F",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 132,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "every",
              font: "authority",
              size: 68,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 182,
            },
            {
              text: "single",
              font: "authority",
              size: 68,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 215,
            },
            {
              text: "year.",
              font: "authority",
              size: 68,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 238,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 07: Stolen Tomorrow (f1425 - f1725, 300f, Light Studio)
  {
    id: 7,
    slug: "stolen-tomorrow",
    startFrame: 1425,
    durationFrames: 300,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 15,
    lines: {
      exitFrameOffset: 162,
      spans1: [
        {
          text: "dollar",
          font: "authority",
          size: 72,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 26,
        },
        {
          text: "taken",
          font: "authority",
          size: 72,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 39,
        },
        {
          text: "today",
          font: "authority",
          size: 72,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 57,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 170,
        lines: {
          spans1: [
            {
              text: "never",
              font: "prestige",
              size: 98,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 170,
              highlightBoxColor: "#D32F2F",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 170,
            },
            {
              text: "grow",
              font: "prestige",
              size: 98,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 199,
              highlightBoxColor: "#D32F2F",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 199,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "tomorrow.",
              font: "authority",
              size: 74,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 240,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 08: The Forty-Year Engine (f1725 - f2139, 414f, Dark Void)
  {
    id: 8,
    slug: "forty-year-engine",
    startFrame: 1725,
    durationFrames: 414,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    lines: {
      exitFrameOffset: 70,
      spans1: [
        {
          text: "Look",
          font: "authority",
          size: 72,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
        },
        {
          text: "at the",
          font: "authority",
          size: 72,
          color: "#CCCCCC",
          tracking: "-0.03em",
          sceneFrameOffset: 15,
        },
        {
          text: "numbers.",
          font: "authority",
          size: 72,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 29,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 80,
        lines: {
          exitFrameOffset: 260,
          spans1: [
            {
              text: "$500",
              font: "authority",
              size: 106,
              color: "#FFFFFF",
              tracking: "-0.02em",
              sceneFrameOffset: 83,
            },
            {
              text: "/mo",
              font: "authority",
              size: 68,
              color: "#A8A8A8",
              tracking: "-0.02em",
              sceneFrameOffset: 131,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "25",
              font: "monument",
              size: 86,
              color: "#CCCCCC",
              tracking: "0.14em",
              sceneFrameOffset: 161,
            },
            {
              text: "→  65",
              font: "monument",
              size: 86,
              color: "#FFFFFF",
              tracking: "0.14em",
              sceneFrameOffset: 187,
              noTrailingSpace: true,
            },
          ],
        },
      },
      {
        startFrameOffset: 268,
        lines: {
          spans1: [
            {
              text: "index",
              font: "authority",
              size: 74,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 268,
            },
            {
              text: "fund",
              font: "authority",
              size: 74,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 274,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "0.03%",
              font: "prestige",
              size: 132,
              color: "#080808",
              tracking: "-0.01em",
              sceneFrameOffset: 303,
              highlightBoxColor: "#00E5FF",
              highlightTextColor: "#080808",
              highlightFrameOffset: 303,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 09: The $1.7M Peak (f2139 - f2349, 210f, Light Studio)
  {
    id: 9,
    slug: "one-point-seven-peak",
    startFrame: 2139,
    durationFrames: 210,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 15,
    lines: {
      spans1: [
        {
          text: "over",
          font: "human",
          size: 92,
          color: "#191919",
          tracking: "0em",
          sceneFrameOffset: 43,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "$1.7",
          font: "prestige",
          size: 112,
          color: "#FFFFFF",
          tracking: "-0.02em",
          sceneFrameOffset: 57,
          highlightBoxColor: "#22A06B",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 57,
        },
        {
          text: "million.",
          font: "authority",
          size: 86,
          color: "#FFFFFF",
          tracking: "-0.02em",
          sceneFrameOffset: 119,
          highlightBoxColor: "#22A06B",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 119,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 10: The $1.3M Drop (f2349 - f2721, 372f, Dark Void)
  {
    id: 10,
    slug: "one-point-three-drop",
    startFrame: 2349,
    durationFrames: 372,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 16,
    lines: {
      exitFrameOffset: 105,
      spans1: [
        {
          text: "Same",
          font: "authority",
          size: 82,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
        },
        {
          text: "money,",
          font: "authority",
          size: 82,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 20,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "same",
          font: "authority",
          size: 82,
          color: "#BDBDBD",
          tracking: "-0.03em",
          sceneFrameOffset: 54,
        },
        {
          text: "market,",
          font: "authority",
          size: 82,
          color: "#BDBDBD",
          tracking: "-0.03em",
          sceneFrameOffset: 69,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 111,
        lines: {
          exitFrameOffset: 202,
          spans1: [
            {
              text: "with",
              font: "human",
              size: 72,
              color: "#CCCCCC",
              tracking: "0em",
              sceneFrameOffset: 113,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "1%",
              font: "authority",
              size: 104,
              color: "#FFFFFF",
              tracking: "-0.02em",
              sceneFrameOffset: 128,
            },
            {
              text: "fee?",
              font: "authority",
              size: 104,
              color: "#FFFFFF",
              tracking: "-0.02em",
              sceneFrameOffset: 159,
              noTrailingSpace: true,
            },
          ],
        },
      },
      {
        startFrameOffset: 209,
        lines: {
          spans1: [
            {
              text: "drop",
              font: "authority",
              size: 78,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 212,
            },
            {
              text: "to",
              font: "human",
              size: 76,
              color: "#CCCCCC",
              tracking: "0em",
              sceneFrameOffset: 224,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "1.3",
              font: "prestige",
              size: 112,
              color: "#FFFFFF",
              tracking: "-0.02em",
              sceneFrameOffset: 266,
              highlightBoxColor: "#D32F2F",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 266,
            },
            {
              text: "million.",
              font: "authority",
              size: 84,
              color: "#FFFFFF",
              tracking: "-0.02em",
              sceneFrameOffset: 321,
              highlightBoxColor: "#D32F2F",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 321,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 11: The Sheared Monolith ($418,000) (f2721 - f2985, 264f, Light Studio)
  {
    id: 11,
    slug: "sheared-monolith-418k",
    startFrame: 2721,
    durationFrames: 264,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 15,
    lines: {
      spans1: [
        {
          text: "tiny",
          font: "authority",
          size: 62,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 6,
        },
        {
          text: "1%",
          font: "authority",
          size: 62,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 26,
        },
        {
          text: "fee",
          font: "authority",
          size: 62,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 55,
        },
        {
          text: "cost",
          font: "authority",
          size: 62,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 93,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "$418,000.",
          font: "prestige",
          size: 122,
          color: "#FFFFFF",
          tracking: "-0.02em",
          sceneFrameOffset: 132,
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 132,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 12: Gone (f2985 - f3213, 228f, Dark Void)
  {
    id: 12,
    slug: "gone",
    startFrame: 2985,
    durationFrames: 228,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 15,
    lines: {
      exitFrameOffset: 150,
      spans1: [
        {
          text: "a quarter",
          font: "authority",
          size: 76,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 25,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "entire",
          font: "authority",
          size: 64,
          color: "#9A9A9A",
          tracking: "-0.03em",
          sceneFrameOffset: 78,
        },
        {
          text: "retirement,",
          font: "authority",
          size: 64,
          color: "#9A9A9A",
          tracking: "-0.03em",
          sceneFrameOffset: 102,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 165,
        lines: {
          spans1: [
            {
              text: "gone.",
              font: "prestige",
              size: 156,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 165,
              highlightBoxColor: "#D32F2F",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 165,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 13: Precision Inspection (Near Zero) (f3213 - f3477, 264f, Light Studio)
  {
    id: 13,
    slug: "precision-inspection",
    startFrame: 3213,
    durationFrames: 264,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 15,
    lines: {
      exitFrameOffset: 135,
      spans1: [
        {
          text: "Check",
          font: "authority",
          size: 64,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
        },
        {
          text: "expense",
          font: "authority",
          size: 64,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 38,
        },
        {
          text: "ratio",
          font: "authority",
          size: 64,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 60,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "today.",
          font: "authority",
          size: 82,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 87,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 141,
        lines: {
          spans1: [
            {
              text: "Keep",
              font: "authority",
              size: 72,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 141,
            },
            {
              text: "fees",
              font: "authority",
              size: 72,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 168,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "near",
              font: "prestige",
              size: 112,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 183,
              highlightBoxColor: "#22A06B",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 183,
            },
            {
              text: "zero",
              font: "prestige",
              size: 112,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 199,
              highlightBoxColor: "#22A06B",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 199,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 14: Compounding For You (f3477 - f3690, 213f, Dark Void)
  {
    id: 14,
    slug: "compounding-for-you",
    startFrame: 3477,
    durationFrames: 213,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    lines: {
      spans1: [
        {
          text: "keep",
          font: "authority",
          size: 68,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 5,
        },
        {
          text: "your",
          font: "authority",
          size: 68,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 18,
        },
        {
          text: "future",
          font: "authority",
          size: 68,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 32,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "COMPOUNDING",
          font: "monument",
          size: 124,
          color: "#38E1E5",
          tracking: "0.14em",
          sceneFrameOffset: 60,
          noTrailingSpace: true,
        },
      ],
      spans3: [
        {
          text: "for",
          font: "human",
          size: 74,
          color: "#FFF0BD",
          tracking: "0em",
          sceneFrameOffset: 108,
        },
        {
          text: "you.",
          font: "authority",
          size: 72,
          color: "#FFFFFF",
          tracking: "-0.02em",
          sceneFrameOffset: 123,
          noTrailingSpace: true,
        },
      ],
    },
  },
];
