import { LONGFORM_SAFE_ZONE, LongformSceneMeta, LongformVideoConfig } from "../kit/longform";
import { COLORS } from "../kit/scene/types";

export const VIDEO_CONFIG: LongformVideoConfig = {
  width: LONGFORM_SAFE_ZONE.width,
  height: LONGFORM_SAFE_ZONE.height,
  fps: LONGFORM_SAFE_ZONE.fps,
  totalFrames: 360,
};

export const SCENES: LongformSceneMeta[] = [
  // SCENE 01: Hook — Dark Void (#080808), split_hero_left
  {
    id: 1,
    slug: "s01_silent_multiplier_hook",
    chapterTitle: "Why Quiet Money Multiplies",
    startFrame: 0,
    durationFrames: 120,
    luminance: "dark",
    widescreenLayout: "split_hero_left",
    transitionOut: "whip_pan_right",
    transitionDuration: 10,
    cameraMotion: "slow_push",
    cameraImpulses: [
      { frameOffset: 38, type: "punch_in", intensity: 0.88, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "TEN", font: "monument", size: 78, color: COLORS.darkCyan, sceneFrameOffset: 0 },
        { text: "quiet years", font: "authority", size: 60, color: "#FFFFFF", sceneFrameOffset: 10, noTrailingSpace: true },
      ],
      spans2: [
        { text: "beat one", font: "prestige", size: 60, color: COLORS.darkSecondary, sceneFrameOffset: 24 },
        {
          text: "LUCKY MONTH",
          font: "monument",
          size: 72,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.darkCrimson,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 36,
          sceneFrameOffset: 36,
          kinetic: "slam",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 38,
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

  // SCENE 02: Pivot — Light Studio (#EBEBEB), split_hero_right
  {
    id: 2,
    slug: "s02_automate_first_rule",
    chapterTitle: "Pay Yourself First",
    startFrame: 120,
    durationFrames: 120,
    luminance: "light",
    widescreenLayout: "split_hero_right",
    transitionOut: "diagonal_slice",
    transitionDuration: 12,
    cameraMotion: "pan_lr",
    cameraImpulses: [
      { frameOffset: 36, type: "impact_jolt", intensity: 0.84, durationFrames: 14 },
    ],
    lines: {
      spans1: [
        { text: "move", font: "authority", size: 58, color: COLORS.lightSecondary, sceneFrameOffset: 0 },
        { text: "first", font: "prestige", size: 68, color: COLORS.lightText, sceneFrameOffset: 10, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "$500/MO",
          font: "monument",
          size: 80,
          color: "#FFFFFF",
          highlightBoxColor: COLORS.lightMint,
          highlightTextColor: "#FFFFFF",
          highlightFrameOffset: 34,
          sceneFrameOffset: 34,
          kinetic: "hinge_3d",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 36,
            intensity: 0.9,
            impactColor: COLORS.lightMint,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },

  // SCENE 03: Resolution — Jewel-Tone Emerald Accent (#085B3A), stacked_cinema
  {
    id: 3,
    slug: "s03_snowball_compounding",
    chapterTitle: "The Snowball Effect",
    startFrame: 240,
    durationFrames: 120,
    luminance: "accent",
    widescreenLayout: "stacked_cinema",
    transitionOut: "resolving_fade",
    transitionDuration: 18,
    cameraMotion: "gentle_pullback",
    cameraImpulses: [
      { frameOffset: 34, type: "punch_in", intensity: 0.85, durationFrames: 16 },
    ],
    lines: {
      spans1: [
        { text: "with", font: "human", size: 62, color: COLORS.accentSecondary, sceneFrameOffset: 0 },
        { text: "ZERO", font: "monument", size: 78, color: COLORS.darkResolutionCyan, sceneFrameOffset: 10 },
        { text: "willpower", font: "authority", size: 62, color: "#FFFFFF", sceneFrameOffset: 20, noTrailingSpace: true },
      ],
      spans2: [
        {
          text: "$100,000",
          font: "monument",
          size: 86,
          color: COLORS.darkMonitorGlow,
          sceneFrameOffset: 32,
          kinetic: "stretch",
          emphasisTier: "peak",
          kineticConfig: {
            triggerFrameOffset: 34,
            wordEndFrameOffset: 68,
            intensity: 0.85,
            impactColor: COLORS.darkMonitorGlow,
          },
          noTrailingSpace: true,
        },
      ],
    },
  },
];
