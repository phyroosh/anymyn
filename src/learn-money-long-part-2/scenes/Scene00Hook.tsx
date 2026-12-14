import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ArcSweep,
  ChapterResetEnvelope,
  ESSAY_COLORS,
  ESSAY_EASING,
  ESSAY_FONT_FAMILY,
  ESSAY_FONT_WEIGHT,
  GhostedLayer,
  GrowArrow,
  WriteLaTeX,
  f30,
} from "../../kit/longform/essay";

export const Scene00Hook: React.FC<{ durationFrames: number }> = ({
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Anti-hyperactive Hook:
  // f0..f12: pure #0B0E20 blank canvas (VO starts at f0)
  // f12..f348: centered 2-line premise ("A $1,000 paycheck..." shifts up -18px when Line 2 enters)
  // f348..f384: 36f pure #0B0E20 breather
  // f384..f1410: Origin Paycheck Ring grows from center -> splits ($780 Blue, -$220 Coral, +$160 Gold)
  // f1410..f1779: Thesis card "Where does every dollar go?"

  const premiseFadeIn = f30(15, fps); // 30f
  const line2Start = f30(100, fps); // ~3.33s
  const shiftUpDur = f30(12, fps); // 24f
  const premiseFadeOutStart = 318;
  const premiseFadeOutEnd = 348;

  const line1Alpha =
    frame < 12
      ? 0
      : frame < premiseFadeOutStart
        ? interpolate(frame, [12, 12 + premiseFadeIn], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: ESSAY_EASING.chapterClear,
          })
        : interpolate(frame, [premiseFadeOutStart, premiseFadeOutEnd], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: ESSAY_EASING.chapterClear,
          });

  const line2Alpha =
    frame < line2Start
      ? 0
      : frame < premiseFadeOutStart
        ? interpolate(frame, [line2Start, line2Start + premiseFadeIn], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: ESSAY_EASING.chapterClear,
          })
        : interpolate(frame, [premiseFadeOutStart, premiseFadeOutEnd], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: ESSAY_EASING.chapterClear,
          });

  const line1ShiftY = interpolate(
    frame,
    [line2Start, line2Start + shiftUpDur],
    [0, -27],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: ESSAY_EASING.chapterClear,
    }
  );

  // Hero Geometric Motif (f384..f1410)
  const motifFadeOut = interpolate(frame, [1350, 1392], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.chapterClear,
  });

  // Thesis card (f1400..f1779)
  const thesisAlpha = interpolate(frame, [1400, 1436], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.chapterClear,
  });

  const cx = 960;
  const cy = 470;
  const radius = 215;

  // -$220 sector peel out (right-upper wedge) after f430
  const slicePeel = interpolate(frame, [430, 510], [0, 42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.smoothRotate,
  });

  const goldMatchVisible = frame >= 865;

  return (
    <ChapterResetEnvelope
      durationFrames={durationFrames}
      skipFadeIn
      fadeOutFrames={30}
    >
      {/* Phase 1: Centered 2-Line Premise (f12..f348) */}
      {frame >= 12 && frame < 350 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: ESSAY_FONT_FAMILY,
            fontWeight: ESSAY_FONT_WEIGHT,
          }}
        >
          <div
            style={{
              fontSize: 64,
              color: ESSAY_COLORS.white,
              opacity: line1Alpha,
              transform: `translateY(${line1ShiftY.toFixed(1)}px)`,
              lineHeight: 1.35,
            }}
          >
            A <span style={{ color: ESSAY_COLORS.gold }}>$1,000</span> paycheck hits your desk.
          </div>
          <div
            style={{
              fontSize: 58,
              color: ESSAY_COLORS.blue,
              opacity: line2Alpha,
              marginTop: 14,
              lineHeight: 1.35,
            }}
          >
            Only $780 arrives.
          </div>
        </div>
      )}

      {/* Phase 2: Origin Paycheck Ring Morph (f384..f1400) */}
      {frame >= 384 && frame < 1400 && (
        <div style={{ position: "absolute", inset: 0, opacity: motifFadeOut }}>
          <svg width={1920} height={1080} viewBox="0 0 1920 1080">
            {/* Base neutral ring */}
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={ESSAY_COLORS.axis}
              strokeWidth={2.5}
              strokeDasharray="6 8"
              opacity={0.45}
            />

            {/* Ghosted full circle reference */}
            <GhostedLayer opacity={0.28}>
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke={ESSAY_COLORS.white}
                strokeWidth={5}
              />
            </GhostedLayer>

            {/* 78% Blue Take-Home Arc (-90 deg -> 190.8 deg = 280.8 deg) */}
            <ArcSweep
              cx={cx}
              cy={cy}
              radius={radius}
              startDeg={-90}
              endDeg={190.8}
              color={ESSAY_COLORS.blue}
              strokeWidth={7}
              startFrame={680}
              durationFrames={72}
              showVector={false}
            />

            {/* 22% Coral Missing Slice (190.8 deg -> 270 deg), peeling outward */}
            <g
              transform={`translate(${(-slicePeel * 0.65).toFixed(2)}, ${(-slicePeel * 0.75).toFixed(2)})`}
            >
              <ArcSweep
                cx={cx}
                cy={cy}
                radius={radius}
                startDeg={190.8}
                endDeg={270}
                color={ESSAY_COLORS.coral}
                strokeWidth={7}
                startFrame={384}
                durationFrames={48}
                showVector={true}
              />
            </g>

            {/* Boss's Hidden Match Orbit (+$160 Gold outer arc) */}
            {goldMatchVisible && (
              <ArcSweep
                cx={cx}
                cy={cy}
                radius={radius + 54}
                startDeg={-90}
                endDeg={90}
                color={ESSAY_COLORS.gold}
                strokeWidth={5}
                startFrame={865}
                durationFrames={64}
                showVector={false}
              />
            )}

            {/* Origin vector & pivot */}
            <GrowArrow
              x0={cx}
              y0={cy}
              x1={cx}
              y1={cy - radius + 8}
              color={ESSAY_COLORS.white}
              strokeWidth={3}
              startFrame={384}
              durationFrames={34}
            />
            <circle
              cx={cx}
              cy={cy}
              r={8}
              fill={ESSAY_COLORS.white}
              stroke={ESSAY_COLORS.canvas}
              strokeWidth={3}
            />
          </svg>

          {/* Clean LaTeX Callouts around the origin ring */}
          {frame >= 400 && (
            <div style={{ position: "absolute", left: 530, top: 210 }}>
              <WriteLaTeX
                tex="-\color{#E07890}{\$220}"
                exSize={24}
                startFrame={400}
                durationFrames={36}
              />
            </div>
          )}
          {frame >= 690 && (
            <div style={{ position: "absolute", left: 865, top: 730 }}>
              <WriteLaTeX
                tex="\color{#59C0DF}{\$780} \text{ kept}"
                exSize={24}
                startFrame={690}
                durationFrames={40}
              />
            </div>
          )}
          {frame >= 900 && (
            <div style={{ position: "absolute", left: 1295, top: 430 }}>
              <WriteLaTeX
                tex="+\color{#EFC565}{\text{Free Match}}"
                exSize={22}
                startFrame={900}
                durationFrames={42}
              />
            </div>
          )}
        </div>
      )}

      {/* Phase 3: Centered Thesis Question Card (f1400..f1779) */}
      {frame >= 1400 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            opacity: thesisAlpha,
            fontFamily: ESSAY_FONT_FAMILY,
            fontWeight: ESSAY_FONT_WEIGHT,
          }}
        >
          <div style={{ fontSize: 70, color: ESSAY_COLORS.white, lineHeight: 1.3 }}>
            Where does every <span style={{ color: ESSAY_COLORS.gold }}>dollar</span> go?
          </div>
          <div style={{ fontSize: 38, color: ESSAY_COLORS.slate, lineHeight: 1.35 }}>
            Four buckets, one clean map.
          </div>
        </div>
      )}
    </ChapterResetEnvelope>
  );
};
