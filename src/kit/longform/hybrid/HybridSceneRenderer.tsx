import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../../scene/fonts";
import {
  HYBRID_EASING,
  HYBRID_STAGE,
  HYBRID_THEMES,
  HybridSurface,
} from "./tokens";

export interface HybridSceneContainerProps {
  surface: HybridSurface;
  durationFrames: number;
  chapterBreadcrumb?: string;
  /** Fade in/out cleanly onto surface (0 for instant Zero-Blank-Frame start). */
  fadeInFrames?: number;
  fadeOutFrames?: number;
  /** Subtle architectural blueprint grid opacity (0 to disable). */
  gridOpacity?: number;
  children: React.ReactNode;
}

/**
 * Hybrid Long-Form Container (1920x1080 @ 60 FPS):
 * Combines ANYMYN's crisp Luminance Theming (void / studio / emerald) with
 * Manim's subtle 1px drafting grid, clean negative space, and smooth transitions.
 */
export const HybridSceneContainer: React.FC<HybridSceneContainerProps> = ({
  surface,
  durationFrames,
  chapterBreadcrumb,
  fadeInFrames = 0,
  fadeOutFrames = 14,
  gridOpacity = 0.85,
  children,
}) => {
  const frame = useCurrentFrame();
  const palette = HYBRID_THEMES[surface];
  const { width, height } = HYBRID_STAGE;

  let contentOpacity = 1;
  if (fadeInFrames > 0 && frame < fadeInFrames) {
    contentOpacity *= interpolate(frame, [0, fadeInFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: HYBRID_EASING.chapterClear,
    });
  }
  if (fadeOutFrames > 0 && frame > durationFrames - fadeOutFrames) {
    contentOpacity *= interpolate(
      frame,
      [durationFrames - fadeOutFrames, durationFrames],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: HYBRID_EASING.chapterClear,
      }
    );
  }

  return (
    <AbsoluteFill
      style={{
        width,
        height,
        backgroundColor: palette.bg,
        overflow: "hidden",
        fontFamily: FONTS.authority,
      }}
    >
      {/* Subtle 1px architectural grid (clean, zero film grain) */}
      {gridOpacity > 0 && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{ position: "absolute", inset: 0, opacity: gridOpacity, pointerEvents: "none" }}
        >
          <defs>
            <pattern
              id={`hybrid-grid-${surface}`}
              width={80}
              height={80}
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke={palette.grid}
                strokeWidth={1.1}
              />
            </pattern>
          </defs>
          <rect width={width} height={height} fill={`url(#hybrid-grid-${surface})`} />
        </svg>
      )}

      {/* Understated Top-Left Chapter Breadcrumb */}
      {chapterBreadcrumb && (
        <div
          style={{
            position: "absolute",
            left: HYBRID_STAGE.breadcrumbX,
            top: HYBRID_STAGE.breadcrumbY,
            fontFamily: FONTS.authority,
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: palette.secondary,
            opacity: contentOpacity * 0.85,
          }}
        >
          {chapterBreadcrumb}
        </div>
      )}

      {/* Main Content Stage */}
      <AbsoluteFill style={{ opacity: contentOpacity }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

export interface HybridSplitPaneProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

/**
 * Optional 2-column comparison layout (use only for explicit side-by-side comparisons).
 */
export const HybridSplitPane: React.FC<HybridSplitPaneProps> = ({ left, right }) => {
  const { leftPane, rightPane } = HYBRID_STAGE;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: leftPane.x,
          top: leftPane.y,
          width: leftPane.width,
          height: leftPane.height,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {left}
      </div>
      <div
        style={{
          position: "absolute",
          left: rightPane.x,
          top: rightPane.y,
          width: rightPane.width,
          height: rightPane.height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 36,
        }}
      >
        {right}
      </div>
    </>
  );
};

export interface HybridCenteredStageProps {
  /** Primary visual prop / cutout / photo / animation centered at x = 960. */
  visual: React.ReactNode;
  /** Single concise headline slot directly below the centered visual. */
  headline: React.ReactNode;
  visualHeight?: number;
}

/**
 * Minimalist Centered Stage (Default Hybrid Layout):
 * Keeps the hero picture & animation dead-center with 70%+ open negative space
 * and one crisp headline underneath — zero sidebar clutter.
 */
export const HybridCenteredStage: React.FC<HybridCenteredStageProps> = ({
  visual,
  headline,
  visualHeight = 600,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        right: 120,
        top: 88,
        bottom: 88,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 34,
      }}
    >
      <div
        style={{
          width: "100%",
          height: visualHeight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {visual}
      </div>
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {headline}
      </div>
    </div>
  );
};
