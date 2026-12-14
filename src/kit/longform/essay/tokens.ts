import { Easing } from "remotion";

/**
 * Programmatic Mathematical Explainer / Visual Essay Design System
 * Scaled strictly 1.5x from 1280x720 baseline to 1920x1080 @ 60 FPS (2x frame counts).
 */

export const ESSAY_COLORS = {
  // Fixed Deep Midnight Navy canvas (never pure #000000)
  canvas: "#0B0E20",
  // Subtle coordinate grid & isometric lattice (~8% luminance lift)
  grid: "#1D2038",
  // Axes & geometric unit circles (2-3px @ 1080p)
  axis: "#6E758C",
  // Muted secondary text: chapter breadcrumbs, degree ticks, subtext
  slate: "#A3A9BC",
  // Primary prose, formulas, selection stroke, origin dot
  white: "#EFF2FD",
  // Bottom-third subtitle core
  subtitleCore: "#FFFFFF",

  // Tri-Color Semantic Lock (equal perceived luminance L* ≈ 75–82)
  gold: "#EFC565", // Concept A / Primary Emphasis / Free Wealth
  blue: "#59C0DF", // Concept B / Effort / Protected / Take-Home
  coral: "#E07890", // Concept C / Friction / Shrinkage / Taxes
} as const;

export type SemanticAccentRole = "gold" | "blue" | "coral" | "white" | "slate";

export const SEMANTIC_HEX: Record<SemanticAccentRole, string> = {
  gold: ESSAY_COLORS.gold,
  blue: ESSAY_COLORS.blue,
  coral: ESSAY_COLORS.coral,
  white: ESSAY_COLORS.white,
  slate: ESSAY_COLORS.slate,
};

export const ESSAY_STAGE = {
  width: 1920,
  height: 1080,
  fps: 60,

  // Top-left numbered chapter breadcrumb (x = 3.0%, y = 5.3%)
  breadcrumbX: 57,
  breadcrumbY: 57,
  breadcrumbFontSize: 36,

  // Persistent 1-line bottom-third subtitle zone (bottom = 4.7%)
  subtitleBottom: 51,
  subtitleFontSize: 34,
  subtitleMaxWidth: 1660,

  // Dual-Pane Teaching Split (maintains 65-80% open #0B0E20 negative space)
  leftPane: {
    x: 105, // 5.5%
    y: 144,
    width: 797, // to ~47%
    height: 760,
  },
  gutterWidth: 135, // ~7%
  rightPane: {
    x: 1037, // 54%
    y: 144,
    width: 787, // to ~95%
    height: 760,
  },
  centeredStage: {
    x: 160,
    y: 144,
    width: 1600,
    height: 760,
  },
} as const;

/**
 * Convert a 30 fps beat/primitive duration into the active timeline fps (default 60 fps).
 */
export const f30 = (framesAt30: number, fps: number = ESSAY_STAGE.fps): number =>
  Math.max(1, Math.round(framesAt30 * (fps / 30)));

/**
 * Symmetrical S-curves & Manim easing presets (zero spring overshoot, zero bounce).
 */
export const ESSAY_EASING = {
  writeLatex: Easing.bezier(0.25, 0.1, 0.25, 1.0),
  growArrow: Easing.bezier(0.22, 1.0, 0.36, 1.0),
  smoothRotate: Easing.bezier(0.45, 0.0, 0.55, 1.0),
  arrivalPulse: Easing.bezier(0.33, 1.0, 0.68, 1.0),
  highlightGlide: Easing.bezier(0.42, 0.0, 0.58, 1.0),
  chapterClear: Easing.bezier(0.4, 0.0, 0.2, 1.0),
  linear: Easing.linear,
} as const;

export const ESSAY_Z_INDEX = {
  canvas: 0,
  grid: 10,
  ghosted: 20,
  axes: 30,
  activeGeometry: 40,
  foregroundUI: 50,
  chrome: 60,
} as const;
