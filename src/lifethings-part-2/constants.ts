import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  fps: 60,
  width: 1080,
  height: 1920,
  totalFrames: 3840, // 64.00s @ 60 FPS (62.52s Whisper VO + 1.48s reverb & resolving fade)
  audioSrc: "audio/lifethings-part-2/master_audio.mp3",
} as const;

export const LIFETHINGS_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#BFD7ED",
  accentVignette:
    "radial-gradient(closest-side, rgba(16,42,74,0.0) 45%, rgba(6,16,32,0.5) 100%)",
};

export const SCENES: SceneMeta[] = [
  // SCENE 01: Coffee Stain Hook (f0000 - f0380, 380f, Dark Void)
  // "Ever walk into a room with a coffee stain on your shirt, feeling like every eye is locked onto your chest?"
  {
    id: 1,
    slug: "s01_coffee_stain_hook",
    startFrame: 0,
    durationFrames: 380,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 292, // "locked"
        type: "punch_in",
        intensity: 1.0,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Coffee", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 0 },
        {
          text: "stain",
          font: "prestige",
          size: 62,
          color: COLORS.darkCrimson,
          sceneFrameOffset: 111,
        },
        {
          text: "on your shirt.",
          font: "authority",
          size: 52,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 148,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        { text: "Every eye", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 228 },
        {
          text: "locked",
          font: "prestige",
          size: 64,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 290,
          sceneFrameOffset: 290,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 290,
            intensity: 0.95,
            direction: "down",
            emitParticles: true,
            impactColor: COLORS.darkCrimson,
          },
        },
        {
          text: "on you?",
          font: "human",
          size: 60,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 324,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 02: Half the Room vs Didn't Even Blink (f0380 - f0724, 344f, Light Studio)
  // "Your brain tells you half the room spotted it. In truth, most people didn't even blink."
  {
    id: 2,
    slug: "s02_didnt_blink",
    startFrame: 380,
    durationFrames: 344,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 254, // "most"
        type: "whip_snap",
        intensity: 0.85,
        durationFrames: 12,
        direction: "right",
      },
    ],
    lines: {
      spans1: [
        { text: "Brain says", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 0 },
        {
          text: "50%",
          font: "prestige",
          size: 64,
          color: COLORS.lightCrimson,
          sceneFrameOffset: 80,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        { text: "Most", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 252 },
        {
          text: "didn't even",
          font: "authority",
          size: 52,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 276,
        },
        {
          text: "blink.",
          font: "prestige",
          size: 66,
          color: COLORS.lightMint,
          sceneFrameOffset: 303,
          kinetic: "hinge_3d",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 305,
            intensity: 0.9,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 03: Cornell 2000 Experiment (f0724 - f1195, 471f, Accent Cobalt #1E4E79)
  // "In the year 2000, Cornell psychologists tested this. They made students walk into a room wearing an embarrassing, bright t-shirt."
  {
    id: 3,
    slug: "s03_cornell_experiment",
    startFrame: 724,
    durationFrames: 471,
    luminance: "accent",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    lines: {
      spans1: [
        { text: "Cornell", font: "authority", size: 56, color: "#FFFFFF", sceneFrameOffset: 0 },
        {
          text: "2000",
          font: "monument",
          size: 62,
          color: "#080808",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#080808",
          highlightFrameOffset: 44,
          sceneFrameOffset: 44,
        },
        {
          text: "study",
          font: "authority",
          size: 54,
          color: "#BFD7ED",
          sceneFrameOffset: 157,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        { text: "One", font: "authority", size: 50, color: "#BFD7ED", sceneFrameOffset: 232 },
        {
          text: "embarrassing",
          font: "human",
          size: 64,
          color: COLORS.darkMonitorGlow,
          sceneFrameOffset: 348,
          kinetic: "tremble",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 350,
            wordEndFrameOffset: 382,
            intensity: 0.85,
          },
        },
        {
          text: "t-shirt.",
          font: "authority",
          size: 56,
          color: "#FFFFFF",
          sceneFrameOffset: 411,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 04: Students Guessed 50% (f1195 - f1495, 300f, Dark Void)
  // "Afterward, the students guessed that 50% of the people in that room noticed the shirt."
  {
    id: 4,
    slug: "s04_fifty_percent_guess",
    startFrame: 1195,
    durationFrames: 300,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        { text: "Students", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 0 },
        {
          text: "guessed",
          font: "authority",
          size: 54,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 75,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "50%",
          font: "monument",
          size: 94,
          color: COLORS.darkCrimson,
          tracking: "0.04em",
          sceneFrameOffset: 112,
          kinetic: "stretch",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 114,
            wordEndFrameOffset: 161,
            intensity: 0.95,
          },
        },
        {
          text: "noticed it.",
          font: "authority",
          size: 54,
          color: "#FFFFFF",
          sceneFrameOffset: 226,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 05: Real Number 23% / 4 in 5 Missed It (f1495 - f1855, 360f, Light Studio)
  // "The real number? Only 23%. Almost 4 out of 5 people missed it completely."
  {
    id: 5,
    slug: "s05_twenty_three_reality",
    startFrame: 1495,
    durationFrames: 360,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 99, // "23%"
        type: "impact_jolt",
        intensity: 1.15,
        durationFrames: 15,
        direction: "down",
      },
    ],
    lines: {
      spans1: [
        {
          text: "Real number:",
          font: "authority",
          size: 50,
          color: COLORS.lightSecondary,
          sceneFrameOffset: 0,
        },
        {
          text: "23%",
          font: "prestige",
          size: 94,
          color: COLORS.lightMint,
          sceneFrameOffset: 97,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 99,
            intensity: 1.0,
            direction: "down",
            emitParticles: true,
            impactColor: COLORS.lightMint,
          },
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "4 in 5",
          font: "monument",
          size: 68,
          color: "#1E4E79",
          tracking: "0.04em",
          sceneFrameOffset: 207,
        },
        {
          text: "missed it.",
          font: "authority",
          size: 54,
          color: COLORS.lightText,
          sceneFrameOffset: 261,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 06: Why Off By More Than Double? (f1855 - f2042, 187f, Dark Void)
  // "Why are our guesses off by more than double?"
  {
    id: 6,
    slug: "s06_double_question",
    startFrame: 1855,
    durationFrames: 187,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 148, // "double?"
        type: "punch_in",
        intensity: 1.0,
        durationFrames: 14,
      },
    ],
    lines: {
      spans1: [
        { text: "Guesses", font: "authority", size: 54, color: COLORS.darkSecondary, sceneFrameOffset: 0 },
        {
          text: "off",
          font: "authority",
          size: 58,
          color: "#FFFFFF",
          sceneFrameOffset: 83,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "more than",
          font: "authority",
          size: 52,
          color: "#FFFFFF",
          sceneFrameOffset: 124,
        },
        {
          text: "double?",
          font: "prestige",
          size: 78,
          color: COLORS.darkCyan,
          sceneFrameOffset: 146,
          kinetic: "collide",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 148,
            intensity: 0.95,
            direction: "left",
            emitParticles: true,
            impactColor: COLORS.darkCyan,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 07: Inside Your Own Head 24/7 (f2042 - f2266, 224f, Light Studio)
  // "Because you live inside your own head 24-7."
  {
    id: 7,
    slug: "s07_inside_your_head",
    startFrame: 2042,
    durationFrames: 224,
    luminance: "light",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    lines: {
      spans1: [
        { text: "Live", font: "authority", size: 54, color: COLORS.lightText, sceneFrameOffset: 0 },
        {
          text: "inside",
          font: "prestige",
          size: 62,
          color: "#1E4E79",
          sceneFrameOffset: 74,
          kinetic: "stretch",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 74,
            wordEndFrameOffset: 98,
            intensity: 0.85,
          },
        },
        {
          text: "your head",
          font: "authority",
          size: 54,
          color: COLORS.lightText,
          sceneFrameOffset: 110,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "24/7.",
          font: "monument",
          size: 92,
          color: "#1E4E79",
          tracking: "0.08em",
          sceneFrameOffset: 140,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 08: Giant Theater Spotlight -> Everyone's Own Spotlight (f2266 - f2924, 658f, Dark Void)
  // SubBeat 1: "Your brain aims a giant theater spotlight onto your tiniest slip"
  // SubBeat 2 (at f2680 pause -> local 414): "while everyone else is standing under their own spotlight, worrying about their hair, their text, or what they said 5 minutes ago."
  {
    id: 8,
    slug: "s08_theater_spotlights",
    startFrame: 2266,
    durationFrames: 658,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        { text: "Giant", font: "authority", size: 56, color: "#FFFFFF", sceneFrameOffset: 0 },
        {
          text: "theater",
          font: "authority",
          size: 56,
          color: COLORS.darkSecondary,
          sceneFrameOffset: 111,
        },
        {
          text: "spotlight",
          font: "prestige",
          size: 62,
          color: "#080808",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#080808",
          highlightFrameOffset: 145,
          sceneFrameOffset: 145,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 145,
            intensity: 0.9,
            direction: "down",
            emitParticles: false,
          },
          noTrailingSpace: true,
        },
      ],
      spans2: [
        { text: "on your", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 177 },
        {
          text: "tiniest slip.",
          font: "human",
          size: 62,
          color: COLORS.darkMonitorGlow,
          sceneFrameOffset: 204,
          noTrailingSpace: true,
        },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 414, // Whisper breath pause after "spotlight," (f2680 - 2266)
        lines: {
          spans1: [
            { text: "Everyone else", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 414 },
            {
              text: "has",
              font: "authority",
              size: 52,
              color: COLORS.darkSecondary,
              sceneFrameOffset: 428,
              noTrailingSpace: true,
            },
          ],
          spans2: [
            {
              text: "their own",
              font: "prestige",
              size: 60,
              color: COLORS.darkMonitorGlow,
              sceneFrameOffset: 440,
            },
            {
              text: "spotlight.",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              tracking: "0.06em",
              sceneFrameOffset: 468,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 09: Judged Far Less Harshly (f2924 - f3323, 399f, Light Studio)
  // "And even when someone does notice a mistake, follow-up studies show they judge you far less harshly than you expect."
  {
    id: 9,
    slug: "s09_less_harshly",
    startFrame: 2924,
    durationFrames: 399,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    lines: {
      spans1: [
        { text: "Even if", font: "authority", size: 52, color: COLORS.lightSecondary, sceneFrameOffset: 0 },
        {
          text: "noticed,",
          font: "authority",
          size: 54,
          color: COLORS.lightText,
          sceneFrameOffset: 95,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        { text: "judged", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 239 },
        { text: "far less", font: "authority", size: 54, color: COLORS.lightMint, sceneFrameOffset: 267 },
        {
          text: "harshly.",
          font: "prestige",
          size: 64,
          color: COLORS.lightMint,
          sceneFrameOffset: 302,
          kinetic: "morph",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 302,
            intensity: 0.9,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 10: Closing Breath & Resolution (f3323 - f3840, 517f, Dark Void)
  // "Next time you stumble over a word or spill your coffee, take a breath. Nobody is watching the show you think they are."
  {
    id: 10,
    slug: "s10_closing_breath",
    startFrame: 3323,
    durationFrames: 517,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    lines: {
      spans1: [
        { text: "Take a", font: "human", size: 58, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0 },
        {
          text: "breath.",
          font: "prestige",
          size: 62,
          color: "#FFFFFF",
          sceneFrameOffset: 243,
          noTrailingSpace: true,
        },
      ],
      spans2: [
        {
          text: "NOBODY'S",
          font: "monument",
          size: 70,
          color: COLORS.darkResolutionCyan,
          tracking: "0.10em",
          sceneFrameOffset: 290,
        },
        {
          text: "WATCHING.",
          font: "monument",
          size: 70,
          color: "#FFFFFF",
          tracking: "0.10em",
          sceneFrameOffset: 312,
          noTrailingSpace: true,
        },
      ],
    },
  },
];
