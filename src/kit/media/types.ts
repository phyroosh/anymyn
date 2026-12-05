import { LuminanceType } from "../scene/types";

export interface AssetFocusPoint {
  x: number; // normalized 0..1 within image bounds
  y: number; // normalized 0..1 within image bounds
}

export interface CalloutSpec {
  id: string;
  label: string;
  sublabel?: string;
  anchor: AssetFocusPoint;
  labelOffset: { dx: number; dy: number };
  triggerFrameOffset: number;
  accentColor?: string;
}

export interface PreparedAssetRef {
  id: string;
  src: string;
  originalSrc?: string;
  plateSrc?: string;
  width: number;
  height: number;
  isCutout: boolean;
  dominantHex: string;
  meanLuminance: number;
  focus: AssetFocusPoint;
  attribution?: string;
  isAiGenerated?: boolean;
}

export type CompositionMode =
  | "parallax_composite"
  | "hero_cutout"
  | "masked_card"
  | "split_compare"
  | "hybrid_photo_svg"
  | "pure_svg";

export type RevealStyle =
  | "iris_circle"
  | "diagonal_wipe"
  | "rounded_card"
  | "split_curtain"
  | "editorial_arch";

export type EntranceStyle =
  | "spring_pop"
  | "slide_up"
  | "slide_left"
  | "slide_right"
  | "tilt_settle";

export interface SceneAssetBundle {
  sceneId: number;
  mode: CompositionMode;
  primary: PreparedAssetRef;
  environmentPlate?: PreparedAssetRef;
  supporting?: PreparedAssetRef[];
  callouts?: CalloutSpec[];
}

export interface FittedFrameRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Compute centered aspect-fit dimensions inside the 900x460 Hero Box. */
export function computeFittedRect(
  srcWidth: number,
  srcHeight: number,
  maxWidth: number,
  maxHeight: number,
  containerWidth: number = 900,
  containerHeight: number = 460
): FittedFrameRect {
  const safeW = Math.max(1, srcWidth);
  const safeH = Math.max(1, srcHeight);
  const scale = Math.min(maxWidth / safeW, maxHeight / safeH);
  const width = Math.round(safeW * scale);
  const height = Math.round(safeH * scale);
  return {
    left: Math.round((containerWidth - width) / 2),
    top: Math.round((containerHeight - height) / 2),
    width,
    height,
  };
}

export function getDefaultAccentForLuminance(luminance: LuminanceType): string {
  if (luminance === "light") return "#D32F2F";
  if (luminance === "accent") return "#38E1E5";
  return "#00E5FF";
}
