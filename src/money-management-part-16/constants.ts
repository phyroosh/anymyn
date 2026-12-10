import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  fps: 60,
  width: 1080,
  height: 1920,
  totalFrames: 3600, // 60.00s @ 60 FPS (58.34s Whisper VO + 1.66s resolving tail)
  audioSrc: "audio/money-management-part-16/master_audio.mp3",
} as const;

export const FINANCE_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette:
    "radial-gradient(closest-side, rgba(8,91,58,0.0) 45%, rgba(4,40,26,0.52) 100%)",
};

export const SCENES: SceneMeta[] = [
  // SCENE 01: $3,000 Check Hook (f0000 - f0487, 487f, Dark Void)
  {
    id: 1,
    slug: "s01_tax_refund_hook",
    startFrame: 0,
    durationFrames: 487,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 439, type: "punch_in", intensity: 0.92, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "$3,000 CHECK", font: "monument", size: 68, color: COLORS.darkMint, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Feels like", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 120 },
        { text: "FREE PRIZE?", font: "monument", size: 64, color: "#FFFFFF", sceneFrameOffset: 173, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "$3,000 CHECK", font: "monument", size: 68, color: COLORS.darkMint, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Feels like", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 120 },
            { text: "FREE PRIZE?", font: "monument", size: 64, color: "#FFFFFF", sceneFrameOffset: 173, noTrailingSpace: true },
          ],
          exitFrameOffset: 254,
        },
      },
      {
        startFrameOffset: 261,
        lines: {
          spans1: [
            { text: "Wait — you", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 261, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "GOT TRICKED.",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 437,
              sceneFrameOffset: 437,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 439,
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

  // SCENE 02: Neighbor's Locked Piggy Bank (f0487 - f0944, 457f, Light Studio)
  {
    id: 2,
    slug: "s02_neighbor_piggy_bank",
    startFrame: 487,
    durationFrames: 457,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 97, type: "impact_jolt", intensity: 0.85, durationFrames: 14 },
      { frameOffset: 380, type: "punch_in", intensity: 0.88, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "$60 FRIDAY", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Every single week", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 155, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "$60 FRIDAY", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Every single week", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 155, noTrailingSpace: true },
          ],
          exitFrameOffset: 248,
        },
      },
      {
        startFrameOffset: 258,
        lines: {
          spans1: [
            { text: "Locked up", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 258, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "1 WHOLE YEAR",
              font: "monument",
              size: 66,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 378,
              sceneFrameOffset: 378,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 380,
                intensity: 0.92,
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

  // SCENE 03: Zero Extra Cookies (f0944 - f1442, 498f, Accent Emerald)
  {
    id: 3,
    slug: "s03_zero_extra_cookies",
    startFrame: 944,
    durationFrames: 498,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 207, type: "shake", intensity: 0.84, durationFrames: 12 },
      { frameOffset: 460, type: "punch_in", intensity: 0.94, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "$3,000 BACK", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "0 COOKIES",
          font: "monument",
          size: 68,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 205,
          sceneFrameOffset: 205,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 207,
            intensity: 0.92,
            direction: "down",
            emitParticles: true,
            impactColor: COLORS.darkCrimson,
          },
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "$3,000 BACK", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "0 COOKIES",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 205,
              sceneFrameOffset: 205,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 207,
                intensity: 0.92,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkCrimson,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 308,
        },
      },
      {
        startFrameOffset: 318,
        lines: {
          spans1: [
            { text: "Don't cheer", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 318, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "BAD TRADE",
              font: "monument",
              size: 70,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 458,
              sceneFrameOffset: 458,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 460,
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

  // SCENE 04: Paycheck Coming Back Late (f1442 - f1792, 350f, Dark Void)
  {
    id: 4,
    slug: "s04_paycheck_back_late",
    startFrame: 1442,
    durationFrames: 350,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 290, type: "impact_jolt", intensity: 0.90, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "TAX REFUND =", font: "monument", size: 66, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "$3,366 AVG", font: "authority", size: 54, color: COLORS.darkSecondary, sceneFrameOffset: 68, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "TAX REFUND =", font: "monument", size: 66, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "$3,366 AVG", font: "authority", size: 54, color: COLORS.darkSecondary, sceneFrameOffset: 68, noTrailingSpace: true },
          ],
          exitFrameOffset: 170,
        },
      },
      {
        startFrameOffset: 180,
        lines: {
          spans1: [
            { text: "Your paycheck", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 180, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "PAID LATE",
              font: "monument",
              size: 70,
              color: "#FFFFFF",
              highlightBoxColor: "#085B3A",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 288,
              sceneFrameOffset: 288,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 290,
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

  // SCENE 05: Payday Tax Guess Overshoot (f1792 - f2138, 346f, Light Studio)
  {
    id: 5,
    slug: "s05_payday_tax_guess",
    startFrame: 1792,
    durationFrames: 346,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 274, type: "punch_in", intensity: 0.88, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "PAYDAY GUESS", font: "monument", size: 66, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Job estimates tax", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 64, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "PAYDAY GUESS", font: "monument", size: 66, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Job estimates tax", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 64, noTrailingSpace: true },
          ],
          exitFrameOffset: 180,
        },
      },
      {
        startFrameOffset: 190,
        lines: {
          spans1: [
            { text: "Takes a bit", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 190, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "TOO MUCH",
              font: "monument",
              size: 70,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 272,
              sceneFrameOffset: 272,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 274,
                intensity: 0.94,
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

  // SCENE 06: Giant Vault $0 vs Tight Bills (f2138 - f2658, 520f, Accent Emerald)
  {
    id: 6,
    slug: "s06_giant_vault_zero",
    startFrame: 2138,
    durationFrames: 520,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 165, type: "impact_jolt", intensity: 0.85, durationFrames: 14 },
      { frameOffset: 446, type: "shake", intensity: 0.90, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "GIANT VAULT", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "$0 FOR YOU",
          font: "monument",
          size: 68,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 163,
          sceneFrameOffset: 163,
          kinetic: "stretch",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 165,
            wordEndFrameOffset: 225,
            intensity: 0.90,
            impactColor: COLORS.darkCrimson,
          },
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "GIANT VAULT", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "$0 FOR YOU",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 163,
              sceneFrameOffset: 163,
              kinetic: "stretch",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 165,
                wordEndFrameOffset: 225,
                intensity: 0.90,
                impactColor: COLORS.darkCrimson,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 275,
        },
      },
      {
        startFrameOffset: 285,
        lines: {
          spans1: [
            { text: "While bills stay", font: "authority", size: 48, color: COLORS.accentSecondary, sceneFrameOffset: 285, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "TIGHT NOW",
              font: "monument",
              size: 70,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 444,
              sceneFrameOffset: 444,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 446,
                intensity: 0.94,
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

  // SCENE 07: The Super Simple Cheat Code (f2658 - f2796, 138f, Dark Void)
  {
    id: 7,
    slug: "s07_cheat_code_pivot",
    startFrame: 2658,
    durationFrames: 138,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 96, type: "punch_in", intensity: 0.92, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "THE FIX:", font: "monument", size: 64, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "CHEAT CODE",
          font: "monument",
          size: 72,
          color: "#FFFFFF",
          highlightBoxColor: "#085B3A",
          highlightTextColor: COLORS.darkCyan,
          highlightFrameOffset: 94,
          sceneFrameOffset: 65,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 96,
            intensity: 0.92,
            direction: "down",
            emitParticles: true,
            impactColor: COLORS.darkCyan,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 08: Five Minutes Update Form W-4 (f2796 - f2946, 150f, Light Studio)
  {
    id: 8,
    slug: "s08_five_minute_w4_fix",
    startFrame: 2796,
    durationFrames: 150,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 42, type: "impact_jolt", intensity: 0.85, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "5 MINUTES", font: "monument", size: 70, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Update Form W-4", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 42, noTrailingSpace: true },
      ],
    },
  },

  // SCENE 09: Keep Extra Cash Growing All Year (f2946 - f3600, 654f, Dark Void)
  {
    id: 9,
    slug: "s09_your_piggy_bank_grows",
    startFrame: 2946,
    durationFrames: 654,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 204, type: "punch_in", intensity: 0.88, durationFrames: 14 },
      { frameOffset: 464, type: "impact_jolt", intensity: 0.94, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "EXACT TAX", font: "monument", size: 68, color: COLORS.darkResolutionCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Hold only owed", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 45, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "EXACT TAX", font: "monument", size: 68, color: COLORS.darkResolutionCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Hold only owed", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 45, noTrailingSpace: true },
          ],
          exitFrameOffset: 142,
        },
      },
      {
        startFrameOffset: 150,
        lines: {
          spans1: [
            {
              text: "+$280 / MO",
              font: "monument",
              size: 70,
              color: "#FFFFFF",
              highlightBoxColor: "#085B3A",
              highlightTextColor: COLORS.darkMonitorGlow,
              highlightFrameOffset: 202,
              sceneFrameOffset: 150,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "In every check", font: "authority", size: 52, color: COLORS.darkMonitorGlow, sceneFrameOffset: 215, noTrailingSpace: true },
          ],
          exitFrameOffset: 256,
        },
      },
      {
        startFrameOffset: 264,
        lines: {
          spans1: [
            { text: "YOUR BANK", font: "monument", size: 64, color: COLORS.darkResolutionCyan, sceneFrameOffset: 264, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "BABY DOLLARS",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 462,
              sceneFrameOffset: 450,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 464,
                intensity: 0.94,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMint,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },
];
