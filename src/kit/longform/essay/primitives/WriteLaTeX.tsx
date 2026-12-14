import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { compileTeXToSvg, MathRenderNode } from "../latex";
import { ESSAY_COLORS, ESSAY_EASING, f30 } from "../tokens";

export interface WriteLaTeXProps {
  /** LaTeX expression (e.g. "P - T = 780" or "\\color{#EFC565}{364{,}692}"). */
  tex: string;
  /** Font height multiplier in px for 1ex (~19-28px at 1080p). */
  exSize?: number;
  /** Default glyph color (overridden by \\color{#HEX}{...} inside TeX). */
  color?: string;
  /** Scene-local start frame for the write-on animation. */
  startFrame?: number;
  /** Total stroke+fill duration per glyph (18-24f @ 30fps -> 36-48f @ 60fps). */
  durationFrames?: number;
  /** Stagger between consecutive glyphs (1-2f @ 30fps -> 2-4f @ 60fps). */
  charStaggerFrames?: number;
  /** Display mode vs inline mode. */
  display?: boolean;
  /** Render immediately fully filled (e.g. for ghosted/static state). */
  instant?: boolean;
  style?: React.CSSProperties;
}

/**
 * Manim Write-On LaTeX Primitive:
 * Stroke-only trace (0 -> 65%) followed by fill ramp (65 -> 100%) with L->R stagger.
 */
export const WriteLaTeX: React.FC<WriteLaTeXProps> = ({
  tex,
  exSize = 24,
  color = ESSAY_COLORS.white,
  startFrame = 0,
  durationFrames,
  charStaggerFrames,
  display = true,
  instant = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const glyphDur = durationFrames ?? f30(20, fps);
  const stagger = charStaggerFrames ?? f30(1.5, fps);
  const compiled = compileTeXToSvg(tex, display);

  const widthPx = compiled.widthEx * exSize;
  const heightPx = compiled.heightEx * exSize;

  const renderNodes = (
    nodes: MathRenderNode[],
    inheritedColor: string
  ): React.ReactNode[] =>
    nodes.map((node, idx) => {
      const activeColor = node.fill && node.fill !== "currentColor" ? node.fill : inheritedColor;

      if (node.kind === "g") {
        return (
          <g key={idx} transform={node.transform} fill={activeColor} stroke={activeColor}>
            {renderNodes(node.children, activeColor)}
          </g>
        );
      }

      const glyphStart = startFrame + node.glyphIndex * stagger;
      const rawT = instant
        ? 1
        : interpolate(frame, [glyphStart, glyphStart + glyphDur], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: ESSAY_EASING.writeLatex,
          });

      const strokeProgress = Math.min(1, rawT / 0.65);
      const fillOpacity = rawT <= 0.65 ? 0 : Math.min(1, (rawT - 0.65) / 0.35);
      const strokeOpacity = rawT <= 0 ? 0 : 1 - fillOpacity * 0.85;

      if (node.kind === "rect") {
        const w = node.width * strokeProgress;
        return (
          <rect
            key={idx}
            x={node.x}
            y={node.y}
            width={w}
            height={node.height}
            transform={node.transform}
            fill={activeColor}
            fillOpacity={Math.max(fillOpacity, strokeProgress * 0.9)}
            stroke="none"
          />
        );
      }

      return (
        <path
          key={idx}
          d={node.d}
          transform={node.transform}
          pathLength={1}
          fill={activeColor}
          fillOpacity={fillOpacity}
          stroke={activeColor}
          strokeOpacity={strokeOpacity}
          strokeWidth={24}
          strokeDasharray={1}
          strokeDashoffset={1 - strokeProgress}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    });

  return (
    <svg
      width={widthPx}
      height={heightPx}
      viewBox={compiled.viewBox}
      style={{
        display: "inline-block",
        overflow: "visible",
        verticalAlign: `${compiled.verticalAlignEx * exSize}px`,
        ...style,
      }}
    >
      <g transform={compiled.rootTransform}>{renderNodes(compiled.children, color)}</g>
    </svg>
  );
};
