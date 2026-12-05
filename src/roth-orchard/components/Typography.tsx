import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../fonts";
import {
  COLORS,
  LuminanceType,
  SceneLine,
  SceneMeta,
  TextSpan,
} from "../constants";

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

  // Determine active sub-beat if any
  let activeLines: SceneLine = scene.lines;
  let beatFrame = frame;

  if (scene.subBeats && scene.subBeats.length > 0) {
    // Check from last subBeat backwards
    for (let i = scene.subBeats.length - 1; i >= 0; i--) {
      const sb = scene.subBeats[i];
      if (frame >= sb.startFrameOffset) {
        activeLines = sb.lines;
        beatFrame = frame - sb.startFrameOffset;
        break;
      }
    }
  }

  const defaultTextColor =
    luminance === "light"
      ? COLORS.lightText
      : luminance === "accent"
        ? COLORS.accentText
        : COLORS.darkText;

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
  const opacity1 = interpolate(spring1, [0, 1], [0.4, 1.0], {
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

  const textAlign = "center";
  const alignItems = "center";

  const renderSpans = (spans?: TextSpan[]) => {
    if (!spans || spans.length === 0) return null;
    return spans.map((span, idx) => (
      <span
        key={idx}
        style={{
          fontFamily: getFontFamily(span.font),
          fontSize: span.size || 64,
          color: span.color || defaultTextColor,
          letterSpacing: span.tracking || "-0.02em",
          fontWeight:
            span.font === "prestige" || span.font === "monument"
              ? 900
              : span.font === "human"
                ? 700
                : 800,
          display: "inline-block",
        }}
      >
        {span.text}
      </span>
    ));
  };

  const renderLineContent = (
    lineText?: string,
    spans?: TextSpan[],
    fontRole?: "authority" | "prestige" | "human" | "monument",
    size?: number,
    color?: string,
    tracking?: string,
    lineIndex: 1 | 2 | 3 = 1
  ) => {
    const isHighlighted =
      activeLines.highlightWord && activeLines.highlightLineIndex === lineIndex;

    const content = spans ? (
      renderSpans(spans)
    ) : (
      <span
        style={{
          fontFamily: getFontFamily(fontRole),
          fontSize: size || 64,
          color: color || defaultTextColor,
          letterSpacing: tracking || "-0.02em",
          fontWeight:
            fontRole === "prestige" || fontRole === "monument" ? 900 : 800,
          display: "inline-block",
        }}
      >
        {lineText}
      </span>
    );

    return (
      <div
        style={{
          position: "relative",
          display: "inline-block",
          textAlign,
        }}
      >
        {/* Animated Highlight Box Wipe */}
        {isHighlighted && activeLines.highlightColor && activeLines.highlightColor !== "transparent" && (
          <div
            style={{
              position: "absolute",
              inset: "-6px -16px",
              backgroundColor: activeLines.highlightColor,
              borderRadius: 8,
              transformOrigin: "left center",
              transform: `scaleX(${highlightProgress})`,
              zIndex: 0,
              boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
            }}
          />
        )}

        {/* Text Element */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            lineHeight: 1.15,
          }}
        >
          {content}
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        top: 540, // inside 1000px action box (mapping to Y: 820px in 1080x1920)
        left: 0,
        right: 0,
        height: 420,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems,
        transform: `translateY(${driftY}px)`,
        pointerEvents: "none",
        zIndex: 10,
      }}
    >
      {/* Line 1 */}
      {(activeLines.line1 || activeLines.spans1) && (
        <div
          style={{
            transform: `translateY(${translateY1}px) scale(${scale1})`,
            opacity: opacity1,
            marginBottom: 10,
          }}
        >
          {renderLineContent(
            activeLines.line1,
            activeLines.spans1,
            activeLines.font1,
            activeLines.size1,
            activeLines.color1,
            activeLines.tracking1,
            1
          )}
        </div>
      )}

      {/* Line 2 */}
      {(activeLines.line2 || activeLines.spans2) && (
        <div
          style={{
            transform: `translateY(${translateY2}px) scale(${scale2})`,
            opacity: opacity2,
            marginBottom: 10,
          }}
        >
          {renderLineContent(
            activeLines.line2,
            activeLines.spans2,
            activeLines.font2,
            activeLines.size2,
            activeLines.color2,
            activeLines.tracking2,
            2
          )}
        </div>
      )}

      {/* Line 3 */}
      {(activeLines.line3 || activeLines.spans3) && (
        <div
          style={{
            transform: `translateY(${translateY3}px) scale(${scale3})`,
            opacity: opacity3,
          }}
        >
          {renderLineContent(
            activeLines.line3,
            activeLines.spans3,
            activeLines.font3,
            activeLines.size3,
            activeLines.color3,
            activeLines.tracking3,
            3
          )}
        </div>
      )}
    </div>
  );
};
