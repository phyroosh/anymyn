import { LONGFORM_SAFE_ZONE, LongformWidescreenLayout } from "../longform/types";
import { LuminanceType, SceneMeta } from "../scene/types";

export const STUDY_CANVAS = {
  width: LONGFORM_SAFE_ZONE.width, // 1920
  height: LONGFORM_SAFE_ZONE.height, // 1080
  marginX: LONGFORM_SAFE_ZONE.marginX, // 120
  marginY: LONGFORM_SAFE_ZONE.marginY, // 80
  actionWidth: LONGFORM_SAFE_ZONE.actionWidth, // 1680
  actionHeight: LONGFORM_SAFE_ZONE.actionHeight, // 920
} as const;

export const STUDY_CANVAS_SHORT = {
  width: 1080,
  height: 1920,
  marginX: 72,
  marginY: 110,
  actionWidth: 936,
  actionHeight: 1700,
} as const;

export type StudyFormat = "longform" | "shortform";

export interface NiosExamNotes {
  board?: string;
  syllabusCode?: string;
  bookDefinition: string;
  mustWriteKeywords?: string[];
  formula?: string;
  siUnit?: string;
  examTip?: string;
  markWeight?: string;
}

export type StudyRenderPreset = "live" | "draft" | "crisp";

export const PRESET_FPS: Record<StudyRenderPreset, number> = {
  live: 30,
  draft: 24,
  crisp: 30,
};

/**
 * Convert seconds to integer frames using runtime video fps so live preview (30fps),
 * draft MP4 (24fps), and crisp MP4 (30fps) stay locked to audio timestamps.
 */
export const secToFrame = (sec: number, fps: number): number =>
  Math.max(0, Math.round(sec * fps));

export type MathToken =
  | {
      kind: "symbol" | "operator" | "text";
      value: string;
      accent?: string;
      highlightAtSec?: number;
      intuitionLabel?: string;
    }
  | {
      kind: "sup" | "sub";
      base: string;
      script: string;
      accent?: string;
      highlightAtSec?: number;
      intuitionLabel?: string;
    }
  | {
      kind: "fraction";
      numerator: string;
      denominator: string;
      accent?: string;
      highlightAtSec?: number;
      intuitionLabel?: string;
    };

export interface EquationStep {
  id: string;
  revealAtSec: number;
  tokens: MathToken[];
  annotation: string;
  accentColor?: string;
}

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number; // 0..1000 normalized SVG viewBox
  y: number; // 0..560 normalized SVG viewBox
  width?: number;
  height?: number;
  color?: string;
  revealAtSec?: number;
  shape?: "box" | "pill" | "circle";
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  color?: string;
  revealAtSec?: number;
  dashed?: boolean;
}

export interface DiagramVector {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  color?: string;
  revealAtSec?: number;
}

export interface QuoteSegment {
  text: string;
  tag?: string;
  highlightColor?: string;
  revealAtSec?: number;
  note?: string;
}

export interface DependencyMapNode {
  id: string;
  name: string;
  state: "mastered" | "current" | "next" | "primer";
}

export interface PauseCheckpointConfig {
  prompt: string;
  hint?: string;
  startSec: number;
  durationSec: number;
  answerPreview?: string;
}

export interface StudySceneMeta extends Omit<SceneMeta, "startFrame" | "durationFrames" | "transitionDuration"> {
  startSec: number;
  durationSec: number;
  transitionDurationSec?: number;
  conceptBadge?: string;
  format?: StudyFormat;
  widescreenLayout?: LongformWidescreenLayout | "full_stage";
}

export const getStudyPalette = (luminance: LuminanceType) => {
  if (luminance === "light") {
    return {
      bg: "#EBEBEB",
      surface: "rgba(255,255,255,0.88)",
      border: "rgba(25,25,25,0.14)",
      text: "#191919",
      secondary: "#525252",
      accent: "#085B3A",
      crimson: "#D32F2F",
      mint: "#22A06B",
      cyan: "#0284C7",
    };
  }
  if (luminance === "accent") {
    return {
      bg: "#085B3A",
      surface: "rgba(6,44,28,0.68)",
      border: "rgba(255,255,255,0.18)",
      text: "#FFFFFF",
      secondary: "#C8E6D9",
      accent: "#38E1E5",
      crimson: "#FF6B6B",
      mint: "#6EE7B7",
      cyan: "#38E1E5",
    };
  }
  return {
    bg: "#080808",
    surface: "rgba(255,255,255,0.06)",
    border: "rgba(255,255,255,0.14)",
    text: "#FFFFFF",
    secondary: "#B8B8B8",
    accent: "#00E5FF",
    crimson: "#EF4444",
    mint: "#22A06B",
    cyan: "#00E5FF",
  };
};
