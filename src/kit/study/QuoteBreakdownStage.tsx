import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../scene/fonts";
import { LuminanceType } from "../scene/types";
import { getStudyPalette, QuoteSegment, secToFrame } from "./types";

export interface QuoteBreakdownStageProps {
  title: string;
  segments: QuoteSegment[];
  luminance: LuminanceType;
  sceneStartSec?: number;
  monospace?: boolean;
}

/**
 * Composable passage / code / word-problem breakdown stage.
 * Highlights segments sequentially in sync with narration and shows active margin notes.
 */
export const QuoteBreakdownStage: React.FC<QuoteBreakdownStageProps> = ({
  title,
  segments,
  luminance,
  sceneStartSec = 0,
  monospace = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = getStudyPalette(luminance);

  const activeNotes = segments.filter((seg) => {
    if (!seg.note) return false;
    if (seg.revealAtSec === undefined) return true;
    return frame >= secToFrame(Math.max(0, seg.revealAtSec - sceneStartSec), fps);
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "26px 32px",
        borderRadius: 24,
        backgroundColor: palette.surface,
        border: `2px solid ${palette.border}`,
        boxSizing: "border-box",
        gap: 20,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.authority,
          fontSize: 23,
          fontWeight: 800,
          color: palette.secondary,
          letterSpacing: "0.03em",
          textTransform: "uppercase",
        }}
      >
        {title}
      </div>

      <div
        style={{
          padding: "26px 30px",
          borderRadius: 18,
          backgroundColor: palette.bg,
          border: `1.5px solid ${palette.border}`,
          fontFamily: monospace ? "ui-monospace, SFMono-Regular, Menlo, monospace" : FONTS.prestige,
          fontSize: monospace ? 30 : 38,
          lineHeight: 1.55,
          color: palette.text,
          whiteSpace: "pre-wrap",
        }}
      >
        {segments.map((seg, idx) => {
          const rf =
            seg.revealAtSec === undefined
              ? 0
              : secToFrame(Math.max(0, seg.revealAtSec - sceneStartSec), fps);
          const highlighted = Boolean(seg.highlightColor) && frame >= rf;
          const color = seg.highlightColor || palette.cyan;

          return (
            <span
              key={idx}
              style={{
                backgroundColor: highlighted ? `${color}28` : "transparent",
                borderBottom: highlighted ? `3px solid ${color}` : "none",
                borderRadius: 6,
                padding: highlighted ? "2px 6px" : 0,
                marginRight: 6,
              }}
            >
              {seg.text}
              {highlighted && seg.tag && (
                <sup
                  style={{
                    marginLeft: 4,
                    padding: "2px 7px",
                    borderRadius: 6,
                    backgroundColor: color,
                    color: "#080808",
                    fontFamily: FONTS.authority,
                    fontSize: 14,
                    fontWeight: 800,
                    verticalAlign: "super",
                  }}
                >
                  {seg.tag}
                </sup>
              )}
            </span>
          );
        })}
      </div>

      {activeNotes.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {activeNotes.map((seg, idx) => {
            const color = seg.highlightColor || palette.cyan;
            return (
              <div
                key={idx}
                style={{
                  padding: "10px 16px",
                  borderRadius: 12,
                  backgroundColor: palette.bg,
                  border: `1.5px solid ${color}`,
                  fontFamily: FONTS.authority,
                  fontSize: 20,
                  fontWeight: 700,
                  color: palette.text,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                {seg.tag && (
                  <span style={{ color, fontWeight: 900 }}>[{seg.tag}]</span>
                )}
                <span>{seg.note}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
