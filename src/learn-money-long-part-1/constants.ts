import { LongformSceneMeta, LongformVideoConfig } from "../kit/longform";
import { BrandTheme, COLORS } from "../kit/scene/types";

export const VIDEO_CONFIG: LongformVideoConfig = {
  width: 1920,
  height: 1080,
  fps: 60,
  totalFrames: 20160, // 336.00s @ 60 FPS (333.32s Whisper VO + 2.68s resolving tail)
  audioSrc: "audio/learn-money-long-part-1/master_audio.mp3",
};

export const FINANCE_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette:
    "radial-gradient(closest-side, rgba(8,91,58,0.0) 45%, rgba(4,40,26,0.52) 100%)",
};

export const SCENES: LongformSceneMeta[] = [
  // SCENE 01: Glass Box Hook (0..1014f, Dark Void)
  {
    id: 1,
    slug: "s01_glass_box_hook",
    chapterTitle: "Rule 1: Why Sitting Cash Melts",
    startFrame: 0,
    durationFrames: 1014,
    luminance: "dark",
    widescreenLayout: "split_hero_left",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 650, type: "impact_jolt", intensity: 0.88, durationFrames: 14 },
      { frameOffset: 952, type: "punch_in", intensity: 0.90, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "LOCK", font: "monument", size: 76, color: COLORS.darkCyan, sceneFrameOffset: 0 },
        { text: "$100", font: "monument", size: 76, color: "#FFFFFF", sceneFrameOffset: 92, noTrailingSpace: true },
      ],
      spans2: [
        { text: "inside a", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 150 },
        { text: "glass box", font: "prestige", size: 62, color: "#FFFFFF", sceneFrameOffset: 188, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "LOCK", font: "monument", size: 76, color: COLORS.darkCyan, sceneFrameOffset: 0 },
            { text: "$100", font: "monument", size: 76, color: "#FFFFFF", sceneFrameOffset: 92, noTrailingSpace: true },
          ],
          spans2: [
            { text: "inside a", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 150 },
            { text: "glass box", font: "prestige", size: 62, color: "#FFFFFF", sceneFrameOffset: 188, noTrailingSpace: true },
          ],
          exitFrameOffset: 254,
        },
      },
      {
        startFrameOffset: 262,
        lines: {
          spans1: [
            { text: "Zero theft.", font: "authority", size: 54, color: COLORS.darkSecondary, sceneFrameOffset: 262, noTrailingSpace: true },
          ],
          spans2: [
            { text: "WAIT", font: "monument", size: 72, color: "#FFFFFF", sceneFrameOffset: 510 },
            { text: "25 YEARS", font: "monument", size: 72, color: COLORS.darkCyan, sceneFrameOffset: 523, noTrailingSpace: true },
          ],
          exitFrameOffset: 614,
        },
      },
      {
        startFrameOffset: 622,
        lines: {
          spans1: [
            { text: "SMASH", font: "monument", size: 74, color: COLORS.darkCrimson, sceneFrameOffset: 648 },
            { text: "it open —", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 667, noTrailingSpace: true },
          ],
          spans2: [
            { text: "way", font: "authority", size: 54, color: COLORS.darkSecondary, sceneFrameOffset: 930 },
            {
              text: "LIGHTER?",
              font: "monument",
              size: 74,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 950,
              sceneFrameOffset: 950,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 952,
                intensity: 0.92,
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

  // SCENE 02: Shrinking Cart (1014..1620f, Light Studio)
  {
    id: 2,
    slug: "s02_shrinking_cart",
    startFrame: 1014,
    durationFrames: 606,
    luminance: "light",
    widescreenLayout: "split_hero_right",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 332, type: "impact_jolt", intensity: 0.86, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "DAY ONE:", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "A WHOLE", font: "authority", size: 58, color: COLORS.lightText, sceneFrameOffset: 128 },
        { text: "cart", font: "prestige", size: 68, color: COLORS.lightMint, sceneFrameOffset: 162, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "DAY ONE:", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "A WHOLE", font: "authority", size: 58, color: COLORS.lightText, sceneFrameOffset: 128 },
            { text: "cart", font: "prestige", size: 68, color: COLORS.lightMint, sceneFrameOffset: 162, noTrailingSpace: true },
          ],
          exitFrameOffset: 232,
        },
      },
      {
        startFrameOffset: 240,
        lines: {
          spans1: [
            { text: "Years later...", font: "authority", size: 52, color: COLORS.lightSecondary, sceneFrameOffset: 240, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "HALF GONE",
              font: "monument",
              size: 78,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 330,
              sceneFrameOffset: 330,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 332,
                intensity: 0.90,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightCrimson,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 03: Invisible Mouse & Melting Ice (1620..2658f, Accent Emerald)
  {
    id: 3,
    slug: "s03_invisible_mouse",
    startFrame: 1620,
    durationFrames: 1038,
    luminance: "accent",
    widescreenLayout: "split_hero_left",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 553, type: "punch_in", intensity: 0.84, durationFrames: 14 },
      { frameOffset: 979, type: "shake", intensity: 0.82, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "an", font: "human", size: 58, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
        {
          text: "INVISIBLE",
          font: "monument",
          size: 74,
          color: COLORS.darkMonitorGlow,
          sceneFrameOffset: 33,
          kinetic: "tremble",
          emphasisTier: "peak",
          kineticConfig: { triggerFrameOffset: 35, wordEndFrameOffset: 105, intensity: 0.8 },
          noTrailingSpace: true,
        },
      ],
      spans2: [
        { text: "mouse snuck in", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 77, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "an", font: "human", size: 58, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
            {
              text: "INVISIBLE",
              font: "monument",
              size: 74,
              color: COLORS.darkMonitorGlow,
              sceneFrameOffset: 33,
              kinetic: "tremble",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 35, wordEndFrameOffset: 105, intensity: 0.8 },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "mouse snuck in", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 77, noTrailingSpace: true },
          ],
          exitFrameOffset: 204,
        },
      },
      {
        startFrameOffset: 212,
        lines: {
          spans1: [
            { text: "Pizza · Shoes · Rent", font: "authority", size: 46, color: COLORS.accentSecondary, sceneFrameOffset: 274, noTrailingSpace: true },
          ],
          spans2: [
            { text: "INFLATION", font: "monument", size: 78, color: COLORS.darkMonitorGlow, sceneFrameOffset: 551, noTrailingSpace: true },
          ],
          exitFrameOffset: 618,
        },
      },
      {
        startFrameOffset: 626,
        lines: {
          spans1: [
            { text: "RULE #1:", font: "monument", size: 64, color: COLORS.darkResolutionCyan, sceneFrameOffset: 834 },
            { text: "cash sitting still", font: "authority", size: 48, color: "#FFFFFF", sceneFrameOffset: 886, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "MOVES BACKWARD",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 977,
              sceneFrameOffset: 977,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 979,
                intensity: 0.90,
                direction: "left",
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

  // SCENE 04: Normal Bank Drip (2658..3756f, Dark Void)
  {
    id: 4,
    slug: "s04_normal_bank_drip",
    chapterTitle: "Sleepy Banks vs. Shield Jars",
    startFrame: 2658,
    durationFrames: 1098,
    luminance: "dark",
    widescreenLayout: "split_hero_right",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 307, type: "impact_jolt", intensity: 0.85, durationFrames: 14 },
      { frameOffset: 635, type: "punch_in", intensity: 0.84, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "Normal bank?", font: "authority", size: 56, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "SAFE NOW?", font: "monument", size: 78, color: "#FFFFFF", sceneFrameOffset: 221, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Normal bank?", font: "authority", size: 56, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "SAFE NOW?", font: "monument", size: 78, color: "#FFFFFF", sceneFrameOffset: 221, noTrailingSpace: true },
          ],
          exitFrameOffset: 299,
        },
      },
      {
        startFrameOffset: 307,
        lines: {
          spans1: [
            {
              text: "NOPE.",
              font: "monument",
              size: 82,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 307,
              sceneFrameOffset: 307,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 309, intensity: 0.90, direction: "down", emitParticles: true, impactColor: COLORS.darkCrimson },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "A tiny drip", font: "prestige", size: 60, color: COLORS.darkSecondary, sceneFrameOffset: 428, noTrailingSpace: true },
          ],
          exitFrameOffset: 496,
        },
      },
      {
        startFrameOffset: 503,
        lines: {
          spans1: [
            {
              text: "40 CENTS",
              font: "monument",
              size: 76,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 633,
              kinetic: "shatter",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 635, emitParticles: true, impactColor: COLORS.darkCrimson },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "Still fell", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 1022 },
            { text: "BEHIND", font: "monument", size: 68, color: "#FFFFFF", sceneFrameOffset: 1055, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 05: Shield Jar Fix (3756..4410f, Light Studio)
  {
    id: 5,
    slug: "s05_shield_jar_fix",
    startFrame: 3756,
    durationFrames: 654,
    luminance: "light",
    widescreenLayout: "split_hero_left",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 557, type: "punch_in", intensity: 0.88, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "Simple fix:", font: "authority", size: 54, color: COLORS.lightSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "SHIELD JAR",
          font: "monument",
          size: 76,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.lightMint,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 376,
          sceneFrameOffset: 118,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Simple fix:", font: "authority", size: 54, color: COLORS.lightSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "SHIELD JAR",
              font: "monument",
              size: 76,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 376,
              sceneFrameOffset: 118,
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 436,
        },
      },
      {
        startFrameOffset: 444,
        lines: {
          spans1: [
            { text: "40¢", font: "monument", size: 62, color: COLORS.lightSecondary, strikethroughColor: COLORS.lightCrimson, strikethroughFrameOffset: 478, sceneFrameOffset: 444 },
            { text: "instead?", font: "human", size: 54, color: COLORS.lightSecondary, sceneFrameOffset: 495, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "$4.00 / YR",
              font: "monument",
              size: 78,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 555,
              sceneFrameOffset: 555,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 557, intensity: 0.9, impactColor: COLORS.lightMint },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 06: 10K Real Gap (4410..5526f, Accent Emerald)
  {
    id: 6,
    slug: "s06_ten_k_gap",
    startFrame: 4410,
    durationFrames: 1116,
    luminance: "accent",
    widescreenLayout: "stacked_cinema",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 1001, type: "punch_in", intensity: 0.90, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "park", font: "human", size: 58, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
        { text: "$10,000", font: "monument", size: 78, color: COLORS.darkMonitorGlow, sceneFrameOffset: 202 },
        { text: "for 10 years", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 365, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "park", font: "human", size: 58, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
            { text: "$10,000", font: "monument", size: 78, color: COLORS.darkMonitorGlow, sceneFrameOffset: 202 },
            { text: "for 10 years", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 365, noTrailingSpace: true },
          ],
          exitFrameOffset: 576,
        },
      },
      {
        startFrameOffset: 584,
        lines: {
          spans1: [
            { text: "$407", font: "monument", size: 64, color: COLORS.accentSecondary, strikethroughColor: COLORS.darkCrimson, strikethroughFrameOffset: 650, sceneFrameOffset: 584 },
            { text: "vs", font: "human", size: 52, color: "#FFFFFF", sceneFrameOffset: 700 },
            { text: "$4,802", font: "monument", size: 78, color: COLORS.darkMonitorGlow, sceneFrameOffset: 785, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "12× EXTRA CASH",
              font: "monument",
              size: 76,
              color: "#085B3A",
              highlightBoxColor: COLORS.darkResolutionCyan,
              highlightTextColor: "#085B3A",
              highlightFrameOffset: 999,
              sceneFrameOffset: 999,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 1001, intensity: 0.92, direction: "down", emitParticles: true, impactColor: COLORS.darkResolutionCyan },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 07: Bank Flip & Rule 2 Intro (5526..6312f, Dark Void)
  {
    id: 7,
    slug: "s07_bank_flip_question",
    chapterTitle: "Rule 2: The Uphill Debt Snowball",
    startFrame: 5526,
    durationFrames: 786,
    luminance: "dark",
    widescreenLayout: "split_hero_right",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 541, type: "impact_jolt", intensity: 0.88, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "How do banks", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "GET RICH?", font: "monument", size: 78, color: COLORS.darkCyan, sceneFrameOffset: 205, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "How do banks", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "GET RICH?", font: "monument", size: 78, color: COLORS.darkCyan, sceneFrameOffset: 205, noTrailingSpace: true },
          ],
          exitFrameOffset: 272,
        },
      },
      {
        startFrameOffset: 280,
        lines: {
          spans1: [
            { text: "RULE #2:", font: "monument", size: 68, color: COLORS.darkCrimson, sceneFrameOffset: 494, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "NASTIEST TRAP",
              font: "monument",
              size: 74,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 539,
              sceneFrameOffset: 539,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 541, intensity: 0.90, direction: "down", emitParticles: true, impactColor: COLORS.darkCrimson },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 08: Credit Card Spoon (6312..7536f, Light Studio)
  {
    id: 8,
    slug: "s08_credit_card_spoon",
    startFrame: 6312,
    durationFrames: 1224,
    luminance: "light",
    widescreenLayout: "split_hero_left",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 1033, type: "punch_in", intensity: 0.86, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "$1,000", font: "monument", size: 78, color: COLORS.lightText, sceneFrameOffset: 0 },
        { text: "setup", font: "prestige", size: 62, color: COLORS.lightSecondary, sceneFrameOffset: 280, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Wallet empty —", font: "authority", size: 50, color: COLORS.lightCrimson, sceneFrameOffset: 557, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "$1,000", font: "monument", size: 78, color: COLORS.lightText, sceneFrameOffset: 0 },
            { text: "setup", font: "prestige", size: 62, color: COLORS.lightSecondary, sceneFrameOffset: 280, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Wallet empty —", font: "authority", size: 50, color: COLORS.lightCrimson, sceneFrameOffset: 557, noTrailingSpace: true },
          ],
          exitFrameOffset: 780,
        },
      },
      {
        startFrameOffset: 791,
        lines: {
          spans1: [
            { text: "Tiny spoon:", font: "authority", size: 54, color: COLORS.lightSecondary, sceneFrameOffset: 875, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "$25 / MONTH",
              font: "monument",
              size: 78,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 1031,
              sceneFrameOffset: 1031,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 1033, intensity: 0.90, impactColor: COLORS.lightCrimson },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 09: Uphill Snowball (7536..8340f, Dark Void)
  {
    id: 9,
    slug: "s09_uphill_snowball",
    startFrame: 7536,
    durationFrames: 804,
    luminance: "dark",
    widescreenLayout: "split_hero_right",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 596, type: "shake", intensity: 0.88, durationFrames: 16 },
      { frameOffset: 733, type: "impact_jolt", intensity: 0.90, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "Sneaky trap:", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "FRESH SNOW",
          font: "monument",
          size: 76,
          color: COLORS.darkCrimson,
          sceneFrameOffset: 382,
          kinetic: "heat_up",
          emphasisTier: "peak",
          kineticConfig: { triggerFrameOffset: 384, wordEndFrameOffset: 430, emitParticles: true, impactColor: COLORS.darkCrimson },
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Sneaky trap:", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "FRESH SNOW",
              font: "monument",
              size: 76,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 382,
              kinetic: "heat_up",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 384, wordEndFrameOffset: 430, emitParticles: true, impactColor: COLORS.darkCrimson },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 530,
        },
      },
      {
        startFrameOffset: 538,
        lines: {
          spans1: [
            { text: "You dig.", font: "authority", size: 58, color: "#FFFFFF", sceneFrameOffset: 538, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "GROWS BACK",
              font: "monument",
              size: 78,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 602,
              sceneFrameOffset: 602,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 604, intensity: 0.92, direction: "down", emitParticles: true, impactColor: COLORS.darkCrimson },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 10: Double Price Payoff (8340..9504f, Light Studio)
  {
    id: 10,
    slug: "s10_double_price_payoff",
    startFrame: 8340,
    durationFrames: 1164,
    luminance: "light",
    widescreenLayout: "split_hero_left",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 533, type: "punch_in", intensity: 0.92, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "6 WHOLE YEARS", font: "monument", size: 70, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "to clear one bill", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 251, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "6 WHOLE YEARS", font: "monument", size: 70, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "to clear one bill", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 251, noTrailingSpace: true },
          ],
          exitFrameOffset: 495,
        },
      },
      {
        startFrameOffset: 504,
        lines: {
          spans1: [
            {
              text: "$1,800 PAID",
              font: "monument",
              size: 78,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 530,
              sceneFrameOffset: 504,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 533, intensity: 0.92, direction: "down", emitParticles: true, impactColor: COLORS.lightCrimson },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "Paid for almost", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 764 },
            { text: "TWO", font: "monument", size: 68, color: COLORS.lightCrimson, sceneFrameOffset: 813, noTrailingSpace: true },
          ],
          exitFrameOffset: 888,
        },
      },
      {
        startFrameOffset: 896,
        lines: {
          spans1: [
            { text: "Borrowing rolls", font: "authority", size: 52, color: COLORS.lightSecondary, sceneFrameOffset: 962, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "UPHILL",
              font: "monument",
              size: 82,
              color: COLORS.lightCrimson,
              sceneFrameOffset: 1050,
              kinetic: "tremble",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 1052, wordEndFrameOffset: 1120, intensity: 0.88 },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 11: Flip to Owner & Rule 3 (9504..10584f, Accent Emerald)
  {
    id: 11,
    slug: "s11_flip_to_owner",
    chapterTitle: "Rule 3: The 500-Company Snowball",
    startFrame: 9504,
    durationFrames: 1080,
    luminance: "accent",
    widescreenLayout: "split_hero_right",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 322, type: "punch_in", intensity: 0.85, durationFrames: 14 },
      { frameOffset: 1039, type: "impact_jolt", intensity: 0.88, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "FLIP THE", font: "authority", size: 54, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
        { text: "SNOWBALL", font: "monument", size: 74, color: COLORS.darkResolutionCyan, sceneFrameOffset: 192, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Rule #3:", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 320 },
        { text: "real wealth", font: "prestige", size: 60, color: "#FFFFFF", sceneFrameOffset: 425, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "FLIP THE", font: "authority", size: 54, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
            { text: "SNOWBALL", font: "monument", size: 74, color: COLORS.darkResolutionCyan, sceneFrameOffset: 192, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Rule #3:", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 320 },
            { text: "real wealth", font: "prestige", size: 60, color: "#FFFFFF", sceneFrameOffset: 425, noTrailingSpace: true },
          ],
          exitFrameOffset: 520,
        },
      },
      {
        startFrameOffset: 529,
        lines: {
          spans1: [
            { text: "Don't bet on", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 737, noTrailingSpace: true },
          ],
          spans2: [
            { text: "ONE STAND —", font: "monument", size: 68, color: "#FFFFFF", sceneFrameOffset: 832 },
            {
              text: "WIPED OUT",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 1037,
              sceneFrameOffset: 1037,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 1039, intensity: 0.90, direction: "down", emitParticles: true, impactColor: COLORS.darkCrimson },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 12: 500-Company Picnic Basket (10584..12198f, Light Studio)
  {
    id: 12,
    slug: "s12_five_hundred_basket",
    startFrame: 10584,
    durationFrames: 1614,
    luminance: "light",
    widescreenLayout: "split_hero_left",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 782, type: "punch_in", intensity: 0.86, durationFrames: 14 },
      { frameOffset: 1338, type: "impact_jolt", intensity: 0.84, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "ONE GIANT", font: "authority", size: 54, color: COLORS.lightSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "500 COMPANIES", font: "monument", size: 74, color: COLORS.lightMint, sceneFrameOffset: 296, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "ONE GIANT", font: "authority", size: 54, color: COLORS.lightSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "500 COMPANIES", font: "monument", size: 74, color: COLORS.lightMint, sceneFrameOffset: 296, noTrailingSpace: true },
          ],
          exitFrameOffset: 705,
        },
      },
      {
        startFrameOffset: 713,
        lines: {
          spans1: [
            { text: "Called an", font: "human", size: 54, color: COLORS.lightSecondary, sceneFrameOffset: 713, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "INDEX FUND",
              font: "monument",
              size: 78,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 780,
              sceneFrameOffset: 780,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 782, intensity: 0.90, impactColor: COLORS.lightMint },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 1168,
        },
      },
      {
        startFrameOffset: 1176,
        lines: {
          spans1: [
            { text: "Each dollar makes", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 1278, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "BABY DOLLARS",
              font: "monument",
              size: 74,
              color: COLORS.lightMint,
              sceneFrameOffset: 1336,
              kinetic: "stretch",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 1338, wordEndFrameOffset: 1411, intensity: 0.86, impactColor: COLORS.lightMint },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 13: 30-Year Compounding Curve (12198..13560f, Dark Void)
  {
    id: 13,
    slug: "s13_thirty_year_snowball",
    startFrame: 12198,
    durationFrames: 1362,
    luminance: "dark",
    widescreenLayout: "split_hero_right",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 541, type: "impact_jolt", intensity: 0.82, durationFrames: 14 },
      { frameOffset: 1192, type: "punch_in", intensity: 0.94, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        { text: "$100 / MONTH", font: "monument", size: 74, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "10 years:", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 198 },
        { text: "$20,000+", font: "monument", size: 70, color: "#FFFFFF", sceneFrameOffset: 539, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "$100 / MONTH", font: "monument", size: 74, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "10 years:", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 198 },
            { text: "$20,000+", font: "monument", size: 70, color: "#FFFFFF", sceneFrameOffset: 539, noTrailingSpace: true },
          ],
          exitFrameOffset: 636,
        },
      },
      {
        startFrameOffset: 644,
        lines: {
          spans1: [
            { text: "Hold 30 years:", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 644, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "$220,000+",
              font: "monument",
              size: 84,
              color: "#080808",
              highlightBoxColor: COLORS.darkCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 1190,
              sceneFrameOffset: 1190,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 1192, intensity: 0.95, direction: "down", emitParticles: true, impactColor: COLORS.darkCyan },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 14: 6x Growth Reveal (13560..14658f, Light Studio)
  {
    id: 14,
    slug: "s14_six_times_reveal",
    startFrame: 13560,
    durationFrames: 1098,
    luminance: "light",
    widescreenLayout: "stacked_cinema",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 418, type: "punch_in", intensity: 0.90, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "$36K IN", font: "monument", size: 68, color: COLORS.lightSecondary, sceneFrameOffset: 115 },
        { text: "→", font: "authority", size: 58, color: COLORS.lightText, sceneFrameOffset: 220 },
        { text: "$220K+ OUT", font: "monument", size: 74, color: COLORS.lightMint, sceneFrameOffset: 236, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "6× YOUR MONEY",
          font: "monument",
          size: 76,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.lightMint,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 416,
          sceneFrameOffset: 416,
          kinetic: "hinge_3d",
          emphasisTier: "peak",
          kineticConfig: { triggerFrameOffset: 418, intensity: 0.92, impactColor: COLORS.lightMint },
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "$36K IN", font: "monument", size: 68, color: COLORS.lightSecondary, sceneFrameOffset: 115 },
            { text: "→", font: "authority", size: 58, color: COLORS.lightText, sceneFrameOffset: 220 },
            { text: "$220K+ OUT", font: "monument", size: 74, color: COLORS.lightMint, sceneFrameOffset: 236, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "6× YOUR MONEY",
              font: "monument",
              size: 76,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 416,
              sceneFrameOffset: 416,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 418, intensity: 0.92, impactColor: COLORS.lightMint },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 778,
        },
      },
      {
        startFrameOffset: 786,
        lines: {
          spans1: [
            { text: "Feed the basket.", font: "authority", size: 54, color: COLORS.lightSecondary, sceneFrameOffset: 905, noTrailingSpace: true },
          ],
          spans2: [
            { text: "LET IT ROLL", font: "monument", size: 78, color: COLORS.lightMint, sceneFrameOffset: 1012, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 15: Three Forces Recap (14658..15564f, Dark Void)
  {
    id: 15,
    slug: "s15_three_forces_recap",
    chapterTitle: "Rule 4: The Three Kitchen Jars",
    startFrame: 14658,
    durationFrames: 906,
    luminance: "dark",
    widescreenLayout: "stacked_cinema",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 343, type: "impact_jolt", intensity: 0.85, durationFrames: 14 },
      { frameOffset: 575, type: "punch_in", intensity: 0.86, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "THREE", font: "monument", size: 76, color: COLORS.darkCyan, sceneFrameOffset: 88 },
        { text: "BIG FORCES", font: "authority", size: 60, color: "#FFFFFF", sceneFrameOffset: 114, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Melt", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 291 },
        { text: "·", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 330 },
        { text: "DEBT HIT", font: "monument", size: 58, color: COLORS.darkCrimson, sceneFrameOffset: 343 },
        { text: "·", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 480 },
        {
          text: "YOUR FUTURE",
          font: "monument",
          size: 58,
          color: COLORS.darkMint,
          sceneFrameOffset: 575,
          kinetic: "stretch",
          emphasisTier: "peak",
          kineticConfig: { triggerFrameOffset: 575, wordEndFrameOffset: 682, intensity: 0.84, impactColor: COLORS.darkMint },
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 16: Three Kitchen Jars & Jar 1 (15564..16722f, Light Studio)
  {
    id: 16,
    slug: "s16_three_jars_intro",
    startFrame: 15564,
    durationFrames: 1158,
    luminance: "light",
    widescreenLayout: "split_hero_left",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 690, type: "punch_in", intensity: 0.88, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "RULE #4:", font: "monument", size: 70, color: COLORS.lightMint, sceneFrameOffset: 20, noTrailingSpace: true },
      ],
      spans2: [
        { text: "3 kitchen", font: "authority", size: 56, color: COLORS.lightText, sceneFrameOffset: 102 },
        { text: "jars", font: "prestige", size: 68, color: COLORS.lightMint, sceneFrameOffset: 166, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "RULE #4:", font: "monument", size: 70, color: COLORS.lightMint, sceneFrameOffset: 20, noTrailingSpace: true },
          ],
          spans2: [
            { text: "3 kitchen", font: "authority", size: 56, color: COLORS.lightText, sceneFrameOffset: 102 },
            { text: "jars", font: "prestige", size: 68, color: COLORS.lightMint, sceneFrameOffset: 166, noTrailingSpace: true },
          ],
          exitFrameOffset: 430,
        },
      },
      {
        startFrameOffset: 439,
        lines: {
          spans1: [
            { text: "JAR 1:", font: "monument", size: 68, color: COLORS.lightText, sceneFrameOffset: 644 },
            {
              text: "$50 TODAY",
              font: "monument",
              size: 74,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 688,
              sceneFrameOffset: 688,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 690, intensity: 0.90, direction: "down", emitParticles: true, impactColor: COLORS.lightMint },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "Spend it guilt-free", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 1095, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 17: Jar 2 Umbrella & Jar 3 Snowball (16722..19140f, Dark Void, 4 Whisper subBeats)
  {
    id: 17,
    slug: "s17_umbrella_and_snowball_jars",
    startFrame: 16722,
    durationFrames: 2418,
    luminance: "dark",
    widescreenLayout: "split_hero_right",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 596, type: "shake", intensity: 0.82, durationFrames: 14 },
      { frameOffset: 1180, type: "impact_jolt", intensity: 0.90, durationFrames: 14 },
      { frameOffset: 1607, type: "punch_in", intensity: 0.90, durationFrames: 16 },
      { frameOffset: 2322, type: "impact_jolt", intensity: 0.88, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "JAR 2:", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0 },
        { text: "$30", font: "monument", size: 74, color: "#FFFFFF", sceneFrameOffset: 87, noTrailingSpace: true },
      ],
      spans2: [
        { text: "UMBRELLA JAR", font: "monument", size: 74, color: COLORS.darkCyan, sceneFrameOffset: 212, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "JAR 2:", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0 },
            { text: "$30", font: "monument", size: 74, color: "#FFFFFF", sceneFrameOffset: 87, noTrailingSpace: true },
          ],
          spans2: [
            { text: "UMBRELLA JAR", font: "monument", size: 74, color: COLORS.darkCyan, sceneFrameOffset: 212, noTrailingSpace: true },
          ],
          exitFrameOffset: 512,
        },
      },
      {
        startFrameOffset: 521,
        lines: {
          spans1: [
            { text: "Surprise bills?", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 820, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Debt snowball:", font: "authority", size: 46, color: "#FFFFFF", sceneFrameOffset: 1145 },
            {
              text: "GET LOST!",
              font: "monument",
              size: 72,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 1192,
              sceneFrameOffset: 1192,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 1194, intensity: 0.90, direction: "right", emitParticles: true, impactColor: COLORS.darkMint },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 1258,
        },
      },
      {
        startFrameOffset: 1266,
        lines: {
          spans1: [
            { text: "JAR 3:", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 1551 },
            { text: "$20 FIRST", font: "monument", size: 72, color: "#FFFFFF", sceneFrameOffset: 1605, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "SNOWBALL JAR",
              font: "monument",
              size: 74,
              color: "#080808",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#080808",
              highlightFrameOffset: 1796,
              sceneFrameOffset: 1796,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 1798, intensity: 0.90, impactColor: COLORS.darkMonitorGlow },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 2100,
        },
      },
      {
        startFrameOffset: 2108,
        lines: {
          spans1: [
            { text: "Never wait for", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 2108, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "ZERO LEFT",
              font: "monument",
              size: 78,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 2320,
              sceneFrameOffset: 2320,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 2322, intensity: 0.90, direction: "down", emitParticles: true, impactColor: COLORS.darkCrimson },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 18: Pocket Rule Finale (19140..20160f, Accent Emerald)
  {
    id: 18,
    slug: "s18_pocket_rule_finale",
    startFrame: 19140,
    durationFrames: 1020,
    luminance: "accent",
    widescreenLayout: "stacked_cinema",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 737, type: "punch_in", intensity: 0.88, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        { text: "THE POCKET RULE", font: "monument", size: 74, color: COLORS.darkResolutionCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Safety + Snowball", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 173, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "THE POCKET RULE", font: "monument", size: 74, color: COLORS.darkResolutionCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Safety + Snowball", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 173, noTrailingSpace: true },
          ],
          exitFrameOffset: 420,
        },
      },
      {
        startFrameOffset: 428,
        lines: {
          spans1: [
            {
              text: "THREE JARS FIRST",
              font: "monument",
              size: 78,
              color: COLORS.darkResolutionCyan,
              sceneFrameOffset: 686,
              kinetic: "stretch",
              emphasisTier: "peak",
              kineticConfig: { triggerFrameOffset: 714, wordEndFrameOffset: 760, intensity: 0.84, impactColor: COLORS.darkResolutionCyan },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "let", font: "human", size: 56, color: COLORS.accentSecondary, sceneFrameOffset: 784 },
            { text: "time", font: "prestige", size: 66, color: "#FFFFFF", sceneFrameOffset: 792 },
            { text: "DO THE HEAVY LIFTING", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 814, noTrailingSpace: true },
          ],
        },
      },
    ],
  },
];
