import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ESSAY_COLORS, ESSAY_EASING, f30 } from "../tokens";

export interface ProofStrikeoutProps {
  width: number;
  height: number;
  /** Scene-local frame when the first diagonal stroke begins. */
  startFrame: number;
  /** Duration per diagonal stroke (18f @ 30fps = 36f @ 60fps). */
  strokeFrames?: number;
  children: React.ReactNode;
}

/**
 * Proof-by-Contradiction / Refutation X-Out:
 * Draws two diagonal #A3A9BC strokes (4.5px @ 1080p) while dimming the refuted block to 35%.
 */
export const ProofStrikeout: React.FC<ProofStrikeoutProps> = ({
  width,
  height,
  startFrame,
  strokeFrames,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const perStroke = strokeFrames ?? f30(18, fps);

  const s1 = interpolate(frame, [startFrame, startFrame + perStroke], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.writeLatex,
  });

  const s2Start = startFrame + Math.round(perStroke * 0.55);
  const s2 = interpolate(frame, [s2Start, s2Start + perStroke], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.writeLatex,
  });

  const dimOpacity = interpolate(
    frame,
    [startFrame, startFrame + perStroke * 1.4],
    [1, 0.35],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div style={{ position: "relative", width, height }}>
      <div style={{ opacity: dimOpacity }}>{children}</div>
      {s1 > 0 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <line
            x1={10}
            y1={10}
            x2={10 + (width - 20) * s1}
            y2={10 + (height - 20) * s1}
            stroke={ESSAY_COLORS.slate}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          {s2 > 0 && (
            <line
              x1={width - 10}
              y1={10}
              x2={width - 10 - (width - 20) * s2}
              y2={10 + (height - 20) * s2}
              stroke={ESSAY_COLORS.slate}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          )}
        </svg>
      )}
    </div>
  );
};
