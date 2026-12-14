import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ESSAY_COLORS, ESSAY_EASING, f30 } from "../tokens";

export interface GrowArrowProps {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  color?: string;
  strokeWidth?: number;
  headSize?: number;
  startFrame?: number;
  durationFrames?: number;
  opacity?: number;
  dashed?: boolean;
}

/**
 * Origin Vector Grow: tail locked strictly at (x0, y0), trimming shaft 0% -> 100%
 * with a crisp arrowhead tracking the live tip.
 */
export const GrowArrow: React.FC<GrowArrowProps> = ({
  x0,
  y0,
  x1,
  y1,
  color = ESSAY_COLORS.gold,
  strokeWidth = 3.5,
  headSize = 15,
  startFrame = 0,
  durationFrames,
  opacity = 1,
  dashed = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = durationFrames ?? f30(22, fps);

  const p = interpolate(frame, [startFrame, startFrame + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.growArrow,
  });

  if (p <= 0.005 || opacity <= 0.005) return null;

  const dx = x1 - x0;
  const dy = y1 - y0;
  const totalLen = Math.hypot(dx, dy);
  if (totalLen < 1e-3) return null;

  const ux = dx / totalLen;
  const uy = dy / totalLen;
  const tipX = x0 + dx * p;
  const tipY = y0 + dy * p;

  const activeHead = Math.min(headSize, totalLen * p * 0.45);
  const shaftEndX = tipX - ux * (activeHead * 0.72);
  const shaftEndY = tipY - uy * (activeHead * 0.72);

  const perpX = -uy;
  const perpY = ux;
  const baseLeftX = tipX - ux * activeHead + perpX * (activeHead * 0.44);
  const baseLeftY = tipY - uy * activeHead + perpY * (activeHead * 0.44);
  const baseRightX = tipX - ux * activeHead - perpX * (activeHead * 0.44);
  const baseRightY = tipY - uy * activeHead - perpY * (activeHead * 0.44);

  return (
    <g opacity={opacity}>
      <line
        x1={x0}
        y1={y0}
        x2={shaftEndX}
        y2={shaftEndY}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? "8 7" : undefined}
      />
      <polygon
        points={`${tipX},${tipY} ${baseLeftX},${baseLeftY} ${baseRightX},${baseRightY}`}
        fill={color}
      />
    </g>
  );
};
