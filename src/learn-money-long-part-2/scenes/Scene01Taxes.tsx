import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  ArcSweep,
  ChapterHeader,
  ChapterResetEnvelope,
  DualPaneLayout,
  ESSAY_COLORS,
  ESSAY_FONT_FAMILY,
  ESSAY_FONT_WEIGHT,
  GhostedLayer,
  GrowArrow,
  LiveBarMeters,
  ProofStrikeout,
  WriteLaTeX,
} from "../../kit/longform/essay";

/**
 * Chapter 1 (f1779..f6530 | local 0..4751):
 * "1 Bucket one: the two tax jars"
 * - Left: 10-slice $1,000 geometric pizza ring + Ghosted full ring;
 *   two Coral slices peel into Town ($143.50) & FICA ($76.50 / 8c per $1).
 * - Right: WriteLaTeX deduction -> LiveBarMeters -> Spring Refund ProofStrikeout.
 */
export const Scene01Taxes: React.FC<{ durationFrames: number }> = ({
  durationFrames,
}) => {
  const frame = useCurrentFrame();

  // Visual lead-ins aligned to shifted Whisper cues (local = global - 1779):
  // f255 (22.0s from start = 33.9s global): two slices vanish
  // f1160 (49.0s global): Town & Country jar ($143.50)
  // f2140 (65.3s global): 8 cents / FICA ($76.50)
  // f3520 (88.3s global): Spring Check over-withholding ProofStrikeout

  const peelOut = interpolate(frame, [245, 340], [0, 38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showFicaArc = frame >= 2130;
  const showRefundProof = frame >= 3520;

  const cx = 398;
  const cy = 370;
  const radius = 225;

  // Live bar progress
  const townFill = interpolate(frame, [1150, 1260], [0, 143.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ficaFill = interpolate(frame, [2130, 2240], [0, 76.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const keepFill = interpolate(frame, [245, 360], [1000, 780], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ChapterResetEnvelope durationFrames={durationFrames}>
      <ChapterHeader title="1 Bucket one: the two tax jars" />

      <DualPaneLayout
        left={
          <svg width={797} height={760} viewBox="0 0 797 760">
            {/* 10 radial sector spokes (10-slice pizza geometry) */}
            {Array.from({ length: 10 }).map((_, idx) => {
              const deg = -90 + idx * 36;
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={idx}
                  x1={cx}
                  y1={cy}
                  x2={cx + radius * Math.cos(rad)}
                  y2={cy + radius * Math.sin(rad)}
                  stroke={ESSAY_COLORS.grid}
                  strokeWidth={2}
                />
              );
            })}

            {/* Ghosted full 10-slice $1,000 ring behind peeled sectors */}
            <GhostedLayer opacity={0.28}>
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke={ESSAY_COLORS.white}
                strokeWidth={4}
              />
            </GhostedLayer>

            {/* Remaining 8 warm slices (78% Blue arc) */}
            <ArcSweep
              cx={cx}
              cy={cy}
              radius={radius}
              startDeg={-10.8}
              endDeg={270}
              color={ESSAY_COLORS.blue}
              strokeWidth={8}
              startFrame={15}
              durationFrames={56}
              showVector={false}
            />

            {/* Peeled 2 tax slices (Coral: Town 51.7 deg + FICA 27.5 deg) */}
            <g transform={`translate(${(peelOut * 0.85).toFixed(2)}, ${(-peelOut * 0.65).toFixed(2)})`}>
              <ArcSweep
                cx={cx}
                cy={cy}
                radius={radius}
                startDeg={-90}
                endDeg={-38.3}
                color={ESSAY_COLORS.coral}
                strokeWidth={8}
                startFrame={1150}
                durationFrames={44}
                showVector={true}
              />
              {showFicaArc && (
                <ArcSweep
                  cx={cx}
                  cy={cy}
                  radius={radius}
                  startDeg={-38.3}
                  endDeg={-10.8}
                  color={ESSAY_COLORS.coral}
                  strokeWidth={8}
                  startFrame={2130}
                  durationFrames={44}
                  showVector={true}
                />
              )}
              {frame >= 1190 && (
                <text
                  x={cx + 210}
                  y={cy - 175}
                  fill={ESSAY_COLORS.coral}
                  fontFamily={ESSAY_FONT_FAMILY}
                  fontWeight={ESSAY_FONT_WEIGHT}
                  fontSize={25}
                >
                  Town &amp; Fed
                </text>
              )}
              {frame >= 2170 && (
                <text
                  x={cx + 258}
                  y={cy - 68}
                  fill={ESSAY_COLORS.coral}
                  fontFamily={ESSAY_FONT_FAMILY}
                  fontWeight={ESSAY_FONT_WEIGHT}
                  fontSize={25}
                >
                  8¢ Club
                </text>
              )}
            </g>

            {/* Origin vector & dot */}
            <GrowArrow
              x0={cx}
              y0={cy}
              x1={cx}
              y1={cy - radius + 10}
              color={ESSAY_COLORS.white}
              strokeWidth={3}
              startFrame={12}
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

            {/* Clean static label inside circle */}
            <text
              x={cx}
              y={cy + 300}
              textAnchor="middle"
              fill={ESSAY_COLORS.slate}
              fontFamily={ESSAY_FONT_FAMILY}
              fontWeight={ESSAY_FONT_WEIGHT}
              fontSize={30}
            >
              10-Slice Paycheck Ring ($1,000)
            </text>
          </svg>
        }
        right={
          <div
            style={{
              width: 740,
              display: "flex",
              flexDirection: "column",
              gap: 48,
              fontFamily: ESSAY_FONT_FAMILY,
              fontWeight: ESSAY_FONT_WEIGHT,
            }}
          >
            {/* Paycheck Formula Write-On */}
            <div>
              <WriteLaTeX
                tex="\color{#EFC565}{1{,}000} - \color{#E07890}{143.50} - \color{#E07890}{76.50} = \color{#59C0DF}{780}"
                exSize={21}
                startFrame={260}
                durationFrames={42}
              />
            </div>

            {/* Live Horizontal Bar Meters */}
            <LiveBarMeters
              width={720}
              rowGap={34}
              items={[
                {
                  label: "Take-Home Pay (8 Warm Slices)",
                  value: keepFill,
                  maxValue: 1000,
                  role: "blue",
                  formattedValue: `$${keepFill.toFixed(0)}`,
                },
                {
                  label: "Jar 1 · Town, Roads & Schools",
                  value: townFill,
                  maxValue: 1000,
                  role: "coral",
                  formattedValue: `-$${townFill.toFixed(2)}`,
                },
                {
                  label: "Jar 2 · Health & Grandpa Club (7.65%)",
                  value: ficaFill,
                  maxValue: 1000,
                  role: "coral",
                  formattedValue: `-$${ficaFill.toFixed(2)}`,
                },
              ]}
            />

            {/* Spring Refund Proof-by-Contradiction */}
            {showRefundProof && (
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <ProofStrikeout width={640} height={64} startFrame={3980}>
                  <div
                    style={{
                      fontSize: 34,
                      color: ESSAY_COLORS.coral,
                      lineHeight: 1.35,
                      paddingLeft: 12,
                    }}
                  >
                    Spring Tax Check = Free Bonus Prize
                  </div>
                </ProofStrikeout>
                {frame >= 4120 && (
                  <div
                    style={{
                      fontSize: 34,
                      color: ESSAY_COLORS.white,
                      lineHeight: 1.35,
                      paddingLeft: 12,
                      opacity: interpolate(frame, [4120, 4160], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    Cold pizza returned late, with zero extra cheese.
                  </div>
                )}
              </div>
            )}
          </div>
        }
      />
    </ChapterResetEnvelope>
  );
};
