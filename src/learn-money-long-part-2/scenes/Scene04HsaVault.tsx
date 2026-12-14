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
  HighlightGlide,
  WriteLaTeX,
} from "../../kit/longform/essay";

/**
 * Chapter 4 (f15555..f17631 | local 0..2076):
 * "4 The three-lock doctor vault"
 * - IN-PLACE SPATIAL CONTINUITY from Chapter 3:
 *   skipFadeIn = true (no canvas clear), ChapterHeader crossfades 24f,
 *   same left-pane Oak curve remains anchored while 3 HSA shield rings sweep around it.
 */
export const Scene04HsaVault: React.FC<{ durationFrames: number }> = ({
  durationFrames,
}) => {
  const frame = useCurrentFrame();

  // Identical curve geometry from Scene03SeedVsTree
  const plotX0 = 96;
  const plotX1 = 700;
  const plotY0 = 560;
  const plotY1 = 130;

  const buildCurve = (endVal: number) => {
    const pts: string[] = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = plotX0 + t * (plotX1 - plotX0);
      const val = 1000 * Math.pow(endVal / 1000, t);
      const y = plotY0 - ((val - 1000) / 17000) * (plotY0 - plotY1);
      pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const oakCurve = buildCurve(17449.4);

  // Lock highlights triggered ahead of "First..." (f775), "Second..." (f940), "Third..." (f1120)
  const lockStage = frame < 770 ? 0 : frame < 940 ? 1 : frame < 1120 ? 2 : 3;

  const boxRects = [
    { x: 0, y: 12, width: 740, height: 96 },
    { x: 0, y: 128, width: 740, height: 96 },
    { x: 0, y: 244, width: 740, height: 96 },
  ];
  const fromRect = boxRects[Math.max(0, lockStage - 2)];
  const toRect = boxRects[Math.max(0, lockStage - 1)];
  const glideStart = lockStage === 2 ? 940 : lockStage === 3 ? 1120 : 770;

  const matrixFadeIn = interpolate(frame, [0, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <ChapterResetEnvelope durationFrames={durationFrames} skipFadeIn>
      <ChapterHeader
        previousTitle="3 Bucket three: seed vs. tree"
        title="4 The three-lock doctor vault"
        crossfadeStartFrame={0}
        crossfadeFrames={24}
      />

      <DualPaneLayout
        left={
          <svg width={797} height={760} viewBox="0 0 797 760">
            <line
              x1={plotX0}
              y1={plotY0}
              x2={plotX1}
              y2={plotY0}
              stroke={ESSAY_COLORS.axis}
              strokeWidth={2.5}
            />
            <line
              x1={plotX0}
              y1={plotY0}
              x2={plotX0}
              y2={plotY1}
              stroke={ESSAY_COLORS.axis}
              strokeWidth={2.5}
            />

            {/* Prior Roth Oak Curve stays continuous (dimmed to ghosted baseline as 3 HSA locks form) */}
            <GhostedLayer opacity={0.34}>
              <path
                d={oakCurve}
                fill="none"
                stroke={ESSAY_COLORS.gold}
                strokeWidth={5}
                strokeLinecap="round"
              />
            </GhostedLayer>

            {/* 3 Concentric Tax-Shield Locks sweeping around center of growth */}
            {frame >= 260 && (
              <ArcSweep
                cx={400}
                cy={345}
                radius={112}
                startDeg={-90}
                endDeg={270}
                color={ESSAY_COLORS.gold}
                strokeWidth={5}
                startFrame={765}
                durationFrames={48}
                showVector={false}
                arrivalNodeLabel="Lock 1"
              />
            )}
            {frame >= 930 && (
              <ArcSweep
                cx={400}
                cy={345}
                radius={156}
                startDeg={-90}
                endDeg={270}
                color={ESSAY_COLORS.gold}
                strokeWidth={5}
                startFrame={935}
                durationFrames={48}
                showVector={false}
                arrivalNodeLabel="Lock 2"
              />
            )}
            {frame >= 1110 && (
              <ArcSweep
                cx={400}
                cy={345}
                radius={200}
                startDeg={-90}
                endDeg={270}
                color={ESSAY_COLORS.blue}
                strokeWidth={5.5}
                startFrame={1115}
                durationFrames={48}
                showVector={false}
                arrivalNodeLabel="Lock 3"
              />
            )}

            <text
              x={400}
              y={640}
              textAnchor="middle"
              fill={ESSAY_COLORS.blue}
              fontFamily={ESSAY_FONT_FAMILY}
              fontWeight={ESSAY_FONT_WEIGHT}
              fontSize={30}
            >
              Three-Lock HSA Vault ($4,400/yr self)
            </text>
          </svg>
        }
        right={
          <div
            style={{
              position: "relative",
              width: 760,
              height: 580,
              opacity: matrixFadeIn,
              fontFamily: ESSAY_FONT_FAMILY,
              fontWeight: ESSAY_FONT_WEIGHT,
            }}
          >
            <div style={{ marginBottom: 38 }}>
              <WriteLaTeX
                tex="\color{#59C0DF}{\text{HSA}}:\; \color{#EFC565}{0\%\text{ In}} + \color{#EFC565}{0\%\text{ Growth}} + \color{#59C0DF}{0\%\text{ Medical}}"
                exSize={19}
                startFrame={260}
                durationFrames={48}
              />
            </div>

            <div style={{ position: "relative", width: 740, height: 360 }}>
              {lockStage >= 1 && (
                <HighlightGlide
                  from={fromRect}
                  to={toRect}
                  startFrame={glideStart}
                  durationFrames={28}
                  strokeColor={lockStage === 3 ? ESSAY_COLORS.blue : ESSAY_COLORS.gold}
                />
              )}

              {[
                {
                  label: "Lock 1 · Cash Drops Inside",
                  normal: "Taxed",
                  hsa: "$0 Tax",
                  role: ESSAY_COLORS.gold,
                  y: 26,
                },
                {
                  label: "Lock 2 · Decades of Compounding",
                  normal: "Taxed",
                  hsa: "$0 Tax",
                  role: ESSAY_COLORS.gold,
                  y: 142,
                },
                {
                  label: "Lock 3 · Doctor & Medical Spend",
                  normal: "Taxed",
                  hsa: "$0 Tax",
                  role: ESSAY_COLORS.blue,
                  y: 258,
                },
              ].map((row, idx) => (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    top: row.y,
                    left: 24,
                    right: 24,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div style={{ fontSize: 30, color: ESSAY_COLORS.white }}>{row.label}</div>
                  <div style={{ display: "flex", gap: 36, alignItems: "center" }}>
                    <span style={{ fontSize: 26, color: ESSAY_COLORS.coral }}>{row.normal}</span>
                    <span
                      style={{
                        fontSize: 34,
                        color: row.role,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {row.hsa}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        }
      />
    </ChapterResetEnvelope>
  );
};
