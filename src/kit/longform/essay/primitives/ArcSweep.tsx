import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ESSAY_COLORS, ESSAY_EASING, f30 } from "../tokens";

export interface ArcSweepProps {
  cx: number;
  cy: number;
  radius: number;
  startDeg: number;
  endDeg: number;
  color?: string;
  strokeWidth?: number;
  startFrame?: number;
  durationFrames?: number;
  /** Draw an attached rotating radius vector from (cx, cy). */
  showVector?: boolean;
  /** Optional node badge arrival pulse at endDeg. */
  arrivalNodeLabel?: string;
  opacity?: number;
}

const degToRad = (deg: number) => (deg * Math.PI) / 180;

/**
 * Smooth Geometric Rotation & Concentric Arc Sweep:
 * Symmetrical S-curve rotation synchronized with arc strokeDashoffset + arrival pulse.
 */
export const ArcSweep: React.FC<ArcSweepProps> = ({
  cx,
  cy,
  radius,
  startDeg,
  endDeg,
  color = ESSAY_COLORS.blue,
  strokeWidth = 3.5,
  startFrame = 0,
  durationFrames,
  showVector = true,
  arrivalNodeLabel,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const span = Math.abs(endDeg - startDeg);
  const defaultDur = span >= 300 ? f30(60, fps) : f30(32, fps);
  const dur = durationFrames ?? defaultDur;

  const p = interpolate(frame, [startFrame, startFrame + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.smoothRotate,
  });

  if (p <= 0.002 || opacity <= 0.005) return null;

  const currentDeg = startDeg + (endDeg - startDeg) * p;
  const rStart = degToRad(startDeg);
  const rCurr = degToRad(currentDeg);

  const sx = cx + radius * Math.cos(rStart);
  const sy = cy + radius * Math.sin(rStart);
  const ex = cx + radius * Math.cos(rCurr);
  const ey = cy + radius * Math.sin(rCurr);

  const deltaDeg = currentDeg - startDeg;
  const largeArc = Math.abs(deltaDeg) > 180 ? 1 : 0;
  const sweepFlag = deltaDeg >= 0 ? 1 : 0;

  // Arrival node pulse over 12f @ 30fps (24f @ 60fps)
  const pulseStart = startFrame + dur;
  const pulseDur = f30(12, fps);
  const pulseT = interpolate(frame, [pulseStart, pulseStart + pulseDur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.arrivalPulse,
  });
  const nodeScale =
    frame < pulseStart ? 0 : pulseT < 0.5 ? 1 + 0.35 * (pulseT * 2) : 1 + 0.35 * (2 - pulseT * 2);

  const endRad = degToRad(endDeg);
  const nodeX = cx + radius * Math.cos(endRad);
  const nodeY = cy + radius * Math.sin(endRad);

  return (
    <g opacity={opacity}>
      {Math.abs(deltaDeg) >= 359.5 ? (
        <circle
          cx={cx}
          cy={cy}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
        />
      ) : (
        <path
          d={`M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} ${sweepFlag} ${ex.toFixed(2)} ${ey.toFixed(2)}`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      )}

      {showVector && (
        <line
          x1={cx}
          y1={cy}
          x2={ex}
          y2={ey}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      )}

      {arrivalNodeLabel && nodeScale > 0.01 && (
        <g transform={`translate(${nodeX}, ${nodeY}) scale(${nodeScale.toFixed(3)})`}>
          <circle r={11} fill={ESSAY_COLORS.canvas} stroke={color} strokeWidth={3} />
          <text
            y={-20}
            textAnchor="middle"
            fill={color}
            fontSize={24}
            fontFamily="CMU Serif, Georgia, serif"
          >
            {arrivalNodeLabel}
          </text>
        </g>
      )}
    </g>
  );
};
