import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../fonts";
import { COLORS } from "../constants";

export interface HighlightBoxConfig {
  text: string;
  boxColor: string;
  textColor: string;
  padding?: string;
  borderRadius?: number;
}

export interface TextLineProps {
  text: string;
  startFrame: number;
  durationFrames?: number;
  fontRole?: "authority" | "prestige" | "human" | "monument";
  color?: string;
  fontSize?: number;
  tracking?: string;
  textTransform?: "none" | "uppercase" | "lowercase";
  posY?: number; // percentage from top (e.g. 44)
  highlight?: HighlightBoxConfig;
  customStyle?: React.CSSProperties;
}

export const KineticLine: React.FC<TextLineProps> = ({
  text,
  startFrame,
  fontRole = "authority",
  color = COLORS.textWhite,
  fontSize = 62,
  tracking = "-0.03em",
  textTransform = "lowercase",
  posY = 44,
  highlight,
  customStyle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // If before startFrame, don't render
  if (frame < startFrame) {
    return null;
  }

  const localFrame = frame - startFrame;

  // 8-frame Ease-Out-Expo entrance spring
  const entrance = spring({
    frame: localFrame,
    fps,
    config: {
      damping: 24,
      mass: 0.8,
      stiffness: 180,
    },
  });

  const scale = interpolate(entrance, [0, 1], [0.92, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [12, 0]);
  const blur = interpolate(entrance, [0, 1], [10, 0]);

  // Subtle sinusoidal hold drift after entrance
  const driftY = Math.sin((localFrame / 60) * Math.PI) * 2;

  // Highlight box wipe expansion (10 frames)
  const boxWipeProgress = highlight
    ? interpolate(localFrame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Font family resolution
  let fontFamily = FONTS.authority;
  let fontWeight = 800;
  let letterSpacing = tracking;

  if (fontRole === "prestige") {
    fontFamily = FONTS.prestige;
    fontWeight = 900;
  } else if (fontRole === "human") {
    fontFamily = FONTS.human;
    fontWeight = 700;
    letterSpacing = "0em";
  } else if (fontRole === "monument") {
    fontFamily = FONTS.monument;
    fontWeight = 800;
    letterSpacing = tracking || "0.20em";
    textTransform = "uppercase";
  }

  // Handle highlighted segment within text or entire line
  const renderTextContent = () => {
    if (!highlight) {
      return text;
    }

    // If text contains the highlight term, split and highlight
    if (text.includes(highlight.text)) {
      const parts = text.split(highlight.text);
      return (
        <>
          {parts[0]}
          <span
            style={{
              position: "relative",
              display: "inline-block",
              padding: highlight.padding || "4px 18px",
              color: highlight.textColor,
              borderRadius: highlight.borderRadius ?? 6,
              margin: "0 6px",
            }}
          >
            {/* Background wipe box */}
            <span
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: highlight.boxColor,
                borderRadius: highlight.borderRadius ?? 6,
                transformOrigin: "left center",
                transform: `scaleX(${boxWipeProgress})`,
                zIndex: -1,
                boxShadow:
                  highlight.boxColor === COLORS.crimsonRed
                    ? "0 8px 24px rgba(211,47,47,0.35)"
                    : highlight.boxColor === COLORS.mintGreen
                    ? "0 8px 24px rgba(34,160,107,0.35)"
                    : highlight.boxColor === COLORS.electricCyan
                    ? "0 8px 24px rgba(0,229,255,0.4)"
                    : "0 8px 24px rgba(0,0,0,0.15)",
              }}
            />
            {highlight.text}
          </span>
          {parts[1]}
        </>
      );
    }

    // Entire text is highlighted
    return (
      <span
        style={{
          position: "relative",
          display: "inline-block",
          padding: highlight.padding || "6px 22px",
          color: highlight.textColor,
          borderRadius: highlight.borderRadius ?? 8,
        }}
      >
        <span
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: highlight.boxColor,
            borderRadius: highlight.borderRadius ?? 8,
            transformOrigin: "left center",
            transform: `scaleX(${boxWipeProgress})`,
            zIndex: -1,
          }}
        />
        {text}
      </span>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        top: `${posY}%`,
        left: 0,
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        transform: `translateY(${translateY + driftY}px) scale(${scale})`,
        opacity,
        filter: blur > 0.5 ? `blur(${blur}px)` : "none",
        fontFamily,
        fontSize,
        fontWeight,
        color,
        letterSpacing,
        textTransform,
        lineHeight: 1.15,
        padding: "0 40px",
        boxSizing: "border-box",
        zIndex: 50,
        ...customStyle,
      }}
    >
      {renderTextContent()}
    </div>
  );
};
