import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../fonts";
import { COLORS, LuminanceType, SceneLine, SceneMeta } from "../constants";

interface TypographyStackProps {
  scene: SceneMeta;
  luminance: LuminanceType;
}

export const TypographyStack: React.FC<TypographyStackProps> = ({
  scene,
  luminance,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Check if scene has secondary beat
  let activeLines: SceneLine = scene.lines;
  let beatFrame = frame;

  if (scene.secondaryBeat && frame >= scene.secondaryBeat.startFrameOffset) {
    activeLines = scene.secondaryBeat.lines;
    beatFrame = frame - scene.secondaryBeat.startFrameOffset;
  }

  const defaultTextColor =
    luminance === "light" ? COLORS.lightText : COLORS.darkText;

  // Snappy spring entrance for Line 1 starting at beatFrame = 0
  const spring1 = spring({
    frame: beatFrame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale1 = interpolate(spring1, [0, 1], [0.94, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity1 = interpolate(spring1, [0, 1], [0.35, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY1 = interpolate(spring1, [0, 1], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Snappy spring entrance for Line 2 starting at beatFrame = 4
  const spring2 = spring({
    frame: Math.max(0, beatFrame - 4),
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale2 = interpolate(spring2, [0, 1], [0.94, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity2 = interpolate(spring2, [0, 1], [0.35, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY2 = interpolate(spring2, [0, 1], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Snappy spring entrance for Line 3 starting at beatFrame = 8
  const spring3 = spring({
    frame: Math.max(0, beatFrame - 8),
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale3 = interpolate(spring3, [0, 1], [0.94, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity3 = interpolate(spring3, [0, 1], [0.35, 1.0], {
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
  const highlightProgress = interpolate(beatFrame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const getFontFamily = (
    role?: "authority" | "prestige" | "human" | "monument"
  ) => {
    switch (role) {
      case "prestige":
        return FONTS.prestige;
      case "human":
        return FONTS.human;
      case "monument":
        return FONTS.monument;
      case "authority":
      default:
        return FONTS.authority;
    }
  };

  const renderHighlightedLine = (
    text: string,
    lineIndex: 1 | 2 | 3
  ) => {
    if (
      activeLines.highlightWord &&
      activeLines.highlightLineIndex === lineIndex &&
      text.includes(activeLines.highlightWord)
    ) {
      const parts = text.split(activeLines.highlightWord);
      return (
        <>
          {parts[0]}
          <span
            style={{
              position: "relative",
              display: "inline-block",
              padding: "4px 18px",
              color: activeLines.highlightTextColor || "#FFFFFF",
              zIndex: 1,
            }}
          >
            {/* Wiping highlight pill background */}
            <span
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: activeLines.highlightColor || "transparent",
                borderRadius: "8px",
                transform: `scaleX(${highlightProgress})`,
                transformOrigin: "left center",
                zIndex: -1,
                boxShadow:
                  activeLines.highlightColor &&
                  activeLines.highlightColor !== "transparent"
                    ? `0 4px 20px ${activeLines.highlightColor}66`
                    : "none",
              }}
            />
            {activeLines.highlightWord}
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
        top: 540, // within Golden Action Box (Y: 280 to 1280)
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        transform: `translateY(${driftY}px)`,
      }}
    >
      {/* LINE 1 */}
      {activeLines.line1 && (
        <div
          style={{
            fontFamily: getFontFamily(activeLines.font1),
            fontSize: activeLines.size1 || 64,
            fontWeight: 800,
            color: activeLines.color1 || defaultTextColor,
            letterSpacing: activeLines.tracking1 || "-2%",
            lineHeight: 1.15,
            opacity: opacity1,
            transform: `translateY(${translateY1}px) scale(${scale1})`,
            marginBottom: activeLines.line2 ? "8px" : "0px",
          }}
        >
          {renderHighlightedLine(activeLines.line1, 1)}
        </div>
      )}

      {/* LINE 2 */}
      {activeLines.line2 && (
        <div
          style={{
            fontFamily: getFontFamily(activeLines.font2),
            fontSize: activeLines.size2 || 108,
            fontWeight: 800,
            color: activeLines.color2 || defaultTextColor,
            letterSpacing: activeLines.tracking2 || "-2%",
            lineHeight: 1.1,
            opacity: opacity2,
            transform: `translateY(${translateY2}px) scale(${scale2})`,
            marginBottom: activeLines.line3 ? "8px" : "0px",
          }}
        >
          {renderHighlightedLine(activeLines.line2, 2)}
        </div>
      )}

      {/* LINE 3 */}
      {activeLines.line3 && (
        <div
          style={{
            fontFamily: getFontFamily(activeLines.font3),
            fontSize: activeLines.size3 || 58,
            fontWeight: 800,
            color: activeLines.color3 || defaultTextColor,
            letterSpacing: activeLines.tracking3 || "-1%",
            lineHeight: 1.15,
            opacity: opacity3,
            transform: `translateY(${translateY3}px) scale(${scale3})`,
          }}
        >
          {renderHighlightedLine(activeLines.line3, 3)}
        </div>
      )}
    </div>
  );
};
