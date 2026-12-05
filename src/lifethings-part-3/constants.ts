import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  fps: 60,
  width: 1080,
  height: 1920,
  totalFrames: 4260, // 71.00s @ 60 FPS (69.06s Whisper VO + 1.94s reverb & resolving fade)
  audioSrc: "audio/lifethings-part-3/master_audio.mp3",
} as const;

export const LIFETHINGS_THEME: BrandTheme = {
  accentBg: "#1E4E79",
  accentText: "#FFFFFF",
  accentSecondary: "#BFD7ED",
  accentVignette:
    "radial-gradient(closest-side, rgba(16,42,74,0.0) 45%, rgba(6,16,32,0.5) 100%)",
};

export const SCENES: SceneMeta[] = [
  // SCENE 01: Giant Menu Hook (f0000 - f0200, 200f, Dark Void)
  // "Ever stare at a giant menu, and walk out hungry?"
  {
    id: 1,
    slug: "s01_giant_menu_hook",
    startFrame: 0,
    durationFrames: 200,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 155, // "hungry?"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Stare at", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 0 },
        { text: "a giant", font: "prestige", size: 54, color: "#FFFFFF", sceneFrameOffset: 48 },
        {
          text: "menu",
          font: "prestige",
          size: 62,
          color: COLORS.darkCrimson,
          sceneFrameOffset: 76,
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 78,
            wordEndFrameOffset: 108,
            intensity: 0.85,
          },
          noTrailingSpace: true,
        },
      ],
      spans2: [
        { text: "walk out", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 130 },
        {
          text: "hungry?",
          font: "prestige",
          size: 62,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 155,
          sceneFrameOffset: 155,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 155,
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

  // SCENE 02: Contradiction — More Choices != Easy (f0200 - f0645, 445f, Light Studio)
  // "You'd think more choices make picking easy, right? Nope. Here's this sneaky trap inside your head."
  {
    id: 2,
    slug: "s02_more_choices_nope",
    startFrame: 200,
    durationFrames: 445,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 234, // "Nope."
        type: "whip_snap",
        intensity: 0.9,
        durationFrames: 12,
        direction: "right",
      },
    ],
    lines: {
      spans1: [
        { text: "More", font: "prestige", size: 58, color: COLORS.lightText, sceneFrameOffset: 0 },
        { text: "choices", font: "authority", size: 54, color: COLORS.lightText, sceneFrameOffset: 63 },
        { text: "=", font: "human", size: 58, color: COLORS.lightSecondary, sceneFrameOffset: 95 },
        { text: "easy?", font: "authority", size: 54, color: COLORS.lightSecondary, sceneFrameOffset: 127, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "NOPE.",
          font: "monument",
          size: 68,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.lightCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 234,
          sceneFrameOffset: 234,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 234,
            intensity: 1.0,
            direction: "down",
            emitParticles: true,
            impactColor: COLORS.lightCrimson,
          },
        },
        {
          text: "Sneaky trap.",
          font: "authority",
          size: 50,
          color: COLORS.lightText,
          sceneFrameOffset: 318,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 03: Grocery Jam Table — 24 Flavors (f0645 - f1194, 549f, Accent Cobalt #1E4E79)
  // "Scientists set up a jam table at a grocery store. First, they put out 24 yummy flavors. Tons of people stopped to taste."
  {
    id: 3,
    slug: "s03_jam_table_24",
    startFrame: 645,
    durationFrames: 549,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      {
        frameOffset: 296, // "24"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 14,
      },
    ],
    lines: {
      spans1: [
        { text: "Grocery", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 0 },
        { text: "jam", font: "prestige", size: 60, color: COLORS.darkMonitorGlow, sceneFrameOffset: 81 },
        { text: "table", font: "authority", size: 52, color: "#BFD7ED", sceneFrameOffset: 99, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "24",
          font: "monument",
          size: 68,
          color: "#080808",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#080808",
          highlightFrameOffset: 296,
          sceneFrameOffset: 296,
          kinetic: "hinge_3d",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 296,
            intensity: 0.95,
          },
        },
        {
          text: "yummy flavors",
          font: "authority",
          size: 50,
          color: "#FFFFFF",
          sceneFrameOffset: 341,
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 04: Tension — Only 3 of 100 Bought (f1194 - f1652, 458f, Dark Void)
  // "Wait, how many actually bought a jar? Out of a hundred tasters, only three bought one."
  {
    id: 4,
    slug: "s04_only_three_bought",
    startFrame: 1194,
    durationFrames: 458,
    luminance: "dark",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 353, // "three"
        type: "shake",
        intensity: 0.85,
        durationFrames: 14,
      },
    ],
    lines: {
      spans1: [
        { text: "How many", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 0 },
        { text: "bought", font: "prestige", size: 58, color: COLORS.darkSecondary, sceneFrameOffset: 122 },
        { text: "a jar?", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 140, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Only", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 332 },
        {
          text: "3 of 100",
          font: "monument",
          size: 68,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 353,
          sceneFrameOffset: 353,
          kinetic: "shatter",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 353,
            intensity: 0.95,
            emitParticles: true,
            impactColor: COLORS.darkCrimson,
            transferImpactToNext: true,
          },
        },
        { text: "bought", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 384, noTrailingSpace: true },
      ],
    },
  },

  // SCENE 05: Pivot & Climb — Shrank to 6 Flavors -> 30 of 100 (10X More!) (f1652 - f2458, 806f, Light Studio)
  // "Next day, they shrank the table down to six flavors. Same shoppers, same jam. Now, 30 out of a hundred bought a jar. That's ten times more people, just from cutting choices down."
  {
    id: 5,
    slug: "s05_six_flavors_10x",
    startFrame: 1652,
    durationFrames: 806,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 584, // "ten times"
        type: "punch_in",
        intensity: 1.0,
        durationFrames: 18,
      },
    ],
    lines: {
      spans1: [
        { text: "Shrank to", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 0 },
        { text: "6", font: "monument", size: 64, color: COLORS.lightMint, sceneFrameOffset: 159 },
        { text: "flavors", font: "authority", size: 52, color: COLORS.lightSecondary, sceneFrameOffset: 178, noTrailingSpace: true },
      ],
      spans2: [
        { text: "30 of 100", font: "prestige", size: 58, color: COLORS.lightText, sceneFrameOffset: 423 },
        {
          text: "10X",
          font: "monument",
          size: 70,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.lightMint,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 584,
          sceneFrameOffset: 584,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 584,
            intensity: 1.0,
            direction: "down",
            emitParticles: true,
            impactColor: COLORS.lightMint,
          },
        },
        { text: "more", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 634, noTrailingSpace: true },
      ],
    },
  },

  // SCENE 06: Revelation Part 1 — Brain = Tiny Juggler (3 Snacks) (f2458 - f3031, 573f, Accent Cobalt)
  // "Why does your brain quit when a table gets too big? Picture your brain like a tiny juggler. Give him three snacks and he catches every one."
  {
    id: 6,
    slug: "s06_brain_juggler_three",
    startFrame: 2458,
    durationFrames: 573,
    luminance: "accent",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        { text: "Brain =", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 0 },
        { text: "tiny", font: "human", size: 64, color: COLORS.darkCyan, sceneFrameOffset: 325 },
        { text: "juggler", font: "prestige", size: 58, color: "#FFFFFF", sceneFrameOffset: 343, noTrailingSpace: true },
      ],
      spans2: [
        { text: "3 snacks", font: "monument", size: 60, color: COLORS.darkCyan, sceneFrameOffset: 444 },
        { text: "catches", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 510 },
        {
          text: "every one",
          font: "prestige",
          size: 56,
          color: "#BFD7ED",
          sceneFrameOffset: 523,
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 525,
            wordEndFrameOffset: 554,
            intensity: 0.85,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 07: Revelation Part 2 — 24 Jars Dropped & Freeze (f3031 - f3591, 560f, Dark Void)
  // "Toss him 24 jars at once and he panics and drops them all. Your brain hates picking wrong, so it freezes instead."
  {
    id: 7,
    slug: "s07_drops_twentyfour_freeze",
    startFrame: 3031,
    durationFrames: 560,
    luminance: "dark",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      {
        frameOffset: 225, // "drops"
        type: "impact_jolt",
        intensity: 0.95,
        durationFrames: 14,
      },
      {
        frameOffset: 471, // "freezes"
        type: "shake",
        intensity: 0.75,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        {
          text: "24",
          font: "monument",
          size: 68,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 52,
          sceneFrameOffset: 0,
          kinetic: "collide",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 52,
            intensity: 0.95,
            emitParticles: true,
            impactColor: COLORS.darkCrimson,
          },
        },
        { text: "jars", font: "prestige", size: 58, color: COLORS.darkCrimson, sceneFrameOffset: 81 },
        { text: "dropped", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 225, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Brain", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 326 },
        {
          text: "freezes",
          font: "prestige",
          size: 64,
          color: COLORS.darkCrimson,
          sceneFrameOffset: 471,
          kinetic: "tremble",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 471,
            buildupFrames: 40,
            intensity: 0.95,
            impactColor: COLORS.darkCrimson,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 08: Cheat Code Bridge (f3591 - f3865, 274f, Light Studio)
  // "Stuck on a giant menu or a chore? Try this cheat code."
  {
    id: 8,
    slug: "s08_cheat_code",
    startFrame: 3591,
    durationFrames: 274,
    luminance: "light",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    lines: {
      spans1: [
        { text: "Menu", font: "authority", size: 54, color: COLORS.lightText, sceneFrameOffset: 0 },
        { text: "or", font: "human", size: 58, color: COLORS.lightSecondary, sceneFrameOffset: 110 },
        { text: "chore?", font: "prestige", size: 58, color: COLORS.lightText, sceneFrameOffset: 143, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Try this", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 198 },
        {
          text: "cheat code",
          font: "monument",
          size: 64,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.lightMint,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 223,
          sceneFrameOffset: 223,
          kinetic: "hinge_3d",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 223,
            intensity: 0.9,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 09: Resolution — Top 3 Favorites -> Pick One & Go (f3865 - f4260, 395f, Dark Void)
  // "Hide everything except your top three favorites. Pick one and go."
  {
    id: 9,
    slug: "s09_top_three_go",
    startFrame: 3865,
    durationFrames: 395,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 209, // "Pick one"
        type: "punch_in",
        intensity: 0.85,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Keep your", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 0 },
        {
          text: "TOP 3",
          font: "monument",
          size: 68,
          color: "#080808",
          highlightBoxColor: COLORS.darkResolutionCyan,
          highlightTextColor: "#080808",
          highlightFrameOffset: 100,
          sceneFrameOffset: 100,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 100,
            intensity: 0.9,
            direction: "down",
            emitParticles: false,
          },
          noTrailingSpace: true,
        },
      ],
      spans2: [
        { text: "Pick one", font: "prestige", size: 62, color: COLORS.darkMonitorGlow, sceneFrameOffset: 209 },
        { text: "and", font: "human", size: 56, color: COLORS.darkSecondary, sceneFrameOffset: 232 },
        {
          text: "GO.",
          font: "monument",
          size: 70,
          color: COLORS.darkResolutionCyan,
          tracking: "0.08em",
          sceneFrameOffset: 267,
          kinetic: "hinge_3d",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 267,
            intensity: 0.9,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },
];
