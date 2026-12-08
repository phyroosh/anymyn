import { BrandTheme, COLORS, SceneMeta } from "../kit/scene/types";

export const VIDEO_CONFIG = {
  fps: 60,
  width: 1080,
  height: 1920,
  totalFrames: 4464, // 74.40s @ 60 FPS (72.78s Whisper VO + 1.62s resolving tail)
  audioSrc: "audio/learn-money-part-1/master_audio.mp3",
} as const;

export const FINANCE_THEME: BrandTheme = {
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
  accentVignette:
    "radial-gradient(closest-side, rgba(8,91,58,0.0) 45%, rgba(4,40,26,0.52) 100%)",
};

export const SCENES: SceneMeta[] = [
  // SCENE 01: Green Paper vs. Hot Cheesy Pizza Hook (f0000 - f0355, 355f, Dark Void)
  // "Why can a tiny piece of green paper... buy a whole hot cheesy pizza?"
  {
    id: 1,
    slug: "s01_green_paper_pizza_hook",
    startFrame: 0,
    durationFrames: 355,
    luminance: "dark",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 310, // "pizza?"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Green", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 0 },
        {
          text: "paper",
          font: "prestige",
          size: 60,
          color: COLORS.darkMint,
          sceneFrameOffset: 118,
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 120,
            wordEndFrameOffset: 148,
            intensity: 0.78,
          },
        },
        { text: "=", font: "human", size: 58, color: COLORS.darkSecondary, sceneFrameOffset: 146, noTrailingSpace: true },
      ],
      spans2: [
        { text: "whole", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 196 },
        {
          text: "pizza?",
          font: "prestige",
          size: 64,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 308,
          sceneFrameOffset: 308,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 310,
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

  // SCENE 02: 7 Cents Cotton Paper (f0355 - f0735, 380f, Light Studio)
  // "You can't eat that paper. It won't keep you warm. It only costs about 7 cents to print."
  {
    id: 2,
    slug: "s02_seven_cents_paper",
    startFrame: 355,
    durationFrames: 380,
    luminance: "light",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 282, // "7 cents"
        type: "impact_jolt",
        intensity: 0.85,
        durationFrames: 14,
      },
    ],
    lines: {
      spans1: [
        { text: "Can't", font: "authority", size: 54, color: COLORS.lightText, sceneFrameOffset: 0 },
        { text: "eat it.", font: "prestige", size: 58, color: COLORS.lightSecondary, sceneFrameOffset: 52, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Not warm.", font: "authority", size: 52, color: COLORS.lightCrimson, sceneFrameOffset: 146, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Can't", font: "authority", size: 54, color: COLORS.lightText, sceneFrameOffset: 0 },
            { text: "eat it.", font: "prestige", size: 58, color: COLORS.lightSecondary, sceneFrameOffset: 52, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Not warm.", font: "authority", size: 52, color: COLORS.lightCrimson, sceneFrameOffset: 146, noTrailingSpace: true },
          ],
          exitFrameOffset: 222,
        },
      },
      {
        startFrameOffset: 230,
        lines: {
          spans1: [
            { text: "Costs just", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 232, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "7¢",
              font: "monument",
              size: 72,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.lightCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 280,
              sceneFrameOffset: 280,
              kinetic: "hinge_3d",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 282,
                intensity: 0.95,
              },
            },
            { text: "to print.", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 344, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 03: Thank-You Ticket Reveal (f0735 - f1340, 605f, Accent Emerald #085B3A)
  // "Yet the pizza guy gladly hands over a $20 pie for it. Why? Because money isn't stuff. It's a thank you ticket."
  {
    id: 3,
    slug: "s03_thank_you_ticket",
    startFrame: 735,
    durationFrames: 605,
    luminance: "accent",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      {
        frameOffset: 525, // "thank you ticket"
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "$20", font: "monument", size: 64, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0 },
        { text: "pizza pie", font: "prestige", size: 58, color: "#FFFFFF", sceneFrameOffset: 196, noTrailingSpace: true },
      ],
      spans2: [
        { text: "for 7¢ paper?", font: "authority", size: 48, color: COLORS.accentSecondary, sceneFrameOffset: 235, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "$20", font: "monument", size: 64, color: COLORS.darkMonitorGlow, sceneFrameOffset: 0 },
            { text: "pizza pie", font: "prestige", size: 58, color: "#FFFFFF", sceneFrameOffset: 196, noTrailingSpace: true },
          ],
          spans2: [
            { text: "for 7¢ paper?", font: "authority", size: 48, color: COLORS.accentSecondary, sceneFrameOffset: 235, noTrailingSpace: true },
          ],
          exitFrameOffset: 278,
        },
      },
      {
        startFrameOffset: 285,
        lines: {
          spans1: [
            { text: "Money isn't", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 285, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "STUFF",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 435,
              sceneFrameOffset: 435,
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 492,
        },
      },
      {
        startFrameOffset: 500,
        lines: {
          spans1: [
            { text: "It's a", font: "human", size: 56, color: COLORS.accentSecondary, sceneFrameOffset: 500, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "THANK-YOU TICKET",
              font: "monument",
              size: 62,
              color: "#085B3A",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#085B3A",
              highlightFrameOffset: 524,
              sceneFrameOffset: 524,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 525,
                intensity: 0.95,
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

  // SCENE 04: Barter Chicken Puzzle (f1340 - f1860, 520f, Dark Void)
  // "Picture life before money. Say you want pizza. And all you've got is a chicken. Tough luck if the pizza guy hates chickens."
  {
    id: 4,
    slug: "s04_barter_chicken_puzzle",
    startFrame: 1340,
    durationFrames: 520,
    luminance: "dark",
    transitionOut: "floor_dive",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 447, // "hates chickens"
        type: "shake",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "Before", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0 },
        { text: "money?", font: "prestige", size: 60, color: COLORS.darkCyan, sceneFrameOffset: 82, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Want pizza...", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 134, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Before", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 0 },
            { text: "money?", font: "prestige", size: 60, color: COLORS.darkCyan, sceneFrameOffset: 82, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Want pizza...", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 134, noTrailingSpace: true },
          ],
          exitFrameOffset: 170,
        },
      },
      {
        startFrameOffset: 175,
        lines: {
          spans1: [
            { text: "Only got a", font: "authority", size: 50, color: COLORS.darkSecondary, sceneFrameOffset: 175 },
            {
              text: "chicken",
              font: "prestige",
              size: 58,
              color: COLORS.darkMonitorGlow,
              sceneFrameOffset: 296,
              kinetic: "tremble",
              kineticConfig: {
                triggerFrameOffset: 298,
                intensity: 0.72,
              },
              noTrailingSpace: true,
            },
          ],
          spans2: [
            { text: "TRADE", font: "monument", size: 58, color: "#FFFFFF", sceneFrameOffset: 348 },
            {
              text: "BLOCKED",
              font: "monument",
              size: 62,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 445,
              sceneFrameOffset: 445,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 447,
                direction: "down",
                intensity: 0.95,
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

  // SCENE 05: Tangled Chicken -> Shoes -> Trade Loop (f1860 - f2236, 376f, Light Studio)
  // "You'd need someone who wants a chicken and owns extra shoes just to make one trade."
  {
    id: 5,
    slug: "s05_chicken_shoes_chain",
    startFrame: 1860,
    durationFrames: 376,
    luminance: "light",
    transitionOut: "whip_pan_left",
    transitionDuration: 10,
    cameraMotion: "pan_rl",
    cameraImpulses: [
      {
        frameOffset: 334, // "trade."
        type: "tilt_kick",
        intensity: 0.85,
        durationFrames: 14,
      },
    ],
    lines: {
      spans1: [
        { text: "Chicken", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 0 },
        { text: "→", font: "human", size: 58, color: COLORS.lightCrimson, sceneFrameOffset: 114 },
        {
          text: "Shoes",
          font: "prestige",
          size: 58,
          color: COLORS.lightText,
          sceneFrameOffset: 162,
          kinetic: "stretch",
          kineticConfig: {
            triggerFrameOffset: 218,
            wordEndFrameOffset: 254,
            intensity: 0.85,
          },
          noTrailingSpace: true,
        },
      ],
      spans2: [
        { text: "Just for", font: "authority", size: 48, color: COLORS.lightSecondary, sceneFrameOffset: 254 },
        {
          text: "ONE",
          font: "monument",
          size: 64,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.lightCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 312,
          sceneFrameOffset: 312,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 313,
            intensity: 0.95,
            direction: "down",
            emitParticles: true,
            impactColor: COLORS.lightCrimson,
          },
        },
        { text: "trade!", font: "authority", size: 52, color: COLORS.lightText, sceneFrameOffset: 332, noTrailingSpace: true },
      ],
    },
  },

  // SCENE 06: The Smart Ticket Game (f2236 - f2824, 588f, Accent Emerald #085B3A)
  // "So everyone made up one smart game. Help someone out and earn a trusted ticket. Pass that ticket to anyone else and grab what you need."
  {
    id: 6,
    slug: "s06_trusted_ticket_game",
    startFrame: 2236,
    durationFrames: 588,
    luminance: "accent",
    transitionOut: "epiphany_flash",
    transitionDuration: 10,
    cameraMotion: "float_rise",
    cameraImpulses: [
      {
        frameOffset: 327, // "ticket."
        type: "punch_in",
        intensity: 0.9,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "One smart", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 0 },
        {
          text: "game",
          font: "prestige",
          size: 60,
          color: "#085B3A",
          highlightBoxColor: COLORS.darkMonitorGlow,
          highlightTextColor: "#085B3A",
          highlightFrameOffset: 155,
          sceneFrameOffset: 155,
          noTrailingSpace: true,
        },
      ],
      spans2: [],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "One smart", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 0 },
            {
              text: "game",
              font: "prestige",
              size: 60,
              color: "#085B3A",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#085B3A",
              highlightFrameOffset: 155,
              sceneFrameOffset: 155,
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 208,
        },
      },
      {
        startFrameOffset: 215,
        lines: {
          spans1: [
            { text: "Help", font: "prestige", size: 58, color: "#FFFFFF", sceneFrameOffset: 215 },
            { text: "someone", font: "authority", size: 52, color: COLORS.accentSecondary, sceneFrameOffset: 237, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Earn a", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 280 },
            {
              text: "TICKET",
              font: "monument",
              size: 66,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkMint,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 325,
              sceneFrameOffset: 325,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 327,
                intensity: 0.95,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkMint,
              },
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 374,
        },
      },
      {
        startFrameOffset: 380,
        lines: {
          spans1: [
            { text: "Trade it", font: "authority", size: 50, color: "#FFFFFF", sceneFrameOffset: 380 },
            { text: "anywhere", font: "prestige", size: 58, color: COLORS.darkMonitorGlow, sceneFrameOffset: 446, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Grab what you", font: "authority", size: 46, color: COLORS.accentSecondary, sceneFrameOffset: 505 },
            {
              text: "NEED",
              font: "monument",
              size: 62,
              color: "#085B3A",
              highlightBoxColor: COLORS.darkMonitorGlow,
              highlightTextColor: "#085B3A",
              highlightFrameOffset: 538,
              sceneFrameOffset: 538,
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },

  // SCENE 07: Print 10x Tickets, Exact Same Pizza (f2824 - f3428, 604f, Dark Void)
  // "Now watch what breaks if someone prints 10 times more tickets without making extra pizza. There's still the exact same pile of pizza on the table."
  {
    id: 7,
    slug: "s07_print_10x_tickets",
    startFrame: 2824,
    durationFrames: 604,
    luminance: "dark",
    transitionOut: "z_tumble",
    transitionDuration: 12,
    cameraMotion: "slow_push",
    cameraImpulses: [
      {
        frameOffset: 128, // "10 times"
        type: "shake",
        intensity: 0.92,
        durationFrames: 18,
      },
    ],
    lines: {
      spans1: [
        { text: "Print", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 0 },
        {
          text: "10×",
          font: "monument",
          size: 68,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 126,
          sceneFrameOffset: 126,
          kinetic: "heat_up",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 128,
            wordEndFrameOffset: 186,
            intensity: 1.0,
            impactColor: COLORS.darkCrimson,
            emitParticles: true,
          },
        },
        { text: "tickets", font: "authority", size: 52, color: COLORS.darkCrimson, sceneFrameOffset: 196, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Zero extra", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 250 },
        { text: "pizza", font: "prestige", size: 58, color: COLORS.darkMonitorGlow, sceneFrameOffset: 336, noTrailingSpace: true },
      ],
    },
    subBeats: [
      {
        startFrameOffset: 0,
        lines: {
          spans1: [
            { text: "Print", font: "authority", size: 52, color: "#FFFFFF", sceneFrameOffset: 0 },
            {
              text: "10×",
              font: "monument",
              size: 68,
              color: "#FFFFFF",
              highlightBoxColor: COLORS.darkCrimson,
              highlightTextColor: "#FFFFFF",
              highlightFrameOffset: 126,
              sceneFrameOffset: 126,
              kinetic: "heat_up",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 128,
                wordEndFrameOffset: 186,
                intensity: 1.0,
                impactColor: COLORS.darkCrimson,
                emitParticles: true,
              },
            },
            { text: "tickets", font: "authority", size: 52, color: COLORS.darkCrimson, sceneFrameOffset: 196, noTrailingSpace: true },
          ],
          spans2: [
            { text: "Zero extra", font: "authority", size: 48, color: COLORS.darkSecondary, sceneFrameOffset: 250 },
            { text: "pizza", font: "prestige", size: 58, color: COLORS.darkMonitorGlow, sceneFrameOffset: 336, noTrailingSpace: true },
          ],
          exitFrameOffset: 392,
        },
      },
      {
        startFrameOffset: 400,
        lines: {
          spans1: [
            { text: "EXACT SAME", font: "monument", size: 62, color: COLORS.darkCyan, sceneFrameOffset: 400, noTrailingSpace: true },
          ],
          spans2: [
            { text: "pizza pile", font: "prestige", size: 60, color: "#FFFFFF", sceneFrameOffset: 538, noTrailingSpace: true },
          ],
        },
      },
    ],
  },

  // SCENE 08: One Pizza Costs 10x More Tickets (f3428 - f3682, 254f, Light Studio)
  // "So now one pizza costs 10 times more tickets."
  {
    id: 8,
    slug: "s08_pizza_costs_10x_tickets",
    startFrame: 3428,
    durationFrames: 254,
    luminance: "light",
    transitionOut: "black_hole_iris",
    transitionDuration: 10,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      {
        frameOffset: 135, // "10"
        type: "impact_jolt",
        intensity: 0.95,
        durationFrames: 16,
      },
    ],
    lines: {
      spans1: [
        { text: "1 pizza", font: "prestige", size: 58, color: COLORS.lightText, sceneFrameOffset: 0 },
        { text: "now costs", font: "authority", size: 50, color: COLORS.lightSecondary, sceneFrameOffset: 114, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "10×",
          font: "monument",
          size: 70,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.lightCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 133,
          sceneFrameOffset: 133,
          kinetic: "collide",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 135,
            direction: "right",
            intensity: 0.95,
            emitParticles: true,
            impactColor: COLORS.lightCrimson,
          },
        },
        {
          text: "tickets",
          font: "authority",
          size: 56,
          color: COLORS.lightCrimson,
          sceneFrameOffset: 196,
          kinetic: "collide",
          kineticConfig: {
            triggerFrameOffset: 135,
            direction: "left",
            intensity: 0.85,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 09: Pocket Rule Resolution (f3682 - f4464, 782f, Dark Void)
  // "Here's the pocket rule. Money isn't the real treasure. It's just a thank you ticket for helping people. And tickets only stay strong when real stuff backs them up."
  {
    id: 9,
    slug: "s09_pocket_rule_resolution",
    startFrame: 3682,
    durationFrames: 782,
    luminance: "dark",
    transitionOut: "resolving_fade",
    transitionDuration: 45,
    cameraMotion: "float_rise",
    cameraImpulses: [
      {
        frameOffset: 591, // "real"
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
          exitFrameOffset: 142,
        },
      },
      {
        startFrameOffset: 150,
        lines: {
          spans1: [
            { text: "Money isn't", font: "authority", size: 52, color: COLORS.darkSecondary, sceneFrameOffset: 150, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "treasure",
              font: "prestige",
              size: 62,
              color: "#FFFFFF",
              strikethroughColor: COLORS.darkCrimson,
              strikethroughFrameOffset: 235,
              sceneFrameOffset: 230,
              noTrailingSpace: true,
            },
          ],
          exitFrameOffset: 318,
        },
      },
      {
        startFrameOffset: 325,
        lines: {
          spans1: [
            { text: "Thank-you", font: "prestige", size: 58, color: COLORS.darkMonitorGlow, sceneFrameOffset: 325 },
            { text: "ticket", font: "authority", size: 54, color: "#FFFFFF", sceneFrameOffset: 371, noTrailingSpace: true },
          ],
          spans2: [
            { text: "for helping", font: "human", size: 58, color: COLORS.darkResolutionCyan, sceneFrameOffset: 402, noTrailingSpace: true },
          ],
          exitFrameOffset: 482,
        },
      },
      {
        startFrameOffset: 490,
        lines: {
          spans1: [
            { text: "BACKED BY", font: "monument", size: 52, color: COLORS.darkSecondary, tracking: "0.16em", sceneFrameOffset: 490, noTrailingSpace: true },
          ],
          spans2: [
            {
              text: "REAL STUFF",
              font: "monument",
              size: 68,
              color: "#080808",
              highlightBoxColor: COLORS.darkResolutionCyan,
              highlightTextColor: "#080808",
              highlightFrameOffset: 589,
              sceneFrameOffset: 589,
              kinetic: "slam",
              emphasisTier: "peak",
              kineticConfig: {
                triggerFrameOffset: 591,
                intensity: 0.95,
                direction: "down",
                emitParticles: true,
                impactColor: COLORS.darkResolutionCyan,
              },
              noTrailingSpace: true,
            },
          ],
        },
      },
    ],
  },
];
