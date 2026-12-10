import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONTS } from "../scene/fonts";

export interface ThumbnailHookLine {
  text: string;
  size?: number;
  color?: string;
  badgeBg?: string;
  badgeBorder?: string;
  skewDeg?: number;
  fontRole?: "monument" | "authority";
}

export interface ThumbnailStageProps {
  /** Base studio luminance (dark studio void recommended for 89% contrast pop). */
  surface?: "dark" | "accent" | "light";
  /** Primary glow accent hex (e.g. #00E5FF or #FF3B30). */
  glowColor?: string;
  /** Which third hosts the human cutout/portrait (right lets face look left at text/prop). */
  heroSide?: "right" | "left";
  /** Static path (relative to public/) of rembg cutout portrait or hero subject. */
  portraitSrc?: string;
  /** Scale/offset overrides for portrait framing so eyes stay in upper third. */
  portraitWidth?: number;
  portraitBottomOffset?: number;
  portraitSideOffset?: number;
  /** Up to 3 bold lines totaling 3-5 words max (never repeat full video title). */
  hookLines: ThumbnailHookLine[];
  /** Single contrast proof graphic / chart / prop placed next to or below the hook. */
  propSlot?: React.ReactNode;
  /** Optional small eyebrow pill above the hook (1-2 words, e.g., "$100 TRAP"). */
  eyebrow?: {
    text: string;
    bg?: string;
    color?: string;
  };
}

/**
 * Deterministic 1280x720 VidIQ-aligned YouTube Thumbnail canvas:
 * - Three-Element Rule: Subject (1/3) + Hook Text (<=5 words) + Contrast Prop
 * - Rule-of-Thirds focal layout keeping eyes/text away from bottom-right duration clock
 * - High tonal contrast + crisp cutout rim glow for 160px mobile legibility
 */
export const ThumbnailStage: React.FC<ThumbnailStageProps> = ({
  surface = "dark",
  glowColor = "#00E5FF",
  heroSide = "right",
  portraitSrc,
  portraitWidth = 600,
  portraitBottomOffset = -18,
  portraitSideOffset = 10,
  hookLines,
  propSlot,
  eyebrow,
}) => {
  const bgStyle =
    surface === "light"
      ? "#EEF0F4"
      : surface === "accent"
        ? "linear-gradient(135deg, #06281A 0%, #095838 55%, #041D13 100%)"
        : "radial-gradient(circle at 68% 38%, #16242C 0%, #0B0D12 52%, #050608 100%)";

  const defaultTextColor = surface === "light" ? "#111317" : "#FFFFFF";
  const isRightHero = heroSide === "right";

  return (
    <AbsoluteFill
      style={{
        width: 1280,
        height: 720,
        background: bgStyle,
        overflow: "hidden",
        fontFamily: FONTS.authority,
      }}
    >
      {/* Subtle tactical blueprint grid for depth without clutter */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            surface === "light"
              ? "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)"
              : "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          opacity: 0.9,
        }}
      />

      {/* Focused studio rim halo behind the hero portrait/subject */}
      <div
        style={{
          position: "absolute",
          top: -40,
          right: isRightHero ? -20 : undefined,
          left: isRightHero ? undefined : -20,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${glowColor}55 0%, ${glowColor}1A 38%, transparent 72%)`,
          filter: "blur(8px)",
        }}
      />

      {/* Soft dark vignette toward edges so feed tiles pop cleanly */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxShadow: "inset 0 0 140px rgba(0, 0, 0, 0.72)",
          pointerEvents: "none",
        }}
      />

      {/* Left/Right Anchor 1 & 2: Bold 3-5 Word Hook + Visual Proof Prop */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: isRightHero ? 54 : 520,
          width: 700,
          height: 632,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "flex-start",
          zIndex: 8,
        }}
      >
        {/* Top/Middle Bold Hook Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 10,
          }}
        >
          {eyebrow ? (
            <div
              style={{
                backgroundColor: eyebrow.bg || glowColor,
                color: eyebrow.color || "#071014",
                fontFamily: FONTS.authority,
                fontWeight: 800,
                fontSize: 24,
                letterSpacing: "0.08em",
                padding: "7px 18px",
                borderRadius: 10,
                textTransform: "uppercase",
                boxShadow: "0 10px 28px rgba(0,0,0,0.45)",
              }}
            >
              {eyebrow.text}
            </div>
          ) : null}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 6,
            }}
          >
            {hookLines.map((line, idx) => {
              const fontFamily =
                line.fontRole === "authority" ? FONTS.authority : FONTS.monument;
              const fontSize = line.size || 104;
              const color = line.color || defaultTextColor;
              const hasBadge = Boolean(line.badgeBg);
              return (
                <div
                  key={`${line.text}-${idx}`}
                  style={{
                    fontFamily,
                    fontWeight: line.fontRole === "authority" ? 800 : 400,
                    fontSize,
                    lineHeight: hasBadge ? 1.0 : 0.92,
                    letterSpacing:
                      line.fontRole === "authority" ? "-0.03em" : "0.02em",
                    color,
                    backgroundColor: line.badgeBg,
                    border: line.badgeBorder
                      ? `2px solid ${line.badgeBorder}`
                      : undefined,
                    padding: hasBadge ? "10px 26px 8px 26px" : "0px 4px",
                    borderRadius: hasBadge ? 14 : undefined,
                    transform: line.skewDeg
                      ? `rotate(${line.skewDeg}deg)`
                      : undefined,
                    textShadow: hasBadge
                      ? "0 4px 12px rgba(0,0,0,0.35)"
                      : "0 10px 30px rgba(0,0,0,0.88), 0 3px 8px rgba(0,0,0,0.95)",
                    boxShadow: hasBadge
                      ? "0 16px 38px rgba(0,0,0,0.55)"
                      : undefined,
                    whiteSpace: "nowrap",
                  }}
                >
                  {line.text}
                </div>
              );
            })}
          </div>
        </div>

        {/* Contrast Prop / Visual Proof Slot (Opposite Third, Left of Bottom-Right Clock) */}
        {propSlot ? (
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "flex-start",
            }}
          >
            {propSlot}
          </div>
        ) : null}
      </div>

      {/* Anchor 3: Crisp Expressive Human Cutout / Focal Subject */}
      {portraitSrc ? (
        <div
          style={{
            position: "absolute",
            bottom: portraitBottomOffset,
            right: isRightHero ? portraitSideOffset : undefined,
            left: isRightHero ? undefined : portraitSideOffset,
            width: portraitWidth,
            height: 690,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            zIndex: 6,
            pointerEvents: "none",
          }}
        >
          <Img
            src={staticFile(portraitSrc)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "bottom center",
              filter: `drop-shadow(0 0 2px rgba(255,255,255,0.65)) drop-shadow(0 0 28px ${glowColor}55) drop-shadow(0 24px 36px rgba(0,0,0,0.75))`,
            }}
          />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
