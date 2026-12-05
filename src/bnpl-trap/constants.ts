import { SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 4620, // 77.00s @ 60 FPS (74.72s Whisper speech + 2.28s reverb & resolving fade)
  audioSrc: "audio/bnpl-trap/master_audio.mp3",
} as const;

export const SCENES_DATA: SceneMeta[] = [
  // SCENE 01: Split Harmless Hook (f0000 - f0214, 214f, Dark Void)
  // "Four payments of $50 feels harmless,"
  {
    id: 1,
    slug: "split-harmless-hook",
    startFrame: 0,
    durationFrames: 214,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        {
          text: "$50",
          font: "authority",
          size: 112,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
        },
        {
          text: "× 4",
          font: "human",
          size: 74,
          color: "#B8B8B8",
          sceneFrameOffset: 85,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "feels",
          font: "authority",
          size: 82,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 112,
        },
        {
          text: "harmless",
          font: "prestige",
          size: 92,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 168,
          kinetic: "stretch",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 168,
            wordEndFrameOffset: 202,
            intensity: 0.9,
          },
          highlightBoxColor: "#22A06B",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 168,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 02: Four Plans Collide (f0214 - f0462, 248f, Light Studio)
  // "until four harmless plans hit your bank account in the same week."
  {
    id: 2,
    slug: "four-plans-collide",
    startFrame: 214,
    durationFrames: 248,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      {
        frameOffset: 115, // "hit" (g329 = 214 + 115)
        type: "impact_jolt",
        intensity: 1.25,
        durationFrames: 15,
        direction: "down",
      },
    ],
    lines: {
      spans1: [
        {
          text: "4",
          font: "prestige",
          size: 104,
          color: "#191919",
          tracking: "-0.02em",
          sceneFrameOffset: 0,
        },
        {
          text: "plans",
          font: "authority",
          size: 86,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 88,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "collide",
          font: "prestige",
          size: 94,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 113,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 115,
            impactColor: "#D32F2F",
            emitParticles: true,
            transferImpactToNext: true,
            intensity: 1.15,
          },
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 115,
        },
        {
          text: "same week",
          font: "authority",
          size: 74,
          color: "#525252",
          tracking: "-0.02em",
          sceneFrameOffset: 185,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 03: Zero Interest Illusion (f0462 - f0728, 266f, Deep Emerald)
  // "Buy Now, Pay Later charges zero interest, so it feels free."
  {
    id: 3,
    slug: "zero-interest-illusion",
    startFrame: 462,
    durationFrames: 266,
    luminance: "accent",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        {
          text: "0%",
          font: "authority",
          size: 108,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
        },
        {
          text: "interest",
          font: "prestige",
          size: 84,
          color: "#C8E6D9",
          tracking: "-0.01em",
          sceneFrameOffset: 134,
          kinetic: "morph",
          kineticConfig: {
            triggerFrameOffset: 134,
            intensity: 0.9,
          },
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "feels",
          font: "human",
          size: 72,
          color: "#C8E6D9",
          sceneFrameOffset: 196,
        },
        {
          text: "free",
          font: "authority",
          size: 90,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 219,
          kinetic: "stretch",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 219,
            wordEndFrameOffset: 245,
            intensity: 0.95,
          },
          highlightBoxColor: "#22A06B",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 219,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 04: Brain's Spending Brake (f0728 - f1036, 308f, Dark Void)
  // "But behavioral economists call your brain's spending brake the pain of paying."
  {
    id: 4,
    slug: "pain-of-paying-brake",
    startFrame: 728,
    durationFrames: 308,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      {
        frameOffset: 168, // "brake" (g898 = 728 + 170)
        type: "impact_jolt",
        intensity: 1.2,
        durationFrames: 15,
        direction: "down",
      },
    ],
    lines: {
      spans1: [
        {
          text: "your brain's",
          font: "human",
          size: 72,
          color: "#B8B8B8",
          sceneFrameOffset: 0,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "spending",
          font: "authority",
          size: 84,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 139,
        },
        {
          text: "brake",
          font: "prestige",
          size: 96,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 168,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 168,
            impactColor: "#D32F2F",
            emitParticles: true,
            intensity: 1.15,
          },
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 168,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 05: $200 Hurts vs $50 Numbs 75% (f1036 - f1434, 398f, Light Studio)
  // "Handing over $200 today hurts. Paying $50 today numbs 75% of that pain."
  {
    id: 5,
    slug: "seventy-five-numbed",
    startFrame: 1036,
    durationFrames: 398,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 108, // "hurts" (g1146 = 1036 + 110)
        type: "shake",
        intensity: 0.75,
        durationFrames: 14,
      },
    ],
    lines: {
      exitFrameOffset: 170,
      spans1: [
        {
          text: "$200",
          font: "authority",
          size: 110,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
        },
        {
          text: "today",
          font: "human",
          size: 68,
          color: "#525252",
          sceneFrameOffset: 74,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "hurts",
          font: "prestige",
          size: 94,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 108,
          kinetic: "tremble",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 108,
            wordEndFrameOffset: 144,
            impactColor: "#D32F2F",
            intensity: 1.05,
          },
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 108,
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
              text: "$50",
              font: "authority",
              size: 108,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 170,
            },
            {
              text: "numbs",
              font: "human",
              size: 68,
              color: "#525252",
              sceneFrameOffset: 250,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "-75%",
              font: "prestige",
              size: 98,
              color: "#191919",
              tracking: "-0.01em",
              sceneFrameOffset: 293,
              kinetic: "morph",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 293,
                intensity: 1.0,
              },
              highlightBoxColor: "#D32F2F",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 293,
            },
            {
              text: "pain",
              font: "authority",
              size: 86,
              color: "#191919",
              tracking: "-0.03em",
              sceneFrameOffset: 359,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 06: +20% Overspend (f1434 - f1743, 309f, Dark Void)
  // "Which is why studies show split checkouts push shoppers to spend 20% more."
  {
    id: 6,
    slug: "twenty-percent-overspend",
    startFrame: 1434,
    durationFrames: 309,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      {
        frameOffset: 214, // "20%" (g1650 = 1434 + 216)
        type: "punch_in",
        intensity: 1.1,
        durationFrames: 18,
      },
    ],
    lines: {
      spans1: [
        {
          text: "split",
          font: "authority",
          size: 78,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
        },
        {
          text: "checkouts",
          font: "prestige",
          size: 82,
          color: "#B8B8B8",
          tracking: "-0.01em",
          sceneFrameOffset: 114,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "+20%",
          font: "prestige",
          size: 106,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 214,
          kinetic: "hinge_3d",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 214,
            direction: "up",
            intensity: 1.05,
          },
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 214,
        },
        {
          text: "spending",
          font: "authority",
          size: 78,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 266,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 07: 63% Stack Plans (f1743 - f2099, 356f, Light Studio)
  // "Because each click feels tiny, 63% of borrowers stack multiple plans at once."
  {
    id: 7,
    slug: "sixty-three-stacking",
    startFrame: 1743,
    durationFrames: 356,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 237, // "stack" (g1982 = 1743 + 239)
        type: "impact_jolt",
        intensity: 1.1,
        durationFrames: 14,
        direction: "down",
      },
    ],
    lines: {
      spans1: [
        {
          text: "63%",
          font: "prestige",
          size: 112,
          color: "#191919",
          tracking: "-0.02em",
          sceneFrameOffset: 0,
        },
        {
          text: "of borrowers",
          font: "human",
          size: 62,
          color: "#525252",
          sceneFrameOffset: 151,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "stack",
          font: "authority",
          size: 88,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 237,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 237,
            impactColor: "#D32F2F",
            emitParticles: true,
            intensity: 1.1,
          },
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 237,
        },
        {
          text: "plans",
          font: "authority",
          size: 84,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 282,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 08: Week Six Collision (f2099 - f2703, 604f, Dark Void)
  // "Buy four $200 items, two weeks apart, and by week six, four $50 drafts collide into $200 every two weeks, $400 a month."
  {
    id: 8,
    slug: "week-six-collision",
    startFrame: 2099,
    durationFrames: 604,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 348, // "collide" (g2447 = 2099 + 348)
        type: "shake",
        intensity: 1.2,
        durationFrames: 16,
      },
      {
        frameOffset: 526, // "$400" (g2627 = 2099 + 528)
        type: "punch_in",
        intensity: 1.15,
        durationFrames: 18,
      },
    ],
    lines: {
      exitFrameOffset: 204,
      spans1: [
        {
          text: "4 × $200",
          font: "authority",
          size: 98,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "2 weeks",
          font: "prestige",
          size: 82,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 137,
        },
        {
          text: "apart",
          font: "human",
          size: 72,
          color: "#B8B8B8",
          sceneFrameOffset: 157,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 204,
        lines: {
          exitFrameOffset: 492,
          spans1: [
            {
              text: "week six:",
              font: "human",
              size: 70,
              color: "#B8B8B8",
              sceneFrameOffset: 204,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "4 × $50",
              font: "authority",
              size: 88,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 255,
              kinetic: "collide",
              kineticConfig: {
                triggerFrameOffset: 348,
                direction: "right",
                impactColor: "#D32F2F",
                emitParticles: false,
                intensity: 1.0,
              },
            },
            {
              text: "COLLIDE",
              font: "monument",
              size: 98,
              color: "#D32F2F",
              tracking: "0.08em",
              sceneFrameOffset: 341,
              kinetic: "collide",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 348,
                direction: "left",
                impactColor: "#D32F2F",
                emitParticles: true,
                intensity: 1.15,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
      {
        startFrameOffset: 498,
        lines: {
          spans1: [
            {
              text: "EVERY MONTH",
              font: "monument",
              size: 56,
              color: "#B8B8B8",
              tracking: "0.18em",
              sceneFrameOffset: 498,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "$400",
              font: "prestige",
              size: 112,
              color: "#FFFFFF",
              tracking: "-0.02em",
              sceneFrameOffset: 526,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 526,
                impactColor: "#D32F2F",
                emitParticles: true,
                intensity: 1.15,
              },
              highlightBoxColor: "#D32F2F",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 526,
            },
            {
              text: "/ month",
              font: "authority",
              size: 76,
              color: "#FFFFFF",
              tracking: "-0.03em",
              sceneFrameOffset: 552,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 09: $35 Overdraft / 70% Penalty (f2703 - f3154, 451f, Light Studio)
  // "One mistimed paycheck triggers a $35 bank overdraft fee, a 70% penalty on a $50 bill."
  {
    id: 9,
    slug: "overdraft-penalty-shock",
    startFrame: 2703,
    durationFrames: 451,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      {
        frameOffset: 284, // "70%" (g2989 = 2703 + 286)
        type: "shake",
        intensity: 1.15,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        {
          text: "$35",
          font: "authority",
          size: 106,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
        },
        {
          text: "overdraft",
          font: "prestige",
          size: 82,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 206,
          kinetic: "tremble",
          kineticConfig: {
            triggerFrameOffset: 206,
            wordEndFrameOffset: 258,
            impactColor: "#D32F2F",
            intensity: 0.9,
          },
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "70%",
          font: "prestige",
          size: 102,
          color: "#191919",
          tracking: "-0.01em",
          sceneFrameOffset: 284,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 284,
            impactColor: "#D32F2F",
            emitParticles: true,
            intensity: 1.15,
          },
          highlightBoxColor: "#D32F2F",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 284,
        },
        {
          text: "penalty",
          font: "authority",
          size: 80,
          color: "#191919",
          tracking: "-0.03em",
          sceneFrameOffset: 329,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 10: Index Fund Reversal -> ~$300,000 (f3154 - f3828, 674f, Deep Emerald)
  // "Redirect just $200 a month of impulse stacking into an index fund instead. In over 30 years at 8%, that quiet habit grows to nearly $300,000."
  {
    id: 10,
    slug: "index-fund-reversal",
    startFrame: 3154,
    durationFrames: 674,
    luminance: "accent",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 544, // "$300,000" (g3702 = 3154 + 548)
        type: "punch_in",
        intensity: 1.1,
        durationFrames: 20,
      },
    ],
    lines: {
      exitFrameOffset: 325,
      spans1: [
        {
          text: "redirect",
          font: "human",
          size: 72,
          color: "#C8E6D9",
          sceneFrameOffset: 0,
        },
        {
          text: "$200/mo",
          font: "authority",
          size: 92,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 78,
          kinetic: "morph",
          kineticConfig: {
            triggerFrameOffset: 78,
            intensity: 0.95,
          },
          highlightBoxColor: "#22A06B",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 78,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "index fund",
          font: "prestige",
          size: 86,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 238,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 325,
        lines: {
          spans1: [
            {
              text: "30 years @ 8%",
              font: "human",
              size: 68,
              color: "#C8E6D9",
              sceneFrameOffset: 325,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "$298,072",
              font: "prestige",
              size: 108,
              color: "#FFFFFF",
              tracking: "-0.02em",
              sceneFrameOffset: 544,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 544,
                direction: "up",
                intensity: 1.05,
              },
              highlightBoxColor: "#22A06B",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 544,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 11: The Full-Price Rule (f3828 - f4620, 792f, Dark Void)
  // "Zero interest is not free if it tricks you into spending more. Follow the full price rule. If you would not happily pay the full price in cash today, never split it into four."
  {
    id: 11,
    slug: "full-price-rule",
    startFrame: 3828,
    durationFrames: 792,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 168, // "tricks you" (g3985 = 3828 + 157): "free" shatters
        type: "shake",
        intensity: 0.9,
        durationFrames: 14,
      },
      {
        frameOffset: 325, // "full price rule" (g4157 = 3828 + 329)
        type: "punch_in",
        intensity: 1.05,
        durationFrames: 18,
      },
    ],
    lines: {
      exitFrameOffset: 260,
      spans1: [
        {
          text: "0%",
          font: "authority",
          size: 104,
          color: "#FFFFFF",
          tracking: "-0.03em",
          sceneFrameOffset: 0,
        },
        {
          text: "is not",
          font: "prestige",
          size: 80,
          color: "#B8B8B8",
          tracking: "-0.01em",
          sceneFrameOffset: 82,
        },
        {
          text: "free",
          font: "prestige",
          size: 86,
          color: "#FFFFFF",
          tracking: "-0.01em",
          sceneFrameOffset: 118,
          kinetic: "shatter",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 168,
            buildupFrames: 18,
            direction: "right",
            impactColor: "#38E1E5",
            emitParticles: true,
            transferImpactToNext: false,
            intensity: 1.1,
          },
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 265,
        lines: {
          spans1: [
            {
              text: "THE FULL-PRICE",
              font: "monument",
              size: 74,
              color: "#38E1E5",
              tracking: "+0.16em",
              sceneFrameOffset: 265,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "RULE",
              font: "prestige",
              size: 106,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 325,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 325,
                direction: "up",
                intensity: 1.0,
              },
              noTrailingSpace: true,
            },
          ],
          spans3: [
            {
              text: "pay cash today or skip",
              font: "human",
              size: 56,
              color: "#FFF0BD",
              sceneFrameOffset: 508,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },
];
