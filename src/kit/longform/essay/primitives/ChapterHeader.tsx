import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ESSAY_FONT_FAMILY, ESSAY_FONT_WEIGHT } from "../fonts";
import { ESSAY_COLORS, ESSAY_STAGE, ESSAY_Z_INDEX, f30 } from "../tokens";

export interface ChapterHeaderProps {
  /** Numbered sentence-case breadcrumb, e.g. "1 From paycheck to four jars". */
  title: string;
  /** Optional previous breadcrumb for in-place spatial continuity crossfade. */
  previousTitle?: string;
  /** Scene-local frame when the crossfade starts (defaults to 0). */
  crossfadeStartFrame?: number;
  /** Crossfade duration in current fps (defaults to 12f @ 30fps = 24f @ 60fps). */
  crossfadeFrames?: number;
  opacity?: number;
}

/**
 * Persistent Top-Left Chapter Breadcrumb locked at x = 3.0% (57px), y = 5.3% (57px).
 */
export const ChapterHeader: React.FC<ChapterHeaderProps> = ({
  title,
  previousTitle,
  crossfadeStartFrame = 0,
  crossfadeFrames,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = crossfadeFrames ?? f30(12, fps);

  let prevAlpha = 0;
  let nextAlpha = 1;

  if (previousTitle && previousTitle !== title) {
    const p = interpolate(
      frame,
      [crossfadeStartFrame, crossfadeStartFrame + dur],
      [0, 1],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    prevAlpha = 1 - p;
    nextAlpha = p;
  }

  const baseStyle: React.CSSProperties = {
    position: "absolute",
    top: ESSAY_STAGE.breadcrumbY,
    left: ESSAY_STAGE.breadcrumbX,
    fontFamily: ESSAY_FONT_FAMILY,
    fontWeight: ESSAY_FONT_WEIGHT,
    fontSize: ESSAY_STAGE.breadcrumbFontSize,
    lineHeight: 1.15,
    color: ESSAY_COLORS.slate,
    letterSpacing: "0.01em",
    margin: 0,
    pointerEvents: "none",
    zIndex: ESSAY_Z_INDEX.chrome,
    whiteSpace: "nowrap",
  };

  return (
    <>
      {prevAlpha > 0.01 && previousTitle && (
        <div style={{ ...baseStyle, opacity: prevAlpha * opacity }}>
          {previousTitle}
        </div>
      )}
      {nextAlpha > 0.01 && (
        <div style={{ ...baseStyle, opacity: nextAlpha * opacity }}>
          {title}
        </div>
      )}
    </>
  );
};
