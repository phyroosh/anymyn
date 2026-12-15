import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../../scene/fonts";
import { HybridPalette } from "./tokens";

export interface HybridSpan {
  text: string;
  font?: "authority" | "prestige" | "human" | "monument";
  size?: number;
  color?: string;
  /** Scene-local frame offset (leads Whisper word onset). */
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

const SMOOTH_CUBIC = Easing.out(Easing.cubic);

/**
 * Editorial kinetic headline stack:
 * - Zero layout-jump stutter: spans remain mounted inside centered rows so appearing words
 *   never push already-visible words sideways.
 * - Full-precision GPU translate3d + smooth Easing.out(cubic) entrance/exit cross-dissolves.
 */
export const HybridEditorialStack: React.FC<HybridEditorialStackProps> = ({
  beats,
  palette,
  align = "left",
}) => {
  const frame = useCurrentFrame();

  const active = beats.find((b) => frame >= b.startFrame && frame < b.endFrame);
  if (!active) return null;

  const isSceneStart = active.startFrame === 0;
  const beatInAlpha = isSceneStart
    ? 1
    : interpolate(frame, [active.startFrame, active.startFrame + 18], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: SMOOTH_CUBIC,
      });

  const beatOutAlpha = interpolate(
    frame,
    [active.endFrame - 18, active.endFrame],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: SMOOTH_CUBIC,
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
          const rawOffset = sp.frameOffset ?? active.startFrame;
          // Keep spans mounted in-place (never return null) and cap stagger near beat start
          // when centered so sentences glide in cohesively without horizontal jumps.
          const offset =
            align === "center"
              ? Math.min(rawOffset, active.startFrame + idx * 5)
              : rawOffset;

          const isInitial = isSceneStart && offset <= 2;
          const enterP = isInitial
            ? 1
            : interpolate(frame, [offset, offset + 20], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SMOOTH_CUBIC,
              });

          const ySlide = isInitial ? 0 : (1 - enterP) * 14;
          const fontKey = sp.font ?? "authority";
          const size = sp.size ?? 64;
          const color = sp.color ?? palette.text;

          const hlStart = sp.highlightOffset ?? offset + 6;
          const hlProgress = sp.highlightBg
            ? interpolate(frame, [hlStart, hlStart + 18], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SMOOTH_CUBIC,
              })
            : 0;

          const ulStart = sp.underlineOffset ?? offset + 8;
          const ulProgress = sp.underlineColor
            ? interpolate(frame, [ulStart, ulStart + 18], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SMOOTH_CUBIC,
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
                transform: `translate3d(0, ${ySlide}px, 0)`,
                willChange: "transform, opacity",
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
                    transform: `scaleX(${hlProgress})`,
                    willChange: "transform",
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
                    transform: `scaleX(${ulProgress})`,
                    willChange: "transform",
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
        opacity: beatInAlpha * beatOutAlpha,
        willChange: "opacity",
      }}
    >
      {renderLine(active.line1, "l1")}
      {renderLine(active.line2, "l2")}
      {renderLine(active.line3, "l3")}
    </div>
  );
};
