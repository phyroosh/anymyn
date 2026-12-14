import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  fps: 60,
  width: 1080,
  height: 1920,
  totalFrames: 3312, // 55.20s @ 60 FPS (53.30s Whisper VO + 1.90s resolving tail)
  audioSrc: "audio/money-management-part-17/master_audio.mp3",
} as const;

export const FINANCE_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette:
    "radial-gradient(closest-side, rgba(8,91,58,0.0) 45%, rgba(4,40,26,0.52) 100%)",
};

export const SCENES: SceneMeta[] = [
  // SCENE 01: Half-Off Sticker Hook (f0000 - f0458, 458f, Dark Void)
  {
    id: 1,
    slug: "s01_fake_win_hook",
    startFrame: 0,
    durationFrames: 458,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 374, type: "punch_in", intensity: 0.92, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "HALF OFF!", font: "monument", size: 74, color: COLORS.darkCrimson, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Feel like you", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 118 },
        { text: "WON $50?", font: "monument", size: 64, color: "#FFFFFF", sceneFrameOffset: 168, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "HALF OFF!", font: "monument", size: 74, color: COLORS.darkCrimson, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Feel like you", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 118 },
            { text: "WON $50?", font: "monument", size: 64, color: "#FFFFFF", sceneFrameOffset: 168, noTrailingSpace: true },
          ],
          exitFrameOffset: 230,
        },
      },
      {
        startFrameOffset: 240,
        lines: {
          spans1: [
            { text: "Wait — you", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 240, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "LOST $50.",
              font: "monument",
              size: 72,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 372,
              sceneFrameOffset: 372,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 374,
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

  // SCENE 02: Normal $50 Jacket (f0458 - f0768, 310f, Light Studio)
  {
    id: 2,
    slug: "s02_normal_jacket",
    startFrame: 458,
    durationFrames: 310,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 137, type: "impact_jolt", intensity: 0.85, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "NORMAL", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "$50 JACKET",
          font: "monument",
          size: 68,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.lightMint,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 135,
          sceneFrameOffset: 135,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 137,
            intensity: 0.88,
            direction: "down",
            emitParticles: true,
            impactColor: COLORS.lightMint,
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
            { text: "NORMAL", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "$50 JACKET",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 135,
              sceneFrameOffset: 135,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 137,
                intensity: 0.88,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightMint,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 205,
        },
      },
      {
        startFrameOffset: 215,
        lines: {
          spans1: [
            { text: "Nobody wants it", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 215, noTrailingSpace: true },
          ],
          spans2: [
            { text: "at full price.", font: "prestige", size: 58, color: COLORS.lightText, sceneFrameOffset: 260, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 03: Fake $100 Sticker Crossed Out (f0768 - f1168, 400f, Accent Emerald)
  {
    id: 3,
    slug: "s03_crossed_out_sticker",
    startFrame: 768,
    durationFrames: 400,
    luminance: "accent",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 252, type: "tilt_kick", intensity: 0.85, durationFrames: 12 },
      { frameOffset: 322, type: "punch_in", intensity: 0.94, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "FAKE", font: "monument", size: 66, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
        { text: "$100 TAG", font: "monument", size: 70, color: "#FFFFFF", sceneFrameOffset: 95, noTrailingSpace: true },
      ],
      spans2: [
        { text: "slapped on top", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 150, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "FAKE", font: "monument", size: 66, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
            { text: "$100 TAG", font: "monument", size: 70, color: "#FFFFFF", sceneFrameOffset: 95, noTrailingSpace: true },
          ],
          spans2: [
            { text: "slapped on top", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 150, noTrailingSpace: true },
          ],
          exitFrameOffset: 238,
        },
      },
      {
        startFrameOffset: 248,
        lines: {
          spans1: [
            { text: "Cross it out", font: "authority", size: 52, color: COLORS.accentSecondary, sceneFrameOffset: 248, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "HALF OFF!",
              font: "monument",
              size: 74,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 320,
              sceneFrameOffset: 320,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 322,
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

  // SCENE 04: Brain Cheers Saved $50 Illusion (f1168 - f1464, 296f, Dark Void)
  {
    id: 4,
    slug: "s04_brain_cheers_trick",
    startFrame: 1168,
    durationFrames: 296,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 260, type: "impact_jolt", intensity: 0.88, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "YOUR BRAIN:", font: "monument", size: 64, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "I saved", font: "prestige", size: 58, color: "#FFFFFF", sceneFrameOffset: 112 },
        { text: "$50!", font: "monument", size: 70, color: COLORS.darkMint, sceneFrameOffset: 148, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "YOUR BRAIN:", font: "monument", size: 64, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "I saved", font: "prestige", size: 58, color: "#FFFFFF", sceneFrameOffset: 112 },
            { text: "$50!", font: "monument", size: 70, color: COLORS.darkMint, sceneFrameOffset: 148, noTrailingSpace: true },
          ],
          exitFrameOffset: 205,
        },
      },
      {
        startFrameOffset: 215,
        lines: {
          spans1: [
            { text: "Here's the", font: "human", size: 58, color: COLORS.darkSecondary, sceneFrameOffset: 215, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "FUNNY TRICK",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 258,
              sceneFrameOffset: 258,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 260,
                intensity: 0.9,
                impactColor: COLORS.darkCyan,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 05: Piggy Bank $50 Lighter (f1464 - f1880, 416f, Light Studio)
  {
    id: 5,
    slug: "s05_lighter_piggy_bank",
    startFrame: 1464,
    durationFrames: 416,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 346, type: "punch_in", intensity: 0.92, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "DIDN'T NEED IT?", font: "monument", size: 64, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "You saved", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 158 },
        { text: "$0.", font: "monument", size: 68, color: COLORS.lightCrimson, sceneFrameOffset: 215, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "DIDN'T NEED IT?", font: "monument", size: 64, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "You saved", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 158 },
            { text: "$0.", font: "monument", size: 68, color: COLORS.lightCrimson, sceneFrameOffset: 215, noTrailingSpace: true },
          ],
          exitFrameOffset: 270,
        },
      },
      {
        startFrameOffset: 280,
        lines: {
          spans1: [
            { text: "Piggy bank is", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 280, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "-$50 LIGHTER",
              font: "monument",
              size: 70,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 344,
              sceneFrameOffset: 344,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 346,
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

  // SCENE 06: Skip 2 Deals -> $20,655 Snowball (f1880 - f2435, 555f, Accent Emerald)
  {
    id: 6,
    slug: "s06_ten_year_snowball",
    startFrame: 1880,
    durationFrames: 555,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 467, type: "punch_in", intensity: 0.95, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        { text: "SKIP 2 / MO", font: "monument", size: 68, color: COLORS.darkResolutionCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "for", font: "human", size: 58, color: COLORS.accentSecondary, sceneFrameOffset: 150 },
        { text: "10 YEARS", font: "monument", size: 68, color: "#FFFFFF", sceneFrameOffset: 174, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "SKIP 2 / MO", font: "monument", size: 68, color: COLORS.darkResolutionCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "for", font: "human", size: 58, color: COLORS.accentSecondary, sceneFrameOffset: 150 },
            { text: "10 YEARS", font: "monument", size: 68, color: "#FFFFFF", sceneFrameOffset: 174, noTrailingSpace: true },
          ],
          exitFrameOffset: 288,
        },
      },
      {
        startFrameOffset: 300,
        lines: {
          spans1: [
            { text: "Snowballs past", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 300, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "$20,655",
              font: "monument",
              size: 80,
              color: "#085B3A",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#085B3A",
              highlightFrameOffset: 465,
              sceneFrameOffset: 465,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 467,
                intensity: 0.96,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMonitorGlow,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 07: Pocket Rule — Cover the Red Sticker (f2435 - f2767, 332f, Dark Void)
  {
    id: 7,
    slug: "s07_cover_red_sticker",
    startFrame: 2435,
    durationFrames: 332,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 247, type: "impact_jolt", intensity: 0.88, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "POCKET RULE", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "before you tap buy", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 120, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "POCKET RULE", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "before you tap buy", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 120, noTrailingSpace: true },
          ],
          exitFrameOffset: 192,
        },
      },
      {
        startFrameOffset: 200,
        lines: {
          spans1: [
            { text: "Cover up", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 200, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "THE RED TAG",
              font: "monument",
              size: 70,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 245,
              sceneFrameOffset: 245,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 247,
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

  // SCENE 08: Wait 1 Full Day & Ask Full Cash? (f2767 - f3033, 266f, Light Studio)
  {
    id: 8,
    slug: "s08_wait_full_day",
    startFrame: 2767,
    durationFrames: 266,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 154, type: "punch_in", intensity: 0.88, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "WAIT 1 DAY", font: "monument", size: 70, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Ask yourself...", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 70, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "WAIT 1 DAY", font: "monument", size: 70, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Ask yourself...", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 70, noTrailingSpace: true },
          ],
          exitFrameOffset: 105,
        },
      },
      {
        startFrameOffset: 112,
        lines: {
          spans1: [
            { text: "Would I pay", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 112, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "FULL CASH?",
              font: "monument",
              size: 72,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 152,
              sceneFrameOffset: 152,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 154,
                intensity: 0.9,
                impactColor: COLORS.lightMint,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 09: Put It Back on the Shelf (f3033 - f3312, 279f, Dark Void)
  {
    id: 9,
    slug: "s09_back_on_shelf",
    startFrame: 3033,
    durationFrames: 279,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 128, type: "punch_in", intensity: 0.9, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "ANSWER IS NO?", font: "monument", size: 64, color: COLORS.darkResolutionCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "PUT IT BACK.",
          font: "monument",
          size: 74,
          color: "#080808",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#080808",
          highlightFrameOffset: 125,
          sceneFrameOffset: 95,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 128,
            intensity: 0.94,
            direction: "down",
            emitParticles: true,
            impactColor: COLORS.darkMonitorGlow,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },
];
