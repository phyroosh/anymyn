import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ESSAY_FONT_FAMILY, ESSAY_FONT_WEIGHT } from "../fonts";
import {
  ESSAY_STAGE,
  ESSAY_Z_INDEX,
  f30,
  SEMANTIC_HEX,
  SemanticAccentRole,
} from "../tokens";

export interface CaptionToken {
  text: string;
  role?: SemanticAccentRole;
  italic?: boolean;
}

export interface CaptionCue {
  /** Absolute timeline start frame. */
  startFrame: number;
  /** Absolute timeline end frame (exclusive). */
  endFrame: number;
  /** Strictly 1 line (7-13 words) with optional inline color-coded spans. */
  tokens: CaptionToken[];
  /** Allow 2 lines strictly once for a major final synthesis statement. */
  allowTwoLines?: boolean;
}

export interface BottomCaptionTrackProps {
  cues: CaptionCue[];
  /** Global fade frames per edge (8f @ 30fps = 16f @ 60fps: 8f fade-out + 8f fade-in). */
  fadeFrames?: number;
}

/**
 * Persistent Bottom-Third Subtitles:
 * Centered at x = 50%, anchored at 4.7% bottom margin, strictly 1 line,
 * 0px vertical drift, linear opacity swap, and inline tri-color variable matching.
 */
export const BottomCaptionTrack: React.FC<BottomCaptionTrackProps> = ({
  cues,
  fadeFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const edge = fadeFrames ?? f30(8, fps);

  const activeIndex = cues.findIndex(
    (cue) => frame >= cue.startFrame && frame < cue.endFrame
  );
  if (activeIndex === -1) return null;

  const cue = cues[activeIndex];
  const prevCue = activeIndex > 0 ? cues[activeIndex - 1] : null;
  const nextCue = activeIndex < cues.length - 1 ? cues[activeIndex + 1] : null;

  const touchesPrev = prevCue !== null && prevCue.endFrame === cue.startFrame;
  const touchesNext = nextCue !== null && cue.endFrame === nextCue.startFrame;

  const fadeInStart = cue.startFrame;
  const fadeInEnd = cue.startFrame + edge;
  const fadeOutStart = cue.endFrame - edge;
  const fadeOutEnd = cue.endFrame;

  let opacity = 1;
  if (frame < fadeInEnd) {
    opacity = interpolate(frame, [fadeInStart, fadeInEnd], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  } else if (frame > fadeOutStart) {
    opacity = interpolate(frame, [fadeOutStart, fadeOutEnd], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  // Keep edge gap clean so no two lines overlap during contiguous 8f+8f swaps
  void touchesPrev;
  void touchesNext;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: ESSAY_STAGE.subtitleBottom,
        transform: "translateX(-50%)",
        maxWidth: ESSAY_STAGE.subtitleMaxWidth,
        textAlign: "center",
        fontFamily: ESSAY_FONT_FAMILY,
        fontWeight: ESSAY_FONT_WEIGHT,
        fontSize: ESSAY_STAGE.subtitleFontSize,
        lineHeight: 1.25,
        color: "#FFFFFF",
        opacity,
        whiteSpace: cue.allowTwoLines ? "normal" : "nowrap",
        pointerEvents: "none",
        zIndex: ESSAY_Z_INDEX.chrome,
      }}
    >
      {cue.tokens.map((tok, i) => {
        const color =
          tok.role && tok.role !== "white"
            ? SEMANTIC_HEX[tok.role]
            : "#FFFFFF";
        return (
          <span
            key={i}
            style={{
              color,
              fontStyle: tok.italic ? "italic" : "normal",
            }}
          >
            {tok.text}
          </span>
        );
      })}
    </div>
  );
};
