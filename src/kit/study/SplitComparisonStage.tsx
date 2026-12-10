import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../scene/fonts";
import { LuminanceType } from "../scene/types";
import { getStudyPalette, secToFrame } from "./types";

export interface ComparisonColumn {
  heading: string;
  badge?: string;
  tone?: "danger" | "success" | "neutral";
  points: string[];
  revealAtSec?: number;
}

export interface SplitComparisonStageProps {
  title: string;
  left: ComparisonColumn;
  right: ComparisonColumn;
  luminance: LuminanceType;
  sceneStartSec?: number;
}

/**
 * Side-by-side comparison stage for Common Exam Traps vs. Right Way,
 * before/after transformations, algorithm trade-offs, or English tone contrasts.
 */
export const SplitComparisonStage: React.FC<SplitComparisonStageProps> = ({
  title,
  left,
  right,
  luminance,
  sceneStartSec = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = getStudyPalette(luminance);

  const toneColor = (tone: ComparisonColumn["tone"]) => {
    if (tone === "danger") return palette.crimson;
    if (tone === "success") return palette.mint;
    return palette.cyan;
  };

  const renderColumn = (col: ComparisonColumn, isLeft: boolean) => {
    const color = toneColor(col.tone);
    const rf =
      col.revealAtSec === undefined
        ? 0
        : secToFrame(Math.max(0, col.revealAtSec - sceneStartSec), fps);
    // Zero-Blank-Frame: left column is always visible from frame 0
    const progress =
      isLeft || frame >= rf
        ? isLeft
          ? 1
          : spring({ frame: frame - rf, fps, config: { damping: 18, stiffness: 150 } })
        : 0.14;

    return (
      <div
        style={{
          flex: 1,
          padding: "24px 28px",
          borderRadius: 20,
          backgroundColor: palette.bg,
          border: `2.5px solid ${color}`,
          opacity: progress,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div
            style={{
              fontFamily: FONTS.authority,
              fontSize: 30,
              fontWeight: 800,
              color: palette.text,
            }}
          >
            {col.heading}
          </div>
          {col.badge && (
            <span
              style={{
                padding: "5px 14px",
                borderRadius: 999,
                backgroundColor: `${color}22`,
                border: `1.5px solid ${color}`,
                color,
                fontFamily: FONTS.authority,
                fontSize: 16,
                fontWeight: 800,
                textTransform: "uppercase",
              }}
            >
              {col.badge}
            </span>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {col.points.map((pt, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                fontFamily: FONTS.authority,
                fontSize: 24,
                fontWeight: 600,
                color: palette.secondary,
                lineHeight: 1.38,
              }}
            >
              <span style={{ color, fontWeight: 900 }}>•</span>
              <span>{pt}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "24px 28px",
        borderRadius: 24,
        backgroundColor: palette.surface,
        border: `2px solid ${palette.border}`,
        boxSizing: "border-box",
        gap: 18,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.authority,
          fontSize: 23,
          fontWeight: 800,
          color: palette.secondary,
          letterSpacing: "0.03em",
          textTransform: "uppercase",
        }}
      >
        {title}
      </div>

      <div style={{ flex: 1, display: "flex", gap: 22 }}>
        {renderColumn(left, true)}
        {renderColumn(right, false)}
      </div>
    </div>
  );
};
