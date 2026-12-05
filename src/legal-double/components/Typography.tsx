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

  // Hairline Rule wipe progress (Scene 03)
  const hairlineProgress = interpolate(beatFrame, [4, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Strikethrough wipe progress (Scene 12)
  const strikethroughStart = activeLines.strikethroughStartFrame || 0;
  const strikethroughProgress = interpolate(
    frame - strikethroughStart,
    [0, 8],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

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

  const isLeftAligned =
    scene.id === 2 || scene.id === 5 || scene.id === 9 || scene.id === 10;
  const textAlign = isLeftAligned ? "left" : "center";
  const alignItems = isLeftAligned ? "flex-start" : "center";

  const renderSpans = (spans?: TextSpan[]) => {
    if (!spans || spans.length === 0) return null;
    return spans.map((span, idx) => (
      <span
        key={idx}
        style={{
          fontFamily: getFontFamily(span.font),
          fontSize: span.size || 64,
          color: span.color || defaultTextColor,
          letterSpacing: span.tracking || "-2%",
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
          letterSpacing: tracking || "-2%",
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
        {isHighlighted && (
          <div
            style={{
              position: "absolute",
              inset: "-6px -16px",
              backgroundColor: activeLines.highlightColor || COLORS.accentDarkBox,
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

        {/* Hairline rule wipe (Scene 03) */}
        {activeLines.hairlineRule && lineIndex === 2 && (
          <div
            style={{
              position: "absolute",
              bottom: -8,
              left: "5%",
              width: "90%",
              height: 2,
              backgroundColor: "rgba(255,255,255,0.40)",
              transformOrigin: "center",
              transform: `scaleX(${hairlineProgress})`,
            }}
          />
        )}

        {/* Strikethrough wipe (Scene 12) */}
        {activeLines.strikethrough && lineIndex === 2 && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "-4%",
              width: "108%",
              height: 4,
              backgroundColor: "#C8E6D7",
              transformOrigin: "left center",
              transform: `scaleX(${strikethroughProgress})`,
              zIndex: 2,
              boxShadow: "0 0 10px rgba(200, 230, 215, 0.6)",
            }}
          />
        )}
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
        paddingLeft: isLeftAligned ? 40 : 0,
        paddingRight: isLeftAligned ? 40 : 0,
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
