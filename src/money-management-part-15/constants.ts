import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  fps: 60,
  width: 1080,
  height: 1920,
  totalFrames: 3504, // 58.40s @ 60 FPS (56.72s Whisper VO + 1.68s resolving tail)
  audioSrc: "audio/money-management-part-15/master_audio.mp3",
} as const;

export const FINANCE_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette:
    "radial-gradient(closest-side, rgba(8,91,58,0.0) 45%, rgba(4,40,26,0.52) 100%)",
};

export const SCENES: SceneMeta[] = [
  // SCENE 01: Same House Hook (f0000 - f0484, 484f, Dark Void)
  {
    id: 1,
    slug: "s01_same_house_hook",
    startFrame: 0,
    durationFrames: 484,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 258, type: "punch_in", intensity: 0.92, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "2 NEIGHBORS", font: "monument", size: 68, color: COLORS.darkMint, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "buy the", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 30 },
        { text: "SAME HOUSE", font: "monument", size: 64, color: "#FFFFFF", sceneFrameOffset: 78, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "2 NEIGHBORS", font: "monument", size: 68, color: COLORS.darkMint, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "buy the", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 30 },
            { text: "SAME HOUSE", font: "monument", size: 64, color: "#FFFFFF", sceneFrameOffset: 78, noTrailingSpace: true },
          ],
          exitFrameOffset: 185,
        },
      },
      {
        startFrameOffset: 194,
        lines: {
          spans1: [
            { text: "One pays", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 194, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "+$100,000",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 256,
              sceneFrameOffset: 256,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 258,
                intensity: 0.95,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkCrimson,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 342,
        },
      },
      {
        startFrameOffset: 350,
        lines: {
          spans1: [
            { text: "For one", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 350, noTrailingSpace: true },
          ],
          spans2: [
            { text: "3-DIGIT", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 406 },
            { text: "number.", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 443, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 02: Shiny Bike Lending Bridge (f0484 - f0831, 347f, Light Studio)
  {
    id: 2,
    slug: "s02_shiny_bike_lending",
    startFrame: 484,
    durationFrames: 347,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 24, type: "impact_jolt", intensity: 0.85, durationFrames: 14 },
      { frameOffset: 285, type: "punch_in", intensity: 0.88, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "WAIT —", font: "monument", size: 66, color: COLORS.lightCrimson, sceneFrameOffset: 0 },
        { text: "why cost", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 40, noTrailingSpace: true },
      ],
      spans2: [
        { text: "SO MUCH?", font: "monument", size: 66, color: COLORS.lightText, sceneFrameOffset: 106, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "WAIT —", font: "monument", size: 66, color: COLORS.lightCrimson, sceneFrameOffset: 0 },
            { text: "why cost", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 40, noTrailingSpace: true },
          ],
          spans2: [
            { text: "SO MUCH?", font: "monument", size: 66, color: COLORS.lightText, sceneFrameOffset: 106, noTrailingSpace: true },
          ],
          exitFrameOffset: 180,
        },
      },
      {
        startFrameOffset: 190,
        lines: {
          spans1: [
            { text: "Lend your", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 190, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "SHINY BIKE",
              font: "monument",
              size: 66,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 283,
              sceneFrameOffset: 283,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 285,
                intensity: 0.90,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightMint,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 03: Spotless vs Muddy Bike Test (f0831 - f1300, 469f, Accent Emerald)
  {
    id: 3,
    slug: "s03_spotless_vs_muddy",
    startFrame: 831,
    durationFrames: 469,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 405, type: "impact_jolt", intensity: 0.92, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "On time &", font: "authority", size: 48, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
        { text: "SPOTLESS", font: "monument", size: 62, color: COLORS.darkMonitorGlow, sceneFrameOffset: 86, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Sure,", font: "human", size: 56, color: "#FFFFFF", sceneFrameOffset: 206 },
        { text: "TAKE IT!", font: "monument", size: 64, color: "#085B3A", highlightBoxColor: COLORS.darkMonitorGlow, highlightTextColor: "#085B3A", highlightFrameOffset: 223, sceneFrameOffset: 223, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "On time &", font: "authority", size: 48, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
            { text: "SPOTLESS", font: "monument", size: 62, color: COLORS.darkMonitorGlow, sceneFrameOffset: 86, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Sure,", font: "human", size: 56, color: "#FFFFFF", sceneFrameOffset: 206 },
            {
              text: "TAKE IT!",
              font: "monument",
              size: 64,
              color: "#085B3A",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#085B3A",
              highlightFrameOffset: 223,
              sceneFrameOffset: 223,
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 250,
        },
      },
      {
        startFrameOffset: 260,
        lines: {
          spans1: [
            { text: "Late &", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 260 },
            { text: "MUDDY?", font: "monument", size: 64, color: COLORS.darkCrimson, sceneFrameOffset: 366, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "NO WAY.",
              font: "monument",
              size: 70,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 403,
              sceneFrameOffset: 403,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 405,
                intensity: 0.95,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkCrimson,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 04: Label-Last Credit Score Reveal (f1300 - f1595, 295f, Dark Void)
  {
    id: 4,
    slug: "s04_credit_score_reveal",
    startFrame: 1300,
    durationFrames: 295,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 241, type: "punch_in", intensity: 0.90, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "Banks track", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "TRUST SCORE", font: "monument", size: 68, color: COLORS.darkMint, sceneFrameOffset: 55, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Banks track", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "TRUST SCORE", font: "monument", size: 68, color: COLORS.darkMint, sceneFrameOffset: 55, noTrailingSpace: true },
          ],
          exitFrameOffset: 174,
        },
      },
      {
        startFrameOffset: 184,
        lines: {
          spans1: [
            { text: "Called a", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 184, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "CREDIT SCORE",
              font: "monument",
              size: 66,
              color: "#080808",
              highlightBoxColor: COLORS.darkCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 239,
              sceneFrameOffset: 239,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 241,
                intensity: 0.90,
                impactColor: COLORS.darkCyan,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 05: Mistake #1 - Pay Late Even Once (f1595 - f1986, 391f, Light Studio)
  {
    id: 5,
    slug: "s05_late_bill_mistake",
    startFrame: 1595,
    durationFrames: 391,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 185, type: "shake", intensity: 0.85, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "What messes", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "FOLKS UP:", font: "monument", size: 66, color: COLORS.lightText, sceneFrameOffset: 43, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "What messes", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "FOLKS UP:", font: "monument", size: 66, color: COLORS.lightText, sceneFrameOffset: 43, noTrailingSpace: true },
          ],
          exitFrameOffset: 104,
        },
      },
      {
        startFrameOffset: 114,
        lines: {
          spans1: [
            { text: "1.", font: "monument", size: 62, color: COLORS.lightCrimson, sceneFrameOffset: 114 },
            {
              text: "PAY LATE",
              font: "monument",
              size: 66,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 178,
              sceneFrameOffset: 178,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 185,
                intensity: 0.94,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightCrimson,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "even once.", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 210, noTrailingSpace: true },
          ],
          exitFrameOffset: 266,
        },
      },
      {
        startFrameOffset: 274,
        lines: {
          spans1: [
            {
              text: "MUDDIES",
              font: "monument",
              size: 68,
              color: COLORS.lightCrimson,
              sceneFrameOffset: 274,
              kinetic: "tremble",
              emphasisTier: "anchor",
              kineticConfig: {
                triggerFrameOffset: 282,
                intensity: 0.80,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "your card fast.", font: "authority", size: 50, color: COLORS.lightText, sceneFrameOffset: 318, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 06: Mistake #2 - $100 Card Limit Edge (f1986 - f2530, 544f, Accent Emerald)
  {
    id: 6,
    slug: "s06_hundred_dollar_edge",
    startFrame: 1986,
    durationFrames: 544,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 331, type: "tilt_kick", intensity: 0.85, durationFrames: 16 },
      { frameOffset: 503, type: "impact_jolt", intensity: 0.90, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "2.", font: "monument", size: 62, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0 },
        { text: "CARD LIMIT", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 118, noTrailingSpace: true },
      ],
      spans2: [
        { text: "$100", font: "monument", size: 76, color: COLORS.darkMonitorGlow, sceneFrameOffset: 149, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "2.", font: "monument", size: 62, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0 },
            { text: "CARD LIMIT", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 118, noTrailingSpace: true },
          ],
          spans2: [
            { text: "$100", font: "monument", size: 76, color: COLORS.darkMonitorGlow, sceneFrameOffset: 149, noTrailingSpace: true },
          ],
          exitFrameOffset: 202,
        },
      },
      {
        startFrameOffset: 212,
        lines: {
          spans1: [
            { text: "Spend to", font: "authority", size: 48, color: COLORS.accentSecondary, sceneFrameOffset: 212 },
            {
              text: "THE EDGE",
              font: "monument",
              size: 62,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 302,
              sceneFrameOffset: 302,
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 318,
                wordEndFrameOffset: 346,
                intensity: 0.82,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "Bank gets", font: "authority", size: 48, color: "#FFFFFF", sceneFrameOffset: 364 },
            {
              text: "NERVOUS",
              font: "monument",
              size: 62,
              color: COLORS.darkMonitorGlow,
              sceneFrameOffset: 393,
              kinetic: "tremble",
              emphasisTier: "anchor",
              kineticConfig: {
                triggerFrameOffset: 395,
                intensity: 0.78,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 426,
        },
      },
      {
        startFrameOffset: 436,
        lines: {
          spans1: [
            { text: "Desperate", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 436, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "FOR CASH?",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 486,
              sceneFrameOffset: 486,
              kinetic: "shatter",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 503,
                intensity: 0.94,
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 07: Cheat Code Pivot - 2 Habits (f2530 - f2803, 273f, Dark Void)
  {
    id: 7,
    slug: "s07_two_tiny_habits",
    startFrame: 2530,
    durationFrames: 273,
    luminance: "dark",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 70, type: "punch_in", intensity: 0.90, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "Easy", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "CHEAT CODE", font: "monument", size: 68, color: "#080808", highlightBoxColor: COLORS.darkCyan, highlightTextColor: "#080808", highlightFrameOffset: 58, sceneFrameOffset: 58, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Easy", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "CHEAT CODE",
              font: "monument",
              size: 68,
              color: "#080808",
              highlightBoxColor: COLORS.darkCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 58,
              sceneFrameOffset: 58,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 70,
                intensity: 0.92,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkCyan,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 140,
        },
      },
      {
        startFrameOffset: 150,
        lines: {
          spans1: [
            { text: "Just build", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 150, noTrailingSpace: true },
          ],
          spans2: [
            { text: "2 HABITS.", font: "monument", size: 74, color: COLORS.darkMint, sceneFrameOffset: 184, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 08: Phone Reminder & Under $10 Rule (f2803 - f3175, 372f, Light Studio)
  {
    id: 8,
    slug: "s08_reminder_and_ten_bucks",
    startFrame: 2803,
    durationFrames: 372,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 75, type: "punch_in", intensity: 0.85, durationFrames: 14 },
      { frameOffset: 252, type: "punch_in", intensity: 0.90, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "HABIT #1:", font: "monument", size: 64, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "PHONE REMINDER", font: "monument", size: 56, color: "#FFFFFF", highlightBoxColor: COLORS.lightMint, highlightTextColor: "#FFFFFF", highlightFrameOffset: 73, sceneFrameOffset: 73, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "HABIT #1:", font: "monument", size: 64, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "PHONE REMINDER",
              font: "monument",
              size: 56,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 73,
              sceneFrameOffset: 73,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 75,
                intensity: 0.90,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightMint,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 176,
        },
      },
      {
        startFrameOffset: 188,
        lines: {
          spans1: [
            { text: "2.", font: "monument", size: 62, color: COLORS.lightMint, sceneFrameOffset: 188 },
            {
              text: "UNDER $10",
              font: "monument",
              size: 66,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 236,
              sceneFrameOffset: 236,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 252,
                intensity: 0.94,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightMint,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "per $100 limit.", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 309, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 09: Glowing Card & Cheap Deals Resolution (f3175 - f3504, 329f, Dark Void)
  {
    id: 9,
    slug: "s09_glowing_cheap_deals",
    startFrame: 3175,
    durationFrames: 329,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 171, type: "punch_in", intensity: 0.90, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        { text: "Keep it", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "GLOWING", font: "monument", size: 74, color: COLORS.darkResolutionCyan, sceneFrameOffset: 67, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Keep it", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "GLOWING",
              font: "monument",
              size: 74,
              color: COLORS.darkResolutionCyan,
              sceneFrameOffset: 67,
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 69,
                wordEndFrameOffset: 95,
                intensity: 0.78,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 98,
        },
      },
      {
        startFrameOffset: 108,
        lines: {
          spans1: [
            { text: "Banks throw", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 108, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "CHEAP DEALS",
              font: "monument",
              size: 66,
              color: "#080808",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#080808",
              highlightFrameOffset: 169,
              sceneFrameOffset: 169,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 171,
                intensity: 0.92,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMonitorGlow,
              },
              noTrailingSpace: true,
            },
          ],
          spans3: [
            {
              text: "Educational purposes only · Not financial advice",
              font: "authority",
              size: 24,
              color: "#7A7A7A",
              sceneFrameOffset: 185,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },
];
