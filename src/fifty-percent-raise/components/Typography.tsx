import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, SceneTypography } from "../constants";
import { FONTS } from "../fonts";

interface KineticTypographyProps {
  typography: SceneTypography;
  isDarkEnvironment: boolean;
}

export const KineticTypography: React.FC<KineticTypographyProps> = ({
  typography,
  isDarkEnvironment,
}) => {
  const frame = useCurrentFrame();

  // Primary Entrance formula: cubic-bezier(0.16, 1, 0.3, 1) over 8 frames
  const entranceEasing = Easing.bezier(0.16, 1, 0.3, 1);

  // Line 1 Entrance (Frames 2 to 10)
  const line1Progress = interpolate(frame, [2, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: entranceEasing,
  });

  // Line 2 Entrance (Frames 8 to 16)
  const line2Progress = interpolate(frame, [8, 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: entranceEasing,
  });

  // Highlight block wipe (Frames 12 to 24)
  const highlightProgress = interpolate(frame, [12, 22], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: entranceEasing,
  });

  // Subtle Hold Drift (Frames 16 to 87)
  const holdDriftY = interpolate(frame, [16, 87], [0, -2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const holdScale = interpolate(frame, [16, 87], [1, 1.006], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const holdRotate = interpolate(frame, [16, 87], [0, 0.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const getFontFamily = (style: "sans" | "serif" | "gothic" | "brush") => {
    switch (style) {
      case "serif":
        return FONTS.editorialSerif;
      case "gothic":
        return FONTS.condensedGothic;
      case "brush":
        return FONTS.brushScript;
      case "sans":
      default:
        return FONTS.primarySans;
    }
  };

  const getFontWeight = (style: "sans" | "serif" | "gothic" | "brush") => {
    switch (style) {
      case "serif":
        return 900;
      case "gothic":
        return 400;
      case "brush":
        return 400;
      case "sans":
      default:
        return 800;
    }
  };

  // Line 1 styles
  const line1Scale = interpolate(line1Progress, [0, 1], [0.92, 1]) * holdScale;
  const line1Blur = interpolate(line1Progress, [0, 1], [10, 0]);
  const line1Opacity = interpolate(line1Progress, [0, 1], [0, 1]);
  const line1Rot = interpolate(line1Progress, [0, 1], [-1, 0]) + holdRotate;
  const line1Y = interpolate(line1Progress, [0, 1], [12, 0]) + holdDriftY;

  // Line 2 styles
  const line2Scale = interpolate(line2Progress, [0, 1], [0.92, 1]) * holdScale;
  const line2Blur = interpolate(line2Progress, [0, 1], [10, 0]);
  const line2Opacity = interpolate(line2Progress, [0, 1], [0, 1]);
  const line2Rot = interpolate(line2Progress, [0, 1], [-1, 0]) + holdRotate;
  const line2Y = interpolate(line2Progress, [0, 1], [12, 0]) + holdDriftY;

  const defaultColor1 = isDarkEnvironment ? COLORS.studioWhite : COLORS.voidBlack;
  const defaultColor2 = COLORS.wealthGold;

  return (
    <div
      style={{
        position: "absolute",
        top: 220,
        left: 0,
        width: "100%",
        padding: "0 64px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      {/* Optional Top Tag or Mark (e.g. 50 / 50) */}
      {typography.mark && (
        <div
          style={{
            fontFamily: FONTS.primarySans,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: "0.2em",
            color: COLORS.electricCyan,
            marginBottom: 20,
            padding: "8px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(0, 229, 255, 0.12)",
            border: "1px solid rgba(0, 229, 255, 0.3)",
            opacity: line1Opacity,
            scale: line1Scale,
          }}
        >
          {typography.mark}
        </div>
      )}

      {/* LINE 1 */}
      <div
        style={{
          fontFamily: getFontFamily(typography.line1.style),
          fontWeight: getFontWeight(typography.line1.style),
          fontSize: typography.line1.size || 80,
          color: typography.line1.color || defaultColor1,
          letterSpacing: typography.line1.tracking || "-0.02em",
          lineHeight: 1.1,
          opacity: line1Opacity,
          scale: line1Scale,
          filter: `blur(${line1Blur}px)`,
          rotate: `${line1Rot}deg`,
          translate: `0px ${line1Y}px`,
          textShadow: isDarkEnvironment
            ? "0 4px 24px rgba(0,0,0,0.8), 0 0 16px rgba(245, 186, 66, 0.15)"
            : "0 2px 10px rgba(0,0,0,0.06)",
        }}
      >
        {typography.line1.text}
      </div>

      {/* LINE 2 (and Highlight block wipe if specified) */}
      {typography.line2 && (
        <div
          style={{
            position: "relative",
            marginTop: 12,
            display: "inline-block",
            fontFamily: getFontFamily(typography.line2.style),
            fontWeight: getFontWeight(typography.line2.style),
            fontSize: typography.line2.size || 96,
            color: typography.line2.color || defaultColor2,
            letterSpacing: typography.line2.tracking || "-0.01em",
            lineHeight: 1.1,
            opacity: line2Opacity,
            scale: line2Scale,
            filter: `blur(${line2Blur}px)`,
            rotate: `${line2Rot}deg`,
            translate: `0px ${line2Y}px`,
            textShadow: isDarkEnvironment
              ? "0 6px 30px rgba(0,0,0,0.9), 0 0 20px rgba(245, 186, 66, 0.25)"
              : "0 2px 10px rgba(0,0,0,0.08)",
          }}
        >
          {typography.highlight && (
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: -12,
                width: `${highlightProgress}%`,
                backgroundColor: typography.highlight.color,
                opacity: 0.25,
                borderRadius: 8,
                zIndex: -1,
              }}
            />
          )}
          {typography.line2.text}
        </div>
      )}

      {/* Optional Legal / Disclaimer text (e.g. Scene 36) */}
      {typography.disclosure && (
        <div
          style={{
            marginTop: 32,
            fontFamily: FONTS.primarySans,
            fontSize: 24,
            fontWeight: 500,
            color: "rgba(235, 235, 235, 0.65)",
            maxWidth: 780,
            lineHeight: 1.4,
            opacity: line2Opacity,
          }}
        >
          {typography.disclosure}
        </div>
      )}
    </div>
  );
};
