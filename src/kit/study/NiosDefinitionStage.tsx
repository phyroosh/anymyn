import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../scene/fonts";
import { LuminanceType } from "../scene/types";
import { getStudyPalette, secToFrame } from "./types";

export interface NiosDefinitionStageProps {
  title?: string;
  boardLabel?: string;
  markWeight?: string;
  bookDefinition: string;
  mustWriteKeywords?: string[];
  formula?: string;
  siUnit?: string;
  kidIntuition?: string;
  examTip?: string;
  luminance: LuminanceType;
  sceneStartSec?: number;
  revealIntuitionAtSec?: number;
}

/**
 * Splits textbook definition text so exact NIOS exam keywords get crisp visual highlight badges
 * while preserving the exact verbatim phrasing needed for full Class 12 board marks.
 */
function highlightKeywords(
  text: string,
  keywords: string[],
  highlightColor: string,
  activeProgress: number
): React.ReactNode {
  if (!keywords || keywords.length === 0) return text;
  const escaped = keywords
    .map((k) => k.trim())
    .filter(Boolean)
    .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (escaped.length === 0) return text;

  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, idx) => {
    const isHit = escaped.some((kw) => new RegExp(`^${kw}$`, "i").test(part));
    if (!isHit) return <React.Fragment key={idx}>{part}</React.Fragment>;
    return (
      <span
        key={idx}
        style={{
          backgroundColor: activeProgress > 0.05 ? `${highlightColor}28` : "transparent",
          borderBottom: activeProgress > 0.05 ? `3px solid ${highlightColor}` : "none",
          borderRadius: 6,
          padding: "1px 6px",
          fontWeight: 700,
        }}
      >
        {part}
      </span>
    );
  });
}

/**
 * Dual-Layer NIOS 12th Board Exam Stage:
 * Top block presents the verbatim textbook definition + must-write keywords + SI unit/formula;
 * Bottom block pairs it with plain-English 10-year-old intuition + examiner tip.
 */
export const NiosDefinitionStage: React.FC<NiosDefinitionStageProps> = ({
  title = "NIOS Class 12 Textbook Definition",
  boardLabel = "NIOS 12th Exam Standard",
  markWeight,
  bookDefinition,
  mustWriteKeywords = [],
  formula,
  siUnit,
  kidIntuition,
  examTip,
  luminance,
  sceneStartSec = 0,
  revealIntuitionAtSec,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const palette = getStudyPalette(luminance);
  const isPortrait = height > width;

  const kwProgress = interpolate(frame, [0, Math.max(8, Math.round(fps * 0.45))], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const intuitionRevealFrame =
    revealIntuitionAtSec !== undefined
      ? secToFrame(Math.max(0, revealIntuitionAtSec - sceneStartSec), fps)
      : Math.round(fps * 0.4);
  const intuitionAlpha = interpolate(
    frame,
    [intuitionRevealFrame, intuitionRevealFrame + Math.max(8, Math.round(fps * 0.35))],
    [0.48, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: isPortrait ? "28px 26px" : "28px 34px",
        borderRadius: 24,
        backgroundColor: palette.surface,
        border: `2px solid ${palette.border}`,
        boxSizing: "border-box",
        gap: isPortrait ? 22 : 20,
      }}
    >
      {/* Header Badges */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: `${palette.mint}22`,
              border: `1.5px solid ${palette.mint}`,
              fontFamily: FONTS.authority,
              fontSize: isPortrait ? 16 : 18,
              fontWeight: 800,
              color: palette.mint,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            {boardLabel}
          </span>
          <span
            style={{
              fontFamily: FONTS.authority,
              fontSize: isPortrait ? 18 : 21,
              fontWeight: 700,
              color: palette.secondary,
            }}
          >
            {title}
          </span>
        </div>

        {markWeight && (
          <span
            style={{
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: `${palette.cyan}20`,
              border: `1.5px solid ${palette.cyan}`,
              fontFamily: FONTS.authority,
              fontSize: 16,
              fontWeight: 800,
              color: palette.cyan,
              textTransform: "uppercase",
            }}
          >
            {markWeight}
          </span>
        )}
      </div>

      {/* Exact Textbook Definition (What to Write in Exam) */}
      <div
        style={{
          padding: isPortrait ? "22px 22px" : "24px 30px",
          borderRadius: 18,
          backgroundColor: palette.bg,
          border: `1.5px solid ${palette.border}`,
          fontFamily: FONTS.prestige,
          fontSize: isPortrait ? 31 : 34,
          lineHeight: 1.5,
          color: palette.text,
        }}
      >
        “{highlightKeywords(bookDefinition, mustWriteKeywords, palette.cyan, kwProgress)}”
      </div>

      {/* Formula + SI Unit Strip */}
      {(formula || siUnit) && (
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          {formula && (
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 12,
                backgroundColor: `${palette.cyan}16`,
                border: `1.5px solid ${palette.cyan}55`,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                fontSize: isPortrait ? 22 : 25,
                fontWeight: 700,
                color: palette.cyan,
              }}
            >
              {formula}
            </div>
          )}
          {siUnit && (
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 12,
                backgroundColor: `${palette.mint}16`,
                border: `1.5px solid ${palette.mint}55`,
                fontFamily: FONTS.authority,
                fontSize: isPortrait ? 19 : 21,
                fontWeight: 700,
                color: palette.mint,
              }}
            >
              SI Unit: {siUnit}
            </div>
          )}
        </div>
      )}

      {/* Kid-Friendly Mental Picture + Exam Tip */}
      {(kidIntuition || examTip) && (
        <div
          style={{
            opacity: intuitionAlpha,
            display: "flex",
            flexDirection: isPortrait ? "column" : "row",
            gap: 14,
          }}
        >
          {kidIntuition && (
            <div
              style={{
                flex: 1.4,
                padding: "16px 20px",
                borderRadius: 14,
                backgroundColor: `${palette.mint}12`,
                borderLeft: `4px solid ${palette.mint}`,
                fontFamily: FONTS.authority,
                fontSize: isPortrait ? 22 : 23,
                fontWeight: 600,
                lineHeight: 1.4,
                color: palette.text,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 800, color: palette.mint, letterSpacing: "0.06em", marginBottom: 4 }}>
                IN 10-YEAR-OLD WORDS
              </div>
              {kidIntuition}
            </div>
          )}
          {examTip && (
            <div
              style={{
                flex: 1,
                padding: "16px 20px",
                borderRadius: 14,
                backgroundColor: `${palette.crimson}12`,
                borderLeft: `4px solid ${palette.crimson}`,
                fontFamily: FONTS.authority,
                fontSize: isPortrait ? 20 : 21,
                fontWeight: 600,
                lineHeight: 1.4,
                color: palette.text,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 800, color: palette.crimson, letterSpacing: "0.06em", marginBottom: 4 }}>
                BOARD EXAM TIP
              </div>
              {examTip}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
