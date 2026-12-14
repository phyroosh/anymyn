import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ESSAY_COLORS, ESSAY_EASING, ESSAY_Z_INDEX, f30 } from "../tokens";

export interface HighlightRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface HighlightGlideProps {
  from: HighlightRect;
  to: HighlightRect;
  startFrame?: number;
  durationFrames?: number;
  strokeColor?: string;
  borderRadius?: number;
  strokeWidth?: number;
  opacity?: number;
}

/**
 * Table Cell / Row Highlight Glide:
 * Translates a rounded #EFF2FD stroke box smoothly between cells using Manim S-curve.
 */
export const HighlightGlide: React.FC<HighlightGlideProps> = ({
  from,
  to,
  startFrame = 0,
  durationFrames,
  strokeColor = ESSAY_COLORS.white,
  borderRadius = 12,
  strokeWidth = 3,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = durationFrames ?? f30(16, fps);

  const p = interpolate(frame, [startFrame, startFrame + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.highlightGlide,
  });

  const x = interpolate(p, [0, 1], [from.x, to.x]);
  const y = interpolate(p, [0, 1], [from.y, to.y]);
  const width = interpolate(p, [0, 1], [from.width, to.width]);
  const height = interpolate(p, [0, 1], [from.height, to.height]);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        borderRadius,
        border: `${strokeWidth}px solid ${strokeColor}`,
        boxSizing: "border-box",
        opacity,
        pointerEvents: "none",
        zIndex: ESSAY_Z_INDEX.foregroundUI,
      }}
    />
  );
};
