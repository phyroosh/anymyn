import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  fps: 60,
  width: 1080,
  height: 1920,
  totalFrames: 4332, // 72.20s @ 60 FPS (70.48s Whisper VO + 1.72s resolving tail)
  audioSrc: "audio/lifethings-part-7/master_audio.mp3",
} as const;

export const LIFETHINGS_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#BFD7ED",
  accentVignette:
    "radial-gradient(closest-side, rgba(16,42,74,0.0) 45%, rgba(6,16,32,0.5) 100%)",
};

export const SCENES: SceneMeta[] = [
  // SCENE 01: Lumpy Paper Frog 5x Hook (f0000 - f0408, 408f, Dark Void)
  {
    id: 1,
    slug: "s01_lumpy_frog_hook",
    startFrame: 0,
    durationFrames: 408,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 245, type: "punch_in", intensity: 0.90, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "LUMPY FROG", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Folded yourself", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 140, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "LUMPY FROG", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Folded yourself", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 140, noTrailingSpace: true },
          ],
          exitFrameOffset: 194,
        },
      },
      {
        startFrameOffset: 202,
        lines: {
          spans1: [
            {
              text: "5× MORE",
              font: "monument",
              size: 72,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 243,
              sceneFrameOffset: 202,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 245,
                intensity: 0.94,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMint,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "than a store toy?", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 300, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 02: Origami Frog Dare (f0408 - f0833, 425f, Light Studio)
  {
    id: 2,
    slug: "s02_lumpy_paper_frog",
    startFrame: 408,
    durationFrames: 425,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 384, type: "impact_jolt", intensity: 0.85, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "2 GROUPS", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Folded paper frogs", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 176, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "2 GROUPS", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Folded paper frogs", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 176, noTrailingSpace: true },
          ],
          exitFrameOffset: 298,
        },
      },
      {
        startFrameOffset: 307,
        lines: {
          spans1: [
            { text: "Every frog", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 307, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "PRETTY LUMPY",
              font: "monument",
              size: 60,
              color: "#FFFFFF",
              highlightBoxColor: "#1E4E79",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 382,
              sceneFrameOffset: 372,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 384,
                intensity: 0.90,
                direction: "down",
                emitParticles: true,
                impactColor: "#1E4E79",
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 03: Five Cents vs Five Times More (f0833 - f1657, 824f, Accent Cobalt)
  {
    id: 3,
    slug: "s03_five_cents_vs_five_x",
    startFrame: 833,
    durationFrames: 824,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 266, type: "shake", intensity: 0.82, durationFrames: 12 },
      { frameOffset: 620, type: "punch_in", intensity: 0.94, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "OUTSIDE JUDGES", font: "monument", size: 64, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "ONLY $0.05",
          font: "monument",
          size: 70,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 240,
          sceneFrameOffset: 240,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 266,
            intensity: 0.90,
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
            { text: "OUTSIDE JUDGES", font: "monument", size: 64, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "ONLY $0.05",
              font: "monument",
              size: 70,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 240,
              sceneFrameOffset: 240,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 266,
                intensity: 0.90,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkCrimson,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 325,
        },
      },
      {
        startFrameOffset: 332,
        lines: {
          spans1: [
            { text: "What did the", font: "authority", size: 48, color: COLORS.accentSecondary, sceneFrameOffset: 332, noTrailingSpace: true },
          ],
          spans2: [
            { text: "BUILDERS SAY?", font: "monument", size: 68, color: "#FFFFFF", sceneFrameOffset: 398, noTrailingSpace: true },
          ],
          exitFrameOffset: 568,
        },
      },
      {
        startFrameOffset: 578,
        lines: {
          spans1: [
            {
              text: "5× MORE!",
              font: "monument",
              size: 74,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 618,
              sceneFrameOffset: 578,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 620,
                intensity: 0.95,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMint,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "Like a pro toy!", font: "authority", size: 50, color: COLORS.darkMonitorGlow, sceneFrameOffset: 728, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 04: Brain Loves What You Build (f1657 - f2171, 514f, Dark Void)
  {
    id: 4,
    slug: "s04_brain_loves_effort",
    startFrame: 1657,
    durationFrames: 514,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 390, type: "impact_jolt", intensity: 0.88, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "BRAIN SECRET", font: "monument", size: 66, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Work hard building", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 190, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "BRAIN SECRET", font: "monument", size: 66, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Work hard building", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 190, noTrailingSpace: true },
          ],
          exitFrameOffset: 308,
        },
      },
      {
        startFrameOffset: 318,
        lines: {
          spans1: [
            { text: "Falls in love", font: "authority", size: 52, color: COLORS.darkMint, sceneFrameOffset: 318, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "EVEN CROOKED!",
              font: "monument",
              size: 66,
              color: "#FFFFFF",
              highlightBoxColor: "#1E4E79",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 476,
              sceneFrameOffset: 440,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 478,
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

  // SCENE 05: Wobbly Block Castle + Gold Star (f2171 - f2762, 591f, Light Studio)
  {
    id: 5,
    slug: "s05_wobbly_block_castle",
    startFrame: 2171,
    durationFrames: 591,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 516, type: "punch_in", intensity: 0.92, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "BLOCK CASTLE", font: "monument", size: 68, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "With your own hands", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 180, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "BLOCK CASTLE", font: "monument", size: 68, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "With your own hands", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 180, noTrailingSpace: true },
          ],
          exitFrameOffset: 274,
        },
      },
      {
        startFrameOffset: 284,
        lines: {
          spans1: [
            { text: "Brain slaps on a", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 284, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "GOLD STAR",
              font: "monument",
              size: 66,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 514,
              sceneFrameOffset: 495,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 516,
                intensity: 0.94,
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

  // SCENE 06: Superpower in Real Life (f2762 - f2939, 177f, Accent Cobalt)
  {
    id: 6,
    slug: "s06_superpower_pivot",
    startFrame: 2762,
    durationFrames: 177,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 75, type: "impact_jolt", intensity: 0.88, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "USE THIS", font: "monument", size: 64, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "SUPERPOWER",
          font: "monument",
          size: 72,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkMint,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 73,
          sceneFrameOffset: 48,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 75,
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

  // SCENE 07: Build One Tiny Piece Yourself (f2939 - f3536, 597f, Dark Void)
  {
    id: 7,
    slug: "s07_build_one_piece_habit",
    startFrame: 2939,
    durationFrames: 597,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 385, type: "impact_jolt", intensity: 0.70, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "HABIT #1:", font: "monument", size: 66, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Cooking or studying", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 95, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "HABIT #1:", font: "monument", size: 66, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Cooking or studying", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 95, noTrailingSpace: true },
          ],
          exitFrameOffset: 248,
        },
      },
      {
        startFrameOffset: 258,
        lines: {
          spans1: [
            { text: "Don't buy ready-made", font: "authority", size: 46, color: COLORS.darkSecondary, sceneFrameOffset: 258, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "BUILD 1 PIECE",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 383,
              sceneFrameOffset: 343,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 385,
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

  // SCENE 08: Watch Out For The Blind Spot Trap (f3536 - f3905, 369f, Light Studio)
  {
    id: 8,
    slug: "s08_effort_trap_warning",
    startFrame: 3536,
    durationFrames: 369,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 102, type: "shake", intensity: 0.86, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "WATCH OUT:", font: "monument", size: 66, color: COLORS.lightCrimson, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Effort ≠ great", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 155, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "WATCH OUT:", font: "monument", size: 66, color: COLORS.lightCrimson, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "The hidden trap!", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 70, noTrailingSpace: true },
          ],
          exitFrameOffset: 148,
        },
      },
      {
        startFrameOffset: 156,
        lines: {
          spans1: [
            { text: "Hard work alone", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 156, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "NOT ALWAYS GREAT",
              font: "monument",
              size: 62,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 298,
              sceneFrameOffset: 268,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 300,
                intensity: 0.92,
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

  // SCENE 09: Pocket Rule Resolution (f3905 - f4332, 427f, Dark Void)
  {
    id: 9,
    slug: "s09_lumpy_frog_pocket_rule",
    startFrame: 3905,
    durationFrames: 427,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 175, type: "punch_in", intensity: 0.90, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "BUILD A LITTLE", font: "monument", size: 64, color: COLORS.darkResolutionCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "To love good habits", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 65, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "BUILD A LITTLE", font: "monument", size: 64, color: COLORS.darkResolutionCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "To love good habits", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 65, noTrailingSpace: true },
          ],
          exitFrameOffset: 145,
        },
      },
      {
        startFrameOffset: 152,
        lines: {
          spans1: [
            { text: "Ask a friend before", font: "authority", size: 48, color: COLORS.darkMonitorGlow, sceneFrameOffset: 152, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "YOUR LUMPY FROG",
              font: "monument",
              size: 66,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 276,
              sceneFrameOffset: 276,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 278,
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
