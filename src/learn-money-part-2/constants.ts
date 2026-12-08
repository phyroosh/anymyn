import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  fps: 60,
  width: 1080,
  height: 1920,
  totalFrames: 3048, // 50.80s @ 60 FPS (48.86s Whisper VO + 1.94s resolving tail)
  audioSrc: "audio/learn-money-part-2/master_audio.mp3",
} as const;

export const FINANCE_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette:
    "radial-gradient(closest-side, rgba(8,91,58,0.0) 45%, rgba(4,40,26,0.52) 100%)",
};

export const SCENES: SceneMeta[] = [
  // SCENE 01: Locked Box Hook (f0000 - f0196, 196f, Dark Void)
  // "Drop 100 bucks into a bank. Think it just sits in a locked box?"
  {
    id: 1,
    slug: "s01_locked_box_hook",
    startFrame: 0,
    durationFrames: 196,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 162, // "box?"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Drop", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 0 },
        {
          text: "$100",
          font: "monument",
          size: 66,
          color: COLORS.darkMint,
          sceneFrameOffset: 6,
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 8,
            wordEndFrameOffset: 28,
            intensity: 0.72,
          },
        },
        { text: "in a bank.", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 35, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Locked", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 149 },
        {
          text: "box?",
          font: "prestige",
          size: 64,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 160,
          sceneFrameOffset: 160,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 162,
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

  // SCENE 02: Sneaks Out Back Door (f0196 - f0405, 209f, Light Studio)
  // "Nope, most of it sneaks straight out the back door."
  {
    id: 2,
    slug: "s02_sneaks_back_door",
    startFrame: 196,
    durationFrames: 209,
    luminance: "light",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      {
        frameOffset: 14, // "Nope,"
        type: "impact_jolt",
        intensity: 0.85,
        durationFrames: 14,
      },
    ],
    lines: {
      spans1: [
        {
          text: "NOPE!",
          font: "monument",
          size: 68,
          color: COLORS.lightCrimson,
          sceneFrameOffset: 0,
        },
        { text: "It", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 90 },
        {
          text: "sneaks",
          font: "prestige",
          size: 60,
          color: COLORS.lightText,
          sceneFrameOffset: 95,
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 97,
            wordEndFrameOffset: 118,
            intensity: 0.78,
          },
          noTrailingSpace: true,
        },
      ],
      spans2: [
        { text: "out the", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 138 },
        {
          text: "BACK DOOR.",
          font: "monument",
          size: 62,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.lightCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 161,
          sceneFrameOffset: 161,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 163,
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

  // SCENE 03: $10 Shelf vs. $90 Lemonade Stand (f0405 - f0734, 329f, Accent Emerald #085B3A)
  // "The bank leaves just 10 bucks on the shelf. Then it hands 90 to a neighbor for a lemonade stand."
  {
    id: 3,
    slug: "s03_shelf_and_lemonade_stand",
    startFrame: 405,
    durationFrames: 329,
    luminance: "accent",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "float_rise",
    cameraImpulses: [
      {
        frameOffset: 274, // "lemonade"
        type: "punch_in",
        intensity: 0.88,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Only", font: "authority", size: 52, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
        { text: "$10", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 73 },
        { text: "on shelf.", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 109, noTrailingSpace: true },
      ],
      spans2: [],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Only", font: "authority", size: 52, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
            { text: "$10", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 73 },
            { text: "on shelf.", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 109, noTrailingSpace: true },
          ],
          spans2: [],
          exitFrameOffset: 144,
        },
      },
      {
        startFrameOffset: 150,
        lines: {
          spans1: [
            { text: "$90", font: "monument", size: 68, color: COLORS.darkMonitorGlow, sceneFrameOffset: 187 },
            { text: "to a", font: "human", size: 54, color: COLORS.accentSecondary, sceneFrameOffset: 215, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "LEMONADE STAND",
              font: "monument",
              size: 56,
              color: "#085B3A",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#085B3A",
              highlightFrameOffset: 272,
              sceneFrameOffset: 272,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 274,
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
    ],
  },

  // SCENE 04: Your Cash Gets Rich Pivot (f0734 - f1061, 327f, Dark Void)
  // "Wait, isn't that your cash? Yep, and here's how the bank gets rich from it."
  {
    id: 4,
    slug: "s04_gets_rich_from_it",
    startFrame: 734,
    durationFrames: 327,
    luminance: "dark",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 276, // "rich"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Isn't that", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0 },
        { text: "YOUR", font: "prestige", size: 62, color: COLORS.darkCyan, sceneFrameOffset: 86, noTrailingSpace: true },
      ],
      spans2: [
        { text: "cash?", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 110, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Isn't that", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0 },
            {
              text: "YOUR",
              font: "prestige",
              size: 62,
              color: COLORS.darkCyan,
              sceneFrameOffset: 86,
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 88,
                wordEndFrameOffset: 112,
                intensity: 0.78,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "cash?", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 110, noTrailingSpace: true },
          ],
          exitFrameOffset: 155,
        },
      },
      {
        startFrameOffset: 162,
        lines: {
          spans1: [
            { text: "Yep —", font: "human", size: 56, color: COLORS.darkMint, sceneFrameOffset: 171 },
            { text: "the bank", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 244, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "GETS RICH",
              font: "monument",
              size: 66,
              color: "#080808",
              highlightBoxColor: COLORS.darkMint,
              highlightTextColor: "#080808",
              highlightFrameOffset: 274,
              sceneFrameOffset: 274,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 276,
                intensity: 0.95,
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

  // SCENE 05: +$11 Extra Bucks (f1061 - f1330, 269f, Light Studio)
  // "Your neighbor pays the bank back, plus 11 extra bucks just for borrowing it."
  {
    id: 5,
    slug: "s05_eleven_extra_bucks",
    startFrame: 1061,
    durationFrames: 269,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 132, // "11"
        type: "impact_jolt",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Pays back", font: "authority", size: 52, color: COLORS.lightSecondary, sceneFrameOffset: 0 },
        { text: "+", font: "human", size: 60, color: COLORS.lightMint, sceneFrameOffset: 114, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "+$11",
          font: "monument",
          size: 74,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.lightMint,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 130,
          sceneFrameOffset: 130,
          kinetic: "hinge_3d",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 132,
            intensity: 0.95,
          },
        },
        { text: "extra.", font: "authority", size: 54, color: COLORS.lightText, sceneFrameOffset: 156, noTrailingSpace: true },
      ],
    },
  },

  // SCENE 06: Hands You 40 Cents (f1330 - f1628, 298f, Accent Emerald #085B3A)
  // "Then the bank turns around and hands you about 40 cents as a thank you."
  {
    id: 6,
    slug: "s06_forty_cents_crumb",
    startFrame: 1330,
    durationFrames: 298,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      {
        frameOffset: 184, // "40"
        type: "tilt_kick",
        intensity: 0.85,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Hands", font: "authority", size: 54, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
        { text: "YOU", font: "prestige", size: 64, color: COLORS.darkMonitorGlow, sceneFrameOffset: 116, noTrailingSpace: true },
      ],
      spans2: [
        { text: "back...", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 139, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Hands", font: "authority", size: 54, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
            {
              text: "YOU",
              font: "prestige",
              size: 64,
              color: COLORS.darkMonitorGlow,
              sceneFrameOffset: 116,
              kinetic: "stretch",
              kineticConfig: {
                triggerFrameOffset: 118,
                wordEndFrameOffset: 141,
                intensity: 0.8,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "back...", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 139, noTrailingSpace: true },
          ],
          exitFrameOffset: 150,
        },
      },
      {
        startFrameOffset: 158,
        lines: {
          spans1: [
            { text: "Just", font: "authority", size: 50, color: COLORS.accentSecondary, sceneFrameOffset: 169 },
            {
              text: "40¢",
              font: "monument",
              size: 74,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 182,
              sceneFrameOffset: 182,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 184,
                intensity: 0.96,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkCrimson,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "thank-you.", font: "human", size: 56, color: COLORS.darkMonitorGlow, sceneFrameOffset: 258, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 07: Everybody Knocks — Only $10 Left (f1628 - f2145, 517f, Dark Void)
  // "Wild, right? Wait, what if everybody knocks at once and wants their cash right now? Uh-oh, there's only 10 bucks left on the shelf."
  {
    id: 7,
    slug: "s07_everybody_knocks_bank_run",
    startFrame: 1628,
    durationFrames: 517,
    luminance: "dark",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 166, // "knocks"
        type: "shake",
        intensity: 0.88,
        durationFrames: 18,
      },
      {
        frameOffset: 413, // "10"
        type: "impact_jolt",
        intensity: 0.92,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Wild,", font: "prestige", size: 62, color: "#FFFFFF", sceneFrameOffset: 0 },
        { text: "right?", font: "authority", size: 54, color: COLORS.darkSecondary, sceneFrameOffset: 48, noTrailingSpace: true },
      ],
      spans2: [],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Wild,", font: "prestige", size: 62, color: "#FFFFFF", sceneFrameOffset: 0 },
            { text: "right?", font: "authority", size: 54, color: COLORS.darkSecondary, sceneFrameOffset: 48, noTrailingSpace: true },
          ],
          spans2: [],
          exitFrameOffset: 112,
        },
      },
      {
        startFrameOffset: 120,
        lines: {
          spans1: [
            { text: "Everybody", font: "authority", size: 48, color: "#FFFFFF", sceneFrameOffset: 145 },
            {
              text: "KNOCKS",
              font: "monument",
              size: 62,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 164,
              sceneFrameOffset: 164,
              kinetic: "tremble",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 166,
                intensity: 0.9,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "at once?", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 180, noTrailingSpace: true },
          ],
          exitFrameOffset: 330,
        },
      },
      {
        startFrameOffset: 338,
        lines: {
          spans1: [
            { text: "Uh-oh!", font: "prestige", size: 58, color: COLORS.darkMonitorGlow, sceneFrameOffset: 345, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "ONLY $10",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 411,
              sceneFrameOffset: 411,
              kinetic: "shatter",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 413,
                intensity: 0.92,
                emitParticles: true,
                impactColor: COLORS.darkCrimson,
              },
            },
            { text: "left!", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 450, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 08: Giant Government Safety Shield (f2145 - f2375, 230f, Light Studio)
  // "Good thing real banks have a giant government safety shield watching your money."
  {
    id: 8,
    slug: "s08_government_safety_shield",
    startFrame: 2145,
    durationFrames: 230,
    luminance: "light",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 145, // "shield"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Real banks", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 0 },
        { text: "have a", font: "human", size: 52, color: COLORS.lightSecondary, sceneFrameOffset: 75, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "SAFETY",
          font: "monument",
          size: 62,
          color: "#FFFFFF",
          highlightBoxColor: "#085B3A",
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 126,
          sceneFrameOffset: 126,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 128,
            intensity: 0.95,
            direction: "down",
            emitParticles: true,
            impactColor: COLORS.lightMint,
          },
        },
        { text: "SHIELD.", font: "monument", size: 62, color: "#085B3A", sceneFrameOffset: 143, noTrailingSpace: true },
      ],
    },
  },

  // SCENE 09: Pocket Rule Resolution (f2375 - f3048, 673f, Dark Void)
  // "So here's the pocket rule. A bank isn't a dusty treasure chest. It's a lending machine that keeps the big slice, unless you pick a bank that shares way more."
  {
    id: 9,
    slug: "s09_lending_machine_pocket_rule",
    startFrame: 2375,
    durationFrames: 673,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "float_rise",
    cameraImpulses: [
      {
        frameOffset: 498, // "shares"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 18,
      },
    ],
    lines: {
      spans1: [
        { text: "POCKET RULE", font: "monument", size: 62, color: COLORS.darkResolutionCyan, tracking: "0.14em", sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "POCKET RULE", font: "monument", size: 62, color: COLORS.darkResolutionCyan, tracking: "0.14em", sceneFrameOffset: 0, noTrailingSpace: true },
          ],
          spans2: [],
          exitFrameOffset: 105,
        },
      },
      {
        startFrameOffset: 112,
        lines: {
          spans1: [
            { text: "Not a", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 119, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "treasure chest.",
              font: "prestige",
              size: 60,
              color: "#FFFFFF",
              strikethroughColor: COLORS.darkCrimson,
              strikethroughFrameOffset: 175,
              sceneFrameOffset: 171,
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 234,
        },
      },
      {
        startFrameOffset: 242,
        lines: {
          spans1: [
            { text: "LENDING", font: "monument", size: 58, color: "#FFFFFF", sceneFrameOffset: 259, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "MACHINE",
              font: "monument",
              size: 68,
              color: "#080808",
              highlightBoxColor: COLORS.darkMint,
              highlightTextColor: "#080808",
              highlightFrameOffset: 281,
              sceneFrameOffset: 281,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 283,
                intensity: 0.92,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMint,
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
            { text: "Pick one that", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 417, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "SHARES MORE",
              font: "monument",
              size: 64,
              color: "#080808",
              highlightBoxColor: COLORS.darkResolutionCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 496,
              sceneFrameOffset: 496,
              kinetic: "stretch",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 498,
                wordEndFrameOffset: 540,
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
