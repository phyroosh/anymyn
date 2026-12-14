import React from "react";
import { AbsoluteFill } from "remotion";
import { ESSAY_FONT_FAMILY, ESSAY_FONT_WEIGHT } from "./fonts";
import { ESSAY_COLORS, SEMANTIC_HEX, SemanticAccentRole } from "./tokens";

export interface EssayThumbnailLine {
  text: string;
  role?: SemanticAccentRole;
  size?: number;
  italic?: boolean;
}

export interface EssayThumbnailStageProps {
  /** 1-2 word small eyebrow label (Slate Gray #A3A9BC). */
  eyebrow?: string;
  /** Strictly 3-5 bold-scale CMU Serif words max (never repeat full video title). */
  hookLines: EssayThumbnailLine[];
  /** Clean geometric vector / LaTeX proof anchor on the right two-thirds. */
  diagramSlot: React.ReactNode;
  /** Optional single bottom-left micro-formula or ratio badge (kept well clear of bottom-right clock). */
  footerTex?: React.ReactNode;
}

/**
 * 1280x720 Programmatic Visual Essay YouTube Thumbnail Canvas:
 * - Deep Midnight Navy #0B0E20 + subtle 1px #1D2038 grid (0% grain/bloom/shadow)
 * - 3-Element Rule: Eyebrow/Hook Text (3-5 words, CMU Serif) + Crisp Geometric Diagram + High Contrast
 * - Respects bottom-right YouTube timestamp exclusion zone (X: 1020-1280, Y: 600-720)
 */
export const EssayThumbnailStage: React.FC<EssayThumbnailStageProps> = ({
  eyebrow,
  hookLines,
  diagramSlot,
  footerTex,
}) => {
  return (
    <AbsoluteFill
      style={{
        width: 1280,
        height: 720,
        backgroundColor: ESSAY_COLORS.canvas,
        overflow: "hidden",
        fontFamily: ESSAY_FONT_FAMILY,
        fontWeight: ESSAY_FONT_WEIGHT,
      }}
    >
      {/* Subtle 1px #1D2038 coordinate grid */}
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, opacity: 0.9 }}
      >
        <defs>
          <pattern
            id="thumb-essay-grid"
            width={64}
            height={64}
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke={ESSAY_COLORS.grid}
              strokeWidth={1}
            />
          </pattern>
        </defs>
        <rect width={1280} height={720} fill="url(#thumb-essay-grid)" />
      </svg>

      {/* Left Zone: Hook Text (3-5 words max, mobile-squint legible) */}
      <div
        style={{
          position: "absolute",
          left: 68,
          top: 96,
          width: 560,
          height: 520,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 18,
        }}
      >
        {eyebrow && (
          <div
            style={{
              fontSize: 28,
              color: ESSAY_COLORS.slate,
              letterSpacing: "0.04em",
              marginBottom: 8,
            }}
          >
            {eyebrow}
          </div>
        )}

        {hookLines.map((line, i) => (
          <div
            key={i}
            style={{
              fontSize: line.size ?? 86,
              lineHeight: 1.08,
              color: line.role ? SEMANTIC_HEX[line.role] : ESSAY_COLORS.white,
              fontStyle: line.italic ? "italic" : "normal",
            }}
          >
            {line.text}
          </div>
        ))}

        {footerTex && <div style={{ marginTop: 18 }}>{footerTex}</div>}
      </div>

      {/* Right Zone: Geometric / Diagram Focal Anchor (kept clear of bottom-right clock) */}
      <div
        style={{
          position: "absolute",
          right: 54,
          top: 56,
          width: 600,
          height: 520,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {diagramSlot}
      </div>
    </AbsoluteFill>
  );
};
