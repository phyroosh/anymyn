import React from "react";
import { useCurrentFrame } from "remotion";
import {
  ChapterHeader,
  ChapterResetEnvelope,
  DualPaneLayout,
  ESSAY_COLORS,
  ESSAY_FONT_FAMILY,
  ESSAY_FONT_WEIGHT,
  GrowArrow,
  HighlightGlide,
  WriteLaTeX,
} from "../../kit/longform/essay";

/**
 * Chapter 5 (f17631..f19662 | local 0..2031):
 * "5 The four-step payday map"
 * Left: 4 connected vertical bucket nodes joined by sequential GrowArrow vectors.
 * Right: HighlightGlide stepping through Steps 1 -> 2 -> 3 -> 4 ahead of speech.
 */
export const Scene05PaydayMap: React.FC<{ durationFrames: number }> = ({
  durationFrames,
}) => {
  const frame = useCurrentFrame();

  // Step timings (local = global - 17631):
  // Step 1: ~f470 | Step 2: ~f795 | Step 3: ~f1060 | Step 4: ~f1430
  const activeStep = frame < 470 ? 0 : frame < 795 ? 1 : frame < 1060 ? 2 : frame < 1430 ? 3 : 4;

  const stepRects = [
    { x: 0, y: 0, width: 740, height: 112 },
    { x: 0, y: 132, width: 740, height: 112 },
    { x: 0, y: 264, width: 740, height: 112 },
    { x: 0, y: 396, width: 740, height: 112 },
  ];
  const fromR = stepRects[Math.max(0, activeStep - 2)];
  const toR = stepRects[Math.max(0, activeStep - 1)];
  const glideStart =
    activeStep === 2 ? 795 : activeStep === 3 ? 1060 : activeStep === 4 ? 1430 : 470;

  const nodes = [
    { y: 110, title: "1 · Boss Match", color: ESSAY_COLORS.gold, revealFrame: 460 },
    { y: 280, title: "2 · Rainy Shield", color: ESSAY_COLORS.blue, revealFrame: 790 },
    { y: 450, title: "3 · HSA & Roth", color: ESSAY_COLORS.gold, revealFrame: 1055 },
    { y: 620, title: "4 · Guilt-Free", color: ESSAY_COLORS.white, revealFrame: 1425 },
  ];

  return (
    <ChapterResetEnvelope durationFrames={durationFrames}>
      <ChapterHeader title="5 The four-step payday map" />

      <DualPaneLayout
        left={
          <svg width={797} height={760} viewBox="0 0 797 760">
            {/* Sequential flow arrows */}
            <GrowArrow
              x0={398}
              y0={155}
              x1={398}
              y1={230}
              color={ESSAY_COLORS.gold}
              strokeWidth={4}
              startFrame={760}
              durationFrames={34}
            />
            <GrowArrow
              x0={398}
              y0={325}
              x1={398}
              y1={400}
              color={ESSAY_COLORS.blue}
              strokeWidth={4}
              startFrame={1025}
              durationFrames={34}
            />
            <GrowArrow
              x0={398}
              y0={495}
              x1={398}
              y1={570}
              color={ESSAY_COLORS.gold}
              strokeWidth={4}
              startFrame={1395}
              durationFrames={34}
            />

            {/* 4 Clean Geometric Nodes */}
            {nodes.map((node, i) => {
              const active = i + 1 <= Math.max(1, activeStep);
              return (
                <g key={i} opacity={active ? 1 : 0.28}>
                  <rect
                    x={218}
                    y={node.y - 42}
                    width={360}
                    height={84}
                    rx={14}
                    fill={ESSAY_COLORS.canvas}
                    stroke={node.color}
                    strokeWidth={3}
                  />
                  <text
                    x={398}
                    y={node.y + 10}
                    textAnchor="middle"
                    fill={node.color}
                    fontFamily={ESSAY_FONT_FAMILY}
                    fontWeight={ESSAY_FONT_WEIGHT}
                    fontSize={32}
                  >
                    {node.title}
                  </text>
                </g>
              );
            })}
          </svg>
        }
        right={
          <div
            style={{
              position: "relative",
              width: 760,
              height: 600,
              fontFamily: ESSAY_FONT_FAMILY,
              fontWeight: ESSAY_FONT_WEIGHT,
            }}
          >
            <div style={{ marginBottom: 28 }}>
              <WriteLaTeX
                tex="\text{Paycheck} \;\longrightarrow\; \color{#EFC565}{1} \;\longrightarrow\; \color{#59C0DF}{2} \;\longrightarrow\; \color{#EFC565}{3} \;\longrightarrow\; \color{#EFF2FD}{4}"
                exSize={19}
                startFrame={210}
                durationFrames={44}
              />
            </div>

            <div style={{ position: "relative", width: 740, height: 520 }}>
              {activeStep >= 1 && (
                <HighlightGlide
                  from={fromR}
                  to={toR}
                  startFrame={glideStart}
                  durationFrames={28}
                  strokeColor={
                    activeStep === 2
                      ? ESSAY_COLORS.blue
                      : activeStep === 4
                        ? ESSAY_COLORS.white
                        : ESSAY_COLORS.gold
                  }
                />
              )}

              {[
                {
                  title: "Step 1 · Grab the Free Employer Match",
                  sub: "Instant 100% return on your boss's desk",
                  color: ESSAY_COLORS.gold,
                  y: 16,
                },
                {
                  title: "Step 2 · Fill Your Rainy-Day Shield",
                  sub: "Cover flat tires, broken fridges, surprises",
                  color: ESSAY_COLORS.blue,
                  y: 148,
                },
                {
                  title: "Step 3 · Feed HSA & Roth Acorn Vaults",
                  sub: "Lock in decades of tax-free compounding",
                  color: ESSAY_COLORS.gold,
                  y: 280,
                },
                {
                  title: "Step 4 · Enjoy Every Remaining Dollar",
                  sub: "Guilt-free cash for tacos, trips & games",
                  color: ESSAY_COLORS.white,
                  y: 412,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    top: item.y,
                    left: 26,
                    right: 26,
                    opacity: idx + 1 <= Math.max(1, activeStep) ? 1 : 0.35,
                  }}
                >
                  <div style={{ fontSize: 32, color: item.color }}>{item.title}</div>
                  <div style={{ fontSize: 23, color: ESSAY_COLORS.slate, marginTop: 8 }}>
                    {item.sub}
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
