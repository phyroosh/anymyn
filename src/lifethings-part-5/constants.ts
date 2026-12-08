import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  fps: 60,
  width: 1080,
  height: 1920,
  totalFrames: 4260, // 71.00s @ 60 FPS (69.32s Whisper VO + 1.68s resolving tail)
  audioSrc: "audio/lifethings-part-5/master_audio.mp3",
} as const;

export const LIFETHINGS_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#BFD7ED",
  accentVignette:
    "radial-gradient(closest-side, rgba(16,42,74,0.0) 45%, rgba(6,16,32,0.5) 100%)",
};

export const SCENES: SceneMeta[] = [
  // SCENE 01: 10 Compliments vs 1 Grumpy Comment Hook (f0000 - f0552, 552f, Dark Void)
  // "If someone gives you 10 awesome compliments today, then one person makes one tiny grumpy comment. Guess which one stays inside your head all night?"
  {
    id: 1,
    slug: "s01_ten_vs_one_hook",
    startFrame: 0,
    durationFrames: 552,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 304, type: "punch_in", intensity: 0.88, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "10 WINS", font: "monument", size: 76, color: "#FFFFFF", sceneFrameOffset: 0 },
        { text: "today.", font: "authority", size: 52, color: COLORS.darkMint, sceneFrameOffset: 105, noTrailingSpace: true },
      ],
      spans2: [
        { text: "1 GRUMPY", font: "monument", size: 64, color: COLORS.darkCrimson, sceneFrameOffset: 265 },
        { text: "comment.", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 340, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "10 WINS", font: "monument", size: 76, color: "#FFFFFF", sceneFrameOffset: 0 },
            { text: "today.", font: "authority", size: 52, color: COLORS.darkMint, sceneFrameOffset: 105, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "1 GRUMPY",
              font: "monument",
              size: 64,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 302,
              sceneFrameOffset: 302,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 304,
                intensity: 0.94,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkCrimson,
              },
            },
            { text: "comment.", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 342, noTrailingSpace: true },
          ],
          exitFrameOffset: 385,
        },
      },
      {
        startFrameOffset: 395,
        lines: {
          spans1: [
            { text: "Which one stays", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 404, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "ALL NIGHT?",
              font: "monument",
              size: 66,
              color: COLORS.darkCrimson,
              sceneFrameOffset: 497,
              kinetic: "stretch",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 499,
                wordEndFrameOffset: 533,
                intensity: 0.82,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 02: Yep, That Grumpy One Stays (f0552 - f1156, 604f, Light Studio)
  // "Yep, that grumpy one. Why is your brain tossing out 10 wins just to hug one tiny sting? Here's the sneaky trick hiding inside your skull."
  {
    id: 2,
    slug: "s02_grumpy_one_stays",
    startFrame: 552,
    durationFrames: 604,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 368, type: "impact_jolt", intensity: 0.88, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "YEP —", font: "monument", size: 68, color: COLORS.lightCrimson, sceneFrameOffset: 0 },
        { text: "grumpy one.", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 60, noTrailingSpace: true },
      ],
      spans2: [],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "YEP —", font: "monument", size: 68, color: COLORS.lightCrimson, sceneFrameOffset: 0 },
            { text: "grumpy one.", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 60, noTrailingSpace: true },
          ],
          spans2: [],
          exitFrameOffset: 120,
        },
      },
      {
        startFrameOffset: 130,
        lines: {
          spans1: [
            { text: "Tosses", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 184 },
            { text: "10 wins", font: "monument", size: 58, color: COLORS.lightMint, sceneFrameOffset: 227, noTrailingSpace: true },
          ],
          spans2: [
            { text: "hugs", font: "human", size: 54, color: COLORS.lightText, sceneFrameOffset: 298 },
            {
              text: "1 TINY STING?",
              font: "monument",
              size: 62,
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
          exitFrameOffset: 415,
        },
      },
      {
        startFrameOffset: 425,
        lines: {
          spans1: [
            { text: "Sneaky trick", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 462, noTrailingSpace: true },
          ],
          spans2: [
            { text: "INSIDE YOUR SKULL.", font: "monument", size: 58, color: "#1E4E79", sceneFrameOffset: 528, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 03: Two Traps — Slippery Ice Slide (f1156 - f1656, 500f, Accent Navy)
  // "Picture your brain holding two totally different traps. Good news lands on a slippery ice slide. Woosh, it's gone."
  {
    id: 3,
    slug: "s03_two_traps_ice_slide",
    startFrame: 1156,
    durationFrames: 500,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 415, type: "whip_snap", intensity: 0.88, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "TWO", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0 },
        { text: "brain traps.", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 93, noTrailingSpace: true },
      ],
      spans2: [],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "TWO", font: "monument", size: 68, color: COLORS.darkCyan, sceneFrameOffset: 0 },
            { text: "brain traps.", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 93, noTrailingSpace: true },
          ],
          spans2: [],
          exitFrameOffset: 225,
        },
      },
      {
        startFrameOffset: 235,
        lines: {
          spans1: [
            { text: "Good news =", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 242, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "ICE SLIDE",
              font: "monument",
              size: 62,
              color: "#080808",
              highlightBoxColor: COLORS.darkCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 334,
              sceneFrameOffset: 334,
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 336,
                wordEndFrameOffset: 380,
                intensity: 0.78,
              },
            },
            {
              text: "WHOOSH!",
              font: "monument",
              size: 60,
              color: COLORS.darkMonitorGlow,
              sceneFrameOffset: 413,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 415,
                intensity: 0.92,
                direction: "right",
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

  // SCENE 04: Sticky Purple Bubblegum on Your Shoe (f1656 - f1976, 320f, Dark Void)
  // "Bad news lands like sticky purple bubblegum on your shoe. You can't shake it off."
  {
    id: 4,
    slug: "s04_sticky_bubblegum_shoe",
    startFrame: 1656,
    durationFrames: 320,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 150, type: "impact_jolt", intensity: 0.92, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "Bad news =", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "BUBBLEGUM", font: "monument", size: 68, color: "#C084FC", sceneFrameOffset: 148, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Bad news =", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "BUBBLEGUM",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: "#9333EA",
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 148,
              sceneFrameOffset: 148,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 150,
                intensity: 0.95,
                direction: "down",
                emitParticles: true,
                impactColor: "#C084FC",
              },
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
            { text: "CAN'T", font: "monument", size: 64, color: COLORS.darkCrimson, sceneFrameOffset: 248 },
            { text: "shake it off.", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 269, noTrailingSpace: true },
          ],
          spans2: [],
        },
      },
    ],
  },

  // SCENE 05: Flower vs Hidden Snake Survival Reason (f1976 - f2472, 496f, Light Studio)
  // "Why? Your brain built this trick to save your life. Missing a pretty flower is fine. Missing a hidden snake isn't."
  {
    id: 5,
    slug: "s05_flower_vs_snake",
    startFrame: 1976,
    durationFrames: 496,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      { frameOffset: 411, type: "punch_in", intensity: 0.9, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "WHY?", font: "monument", size: 68, color: "#1E4E79", sceneFrameOffset: 0 },
        { text: "Built to", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 105, noTrailingSpace: true },
      ],
      spans2: [
        { text: "SAVE YOUR LIFE.", font: "monument", size: 58, color: COLORS.lightMint, sceneFrameOffset: 158, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "WHY?", font: "monument", size: 68, color: "#1E4E79", sceneFrameOffset: 0 },
            { text: "Built to", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 105, noTrailingSpace: true },
          ],
          spans2: [
            { text: "SAVE YOUR LIFE.", font: "monument", size: 58, color: COLORS.lightMint, sceneFrameOffset: 158, noTrailingSpace: true },
          ],
          exitFrameOffset: 240,
        },
      },
      {
        startFrameOffset: 250,
        lines: {
          spans1: [
            { text: "Miss flower = fine.", font: "authority", size: 48, color: COLORS.lightMint, sceneFrameOffset: 260, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "MISS SNAKE = BAD!",
              font: "monument",
              size: 60,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 409,
              sceneFrameOffset: 409,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 411,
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

  // SCENE 06: Survival Guard Grabs Bad Like Glue (f2472 - f2846, 374f, Accent Navy)
  // "So your survival guard grabs bad stuff like glue while nice wins slide right past."
  {
    id: 6,
    slug: "s06_survival_guard_glue",
    startFrame: 2472,
    durationFrames: 374,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 191, type: "impact_jolt", intensity: 0.9, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "Survival", font: "authority", size: 52, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
        { text: "guard:", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 76, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "BAD = GLUE",
          font: "monument",
          size: 68,
          color: "#080808",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#080808",
          highlightFrameOffset: 189,
          sceneFrameOffset: 189,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 191,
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

  // SCENE 07: The 5-to-1 Balance Scale (f2846 - f3342, 496f, Dark Void)
  // "Turns out it takes five good moments just to balance out one bad moment. So how do you make the good stuff actually stick?"
  {
    id: 7,
    slug: "s07_five_to_one_scale",
    startFrame: 2846,
    durationFrames: 496,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 68, type: "punch_in", intensity: 0.9, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "Takes", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 0 },
        { text: "5 GOOD", font: "monument", size: 68, color: COLORS.darkMint, sceneFrameOffset: 66, noTrailingSpace: true },
      ],
      spans2: [
        { text: "to balance", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 175 },
        { text: "1 BAD.", font: "monument", size: 62, color: COLORS.darkCrimson, sceneFrameOffset: 235, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Takes", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 0 },
            {
              text: "5 GOOD",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 66,
              sceneFrameOffset: 66,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 68,
                intensity: 0.94,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMint,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "to balance", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 175 },
            { text: "1 BAD.", font: "monument", size: 62, color: COLORS.darkCrimson, sceneFrameOffset: 235, noTrailingSpace: true },
          ],
          exitFrameOffset: 300,
        },
      },
      {
        startFrameOffset: 310,
        lines: {
          spans1: [
            { text: "How do wins", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 319, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "ACTUALLY STICK?",
              font: "monument",
              size: 60,
              color: COLORS.darkCyan,
              sceneFrameOffset: 427,
              kinetic: "stretch",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 429,
                wordEndFrameOffset: 472,
                intensity: 0.82,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 08: Hit Pause 10 Seconds Like a Photo (f3342 - f3855, 513f, Light Studio)
  // "Next time you get a great win, hit pause for 10 seconds. Don't rush past it. Smile and soak it in, like taking a photo."
  {
    id: 8,
    slug: "s08_ten_second_photo_pause",
    startFrame: 3342,
    durationFrames: 513,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      { frameOffset: 136, type: "punch_in", intensity: 0.9, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "Great win?", font: "authority", size: 54, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "PAUSE 10s", font: "monument", size: 68, color: COLORS.lightMint, sceneFrameOffset: 134, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Great win?", font: "authority", size: 54, color: COLORS.lightText, sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "PAUSE 10s",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 134,
              sceneFrameOffset: 134,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 136,
                intensity: 0.94,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.lightMint,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 235,
        },
      },
      {
        startFrameOffset: 245,
        lines: {
          spans1: [
            { text: "Soak it in", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 335, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "LIKE A PHOTO.",
              font: "monument",
              size: 62,
              color: "#1E4E79",
              sceneFrameOffset: 442,
              kinetic: "stretch",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 444,
                wordEndFrameOffset: 491,
                intensity: 0.84,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 09: Hit Save Resolution (f3855 - f4260, 405f, Dark Void)
  // "That gives your brain just enough time to hit save. So good wins finally stick too."
  {
    id: 9,
    slug: "s09_hit_save_resolution",
    startFrame: 3855,
    durationFrames: 405,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 125, type: "punch_in", intensity: 0.9, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "Brain", font: "authority", size: 56, color: "#FFFFFF", sceneFrameOffset: 0 },
        { text: "gets time", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 55, noTrailingSpace: true },
      ],
      spans2: [
        { text: "TO HIT SAVE.", font: "monument", size: 68, color: COLORS.darkResolutionCyan, sceneFrameOffset: 121, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Brain", font: "authority", size: 56, color: "#FFFFFF", sceneFrameOffset: 0 },
            { text: "gets time", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 55, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "TO HIT SAVE.",
              font: "monument",
              size: 68,
              color: COLORS.darkResolutionCyan,
              sceneFrameOffset: 121,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 123,
                intensity: 0.94,
                emitParticles: true,
                impactColor: COLORS.darkResolutionCyan,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 185,
        },
      },
      {
        startFrameOffset: 195,
        lines: {
          spans1: [
            { text: "Good wins", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 203, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "FINALLY STICK.",
              font: "monument",
              size: 64,
              color: "#080808",
              highlightBoxColor: COLORS.darkResolutionCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 266,
              sceneFrameOffset: 266,
              kinetic: "stretch",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 268,
                wordEndFrameOffset: 304,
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
