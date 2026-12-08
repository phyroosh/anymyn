import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  fps: 60,
  width: 1080,
  height: 1920,
  totalFrames: 4308, // 71.80s @ 60 FPS (70.06s Whisper VO + 1.74s resolving tail)
  audioSrc: "audio/learn-money-part-3/master_audio.mp3",
} as const;

export const FINANCE_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette:
    "radial-gradient(closest-side, rgba(8,91,58,0.0) 45%, rgba(4,40,26,0.52) 100%)",
};

export const SCENES: SceneMeta[] = [
  // SCENE 01: Casino Myth Hook (f0000 - f0129, 129f, Dark Void)
  // "Think the stock market is a giant casino?"
  {
    id: 1,
    slug: "s01_casino_myth_hook",
    startFrame: 0,
    durationFrames: 129,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 89, // "casino?"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Stock", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 0 },
        { text: "market =", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 17, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Giant", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 70 },
        {
          text: "CASINO?",
          font: "monument",
          size: 68,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 87,
          sceneFrameOffset: 87,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 89,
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

  // SCENE 02: Real Ice Cream Shop Reveal (f0129 - f0549, 420f, Light Studio)
  // "Nope! You're buying a real slice of a busy ice cream shop! Picture your friend running the best ice cream shop on the block."
  {
    id: 2,
    slug: "s02_ice_cream_slice_reveal",
    startFrame: 129,
    durationFrames: 420,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      {
        frameOffset: 20, // "Nope,"
        type: "impact_jolt",
        intensity: 0.85,
        durationFrames: 14,
      },
    ],
    lines: {
      spans1: [
        { text: "NOPE!", font: "monument", size: 68, color: COLORS.lightCrimson, sceneFrameOffset: 0 },
        { text: "A real", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 85, noTrailingSpace: true },
      ],
      spans2: [
        { text: "ICE CREAM", font: "monument", size: 62, color: COLORS.lightMint, sceneFrameOffset: 161 },
        { text: "shop.", font: "authority", size: 50, color: COLORS.lightText, sceneFrameOffset: 191, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            {
              text: "NOPE!",
              font: "monument",
              size: 72,
              color: COLORS.lightCrimson,
              sceneFrameOffset: 0,
            },
            { text: "A real", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 85, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "ICE CREAM",
              font: "monument",
              size: 62,
              color: COLORS.lightMint,
              sceneFrameOffset: 161,
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 163,
                wordEndFrameOffset: 191,
                intensity: 0.76,
              },
            },
            { text: "shop.", font: "authority", size: 50, color: COLORS.lightText, sceneFrameOffset: 191, noTrailingSpace: true },
          ],
          exitFrameOffset: 225,
        },
      },
      {
        startFrameOffset: 235,
        lines: {
          spans1: [
            { text: "Your friend's", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 240 },
            { text: "best", font: "prestige", size: 56, color: COLORS.lightText, sceneFrameOffset: 318, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "SHOP",
              font: "monument",
              size: 64,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 365,
              sceneFrameOffset: 365,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 368,
                intensity: 0.88,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightMint,
              },
            },
            { text: "on the block.", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 381, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 03: Chop Into 10 Ownership Slices (f0549 - f1070, 521f, Accent Emerald)
  // "They want more shiny carts across town, but they don't want a bank loan. So they chop the shop into 10 ownership slices, at $10 a slice."
  {
    id: 3,
    slug: "s03_chop_ten_slices",
    startFrame: 549,
    durationFrames: 521,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      {
        frameOffset: 341, // "10"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Want", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
        { text: "more carts.", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 40, noTrailingSpace: true },
      ],
      spans2: [
        { text: "NO", font: "monument", size: 58, color: COLORS.darkMonitorGlow, sceneFrameOffset: 175 },
        { text: "bank loan.", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 205, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Want", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
            { text: "more carts.", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 40, noTrailingSpace: true },
          ],
          spans2: [
            { text: "NO", font: "monument", size: 58, color: COLORS.darkMonitorGlow, sceneFrameOffset: 175 },
            {
              text: "bank loan.",
              font: "authority",
              size: 52,
              color: "#FFFFFF",
              strikethroughColor: COLORS.darkCrimson,
              strikethroughFrameOffset: 215,
              sceneFrameOffset: 205,
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 245,
        },
      },
      {
        startFrameOffset: 255,
        lines: {
          spans1: [
            { text: "Chopped", font: "authority", size: 52, color: COLORS.accentSecondary, sceneFrameOffset: 285 },
            { text: "into", font: "human", size: 56, color: "#FFFFFF", sceneFrameOffset: 325, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "10 SLICES",
              font: "monument",
              size: 64,
              color: "#085B3A",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#085B3A",
              highlightFrameOffset: 339,
              sceneFrameOffset: 339,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 341,
                intensity: 0.94,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMonitorGlow,
              },
            },
            { text: "@ $10", font: "monument", size: 58, color: COLORS.darkMonitorGlow, sceneFrameOffset: 447, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 04: Boom, That's a Stock (f1070 - f1428, 358f, Dark Void)
  // "You hand over $10. Boom, you own a slice. That's what grown-ups call a stock."
  {
    id: 4,
    slug: "s04_boom_a_stock",
    startFrame: 1070,
    durationFrames: 358,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 122, // "Boom"
        type: "impact_jolt",
        intensity: 0.9,
        durationFrames: 14,
      },
      {
        frameOffset: 315, // "stock"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Hand", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0 },
        { text: "$10.", font: "monument", size: 66, color: COLORS.darkMint, sceneFrameOffset: 61, noTrailingSpace: true },
      ],
      spans2: [
        { text: "BOOM!", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 120 },
        { text: "You own it.", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 166, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Hand", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0 },
            { text: "$10.", font: "monument", size: 66, color: COLORS.darkMint, sceneFrameOffset: 61, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "BOOM!",
              font: "monument",
              size: 68,
              color: "#080808",
              highlightBoxColor: COLORS.darkCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 120,
              sceneFrameOffset: 120,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 122,
                intensity: 0.94,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkCyan,
              },
            },
            { text: "You own it.", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 166, noTrailingSpace: true },
          ],
          exitFrameOffset: 215,
        },
      },
      {
        startFrameOffset: 225,
        lines: {
          spans1: [
            { text: "That's", font: "human", size: 54, color: COLORS.darkSecondary, sceneFrameOffset: 228 },
            { text: "what they call", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 255, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "A STOCK.",
              font: "monument",
              size: 74,
              color: "#080808",
              highlightBoxColor: COLORS.darkCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 313,
              sceneFrameOffset: 313,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 315,
                intensity: 0.95,
                emitParticles: true,
                impactColor: COLORS.darkCyan,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 05: Way One — Profit Jar Cut (f1428 - f1959, 531f, Light Studio)
  // "Now, your slice can pay you two fun ways. First, on sunny days, the shop splits extra cash from the profit jar. Your slice grabs its cut."
  {
    id: 5,
    slug: "s05_way_one_profit_jar",
    startFrame: 1428,
    durationFrames: 531,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 384, // "profit jar"
        type: "impact_jolt",
        intensity: 0.88,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "TWO", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 0 },
        { text: "fun ways", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 101, noTrailingSpace: true },
      ],
      spans2: [
        { text: "your slice", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 60 },
        { text: "PAYS.", font: "monument", size: 56, color: COLORS.lightText, sceneFrameOffset: 86, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "TWO", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 0 },
            { text: "fun ways", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 101, noTrailingSpace: true },
          ],
          spans2: [
            { text: "your slice", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 60 },
            { text: "PAYS.", font: "monument", size: 56, color: COLORS.lightText, sceneFrameOffset: 86, noTrailingSpace: true },
          ],
          exitFrameOffset: 155,
        },
      },
      {
        startFrameOffset: 165,
        lines: {
          spans1: [
            { text: "1.", font: "monument", size: 60, color: COLORS.lightMint, sceneFrameOffset: 165 },
            { text: "Sunny", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 216 },
            { text: "profit", font: "authority", size: 50, color: COLORS.lightText, sceneFrameOffset: 368, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "JAR CUT",
              font: "monument",
              size: 64,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 382,
              sceneFrameOffset: 382,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 384,
                intensity: 0.95,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightMint,
              },
            },
            { text: "for you.", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 460, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 06: Way Two — Carts Sell Out ($30) (f1959 - f2438, 479f, Accent Emerald)
  // "Second, if their carts sell out every week, everybody wants in. Now, folks might pay $30 just to buy your slice."
  {
    id: 6,
    slug: "s06_way_two_thirty_bucks",
    startFrame: 1959,
    durationFrames: 479,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      {
        frameOffset: 343, // "$30"
        type: "punch_in",
        intensity: 0.92,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "2.", font: "monument", size: 62, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0 },
        { text: "Carts", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 83, noTrailingSpace: true },
      ],
      spans2: [
        { text: "SELL OUT!", font: "monument", size: 66, color: "#085B3A", highlightBoxColor: COLORS.darkMonitorGlow, highlightTextColor: "#085B3A", highlightFrameOffset: 102, sceneFrameOffset: 102, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "2.", font: "monument", size: 62, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0 },
            { text: "Carts", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 83, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "SELL OUT!",
              font: "monument",
              size: 66,
              color: "#085B3A",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#085B3A",
              highlightFrameOffset: 102,
              sceneFrameOffset: 102,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 104,
                intensity: 0.92,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMonitorGlow,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 265,
        },
      },
      {
        startFrameOffset: 275,
        lines: {
          spans1: [
            { text: "Folks pay", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 282 },
            { text: "you", font: "human", size: 56, color: "#FFFFFF", sceneFrameOffset: 328, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "$30",
              font: "monument",
              size: 76,
              color: COLORS.darkMonitorGlow,
              sceneFrameOffset: 341,
              kinetic: "stretch",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 343,
                wordEndFrameOffset: 375,
                intensity: 0.88,
              },
            },
            { text: "for your slice.", font: "authority", size: 48, color: "#FFFFFF", sceneFrameOffset: 425, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 07: Storm Risk — Can It Shrink? (f2438 - f2838, 400f, Dark Void)
  // "Wait, can your slice ever shrink? Yep, if a cold storm hits, a lone shop can lose big."
  {
    id: 7,
    slug: "s07_storm_risk_shrink",
    startFrame: 2438,
    durationFrames: 400,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 250, // "storm"
        type: "shake",
        intensity: 0.85,
        durationFrames: 18,
      },
      {
        frameOffset: 351, // "lose big"
        type: "impact_jolt",
        intensity: 0.95,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Can your", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 0 },
        { text: "slice", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 90, noTrailingSpace: true },
      ],
      spans2: [
        { text: "SHRINK?", font: "monument", size: 68, color: COLORS.darkCrimson, sceneFrameOffset: 117, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Can your", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 0 },
            { text: "slice", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 90, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "SHRINK?",
              font: "monument",
              size: 68,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 117,
              kinetic: "tremble",
              emphasisTier: "anchor",
              kineticConfig: {
                triggerFrameOffset: 119,
                intensity: 0.82,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 170,
        },
      },
      {
        startFrameOffset: 180,
        lines: {
          spans1: [
            { text: "Yep —", font: "human", size: 54, color: COLORS.darkCrimson, sceneFrameOffset: 180 },
            { text: "one cold storm", font: "authority", size: 48, color: "#FFFFFF", sceneFrameOffset: 235, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "LOSE BIG.",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 349,
              sceneFrameOffset: 349,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 351,
                intensity: 0.96,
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

  // SCENE 08: 500-Shop Picnic Basket (Index Fund) (f2838 - f3670, 832f, Light Studio)
  // "That's why smart savers don't bet it all on just one shop. They grab one giant picnic basket holding tiny slices of 500 shops, called an index fund. If one shop gets rained out, hundreds more keep scooping."
  {
    id: 8,
    slug: "s08_five_hundred_shop_basket",
    startFrame: 2838,
    durationFrames: 832,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      {
        frameOffset: 436, // "500"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 18,
      },
    ],
    lines: {
      spans1: [
        { text: "Don't bet", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 0 },
        { text: "all on", font: "authority", size: 50, color: COLORS.lightText, sceneFrameOffset: 125, noTrailingSpace: true },
      ],
      spans2: [
        { text: "ONE SHOP.", font: "monument", size: 64, color: COLORS.lightCrimson, sceneFrameOffset: 160, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Don't bet", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 0 },
            { text: "all on", font: "authority", size: 50, color: COLORS.lightText, sceneFrameOffset: 125, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "ONE SHOP.",
              font: "monument",
              size: 64,
              color: COLORS.lightCrimson,
              strikethroughColor: COLORS.lightCrimson,
              strikethroughFrameOffset: 175,
              sceneFrameOffset: 160,
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 225,
        },
      },
      {
        startFrameOffset: 235,
        lines: {
          spans1: [
            { text: "Basket of", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 304 },
            {
              text: "500 SHOPS",
              font: "monument",
              size: 62,
              color: COLORS.lightMint,
              sceneFrameOffset: 434,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 436,
                intensity: 0.94,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightMint,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "INDEX FUND",
              font: "monument",
              size: 62,
              color: "#FFFFFF",
              highlightBoxColor: "#085B3A",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 551,
              sceneFrameOffset: 551,
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 625,
        },
      },
      {
        startFrameOffset: 635,
        lines: {
          spans1: [
            { text: "1 rained out?", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 635, noTrailingSpace: true },
          ],
          spans2: [
            { text: "HUNDREDS", font: "monument", size: 60, color: COLORS.lightMint, sceneFrameOffset: 729 },
            { text: "keep scooping.", font: "prestige", size: 50, color: COLORS.lightText, sceneFrameOffset: 765, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 09: Pocket Rule Resolution (f3670 - f4308, 638f, Dark Void)
  // "Here's the pocket rule. A stock isn't a shiny lottery ticket. Own a slice of real shops and pack a giant basket so one storm can't wipe you out."
  {
    id: 9,
    slug: "s09_pocket_rule_basket",
    startFrame: 3670,
    durationFrames: 638,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 385, // "giant basket"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 18,
      },
    ],
    lines: {
      spans1: [
        { text: "Pocket", font: "authority", size: 58, color: "#FFFFFF", sceneFrameOffset: 0 },
        { text: "RULE", font: "monument", size: 66, color: COLORS.darkResolutionCyan, sceneFrameOffset: 46, noTrailingSpace: true },
      ],
      spans2: [
        { text: "NOT a", font: "authority", size: 50, color: COLORS.darkCrimson, sceneFrameOffset: 126 },
        { text: "lottery ticket.", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 178, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Pocket", font: "authority", size: 58, color: "#FFFFFF", sceneFrameOffset: 0 },
            { text: "RULE", font: "monument", size: 66, color: COLORS.darkResolutionCyan, sceneFrameOffset: 46, noTrailingSpace: true },
          ],
          spans2: [
            { text: "NOT a", font: "authority", size: 50, color: COLORS.darkCrimson, sceneFrameOffset: 126 },
            {
              text: "lottery ticket.",
              font: "authority",
              size: 50,
              color: "#FFFFFF",
              strikethroughColor: COLORS.darkCrimson,
              strikethroughFrameOffset: 185,
              sceneFrameOffset: 178,
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 245,
        },
      },
      {
        startFrameOffset: 255,
        lines: {
          spans1: [
            { text: "Own", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 259 },
            { text: "real shops", font: "authority", size: 52, color: COLORS.darkMonitorGlow, sceneFrameOffset: 296, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "+ GIANT BASKET",
              font: "monument",
              size: 62,
              color: "#080808",
              highlightBoxColor: COLORS.darkResolutionCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 383,
              sceneFrameOffset: 383,
              kinetic: "stretch",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 385,
                wordEndFrameOffset: 442,
                intensity: 0.85,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },
];
