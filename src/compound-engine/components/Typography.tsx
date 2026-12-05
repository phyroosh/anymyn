import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../fonts";
import { COLORS, LuminanceType, SceneLine } from "../constants";

interface TypographyStackProps {
  lines: SceneLine;
  luminance: LuminanceType;
}

export const TypographyStack: React.FC<TypographyStackProps> = ({
  lines,
  luminance,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textColor = luminance === "light" ? COLORS.lightText : COLORS.darkText;

  // Snappy spring entrance for Line 1 starting at localFrame = 0
  const spring1 = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale1 = interpolate(spring1, [0, 1], [0.94, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity1 = interpolate(spring1, [0, 1], [0.3, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY1 = interpolate(spring1, [0, 1], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Snappy spring entrance for Line 2 starting at localFrame = 4
  const spring2 = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale2 = interpolate(spring2, [0, 1], [0.94, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity2 = interpolate(spring2, [0, 1], [0.3, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY2 = interpolate(spring2, [0, 1], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Snappy spring entrance for Line 3 starting at localFrame = 8
  const spring3 = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale3 = interpolate(spring3, [0, 1], [0.94, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity3 = interpolate(spring3, [0, 1], [0.3, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY3 = interpolate(spring3, [0, 1], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Continuous subtle alive drift
  const driftY = Math.sin((frame / 18) * Math.PI) * 2;

  // Highlight Box Wipe Progress (10 frames)
  const highlightProgress = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const renderHighlightedLine = (
    text: string,
    lineIndex: 1 | 2 | 3
  ) => {
    if (lines.highlightWord && lines.highlightLineIndex === lineIndex && text.includes(lines.highlightWord)) {
      const parts = text.split(lines.highlightWord);
      return (
        <>
          {parts[0]}
          <span
            style={{
              position: "relative",
              display: "inline-block",
              padding: "4px 18px",
              color: lines.highlightTextColor,
              borderRadius: 8,
              margin: "0 6px",
              zIndex: 5,
            }}
          >
            {/* Wiping Highlight Box */}
            <span
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: lines.highlightColor,
                borderRadius: 8,
                transformOrigin: "left center",
                transform: `scaleX(${highlightProgress})`,
                boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
                zIndex: -1,
              }}
            />
            {lines.highlightWord}
          </span>
          {parts[1]}
        </>
      );
    }
    return text;
  };

  return (
    <div
      style={{
        position: "absolute",
        top: 550, // inside Golden Box: 280 + 550 = 830px to ~1180px
        left: 0,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        transform: `translateY(${driftY}px)`,
        padding: "0 20px",
        boxSizing: "border-box",
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      {/* Line 1 */}
      <div
        style={{
          fontFamily: FONTS.authority,
          fontSize: lines.line3 ? 46 : 56,
          fontWeight: 800,
          color: textColor,
          letterSpacing: "-0.025em",
          lineHeight: 1.2,
          transform: `translateY(${translateY1}px) scale(${scale1})`,
          opacity: opacity1,
          marginBottom: 12,
        }}
      >
        {renderHighlightedLine(lines.line1, 1)}
      </div>

      {/* Line 2 */}
      <div
        style={{
          fontFamily: lines.line2 === "COMPOUNDING" ? FONTS.monument : FONTS.prestige,
          fontSize: lines.line2 === "COMPOUNDING" ? 78 : lines.line3 ? 54 : 64,
          fontWeight: 900,
          color: lines.line2 === "COMPOUNDING" ? COLORS.darkCyan : textColor,
          letterSpacing: lines.line2 === "COMPOUNDING" ? "0.22em" : "-0.02em",
          lineHeight: 1.15,
          transform: `translateY(${translateY2}px) scale(${scale2})`,
          opacity: opacity2,
          marginBottom: lines.line3 ? 12 : 0,
          textShadow:
            lines.line2 === "COMPOUNDING"
              ? `0 0 30px rgba(6,182,212,0.6)`
              : "none",
        }}
      >
        {renderHighlightedLine(lines.line2, 2)}
      </div>

      {/* Optional Line 3 (for Scene 16) */}
      {lines.line3 && (
        <div
          style={{
            fontFamily: FONTS.authority,
            fontSize: 48,
            fontWeight: 800,
            color: textColor,
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
            transform: `translateY(${translateY3}px) scale(${scale3})`,
            opacity: opacity3,
          }}
        >
          {renderHighlightedLine(lines.line3, 3)}
        </div>
      )}
    </div>
  );
};
