import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { getGentleHover } from "./physics";

export interface GlideCutoutProps {
  src: string;
  width: number;
  height: number;
  startFrame?: number;
  slideFrom?: "none" | "bottom" | "left" | "right" | "top";
  hoverPx?: number;
  hoverSpeed?: number;
  rotateDeg?: number;
  scaleTo?: number;
  opacity?: number;
  filterExtra?: string;
  style?: React.CSSProperties;
}

const SMOOTH_OUT = Easing.out(Easing.cubic);

/**
 * Layer 2 (Hero Cutout): Glides in with pure Easing.out(cubic) over 26f,
 * full sub-pixel translate3d + GPU compositing (zero quantization stutter).
 */
export const GlideCutout: React.FC<GlideCutoutProps> = ({
  src,
  width,
  height,
  startFrame = 0,
  slideFrom = "bottom",
  hoverPx = 5,
  hoverSpeed = 46,
  rotateDeg = 0,
  scaleTo = 1.0,
  opacity = 1,
  filterExtra,
  style,
}) => {
  const frame = useCurrentFrame();
  if (startFrame > 0 && frame < startFrame) return null;

  const isInitial = startFrame === 0;
  const p = isInitial
    ? 1
    : interpolate(frame, [startFrame, startFrame + 26], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: SMOOTH_OUT,
      });

  const dist = 36;
  const dx =
    slideFrom === "left"
      ? (1 - p) * -dist
      : slideFrom === "right"
        ? (1 - p) * dist
        : 0;
  const dy =
    slideFrom === "bottom"
      ? (1 - p) * dist
      : slideFrom === "top"
        ? (1 - p) * -dist
        : 0;

  const hoverY = hoverPx > 0 ? getGentleHover(frame - startFrame, hoverSpeed, hoverPx) * p : 0;
  const scale = interpolate(p, [0, 1], [0.94, scaleTo]);

  const baseShadow = "drop-shadow(0 24px 38px rgba(15, 23, 42, 0.22))";
  const combinedFilter = [baseShadow, filterExtra].filter(Boolean).join(" ");

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: p * opacity,
        transform: `translate3d(${dx}px, ${dy + hoverY}px, 0) scale(${scale}) rotate(${rotateDeg}deg)`,
        willChange: "transform, opacity",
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
