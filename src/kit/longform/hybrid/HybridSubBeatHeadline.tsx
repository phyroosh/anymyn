import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../../scene/fonts";
import { HYBRID_EASING, HybridPalette } from "./tokens";

export interface HybridSpan {
  text: string;
  font?: "authority" | "prestige" | "human" | "monument";
  size?: number;
  color?: string;
  /** Scene-local frame offset (leads Whisper word onset by 8-12f). */
  frameOffset?: number;
  highlightBg?: string;
  highlightText?: string;
  highlightOffset?: number;
  underlineColor?: string;
  underlineOffset?: number;
  italic?: boolean;
  noTrailingSpace?: boolean;
}

export interface HybridSubBeat {
  startFrame: number;
  endFrame: number;
  line1: HybridSpan[];
  line2?: HybridSpan[];
  line3?: HybridSpan[];
}

export interface HybridEditorialStackProps {
  beats: HybridSubBeat[];
  palette: HybridPalette;
  align?: "left" | "center";
}

/**
 * Editorial kinetic headline stack:
 * Combines ANYMYN's readable 4-Typeface hierarchy (Inter, Bodoni, Dancing Script, Bebas)
 * with smooth Manim deceleration curves and Whisper-locked highlight wipes (zero jitter/bounce).
 */
export const HybridEditorialStack: React.FC<HybridEditorialStackProps> = ({
  beats,
  palette,
  align = "left",
}) => {
  const frame = useCurrentFrame();

  const active = beats.find((b) => frame >= b.startFrame && frame < b.endFrame);
  if (!active) return null;

  // Smooth fade-out only on the final 10 frames before next sub-beat
  const outAlpha = interpolate(
    frame,
    [active.endFrame - 10, active.endFrame],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: HYBRID_EASING.chapterClear,
    }
  );

  const renderLine = (spans: HybridSpan[] | undefined, lineKey: string) => {
    if (!spans || spans.length === 0) return null;
    return (
      <div
        key={lineKey}
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: align === "center" ? "center" : "flex-start",
          alignItems: "baseline",
          gap: "0.32em",
          lineHeight: 1.12,
        }}
      >
        {spans.map((sp, idx) => {
          const offset = sp.frameOffset ?? active.startFrame;
          // At frame === active.startFrame (especially localFrame=0), keep initial word >= 0.92 visible for Zero-Blank-Frame
          const isInitial = offset <= active.startFrame + 2 && active.startFrame === 0;
          if (align === "center" && !isInitial && frame < offset) {
            return null;
          }
          const enterP = isInitial
            ? 1
            : interpolate(frame, [offset, offset + 14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: HYBRID_EASING.growArrow,
              });

          const ySlide = isInitial ? 0 : (1 - enterP) * 16;
          const fontKey = sp.font ?? "authority";
          const size = sp.size ?? 64;
          const color = sp.color ?? palette.text;

          const hlStart = sp.highlightOffset ?? offset + 6;
          const hlProgress = sp.highlightBg
            ? interpolate(frame, [hlStart, hlStart + 14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: HYBRID_EASING.growArrow,
              })
            : 0;

          const ulStart = sp.underlineOffset ?? offset + 8;
          const ulProgress = sp.underlineColor
            ? interpolate(frame, [ulStart, ulStart + 14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: HYBRID_EASING.growArrow,
              })
            : 0;

          return (
            <span
              key={idx}
              style={{
                position: "relative",
                display: "inline-block",
                fontFamily: FONTS[fontKey],
                fontWeight: fontKey === "authority" ? 700 : 400,
                fontSize: size,
                fontStyle: sp.italic ? "italic" : "normal",
                color:
                  sp.highlightBg && hlProgress > 0.55 && sp.highlightText
                    ? sp.highlightText
                    : color,
                opacity: enterP,
                transform: `translateY(${ySlide.toFixed(1)}px)`,
                padding: sp.highlightBg ? "2px 16px" : sp.italic ? "0 12px 0 4px" : "0 4px",
                marginRight: sp.noTrailingSpace ? "-0.16em" : 0,
                letterSpacing: fontKey === "monument" ? "0.04em" : "-0.02em",
              }}
            >
              {sp.highlightBg && (
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: sp.highlightBg,
                    borderRadius: 10,
                    transformOrigin: "left center",
                    transform: `scaleX(${hlProgress.toFixed(3)})`,
                    zIndex: -1,
                  }}
                />
              )}
              {sp.text}
              {sp.underlineColor && (
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: -4,
                    height: 5,
                    borderRadius: 3,
                    backgroundColor: sp.underlineColor,
                    transformOrigin: "left center",
                    transform: `scaleX(${ulProgress.toFixed(3)})`,
                  }}
                />
              )}
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 14,
        opacity: outAlpha,
      }}
    >
      {renderLine(active.line1, "l1")}
      {renderLine(active.line2, "l2")}
      {renderLine(active.line3, "l3")}
    </div>
  );
};
