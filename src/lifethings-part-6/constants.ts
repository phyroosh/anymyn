import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  fps: 60,
  width: 1080,
  height: 1920,
  totalFrames: 3738, // 62.30s @ 60 FPS (60.60s Whisper VO + 1.70s resolving tail)
  audioSrc: "audio/lifethings-part-6/master_audio.mp3",
} as const;

export const LIFETHINGS_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#BFD7ED",
  accentVignette:
    "radial-gradient(closest-side, rgba(16,42,74,0.0) 45%, rgba(6,16,32,0.5) 100%)",
};

export const SCENES: SceneMeta[] = [
  // SCENE 01: Face-Down Phone Hook (f0000 - f0261, 261f, Dark Void)
  {
    id: 1,
    slug: "s01_face_down_hook",
    startFrame: 0,
    durationFrames: 261,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 232, type: "punch_in", intensity: 0.90, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "FACE-DOWN", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "on your desk?", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 86, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "FACE-DOWN", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "on your desk?", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 86, noTrailingSpace: true },
          ],
          exitFrameOffset: 156,
        },
      },
      {
        startFrameOffset: 164,
        lines: {
          spans1: [
            { text: "Leaving you", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 164, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "ALONE?",
              font: "monument",
              size: 72,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 228,
              sceneFrameOffset: 228,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 232,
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

  // SCENE 02: Nope - Two Groups Puzzle Dare (f0261 - f0667, 406f, Light Studio)
  {
    id: 2,
    slug: "s02_two_group_puzzle_dare",
    startFrame: 261,
    durationFrames: 406,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 16, type: "impact_jolt", intensity: 0.88, durationFrames: 14 },
      { frameOffset: 255, type: "punch_in", intensity: 0.85, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "NOPE —", font: "monument", size: 68, color: COLORS.lightCrimson, sceneFrameOffset: 0 },
        { text: "still stealing", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 65, noTrailingSpace: true },
      ],
      spans2: [
        { text: "YOUR SMARTS", font: "monument", size: 64, color: "#FFFFFF", highlightBoxColor: COLORS.lightCrimson, highlightTextColor: "#FFFFFF", highlightFrameOffset: 120, sceneFrameOffset: 120, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "NOPE —", font: "monument", size: 68, color: COLORS.lightCrimson, sceneFrameOffset: 0 },
            { text: "still stealing", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 65, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "YOUR SMARTS",
              font: "monument",
              size: 64,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 120,
              sceneFrameOffset: 120,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 128,
                intensity: 0.92,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightCrimson,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 192,
        },
      },
      {
        startFrameOffset: 200,
        lines: {
          spans1: [
            { text: "2 GROUPS", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 200, noTrailingSpace: true },
          ],
          spans2: [
            { text: "tricky brain", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 305 },
            { text: "PUZZLES.", font: "monument", size: 62, color: COLORS.lightText, sceneFrameOffset: 365, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 03: Desk vs Other Room Setup (f0667 - f1073, 406f, Accent Navy)
  {
    id: 3,
    slug: "s03_desk_vs_other_room",
    startFrame: 667,
    durationFrames: 406,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 355, type: "punch_in", intensity: 0.88, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "GROUP 1:", font: "monument", size: 64, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Silent phone", font: "authority", size: 48, color: "#FFFFFF", sceneFrameOffset: 76 },
        { text: "ON DESK", font: "monument", size: 60, color: "#FFFFFF", highlightBoxColor: COLORS.darkCrimson, highlightTextColor: "#FFFFFF", highlightFrameOffset: 195, sceneFrameOffset: 195, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "GROUP 1:", font: "monument", size: 64, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Silent phone", font: "authority", size: 48, color: "#FFFFFF", sceneFrameOffset: 76 },
            { text: "ON DESK", font: "monument", size: 60, color: "#FFFFFF", highlightBoxColor: COLORS.darkCrimson, highlightTextColor: "#FFFFFF", highlightFrameOffset: 195, sceneFrameOffset: 195, noTrailingSpace: true },
          ],
          exitFrameOffset: 236,
        },
      },
      {
        startFrameOffset: 244,
        lines: {
          spans1: [
            { text: "GROUP 2:", font: "monument", size: 64, color: COLORS.accentSecondary, sceneFrameOffset: 244, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "OTHER ROOM",
              font: "monument",
              size: 66,
              color: "#08243E",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#08243E",
              highlightFrameOffset: 353,
              sceneFrameOffset: 353,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 355,
                intensity: 0.90,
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

  // SCENE 04: No-Phone Room Crushed Them (f1073 - f1404, 331f, Dark Void)
  {
    id: 4,
    slug: "s04_no_phone_crushed_them",
    startFrame: 1073,
    durationFrames: 331,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 255, type: "punch_in", intensity: 0.94, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        { text: "SAME PEOPLE", font: "monument", size: 64, color: "#FFFFFF", sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Same puzzles.", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 88, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "SAME PEOPLE", font: "monument", size: 64, color: "#FFFFFF", sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Same puzzles.", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 88, noTrailingSpace: true },
          ],
          exitFrameOffset: 152,
        },
      },
      {
        startFrameOffset: 160,
        lines: {
          spans1: [
            { text: "No-phone room", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 160, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "CRUSHED THEM!",
              font: "monument",
              size: 66,
              color: "#080808",
              highlightBoxColor: COLORS.darkCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 253,
              sceneFrameOffset: 253,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 255,
                intensity: 0.95,
                direction: "down",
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

  // SCENE 05: Why a Quiet Brick Slows Your Brain (f1404 - f1654, 250f, Light Studio)
  {
    id: 5,
    slug: "s05_quiet_brick_drain",
    startFrame: 1404,
    durationFrames: 250,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 136, type: "impact_jolt", intensity: 0.84, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "WHY DOES A", font: "monument", size: 62, color: COLORS.lightSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "QUIET BRICK", font: "monument", size: 68, color: COLORS.lightText, sceneFrameOffset: 110, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "WHY DOES A", font: "monument", size: 62, color: COLORS.lightSecondary, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "QUIET BRICK",
              font: "monument",
              size: 68,
              color: COLORS.lightText,
              sceneFrameOffset: 110,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 136,
                intensity: 0.85,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 150,
        },
      },
      {
        startFrameOffset: 156,
        lines: {
          spans1: [
            { text: "slow your", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 156, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "BRAIN DOWN?",
              font: "monument",
              size: 68,
              color: COLORS.lightCrimson,
              sceneFrameOffset: 198,
              kinetic: "tremble",
              emphasisTier: "anchor",
              kineticConfig: {
                triggerFrameOffset: 202,
                intensity: 0.82,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 06: Block Tower & Puppy Under Chair (f1654 - f2356, 702f, Accent Navy)
  {
    id: 6,
    slug: "s06_puppy_under_chair",
    startFrame: 1654,
    durationFrames: 702,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 224, type: "punch_in", intensity: 0.86, durationFrames: 14 },
      { frameOffset: 570, type: "tilt_kick", intensity: 0.85, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "BLOCK TOWER", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "build it tall.", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 84, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "BLOCK TOWER", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "build it tall.", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 84, noTrailingSpace: true },
          ],
          exitFrameOffset: 176,
        },
      },
      {
        startFrameOffset: 184,
        lines: {
          spans1: [
            { text: "PUPPY UNDER", font: "monument", size: 64, color: "#FFFFFF", sceneFrameOffset: 184, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "YOUR CHAIR",
              font: "monument",
              size: 66,
              color: "#08243E",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#08243E",
              highlightFrameOffset: 298,
              sceneFrameOffset: 298,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 300,
                intensity: 0.90,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMonitorGlow,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 400,
        },
      },
      {
        startFrameOffset: 410,
        lines: {
          spans1: [
            { text: "Never barks —", font: "authority", size: 48, color: COLORS.accentSecondary, sceneFrameOffset: 410, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "HALF YOUR BRAIN",
              font: "monument",
              size: 62,
              color: COLORS.darkMonitorGlow,
              sceneFrameOffset: 568,
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 570,
                wordEndFrameOffset: 616,
                intensity: 0.80,
              },
            },
            { text: "peeks!", font: "authority", size: 48, color: "#FFFFFF", sceneFrameOffset: 631, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 07: Mystery Box & Guarding For A Text (f2356 - f2984, 628f, Dark Void)
  {
    id: 7,
    slug: "s07_mystery_box_guard",
    startFrame: 2356,
    durationFrames: 628,
    luminance: "dark",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 254, type: "punch_in", intensity: 0.86, durationFrames: 14 },
      { frameOffset: 535, type: "shake", intensity: 0.88, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "FACE-DOWN", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Phone = Puppy", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 68, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "FACE-DOWN", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Phone = Puppy", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 68, noTrailingSpace: true },
          ],
          exitFrameOffset: 185,
        },
      },
      {
        startFrameOffset: 195,
        lines: {
          spans1: [
            { text: "Or a shiny", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 195, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "MYSTERY BOX",
              font: "monument",
              size: 66,
              color: "#080808",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#080808",
              highlightFrameOffset: 252,
              sceneFrameOffset: 252,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 254,
                intensity: 0.90,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMonitorGlow,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 330,
        },
      },
      {
        startFrameOffset: 338,
        lines: {
          spans1: [
            { text: "BRAIN GUARDS", font: "monument", size: 62, color: COLORS.darkCyan, sceneFrameOffset: 338, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "COOL TEXT?",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 533,
              sceneFrameOffset: 533,
              kinetic: "shatter",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 535,
                intensity: 0.92,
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

  // SCENE 08: Upside Down Doesn't Save Focus (f2984 - f3219, 235f, Light Studio)
  {
    id: 8,
    slug: "s08_upside_down_fail",
    startFrame: 2984,
    durationFrames: 235,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 122, type: "impact_jolt", intensity: 0.90, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "FLIPPING IT", font: "monument", size: 66, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "UPSIDE DOWN", font: "monument", size: 64, color: COLORS.lightCrimson, sceneFrameOffset: 82, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "FLIPPING IT", font: "monument", size: 66, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "UPSIDE DOWN", font: "monument", size: 64, color: COLORS.lightCrimson, sceneFrameOffset: 82, noTrailingSpace: true },
          ],
          exitFrameOffset: 114,
        },
      },
      {
        startFrameOffset: 120,
        lines: {
          spans1: [
            {
              text: "DOESN'T SAVE",
              font: "monument",
              size: 64,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 120,
              sceneFrameOffset: 120,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 122,
                intensity: 0.92,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightCrimson,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "your focus!", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 172, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 09: Leave It In Another Room Resolution (f3219 - f3738, 519f, Dark Void)
  {
    id: 9,
    slug: "s09_other_room_resolution",
    startFrame: 3219,
    durationFrames: 519,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 388, type: "punch_in", intensity: 0.92, durationFrames: 18 },
    ],
    lines: {
      spans1: [
        { text: "CHEAT CODE", font: "monument", size: 68, color: COLORS.darkResolutionCyan, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "for big tests:", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 115, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "CHEAT CODE", font: "monument", size: 68, color: COLORS.darkResolutionCyan, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            { text: "for big tests:", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 115, noTrailingSpace: true },
          ],
          exitFrameOffset: 220,
        },
      },
      {
        startFrameOffset: 228,
        lines: {
          spans1: [
            { text: "Don't just flip", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 228, noTrailingSpace: true },
          ],
          spans2: [
            { text: "YOUR PHONE", font: "monument", size: 68, color: "#FFFFFF", sceneFrameOffset: 290, noTrailingSpace: true },
          ],
          exitFrameOffset: 342,
        },
      },
      {
        startFrameOffset: 350,
        lines: {
          spans1: [
            { text: "LEAVE IT IN", font: "monument", size: 62, color: COLORS.darkResolutionCyan, sceneFrameOffset: 350, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "ANOTHER ROOM!",
              font: "monument",
              size: 64,
              color: "#080808",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#080808",
              highlightFrameOffset: 385,
              sceneFrameOffset: 385,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 388,
                intensity: 0.94,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMonitorGlow,
              },
              noTrailingSpace: true,
            },
          ],
          spans3: [
            {
              text: "Educational purposes only · Not medical or psychological advice",
              font: "authority",
              size: 24,
              color: "#7A7A7A",
              sceneFrameOffset: 405,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },
];
