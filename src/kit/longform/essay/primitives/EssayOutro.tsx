import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ESSAY_FONT_FAMILY, ESSAY_FONT_WEIGHT } from "../fonts";
import {
  ESSAY_COLORS,
  ESSAY_EASING,
  f30,
  SEMANTIC_HEX,
  SemanticAccentRole,
} from "../tokens";

export interface EssayCardLine {
  text: string;
  role?: SemanticAccentRole;
  fontSize?: number;
  italic?: boolean;
}

export interface EssayTakeawayCardProps {
  lines: EssayCardLine[];
  staggerFrames?: number;
  fadeFrames?: number;
  lineGap?: number;
  maxWidth?: number;
}

/**
 * Centered calm typography card (used for Premise Hook, Callback Question,
 * Gold #EFC565 Punchline Card, and 4-Line Philosophical Takeaway).
 */
export const EssayTakeawayCard: React.FC<EssayTakeawayCardProps> = ({
  lines,
  staggerFrames,
  fadeFrames,
  lineGap = 32,
  maxWidth = 1360,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fade = fadeFrames ?? f30(15, fps);
  const stagger = staggerFrames ?? f30(28, fps);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: lineGap,
        padding: "0 160px",
        fontFamily: ESSAY_FONT_FAMILY,
        fontWeight: ESSAY_FONT_WEIGHT,
      }}
    >
      {lines.map((line, i) => {
        const start = i * stagger;
        const opacity = interpolate(frame, [start, start + fade], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: ESSAY_EASING.chapterClear,
        });
        // Subtle 12f upward shift on Line 1 when Line 2 enters for 2-line premise cards
        const shiftUp =
          i === 0 && lines.length === 2
            ? interpolate(frame, [stagger, stagger + f30(12, fps)], [0, -18], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: ESSAY_EASING.chapterClear,
              })
            : 0;

        return (
          <div
            key={i}
            style={{
              maxWidth,
              textAlign: "center",
              fontSize: line.fontSize ?? 52,
              lineHeight: 1.4,
              color: line.role ? SEMANTIC_HEX[line.role] : ESSAY_COLORS.white,
              fontStyle: line.italic ? "italic" : "normal",
              opacity,
              transform: `translateY(${shiftUp.toFixed(1)}px)`,
            }}
          >
            {line.text}
          </div>
        );
      })}
    </div>
  );
};

export interface SequelItem {
  title: string;
  subtitle?: string;
  role: SemanticAccentRole;
}

export interface EssaySequelListProps {
  heading?: string;
  items: SequelItem[];
  staggerFrames?: number;
}

/**
 * 4-item vertical sequel teaser list with 9px (6px @ 720p) color-coded left bars
 * in Gold, Blue, Coral, White.
 */
export const EssaySequelList: React.FC<EssaySequelListProps> = ({
  heading = "Where these numbers lead next",
  items,
  staggerFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stagger = staggerFrames ?? f30(36, fps);
  const fade = f30(15, fps);

  return (
    <div
      style={{
        position: "absolute",
        left: 310,
        top: 190,
        width: 1300,
        fontFamily: ESSAY_FONT_FAMILY,
        fontWeight: ESSAY_FONT_WEIGHT,
      }}
    >
      <div
        style={{
          fontSize: 38,
          color: ESSAY_COLORS.slate,
          marginBottom: 54,
        }}
      >
        {heading}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 42 }}>
        {items.map((item, idx) => {
          const s = idx * stagger;
          const opacity = interpolate(frame, [s, s + fade], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: ESSAY_EASING.chapterClear,
          });
          const barColor = SEMANTIC_HEX[item.role];

          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "stretch",
                gap: 28,
                opacity,
              }}
            >
              <div
                style={{
                  width: 9,
                  borderRadius: 4,
                  backgroundColor: barColor,
                  flexShrink: 0,
                }}
              />
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div
                  style={{
                    fontSize: 44,
                    lineHeight: 1.3,
                    color: ESSAY_COLORS.white,
                  }}
                >
                  {item.title}
                </div>
                {item.subtitle && (
                  <div
                    style={{
                      fontSize: 28,
                      lineHeight: 1.35,
                      color: ESSAY_COLORS.slate,
                    }}
                  >
                    {item.subtitle}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export interface EssayEmblemCTAProps {
  line1: string;
  line2: string;
  /** Linear CCW angular speed in deg/s (default 45 deg/s). */
  spinDegPerSec?: number;
}

/**
 * Closing emblem (~45 deg/s linear CCW) centered over 2-line calm CMU Serif CTA.
 */
export const EssayEmblemCTA: React.FC<EssayEmblemCTAProps> = ({
  line1,
  line2,
  spinDegPerSec = 45,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const angleDeg = -(frame / fps) * spinDegPerSec;
  const r = 108;

  const nodes = [
    { deg: -90, color: ESSAY_COLORS.gold },
    { deg: 30, color: ESSAY_COLORS.blue },
    { deg: 150, color: ESSAY_COLORS.coral },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 54,
        fontFamily: ESSAY_FONT_FAMILY,
        fontWeight: ESSAY_FONT_WEIGHT,
      }}
    >
      <svg width={290} height={290} viewBox="-145 -145 290 290">
        <circle
          cx={0}
          cy={0}
          r={r}
          fill="none"
          stroke={ESSAY_COLORS.axis}
          strokeWidth={2.5}
        />
        <g transform={`rotate(${angleDeg.toFixed(2)})`}>
          {nodes.map((n, i) => {
            const rad = (n.deg * Math.PI) / 180;
            const x = r * Math.cos(rad);
            const y = r * Math.sin(rad);
            return (
              <g key={i}>
                <line
                  x1={0}
                  y1={0}
                  x2={x}
                  y2={y}
                  stroke={n.color}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <circle cx={x} cy={y} r={9} fill={n.color} />
              </g>
            );
          })}
          <circle
            cx={0}
            cy={0}
            r={7}
            fill={ESSAY_COLORS.white}
            stroke={ESSAY_COLORS.canvas}
            strokeWidth={2}
          />
        </g>
      </svg>

      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 48, color: ESSAY_COLORS.white, lineHeight: 1.35 }}>
          {line1}
        </div>
        <div style={{ fontSize: 36, color: ESSAY_COLORS.gold, lineHeight: 1.35 }}>
          {line2}
        </div>
      </div>
    </div>
  );
};
