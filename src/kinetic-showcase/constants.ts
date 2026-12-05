import { COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 60,
  totalFrames: 1110, // 18.50s @ 60 FPS (16.60s Whisper speech + 1.90s hold & resolving fade)
  audioSrc: "audio/kinetic-showcase/master_audio.mp3",
} as const;

export const SCENES_DATA: SceneMeta[] = [
  // SCENE 01: Thermal Tension & Glass Shatter into Next Word (f0000 - f0236, 236f, Dark Void)
  // "When tension heats up, it shatters right through the silence."
  {
    id: 1,
    slug: "tension-shatter-hook",
    startFrame: 0,
    durationFrames: 236,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 108, // Exact shatter climax on "shatters"
        type: "shake",
        intensity: 1.25,
        durationFrames: 16,
      },
    ],
    lines: {
      exitFrameOffset: 76,
      spans1: [
        {
          text: "WHEN",
          font: "monument",
          size: 74,
          color: COLORS.darkText,
          tracking: "0.14em",
          sceneFrameOffset: 0,
        },
        {
          text: "tension",
          font: "authority",
          size: 92,
          color: COLORS.darkText,
          tracking: "-0.03em",
          sceneFrameOffset: 7,
          kinetic: "tremble",
          kineticConfig: {
            triggerFrameOffset: 10,
            wordEndFrameOffset: 54,
            impactColor: COLORS.darkCrimson,
            intensity: 0.9,
          },
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "heats up",
          font: "prestige",
          size: 104,
          color: COLORS.darkText,
          tracking: "-0.01em",
          sceneFrameOffset: 32,
          kinetic: "heat_up",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 32,
            buildupFrames: 22,
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
            intensity: 1.1,
          },
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 82,
        lines: {
          spans1: [
            {
              text: "it",
              font: "human",
              size: 68,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 88,
            },
            {
              text: "shatters",
              font: "prestige",
              size: 102,
              color: COLORS.darkText,
              tracking: "-0.01em",
              sceneFrameOffset: 92,
              kinetic: "shatter",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 108,
                buildupFrames: 16,
                direction: "right",
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
                transferImpactToNext: true,
                intensity: 1.15,
              },
            },
            {
              text: "through",
              font: "authority",
              size: 86,
              color: COLORS.darkText,
              tracking: "-0.03em",
              sceneFrameOffset: 96,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "silence.",
              font: "monument",
              size: 82,
              color: COLORS.darkSecondary,
              tracking: "0.18em",
              sceneFrameOffset: 192,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 02: Bilateral Word Collision & Heavy Slam (f0236 - f0474, 238f, Light Studio)
  // "Two ideas collide, and the punchline slams home."
  {
    id: 2,
    slug: "collide-and-slam",
    startFrame: 236,
    durationFrames: 238,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 48, // g284: "ideas" <-> "collide" collision
        type: "impact_jolt",
        intensity: 1.15,
        durationFrames: 14,
        direction: "right",
      },
      {
        frameOffset: 148, // g384: "slams" landing
        type: "impact_jolt",
        intensity: 1.3,
        durationFrames: 16,
        direction: "down",
      },
    ],
    lines: {
      exitFrameOffset: 94,
      spans1: [
        {
          text: "TWO",
          font: "monument",
          size: 62,
          color: COLORS.lightSecondary,
          tracking: "0.20em",
          sceneFrameOffset: 10,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "ideas",
          font: "authority",
          size: 92,
          color: COLORS.lightText,
          tracking: "-0.03em",
          sceneFrameOffset: 22,
          kinetic: "collide",
          kineticConfig: {
            triggerFrameOffset: 48,
            direction: "right",
            impactColor: COLORS.lightCrimson,
            emitParticles: false,
            intensity: 1.0,
          },
        },
        {
          text: "collide",
          font: "prestige",
          size: 98,
          color: COLORS.lightCrimson,
          tracking: "-0.01em",
          sceneFrameOffset: 41,
          kinetic: "collide",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 48,
            direction: "left",
            impactColor: COLORS.lightCrimson,
            emitParticles: true,
            intensity: 1.1,
          },
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 100,
        lines: {
          spans1: [
            {
              text: "punchline",
              font: "authority",
              size: 74,
              color: COLORS.lightSecondary,
              tracking: "-0.03em",
              sceneFrameOffset: 108,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "SLAMS",
              font: "monument",
              size: 122,
              color: COLORS.lightText,
              tracking: "0.08em",
              sceneFrameOffset: 148,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 148,
                impactColor: COLORS.lightCrimson,
                emitParticles: true,
                transferImpactToNext: true,
                intensity: 1.2,
              },
            },
            {
              text: "home.",
              font: "prestige",
              size: 96,
              color: COLORS.lightText,
              tracking: "-0.01em",
              sceneFrameOffset: 148,
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 192,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 03: Elastic Stretch, Mask Morph & 3D Perspective Hinge (f0474 - f0740, 266f, Deep Emerald)
  // "Hold the rhythm, let the shape shift, and flip the frame."
  {
    id: 3,
    slug: "stretch-morph-hinge",
    startFrame: 474,
    durationFrames: 266,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      {
        frameOffset: 192, // g666: "flip" 3D hinge
        type: "tilt_kick",
        intensity: 1.05,
        durationFrames: 16,
        direction: "right",
      },
    ],
    lines: {
      exitFrameOffset: 82,
      spans1: [
        {
          text: "HOLD",
          font: "monument",
          size: 112,
          color: COLORS.accentText,
          tracking: "0.06em",
          sceneFrameOffset: 0,
          kinetic: "stretch",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 24,
            wordEndFrameOffset: 54,
            intensity: 1.2,
          },
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "the",
          font: "human",
          size: 74,
          color: COLORS.accentSecondary,
          sceneFrameOffset: 40,
        },
        {
          text: "rhythm.",
          font: "authority",
          size: 86,
          color: COLORS.accentText,
          tracking: "-0.03em",
          sceneFrameOffset: 49,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 88,
        lines: {
          exitFrameOffset: 174,
          spans1: [
            {
              text: "shape",
              font: "authority",
              size: 82,
              color: COLORS.accentSecondary,
              tracking: "-0.02em",
              sceneFrameOffset: 118,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "shift.",
              font: "prestige",
              size: 122,
              color: "#FFFFFF",
              tracking: "-0.01em",
              sceneFrameOffset: 136,
              kinetic: "morph",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 136,
                intensity: 1.15,
              },
              underlineColor: "#38E1E5",
              underlineFrameOffset: 142,
              noTrailingSpace: true,
            },
          ],
        },
      },
      {
        startFrameOffset: 180,
        lines: {
          spans1: [
            {
              text: "FLIP",
              font: "monument",
              size: 118,
              color: "#FFFFFF",
              tracking: "0.10em",
              sceneFrameOffset: 192,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 192,
                direction: "up",
                intensity: 1.1,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "the",
              font: "human",
              size: 74,
              color: COLORS.accentSecondary,
              sceneFrameOffset: 212,
            },
            {
              text: "frame.",
              font: "authority",
              size: 88,
              color: COLORS.accentText,
              tracking: "-0.03em",
              sceneFrameOffset: 226,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 04: Mechanical Strike, Glyph Scatter & Punch-In Resolution (f0740 - f1110, 370f, Dark Void)
  // "Every beat strikes, scatters the noise, and lands with clarity."
  {
    id: 4,
    slug: "strike-scatter-clarity",
    startFrame: 740,
    durationFrames: 370,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 122, // "scatters" glyph explosion
        type: "whip_snap",
        intensity: 1.0,
        durationFrames: 14,
        direction: "right",
      },
      {
        frameOffset: 230, // g970: "clarity." resolution punch-in
        type: "punch_in",
        intensity: 1.15,
        durationFrames: 22,
      },
    ],
    lines: {
      exitFrameOffset: 82,
      spans1: [
        {
          text: "EVERY",
          font: "monument",
          size: 78,
          color: COLORS.darkText,
          tracking: "0.14em",
          sceneFrameOffset: 0,
        },
        {
          text: "beat",
          font: "authority",
          size: 88,
          color: COLORS.darkText,
          tracking: "-0.03em",
          sceneFrameOffset: 31,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "STRIKES.",
          font: "monument",
          size: 108,
          color: COLORS.darkCyan,
          tracking: "0.10em",
          sceneFrameOffset: 44,
          kinetic: "type_strike",
          emphasisTier: "peak",
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 88,
        lines: {
          exitFrameOffset: 166,
          spans1: [
            {
              text: "scatters",
              font: "prestige",
              size: 108,
              color: COLORS.darkText,
              tracking: "-0.01em",
              sceneFrameOffset: 97,
              kinetic: "scatter",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 122,
                direction: "up",
                intensity: 1.15,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "the",
              font: "human",
              size: 70,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 130,
            },
            {
              text: "noise",
              font: "authority",
              size: 88,
              color: COLORS.darkCrimson,
              tracking: "-0.03em",
              sceneFrameOffset: 136,
              strikethroughColor: COLORS.darkCrimson,
              strikethroughFrameOffset: 142,
              noTrailingSpace: true,
            },
          ],
        },
      },
      {
        startFrameOffset: 172,
        lines: {
          spans1: [
            {
              text: "lands",
              font: "authority",
              size: 76,
              color: COLORS.darkSecondary,
              tracking: "-0.02em",
              sceneFrameOffset: 183,
            },
            {
              text: "with",
              font: "human",
              size: 74,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 208,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "CLARITY.",
              font: "monument",
              size: 124,
              color: COLORS.darkResolutionCyan,
              tracking: "0.14em",
              sceneFrameOffset: 230,
              highlightBoxColor: COLORS.darkCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 232,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },
];
