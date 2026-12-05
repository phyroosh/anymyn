import { SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 4020, // 67.00s @ 60 FPS (64.96s Whisper speech + 2.04s reverb & resolving fade)
  audioSrc: "audio/car-payment-trap/master_audio.mp3",
} as const;

export const SCENES_DATA: SceneMeta[] = [
  // SCENE 01: The $800/Mo Trap Hook (f0000 - f0368, 368f, Dark Void)
  // "The average American pays nearly $800 a month for a car that loses half its value."
  {
    id: 1,
    slug: "average-payment-trap",
    startFrame: 0,
    durationFrames: 368,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        {
          text: "$800",
          font: "authority",
          size: 112,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 107,
        },
        {
          text: "/ mo",
          font: "human",
          size: 72,
          color: "#B8B8B8",
          sceneFrameOffset: 200,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "loses",
          font: "prestige",
          size: 92,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 270,
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 270,
        },
        {
          text: "half",
          font: "authority",
          size: 86,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 293,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 02: Driveway Retirement Theft (f0368 - f0696, 328f, Light Studio)
  // "And that driveway habit quietly steals over a million dollars from retirement."
  {
    id: 2,
    slug: "driveway-retirement-theft",
    startFrame: 368,
    durationFrames: 328,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    lines: {
      spans1: [
        {
          text: "driveway",
          font: "authority",
          size: 80,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 39,
        },
        {
          text: "habit",
          font: "prestige",
          size: 86,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 67,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "steals",
          font: "authority",
          size: 76,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 135,
        },
        {
          text: "$1M+",
          font: "prestige",
          size: 96,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 202,
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 202,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 03: Dealer Monthly Payment Illusion (f0696 - f1018, 322f, Deep Emerald)
  // "Dealers do not ask what a car costs. They ask what monthly payment you can afford."
  {
    id: 3,
    slug: "dealer-payment-illusion",
    startFrame: 696,
    durationFrames: 322,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      exitFrameOffset: 162,
      spans1: [
        {
          text: "not",
          font: "prestige",
          size: 94,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 68,
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 68,
        },
        {
          text: "what",
          font: "human",
          size: 72,
          color: "#C8E6D9",
          sceneFrameOffset: 98,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "a car",
          font: "authority",
          size: 78,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 111,
        },
        {
          text: "costs",
          font: "authority",
          size: 82,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 125,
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
              text: "monthly",
              font: "authority",
              size: 86,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 209,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "payment",
              font: "prestige",
              size: 96,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 237,
              highlightBoxColor: "#D32F2F",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 237,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 04: 6-Year Interest Stretch (f1018 - f1286, 268f, Light Studio)
  // "Stretch a $50,000 new car across six years, and with interest,"
  {
    id: 4,
    slug: "six-year-interest-stretch",
    startFrame: 1018,
    durationFrames: 268,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    lines: {
      spans1: [
        {
          text: "$50,000",
          font: "authority",
          size: 102,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 53,
        },
        {
          text: "car",
          font: "human",
          size: 72,
          color: "#525252",
          sceneFrameOffset: 125,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "across",
          font: "human",
          size: 68,
          color: "#525252",
          sceneFrameOffset: 142,
        },
        {
          text: "6 years",
          font: "prestige",
          size: 90,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 160,
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 160,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 05: $60,000 Paid vs $22,000 Value (f1286 - f1625, 339f, Dark Void)
  // "you pay over $60,000 for a ride worth $22,000 in year five."
  {
    id: 5,
    slug: "sixty-vs-twenty-two",
    startFrame: 1286,
    durationFrames: 339,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    lines: {
      exitFrameOffset: 170,
      spans1: [
        {
          text: "pay",
          font: "authority",
          size: 78,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 15,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "$60,000+",
          font: "prestige",
          size: 102,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 40,
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 40,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 176,
        lines: {
          spans1: [
            {
              text: "worth",
              font: "human",
              size: 72,
              color: "#B8B8B8",
              sceneFrameOffset: 193,
            },
            {
              text: "$22,000",
              font: "authority",
              size: 98,
              color: "#D32F2F",
              tracking: "-0.03em",
              sceneFrameOffset: 207,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "YEAR FIVE",
              font: "monument",
              size: 58,
              color: "#B8B8B8",
              tracking: "0.18em",
              sceneFrameOffset: 284,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 06: Loan to Loan Burns Growth (f1625 - f1892, 267f, Light Studio)
  // "Worse, rolling from loan to loan burns decades of growth."
  {
    id: 6,
    slug: "loan-to-loan-burn",
    startFrame: 1625,
    durationFrames: 267,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "loan",
          font: "authority",
          size: 82,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 106,
        },
        {
          text: "to loan",
          font: "prestige",
          size: 82,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 123,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "burns",
          font: "prestige",
          size: 92,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 150,
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 150,
        },
        {
          text: "growth",
          font: "authority",
          size: 82,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 228,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 07: Smart Used Car + $500/mo Index Pivot (f1892 - f2339, 447f, Deep Emerald)
  // "Buy a reliable $20,000 used car, pay it off fast, and invest $500 a month into an index fund."
  {
    id: 7,
    slug: "smart-used-pivot",
    startFrame: 1892,
    durationFrames: 447,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    lines: {
      exitFrameOffset: 242,
      spans1: [
        {
          text: "$20,000",
          font: "authority",
          size: 102,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 66,
        },
        {
          text: "used",
          font: "human",
          size: 72,
          color: "#C8E6D9",
          sceneFrameOffset: 120,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "paid off",
          font: "prestige",
          size: 86,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 187,
          highlightBoxColor: "#22A06B",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 187,
        },
        {
          text: "fast",
          font: "authority",
          size: 82,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 218,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 250,
        lines: {
          spans1: [
            {
              text: "invest",
              font: "human",
              size: 74,
              color: "#C8E6D9",
              sceneFrameOffset: 262,
            },
            {
              text: "$500/mo",
              font: "authority",
              size: 98,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 283,
              highlightBoxColor: "#22A06B",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 283,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "INDEX FUND",
              font: "monument",
              size: 62,
              color: "#FFFFFF",
              tracking: "0.16em",
              sceneFrameOffset: 388,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 08: $1,146,941 Climax (f2339 - f2582, 243f, Light Studio)
  // "Over 35 years, that grows to over $1.1 million."
  {
    id: 8,
    slug: "million-dollar-staircase",
    startFrame: 2339,
    durationFrames: 243,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        {
          text: "35",
          font: "authority",
          size: 96,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 22,
        },
        {
          text: "years",
          font: "human",
          size: 74,
          color: "#525252",
          sceneFrameOffset: 48,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "$1,146,941",
          font: "prestige",
          size: 98,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 131,
          highlightBoxColor: "#22A06B",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 131,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 09: Follow the 20 / 3 / 8 Rule (f2582 - f2907, 325f, Dark Void)
  // "So how do you buy a car safely? Follow the 20, 3, 8 rule."
  {
    id: 9,
    slug: "twenty-three-eight-lock",
    startFrame: 2582,
    durationFrames: 325,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      exitFrameOffset: 144,
      spans1: [
        {
          text: "buy",
          font: "authority",
          size: 82,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 74,
        },
        {
          text: "safely?",
          font: "prestige",
          size: 92,
          color: "#00E5FF",
          tracking: "-0.01em",
          sceneFrameOffset: 99,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 152,
        lines: {
          spans1: [
            {
              text: "the",
              font: "human",
              size: 66,
              color: "#B8B8B8",
              sceneFrameOffset: 175,
            },
            {
              text: "20 / 3 / 8",
              font: "authority",
              size: 102,
              color: "#FFFFFF",
              tracking: "-0.02em",
              sceneFrameOffset: 193,
              highlightBoxColor: "#00E5FF",
              highlightTextColor: "#080808",
              highlightFrameOffset: 193,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "RULE",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              tracking: "0.22em",
              sceneFrameOffset: 291,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 10: Three Guardrails of 20/3/8 (f2907 - f3444, 537f, Light Studio)
  // "Put 20% down so you never owe more than the car is worth. Keep the loan to three years or less, and keep payments under 8% of your gross monthly income."
  {
    id: 10,
    slug: "three-guardrails-breakdown",
    startFrame: 2907,
    durationFrames: 537,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    lines: {
      exitFrameOffset: 182,
      spans1: [
        {
          text: "20%",
          font: "authority",
          size: 112,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 21,
          highlightBoxColor: "#22A06B",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 21,
        },
        {
          text: "down",
          font: "prestige",
          size: 86,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 61,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "never owe more",
          font: "authority",
          size: 54,
          color: "#525252",
          tracking: "-0.02em",
          sceneFrameOffset: 99,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 190,
        lines: {
          exitFrameOffset: 342,
          spans1: [
            {
              text: "3 years",
              font: "authority",
              size: 102,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 264,
              highlightBoxColor: "#22A06B",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 264,
            },
            {
              text: "or less",
              font: "human",
              size: 72,
              color: "#525252",
              sceneFrameOffset: 299,
              noTrailingSpace: true,
            },
          ],
        },
      },
      {
        startFrameOffset: 348,
        lines: {
          spans1: [
            {
              text: "under",
              font: "human",
              size: 70,
              color: "#525252",
              sceneFrameOffset: 392,
            },
            {
              text: "8%",
              font: "authority",
              size: 112,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 409,
              highlightBoxColor: "#22A06B",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 409,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "GROSS INCOME",
              font: "monument",
              size: 62,
              color: "#191919",
              tracking: "0.14em",
              sceneFrameOffset: 464,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 11: Walk Away Discipline (f3444 - f3598, 154f, Dark Void)
  // "If a car breaks that rule, walk away."
  {
    id: 11,
    slug: "walk-away-discipline",
    startFrame: 3444,
    durationFrames: 154,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        {
          text: "breaks",
          font: "authority",
          size: 78,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 36,
        },
        {
          text: "the rule",
          font: "human",
          size: 70,
          color: "#B8B8B8",
          sceneFrameOffset: 65,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "walk away",
          font: "prestige",
          size: 98,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 101,
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 101,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 12: End the Forever Payment (f3598 - f3754, 156f, Deep Emerald)
  // "Buy reliable, end the forever payment,"
  {
    id: 12,
    slug: "end-forever-payment",
    startFrame: 3598,
    durationFrames: 156,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "buy",
          font: "authority",
          size: 80,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 13,
        },
        {
          text: "reliable",
          font: "prestige",
          size: 86,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 22,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "end",
          font: "authority",
          size: 82,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 77,
          highlightBoxColor: "#22A06B",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 77,
        },
        {
          text: "forever",
          font: "prestige",
          size: 84,
          color: "#C8E6D9",
          tracking: "-0.01em",
          sceneFrameOffset: 102,
          strikethroughColor: "#FFFFFF",
          strikethroughFrameOffset: 108,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 13: Reclaim Your Million-Dollar Future (f3754 - f4020, 266f, Dark Void Resolution)
  // "and put that million dollars back in your future."
  {
    id: 13,
    slug: "reclaim-million-future",
    startFrame: 3754,
    durationFrames: 266,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        {
          text: "$1,146,941",
          font: "authority",
          size: 100,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 31,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "IN YOUR",
          font: "monument",
          size: 52,
          color: "#B8B8B8",
          tracking: "0.20em",
          sceneFrameOffset: 82,
        },
        {
          text: "FUTURE",
          font: "monument",
          size: 78,
          color: "#38E1E5",
          tracking: "0.20em",
          sceneFrameOffset: 124,
          noTrailingSpace: true,
        },
      ],
    },
  },
];
