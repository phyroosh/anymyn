import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SpringPresetName, getIdleFloat, getMotionSpring } from "./physics";

export interface SpringCutoutProps {
  /** Path relative to public/ */
  src: string;
  width: number;
  height: number;
  startFrame?: number;
  preset?: SpringPresetName;
  slideFrom?: "none" | "bottom" | "left" | "right" | "top";
  /** Gentle continuous idle float after entrance settles (0 disables). */
  idleFloatPx?: number;
  idleSpeed?: number;
  /** Static tilt degrees or continuous sway. */
  rotateDeg?: number;
  softShadow?: boolean;
  scaleTo?: number;
  opacity?: number;
  filterExtra?: string;
  style?: React.CSSProperties;
}

/**
 * Layer 2 (Hero Cutout): Real-world cutout animated with After Effects-style spring()
 * overshoot + settle, drop-shadow depth, and subtle continuous idle float.
 */
export const SpringCutout: React.FC<SpringCutoutProps> = ({
  src,
  width,
  height,
  startFrame = 0,
  preset = "snappyPop",
  slideFrom = "bottom",
  idleFloatPx = 7,
  idleSpeed = 24,
  rotateDeg = 0,
  softShadow = true,
  scaleTo = 1.0,
  opacity = 1,
  filterExtra,
  style,
}) => {
  const frame = useCurrentFrame();
  if (startFrame > 0 && frame < startFrame) return null;

  const s = getMotionSpring(frame, startFrame, preset);
  const alpha = startFrame === 0 ? Math.max(0.92, Math.min(1, s * 1.4)) : Math.min(1, s * 1.5);

  const offset = 52;
  const dx =
    slideFrom === "left"
      ? (1 - s) * -offset
      : slideFrom === "right"
        ? (1 - s) * offset
        : 0;
  const dy =
    slideFrom === "bottom"
      ? (1 - s) * offset
      : slideFrom === "top"
        ? (1 - s) * -offset
        : 0;

  const idleY = idleFloatPx > 0 ? getIdleFloat(frame - startFrame, idleSpeed, idleFloatPx) * Math.min(1, s) : 0;
  const scale = interpolate(s, [0, 1], [0.76, scaleTo]);

  const shadowFilter = softShadow ? "drop-shadow(0 24px 36px rgba(0, 0, 0, 0.55))" : "";
  const combinedFilter = [shadowFilter, filterExtra].filter(Boolean).join(" ") || undefined;

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: alpha * opacity,
        transform: `translate(${dx.toFixed(1)}px, ${(dy + idleY).toFixed(1)}px) scale(${scale.toFixed(3)}) rotate(${rotateDeg}deg)`,
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
          filter: combinedFilter,
        }}
      />
    </div>
  );
};
