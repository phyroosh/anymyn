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
  GrowArrow,
  LiveBarMeters,
  WriteLaTeX,
} from "../../kit/longform/essay";
import { SILENT_SHOWCASE_1 } from "../constants";

// Helper: 30-year monthly compounding at 10% annualized S&P 500 benchmark
const compound30 = (monthly: number, years: number): number => {
  const r = 0.1 / 12;
  const n = years * 12;
  if (n <= 0) return 0;
  return monthly * ((Math.pow(1 + r, n) - 1) / r);
};

/**
 * Chapter 2 (f6530..f11214 | local 0..4684):
 * "2 Bucket two: the employer match"
 * Hosts Silent Visual Showcase #1 (global f10172..f10532 = local f3642..f4002):
 * Narration stops for 6.00s while the 30-year solo vs matched curves & bars sweep smoothly.
 */
export const Scene02BossMatch: React.FC<{ durationFrames: number }> = ({
  durationFrames,
}) => {
  const frame = useCurrentFrame();

  const showcaseLocalStart = SILENT_SHOWCASE_1.startFrame - 6530; // 3642
  const showcaseLocalEnd = SILENT_SHOWCASE_1.endFrame - 6530; // 4002

  // 30-year compounding sweep:
  // Year 0..30 ramps smoothly across f2700..f3880 (completing cleanly inside Showcase #1!)
  const yearFloat = interpolate(frame, [2700, showcaseLocalEnd - 40], [0, 30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.smoothRotate,
  });

  // Boss match reveal begins around local f3160 ("Wait until you see the free half...")
  const matchReveal = interpolate(frame, [3160, showcaseLocalEnd - 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ESSAY_EASING.smoothRotate,
  });

  const soloValue = compound30(160, yearFloat);
  const totalValue = soloValue * (1 + matchReveal);
  const freeMatchValue = totalValue - soloValue;

  // Build SVG path points for 30-year curve inside (70..730, 560..110)
  const plotX0 = 84;
  const plotX1 = 720;
  const plotY0 = 570;
  const plotY1 = 100;
  const maxYVal = 750000;

  const toX = (yr: number) => plotX0 + (yr / 30) * (plotX1 - plotX0);
  const toY = (val: number) => plotY0 - (val / maxYVal) * (plotY0 - plotY1);

  const buildPath = (monthly: number, maxYr: number) => {
    const steps = 48;
    const pts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const yVal = (i / steps) * maxYr;
      const amt = compound30(monthly, yVal);
      pts.push(`${i === 0 ? "M" : "L"} ${toX(yVal).toFixed(1)} ${toY(amt).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const soloGhostFull = buildPath(160, 30);
  const soloActivePath = buildPath(160, yearFloat);
  const matchedActivePath = buildPath(160 + 160 * matchReveal, yearFloat);

  const inShowcase = frame >= showcaseLocalStart && frame <= showcaseLocalEnd;

  return (
    <ChapterResetEnvelope durationFrames={durationFrames}>
      <ChapterHeader title="2 Bucket two: the employer match" />

      <DualPaneLayout
        left={
          <svg width={797} height={760} viewBox="0 0 797 760">
            {/* Axes */}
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

            {/* Ghosted Solo $364,692 Curve Reference */}
            <GhostedLayer opacity={0.3}>
              <path
                d={soloGhostFull}
                fill="none"
                stroke={ESSAY_COLORS.blue}
                strokeWidth={3.5}
                strokeDasharray="7 7"
              />
            </GhostedLayer>

            {/* Active Blue Solo Curve */}
            {yearFloat > 0.2 && (
              <path
                d={soloActivePath}
                fill="none"
                stroke={ESSAY_COLORS.blue}
                strokeWidth={5.5}
                strokeLinecap="round"
              />
            )}

            {/* Active Gold Matched Curve ($320/mo -> $729,384) */}
            {matchReveal > 0.02 && yearFloat > 0.2 && (
              <path
                d={matchedActivePath}
                fill="none"
                stroke={ESSAY_COLORS.gold}
                strokeWidth={6}
                strokeLinecap="round"
              />
            )}

            {/* Vertical Deposit Vectors at Origin (before year 30 sweep) */}
            <GrowArrow
              x0={160}
              y0={210}
              x1={160}
              y1={120}
              color={ESSAY_COLORS.blue}
              strokeWidth={5}
              startFrame={870}
              durationFrames={40}
            />
            <GrowArrow
              x0={210}
              y0={210}
              x1={210}
              y1={120}
              color={ESSAY_COLORS.gold}
              strokeWidth={5}
              startFrame={1080}
              durationFrames={40}
            />

            {/* Tip dots */}
            {yearFloat > 0.5 && (
              <circle
                cx={toX(yearFloat)}
                cy={toY(soloValue)}
                r={7}
                fill={ESSAY_COLORS.blue}
              />
            )}
            {matchReveal > 0.05 && yearFloat > 0.5 && (
              <circle
                cx={toX(yearFloat)}
                cy={toY(totalValue)}
                r={8}
                fill={ESSAY_COLORS.gold}
              />
            )}

            <text
              x={plotX1}
              y={plotY0 + 46}
              textAnchor="end"
              fill={ESSAY_COLORS.slate}
              fontFamily={ESSAY_FONT_FAMILY}
              fontWeight={ESSAY_FONT_WEIGHT}
              fontSize={28}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              Year {Math.round(yearFloat)} / 30
            </text>
            <text
              x={plotX0}
              y={plotY1 - 24}
              fill={ESSAY_COLORS.slate}
              fontFamily={ESSAY_FONT_FAMILY}
              fontWeight={ESSAY_FONT_WEIGHT}
              fontSize={28}
            >
              S&P 500 Benchmark (~10%/yr)
            </text>
          </svg>
        }
        right={
          <div
            style={{
              width: 740,
              display: "flex",
              flexDirection: "column",
              gap: 46,
              fontFamily: ESSAY_FONT_FAMILY,
              fontWeight: ESSAY_FONT_WEIGHT,
            }}
          >
            <WriteLaTeX
              tex="\color{#59C0DF}{\$160} + \color{#EFC565}{\$160} = \color{#EFC565}{\$320}/\text{mo}"
              exSize={22}
              startFrame={870}
              durationFrames={44}
            />

            <LiveBarMeters
              width={720}
              rowGap={36}
              items={[
                {
                  label: "Your $160/mo Half",
                  value: soloValue,
                  maxValue: 750000,
                  role: "blue",
                },
                {
                  label: "Boss's Free Match Half",
                  value: freeMatchValue,
                  maxValue: 750000,
                  role: "gold",
                },
                {
                  label: "Combined 30-Year Snowball",
                  value: totalValue,
                  maxValue: 750000,
                  role: "gold",
                },
              ]}
            />

            <div
              style={{
                fontSize: 32,
                color: inShowcase ? ESSAY_COLORS.gold : ESSAY_COLORS.slate,
                lineHeight: 1.4,
              }}
            >
              {inShowcase
                ? "Silent proof: free match doubles the 30-year outcome."
                : "401(k) Match: 100% instant return before growth starts."}
            </div>
          </div>
        }
      />
    </ChapterResetEnvelope>
  );
};
