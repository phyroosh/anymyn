import { SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 4470, // 74.50s @ 60 FPS (72.32s Whisper speech + 2.18s reverb/resolve)
  audioSrc: "audio/hsa-vault/master_audio.mp3",
} as const;

export const SCENES_DATA: SceneMeta[] = [
  // SCENE 01: Tax Timing Paradox (f0000 - f0348, 348f, Dark Void)
  // "A 401k gets taxed at the end. A Roth IRA gets taxed at the start,"
  {
    id: 1,
    slug: "tax-timing-paradox",
    startFrame: 0,
    durationFrames: 348,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    lines: {
      exitFrameOffset: 168,
      spans1: [
        {
          text: "401(k)",
          font: "authority",
          size: 108,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 3,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "taxed",
          font: "authority",
          size: 76,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 83,
        },
        {
          text: "at the",
          font: "human",
          size: 68,
          color: "#B8B8B8",
          sceneFrameOffset: 120,
        },
        {
          text: "end.",
          font: "prestige",
          size: 98,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 134,
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 134,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 174,
        lines: {
          spans1: [
            {
              text: "Roth",
              font: "authority",
              size: 96,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 190,
            },
            {
              text: "IRA",
              font: "authority",
              size: 96,
              color: "#FFFFFF",
              tracking: "-0.02em",
              sceneFrameOffset: 207,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "taxed",
              font: "authority",
              size: 76,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 264,
            },
            {
              text: "at the",
              font: "human",
              size: 68,
              color: "#B8B8B8",
              sceneFrameOffset: 298,
            },
            {
              text: "start.",
              font: "prestige",
              size: 98,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 310,
              highlightBoxColor: "#D32F2F",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 310,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 02: Taxed Zero Times (f0348 - f0696, 348f, Light Studio)
  // "but there is one hidden account in America that gets taxed zero times."
  {
    id: 2,
    slug: "taxed-zero-times",
    startFrame: 348,
    durationFrames: 348,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    lines: {
      spans1: [
        {
          text: "one",
          font: "authority",
          size: 82,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 45,
        },
        {
          text: "hidden",
          font: "prestige",
          size: 92,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 68,
        },
        {
          text: "account",
          font: "authority",
          size: 82,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 99,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "taxed",
          font: "authority",
          size: 76,
          color: "#525252",
          tracking: "-0.03em",
          sceneFrameOffset: 213,
        },
        {
          text: "zero",
          font: "prestige",
          size: 112,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 263,
          highlightBoxColor: "#22A06B",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 263,
        },
        {
          text: "times.",
          font: "prestige",
          size: 102,
          color: "#22A06B",
          tracking: "-0.01em",
          sceneFrameOffset: 288,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 03: The HSA Reveal (f0696 - f0926, 230f, Deep Emerald)
  // "It is called an HSA, or Health Savings Account."
  {
    id: 3,
    slug: "the-hsa-reveal",
    startFrame: 696,
    durationFrames: 230,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "HSA",
          font: "monument",
          size: 142,
          color: "#FFFFFF",
          tracking: "0.20em",
          sceneFrameOffset: 75,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "Health",
          font: "authority",
          size: 62,
          color: "#C8E6D9",
          tracking: "-0.02em",
          sceneFrameOffset: 146,
        },
        {
          text: "Savings",
          font: "authority",
          size: 62,
          color: "#C8E6D9",
          tracking: "-0.02em",
          sceneFrameOffset: 166,
        },
        {
          text: "Account.",
          font: "authority",
          size: 62,
          color: "#FFFFFF",
          tracking: "-0.02em",
          sceneFrameOffset: 192,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 04: The Cash Card Trap (f0926 - f1434, 508f, Light Studio)
  // "If your health plan qualifies, you can open one, yet most people swipe it like a debit card, leaving over 80% of accounts in cash."
  {
    id: 4,
    slug: "the-cash-card-trap",
    startFrame: 926,
    durationFrames: 508,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    lines: {
      exitFrameOffset: 215,
      spans1: [
        {
          text: "health",
          font: "authority",
          size: 74,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 27,
        },
        {
          text: "plan",
          font: "authority",
          size: 74,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 40,
        },
        {
          text: "qualifies",
          font: "prestige",
          size: 84,
          color: "#22A06B",
          tracking: "-0.01em",
          sceneFrameOffset: 55,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "open",
          font: "authority",
          size: 76,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 126,
        },
        {
          text: "one.",
          font: "authority",
          size: 76,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 141,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 222,
        lines: {
          spans1: [
            {
              text: "debit",
              font: "authority",
              size: 82,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 286,
            },
            {
              text: "card",
              font: "authority",
              size: 82,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 304,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "80%+",
              font: "prestige",
              size: 112,
              color: "#191919",
              tracking: "-0.02em",
              sceneFrameOffset: 376,
              highlightBoxColor: "#D32F2F",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 376,
            },
            {
              text: "in",
              font: "human",
              size: 72,
              color: "#525252",
              sceneFrameOffset: 454,
            },
            {
              text: "cash.",
              font: "authority",
              size: 86,
              color: "#D32F2F",
              tracking: "-0.03em",
              sceneFrameOffset: 470,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 05: Here Is What They Miss (f1434 - f1538, 104f, Dark Void)
  // "Here is what they miss."
  {
    id: 5,
    slug: "what-they-miss",
    startFrame: 1434,
    durationFrames: 104,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        {
          text: "what",
          font: "authority",
          size: 78,
          color: "#B8B8B8",
          tracking: "-0.03em",
          sceneFrameOffset: 57,
        },
        {
          text: "they",
          font: "authority",
          size: 78,
          color: "#B8B8B8",
          tracking: "-0.03em",
          sceneFrameOffset: 66,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "miss.",
          font: "prestige",
          size: 138,
          color: "#00E5FF",
          tracking: "-0.01em",
          sceneFrameOffset: 75,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 06: Skips Taxes Three Times in a Row (f1538 - f1899, 361f, Deep Emerald)
  // "If you invest that money inside an index fund, it skips taxes three times in a row."
  {
    id: 6,
    slug: "skips-taxes-three-times",
    startFrame: 1538,
    durationFrames: 361,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    lines: {
      exitFrameOffset: 192,
      spans1: [
        {
          text: "invest",
          font: "prestige",
          size: 106,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 33,
        },
        {
          text: "inside",
          font: "human",
          size: 72,
          color: "#C8E6D9",
          sceneFrameOffset: 88,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "index",
          font: "authority",
          size: 86,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 134,
        },
        {
          text: "fund",
          font: "authority",
          size: 86,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 152,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 198,
        lines: {
          spans1: [
            {
              text: "skips",
              font: "authority",
              size: 78,
              color: "#C8E6D9",
              tracking: "-0.03em",
              sceneFrameOffset: 204,
            },
            {
              text: "taxes",
              font: "authority",
              size: 78,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 223,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "3x",
              font: "prestige",
              size: 118,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 252,
              highlightBoxColor: "#FFFFFF",
              highlightTextColor: "#085B3A",
              highlightFrameOffset: 252,
            },
            {
              text: "in a",
              font: "human",
              size: 72,
              color: "#C8E6D9",
              sceneFrameOffset: 312,
            },
            {
              text: "row.",
              font: "prestige",
              size: 106,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 328,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 07: The Triple-Gate Proof (f1899 - f2289, 390f, Light Studio)
  // "Zero tax going in, zero tax while it grows, and zero tax coming out from medical bills."
  {
    id: 7,
    slug: "triple-gate-proof",
    startFrame: 1899,
    durationFrames: 390,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    lines: {
      exitFrameOffset: 98,
      spans1: [
        {
          text: "ZERO TAX",
          font: "monument",
          size: 78,
          color: "#22A06B",
          tracking: "0.16em",
          sceneFrameOffset: 17,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "going",
          font: "authority",
          size: 88,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 56,
        },
        {
          text: "in.",
          font: "prestige",
          size: 98,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 72,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 105,
        lines: {
          exitFrameOffset: 204,
          spans1: [
            {
              text: "ZERO TAX",
              font: "monument",
              size: 78,
              color: "#22A06B",
              tracking: "0.16em",
              sceneFrameOffset: 114,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "while it",
              font: "human",
              size: 72,
              color: "#525252",
              sceneFrameOffset: 153,
            },
            {
              text: "grows.",
              font: "prestige",
              size: 104,
              color: "#22A06B",
              tracking: "-0.01em",
              sceneFrameOffset: 171,
              noTrailingSpace: true,
            },
          ],
        },
      },
      {
        startFrameOffset: 210,
        lines: {
          spans1: [
            {
              text: "ZERO TAX",
              font: "monument",
              size: 78,
              color: "#22A06B",
              tracking: "0.16em",
              sceneFrameOffset: 223,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "coming",
              font: "authority",
              size: 78,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 270,
            },
            {
              text: "out",
              font: "prestige",
              size: 94,
              color: "#191919",
              tracking: "-0.01em",
              sceneFrameOffset: 291,
              noTrailingSpace: true,
            },
          ],
          spans3: [
            {
              text: "medical",
              font: "authority",
              size: 62,
              color: "#525252",
              tracking: "-0.02em",
              sceneFrameOffset: 324,
            },
            {
              text: "bills.",
              font: "authority",
              size: 62,
              color: "#22A06B",
              tracking: "-0.02em",
              sceneFrameOffset: 348,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 08: The 30-Year Input ($4,400/yr) (f2289 - f2620, 331f, Dark Void)
  // "Look at the math. Take $4,400 a year from your paycheck for 30 years."
  {
    id: 8,
    slug: "the-30-year-input",
    startFrame: 2289,
    durationFrames: 331,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        {
          text: "$4,400",
          font: "prestige",
          size: 120,
          color: "#00E5FF",
          tracking: "-0.02em",
          sceneFrameOffset: 96,
        },
        {
          text: "a",
          font: "human",
          size: 74,
          color: "#B8B8B8",
          sceneFrameOffset: 174,
        },
        {
          text: "year",
          font: "authority",
          size: 88,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 201,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "for",
          font: "human",
          size: 68,
          color: "#B8B8B8",
          sceneFrameOffset: 255,
        },
        {
          text: "30",
          font: "authority",
          size: 88,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 273,
        },
        {
          text: "years.",
          font: "authority",
          size: 88,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 293,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 09: Half-Million-Dollar Gap (f2620 - f3116, 496f, Light Studio)
  // "In a normal brokerage, taxes leave around $340,000. In an HSA, over $546,000."
  {
    id: 9,
    slug: "half-million-gap",
    startFrame: 2620,
    durationFrames: 496,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      exitFrameOffset: 235,
      spans1: [
        {
          text: "BROKERAGE",
          font: "monument",
          size: 56,
          color: "#525252",
          tracking: "0.18em",
          sceneFrameOffset: 43,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "$340,000",
          font: "authority",
          size: 112,
          color: "#D32F2F",
          tracking: "-0.03em",
          sceneFrameOffset: 152,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 245,
        lines: {
          spans1: [
            {
              text: "IN AN HSA",
              font: "monument",
              size: 58,
              color: "#22A06B",
              tracking: "0.18em",
              sceneFrameOffset: 287,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "$546,000+",
              font: "prestige",
              size: 122,
              color: "#191919",
              tracking: "-0.02em",
              sceneFrameOffset: 360,
              highlightBoxColor: "#22A06B",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 360,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 10: Receipt Time Capsule (f3116 - f3568, 452f, Dark Void)
  // "Even better, pay small bills out of pocket and save your receipts. You can cash them in tax-free decades later."
  {
    id: 10,
    slug: "receipt-time-capsule",
    startFrame: 3116,
    durationFrames: 452,
    luminance: "dark",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    lines: {
      exitFrameOffset: 242,
      spans1: [
        {
          text: "pay",
          font: "authority",
          size: 74,
          color: "#B8B8B8",
          tracking: "-0.03em",
          sceneFrameOffset: 79,
        },
        {
          text: "out of",
          font: "human",
          size: 68,
          color: "#B8B8B8",
          sceneFrameOffset: 127,
        },
        {
          text: "pocket",
          font: "authority",
          size: 78,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 152,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "save",
          font: "prestige",
          size: 96,
          color: "#00E5FF",
          tracking: "-0.01em",
          sceneFrameOffset: 189,
        },
        {
          text: "receipts.",
          font: "prestige",
          size: 96,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 222,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 248,
        lines: {
          spans1: [
            {
              text: "cash in",
              font: "authority",
              size: 76,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 286,
            },
            {
              text: "tax-free",
              font: "prestige",
              size: 96,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 326,
              highlightBoxColor: "#00E5FF",
              highlightTextColor: "#080808",
              highlightFrameOffset: 326,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "decades",
              font: "authority",
              size: 80,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 373,
            },
            {
              text: "later.",
              font: "authority",
              size: 80,
              color: "#00E5FF",
              tracking: "-0.03em",
              sceneFrameOffset: 405,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 11: Age-65 Unlock (f3568 - f3830, 262f, Deep Emerald)
  // "And after 65, any extra works just like a normal retirement account."
  {
    id: 11,
    slug: "age-65-unlock",
    startFrame: 3568,
    durationFrames: 262,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    lines: {
      spans1: [
        {
          text: "AFTER 65",
          font: "monument",
          size: 94,
          color: "#38E1E5",
          tracking: "0.18em",
          sceneFrameOffset: 19,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "normal",
          font: "human",
          size: 72,
          color: "#C8E6D9",
          sceneFrameOffset: 180,
        },
        {
          text: "retirement",
          font: "authority",
          size: 74,
          color: "#FFFFFF",
          tracking: "-0.02em",
          sceneFrameOffset: 193,
        },
        {
          text: "account.",
          font: "authority",
          size: 74,
          color: "#FFFFFF",
          tracking: "-0.02em",
          sceneFrameOffset: 221,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 12: Stealth Retirement Vault (f3830 - f4470, 640f, Dark Void)
  // "Stop spending your HSA like cash, invest it, guard the receipts, and turn medical savings into a stealth retirement vault."
  {
    id: 12,
    slug: "stealth-retirement-vault",
    startFrame: 3830,
    durationFrames: 640,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    lines: {
      exitFrameOffset: 150,
      spans1: [
        {
          text: "stop",
          font: "authority",
          size: 84,
          color: "#FFF0BD",
          tracking: "-0.03em",
          sceneFrameOffset: 14,
        },
        {
          text: "spending",
          font: "authority",
          size: 84,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 38,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "like",
          font: "human",
          size: 72,
          color: "#B8B8B8",
          sceneFrameOffset: 104,
        },
        {
          text: "cash.",
          font: "authority",
          size: 88,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 120,
          strikethroughColor: "#D32F2F",
          strikethroughFrameOffset: 136,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 156,
        lines: {
          exitFrameOffset: 292,
          spans1: [
            {
              text: "invest it.",
              font: "prestige",
              size: 98,
              color: "#FFF0BD",
              tracking: "-0.01em",
              sceneFrameOffset: 168,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "guard",
              font: "authority",
              size: 82,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 228,
            },
            {
              text: "the receipts.",
              font: "authority",
              size: 82,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 252,
              noTrailingSpace: true,
            },
          ],
        },
      },
      {
        startFrameOffset: 298,
        lines: {
          spans1: [
            {
              text: "STEALTH",
              font: "monument",
              size: 98,
              color: "#38E1E5",
              tracking: "0.20em",
              sceneFrameOffset: 424,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "RETIREMENT",
              font: "monument",
              size: 84,
              color: "#FFFFFF",
              tracking: "0.18em",
              sceneFrameOffset: 446,
              noTrailingSpace: true,
            },
          ],
          spans3: [
            {
              text: "VAULT",
              font: "monument",
              size: 108,
              color: "#FFF0BD",
              tracking: "0.22em",
              sceneFrameOffset: 486,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },
];
