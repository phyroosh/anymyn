import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  ChapterHeader,
  ChapterResetEnvelope,
  DualPaneLayout,
  ESSAY_COLORS,
  ESSAY_EASING,
  ESSAY_FONT_FAMILY,
  ESSAY_FONT_WEIGHT,
  GhostedLayer,
  HighlightGlide,
  ProofStrikeout,
  WriteLaTeX,
} from "../../kit/longform/essay";
import { SILENT_SHOWCASE_2 } from "../constants";

/**
 * Chapter 3 (f11214..f15555 | local 0..4341):
 * "3 Bucket three: seed vs. tree"
 * - skipFadeOut = true so Chapter 4 continues IN-PLACE on the exact same diagram!
 * - Hosts Silent Visual Showcase #2 (global f14183..f14543 = local f2969..f3329).
 */
export const Scene03SeedVsTree: React.FC<{ durationFrames: number }> = ({
  durationFrames,
}) => {
  const frame = useCurrentFrame();

  // Curve coordinates MUST match Scene04HsaVault identically for seamless In-Place Continuity
  const plotX0 = 96;
  const plotX1 = 700;
  const plotY0 = 560;
  const plotY1 = 130;

  const oakProgress = interpolate(frame, [960, 1380], [0.06, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.smoothRotate,
  });

  const buildCurve = (maxT: number, endVal: number) => {
    const pts: string[] = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * maxT;
      const x = plotX0 + t * (plotX1 - plotX0);
      const val = 1000 * Math.pow(endVal / 1000, t);
      const y = plotY0 - ((val - 1000) / 17000) * (plotY0 - plotY1);
      pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const fullGhostCurve = buildCurve(1, 17449.4);
  const activeCurve = buildCurve(oakProgress, 17449.4);

  // HighlightGlide moves from Choice 1 row (top: 185) to Choice 2 row (top: 335) and back to Choice 1
  const highlightChoice2 = frame >= 2100 && frame < 2640;
  const refuteChoice2 = frame >= 2640;

  const showcaseStart = SILENT_SHOWCASE_2.startFrame - 11214; // 2969
  const showcaseEnd = SILENT_SHOWCASE_2.endFrame - 11214; // 3329
  const inShowcase = frame >= showcaseStart && frame <= showcaseEnd;

  return (
    <ChapterResetEnvelope durationFrames={durationFrames} skipFadeOut>
      <ChapterHeader title="3 Bucket three: seed vs. tree" />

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

            <GhostedLayer opacity={0.28}>
              <path
                d={fullGhostCurve}
                fill="none"
                stroke={ESSAY_COLORS.white}
                strokeWidth={3.5}
                strokeDasharray="6 7"
              />
            </GhostedLayer>

            <path
              d={activeCurve}
              fill="none"
              stroke={ESSAY_COLORS.gold}
              strokeWidth={6}
              strokeLinecap="round"
            />

            {/* Acorn Seed Pivot */}
            <circle cx={plotX0} cy={plotY0} r={9} fill={ESSAY_COLORS.gold} />
            <text
              x={plotX0}
              y={plotY0 + 44}
              fill={ESSAY_COLORS.gold}
              fontFamily={ESSAY_FONT_FAMILY}
              fontWeight={ESSAY_FONT_WEIGHT}
              fontSize={28}
            >
              Acorn $1,000
            </text>

            {/* Giant Oak Harvest Node */}
            {oakProgress > 0.92 && (
              <g>
                <circle cx={plotX1} cy={plotY1 + 14} r={11} fill={ESSAY_COLORS.gold} />
                <text
                  x={plotX1 - 12}
                  y={plotY1 - 18}
                  textAnchor="end"
                  fill={ESSAY_COLORS.gold}
                  fontFamily={ESSAY_FONT_FAMILY}
                  fontWeight={ESSAY_FONT_WEIGHT}
                  fontSize={30}
                >
                  Oak Tree $17,449
                </text>
              </g>
            )}
          </svg>
        }
        right={
          <div
            style={{
              position: "relative",
              width: 760,
              height: 580,
              fontFamily: ESSAY_FONT_FAMILY,
              fontWeight: ESSAY_FONT_WEIGHT,
            }}
          >
            <div style={{ marginBottom: 42 }}>
              <WriteLaTeX
                tex="\color{#EFC565}{\$200\text{ tax today}} \;\text{vs.}\; \color{#E07890}{\$3{,}490\text{ tax later}}"
                exSize={20}
                startFrame={1610}
                durationFrames={44}
              />
            </div>

            {/* Table Rows */}
            <div style={{ position: "relative", width: 740, height: 340 }}>
              {frame >= 1600 && (
                <HighlightGlide
                  from={{ x: 0, y: 12, width: 740, height: 122 }}
                  to={
                    highlightChoice2
                      ? { x: 0, y: 172, width: 740, height: 122 }
                      : { x: 0, y: 12, width: 740, height: 122 }
                  }
                  startFrame={highlightChoice2 ? 2100 : 2640}
                  durationFrames={32}
                  strokeColor={
                    highlightChoice2 ? ESSAY_COLORS.coral : ESSAY_COLORS.gold
                  }
                />
              )}

              {/* Row 1: Choice 1 (Roth Seed Tax) */}
              <div
                style={{
                  position: "absolute",
                  top: 28,
                  left: 26,
                  right: 26,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: 32, color: ESSAY_COLORS.gold }}>
                    Choice 1 · Roth Seed Lunchbox
                  </div>
                  <div style={{ fontSize: 24, color: ESSAY_COLORS.slate, marginTop: 8 }}>
                    Pay tiny tax now ($7,500/yr limit)
                  </div>
                </div>
                <div style={{ fontSize: 36, color: ESSAY_COLORS.gold, fontVariantNumeric: "tabular-nums" }}>
                  $200 tax
                </div>
              </div>

              {/* Row 2: Choice 2 (Deferred Tree Tax) */}
              <div style={{ position: "absolute", top: 186, left: 26, right: 26 }}>
                <ProofStrikeout
                  width={688}
                  height={94}
                  startFrame={refuteChoice2 ? 2640 : 999999}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 32, color: ESSAY_COLORS.coral }}>
                        Choice 2 · Tax the Giant Tree
                      </div>
                      <div style={{ fontSize: 24, color: ESSAY_COLORS.slate, marginTop: 8 }}>
                        Wait 30 years, hand over 20%
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: 36,
                        color: ESSAY_COLORS.coral,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      $3,490 tax
                    </div>
                  </div>
                </ProofStrikeout>
              </div>
            </div>

            <div
              style={{
                fontSize: 30,
                color: inShowcase ? ESSAY_COLORS.gold : ESSAY_COLORS.slate,
                marginTop: 18,
              }}
            >
              {inShowcase
                ? "Silent comparison: $200 once vs. $3,490 on the harvest."
                : "Pay tax on the seed; keep every dollar of the oak."}
            </div>
          </div>
        }
      />
    </ChapterResetEnvelope>
  );
};
