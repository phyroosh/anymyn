export const COLORS = {
  // Dark Void
  darkBg: "#080808",
  darkText: "#FFFFFF",
  darkSecondary: "#B8B8B8",
  darkCrimson: "#D32F2F",
  darkMint: "#22A06B",
  darkCyan: "#00E5FF",
  darkResolutionCyan: "#38E1E5",
  darkMonitorGlow: "#FFF0BD",

  // Light Studio Cyc
  lightBg: "#EBEBEB",
  lightText: "#191919",
  lightSecondary: "#525252",
  lightCrimson: "#D32F2F",
  lightMint: "#22A06B",

  // Jewel-Tone Accent Canvas (Deep Emerald)
  accentBg: "#085B3A",
  accentText: "#FFFFFF",
  accentSecondary: "#C8E6D9",
} as const;

export const SAFE_ZONE = {
  width: 1080,
  height: 1920,
  fps: 60,

  // Golden Action Box (Y: 280 to 1280, X: 90 to 990)
  minX: 90,
  maxX: 990,
  actionWidth: 900,
  actionHeight: 1000,

  // Vertical Dead Zones
  topDeadZoneMaxY: 260,
  bottomDeadZoneMinY: 1350,

  heroVisualTop: 300,
  heroVisualHeight: 480,

  typographyTop: 820,
  typographyHeight: 420,
} as const;

export type LuminanceType = "dark" | "light" | "accent";

export interface BrandTheme {
  accentBg?: string;
  accentText?: string;
  accentSecondary?: string;
  accentVignette?: string;
}

export type TransitionType =
  | "diagonal_slice"
  | "black_hole_iris"
  | "whip_pan_right"
  | "whip_pan_left"
  | "floor_dive"
  | "epiphany_flash"
  | "z_tumble"
  | "resolving_fade";

export type CameraMotionType =
  | "slow_push"
  | "gentle_pullback"
  | "pan_lr"
  | "pan_rl"
  | "float_rise"
  | "static";

/**
 * Physical performance presets turning words into expressive actors synced to narration.
 */
export type KineticBehavior =
  | "none"
  | "slam"
  | "shatter"
  | "collide"
  | "tremble"
  | "stretch"
  | "heat_up"
  | "scatter"
  | "morph"
  | "hinge_3d"
  | "type_strike";

/**
 * Selective impact budget tier: reserve `"peak"` for hooks, punchlines, and emotional hits.
 */
export type EmphasisTier = "ambient" | "anchor" | "peak";

export interface KineticWordConfig {
  /** Scene-local frame when the climax/impact strikes (defaults to sceneFrameOffset). */
  triggerFrameOffset?: number;
  /** Optional scene-local Whisper word end frame (used for sustained stretch/heat duration). */
  wordEndFrameOffset?: number;
  /** Tension ramp frames before triggerFrameOffset (e.g., heat/tremble before shatter). */
  buildupFrames?: number;
  /** Hold frames after trigger before spring-settling back to baseline. */
  holdFrames?: number;
  /** Effect strength multiplier (0.4 - 1.5, default 1.0). */
  intensity?: number;
  /** Motion vector for slam, collide, scatter, or morph. */
  direction?: "left" | "right" | "up" | "down" | "center";
  /** Accent hex override at impact/heat climax (e.g., #D32F2F, #00E5FF). */
  impactColor?: string;
  /** Emit deterministic SVG shards, sparks, embers, or dust on impact. */
  emitParticles?: boolean;
  /** Propagates kinetic shockwave & knockback into the adjacent next TextSpan. */
  transferImpactToNext?: boolean;
  /** Stagger or split physics across individual glyphs. */
  perCharacter?: boolean;
}

export type CameraImpulseType =
  | "punch_in"
  | "shake"
  | "impact_jolt"
  | "tilt_kick"
  | "whip_snap";

/**
 * Beat-locked additive camera impulse layered over continuous cameraMotion.
 */
export interface CameraImpulse {
  frameOffset: number;
  type: CameraImpulseType;
  intensity?: number;
  durationFrames?: number;
  direction?: "left" | "right" | "up" | "down";
}

export interface TextSpan {
  text: string;
  font: "authority" | "prestige" | "human" | "monument";
  size?: number;
  color?: string;
  tracking?: string;
  sceneFrameOffset?: number;
  highlightBoxColor?: string;
  highlightTextColor?: string;
  highlightFrameOffset?: number;
  underlineColor?: string;
  underlineFrameOffset?: number;
  strikethroughColor?: string;
  strikethroughFrameOffset?: number;
  noTrailingSpace?: boolean;
  /** Physical word performance mode (defaults to "none" for crisp editorial snap). */
  kinetic?: KineticBehavior;
  /** Fine-tuned timing, physics, and particle parameters for kinetic performance. */
  kineticConfig?: KineticWordConfig;
  /** Selective impact budget tier for clarity and hierarchy. */
  emphasisTier?: EmphasisTier;
}

export interface SceneLine {
  line1?: string;
  line2?: string;
  line3?: string;
  spans1?: TextSpan[];
  spans2?: TextSpan[];
  spans3?: TextSpan[];
  font1?: "authority" | "prestige" | "human" | "monument";
  font2?: "authority" | "prestige" | "human" | "monument";
  font3?: "authority" | "prestige" | "human" | "monument";
  size1?: number;
  size2?: number;
  size3?: number;
  color1?: string;
  color2?: string;
  color3?: string;
  tracking1?: string;
  tracking2?: string;
  tracking3?: string;
  exitFrameOffset?: number;
}

export interface SubBeat {
  startFrameOffset: number;
  lines: SceneLine;
}

export interface SceneMeta {
  id: number;
  slug: string;
  startFrame: number;
  durationFrames: number;
  luminance: LuminanceType;
  transitionOut: TransitionType;
  transitionDuration: number;
  cameraMotion?: CameraMotionType;
  /** Beat-locked additive camera impulses (punch-in, shake, impact jolt, tilt, whip). */
  cameraImpulses?: CameraImpulse[];
  lines: SceneLine;
  subBeats?: SubBeat[];
}
