import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ESSAY_EASING, ESSAY_STAGE, ESSAY_Z_INDEX, f30 } from "../tokens";

export interface ChapterResetEnvelopeProps {
  /** Total duration of this chapter sequence in frames. */
  durationFrames: number;
  /** Fade-in frames at chapter start (0 if starting from blank breather inside scene). */
  fadeInFrames?: number;
  /** Fade-out frames at chapter boundary (15f @ 30fps = 30f @ 60fps). */
  fadeOutFrames?: number;
  /** Skip fade-in (e.g. Hook opening or in-place continuity handoff). */
  skipFadeIn?: boolean;
  /** Skip fade-out (e.g. when handing off in-place to the next chapter on the same diagram). */
  skipFadeOut?: boolean;
  children: React.ReactNode;
}

/**
 * ChapterClear Envelope:
 * Uniform opacity fade-in / fade-out onto the fixed #0B0E20 canvas plate.
 * Never alters background color or applies flash/blur transitions.
 */
export const ChapterResetEnvelope: React.FC<ChapterResetEnvelopeProps> = ({
  durationFrames,
  fadeInFrames,
  fadeOutFrames,
  skipFadeIn = false,
  skipFadeOut = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const inDur = skipFadeIn ? 0 : (fadeInFrames ?? f30(14, fps));
  const outDur = skipFadeOut ? 0 : (fadeOutFrames ?? f30(15, fps));

  let opacity = 1;
  if (inDur > 0 && frame < inDur) {
    opacity *= interpolate(frame, [0, inDur], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: ESSAY_EASING.chapterClear,
    });
  }
  if (outDur > 0 && frame > durationFrames - outDur) {
    opacity *= interpolate(
      frame,
      [durationFrames - outDur, durationFrames],
      [1, 0],
      {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: ESSAY_EASING.chapterClear,
      }
    );
  }

  return (
    <AbsoluteFill
      style={{
        opacity,
        pointerEvents: "none",
        zIndex: ESSAY_Z_INDEX.activeGeometry,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export interface DualPaneLayoutProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

/**
 * Dual-Pane Teaching Split (1920x1080):
 * Left Pane (5.5%-47%): Geometric diagrams / vectors / lattices.
 * Central Gutter (~7%): Clean #0B0E20 negative space.
 * Right Pane (54%-95%): Derivations, comparison tables, proofs, live bar meters.
 */
export const DualPaneLayout: React.FC<DualPaneLayoutProps> = ({ left, right }) => {
  const { leftPane, rightPane } = ESSAY_STAGE;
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
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {right}
      </div>
    </>
  );
};
