import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ArcSweep, GhostedLayer, GrowArrow, ProofStrikeout } from "../../kit/longform/essay";
import {
  HYBRID_EASING,
  HYBRID_THEMES,
  HybridCenteredStage,
  HybridCutout,
  HybridEditorialStack,
  HybridMaskedCard,
  HybridSceneContainer,
} from "../../kit/longform/hybrid";

/**
 * Scene 4 (9504..14658 | 0..5154f local, 158.40s..244.30s): Wealth Emerald — Flip Snowball -> 500-Company Basket -> $220K+ (6x)
 */
export const Scene04CompanySnowball: React.FC = () => {
  const frame = useCurrentFrame(); // 0..5154 (offset = +9504)
  const palette = HYBRID_THEMES.emerald;

  // 0..680: Flip downhill snowball (158.40s..169.73s)
  // 680..1090: One Lemonade stand wiped out by rain (169.73s..176.57s)
  // 1090..2690: Giant 500-Company Picnic Basket (Index Fund) + Baby Dollars (176.57s..203.23s)
  // 2690..5154: $100/mo -> 10yr ($12K -> $20K+) -> 30yr ($36K -> $220K+, 6x) (203.23s..244.30s)
  const inFlip = frame < 680;
  const inLemonade = frame >= 680 && frame < 1090;
  const inBasket = frame >= 1090 && frame < 2690;
  const inGrowth = frame >= 2690;

  const reveal = (t0: number) =>
    interpolate(frame, [t0, t0 + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const ballRadius = interpolate(frame, [30, 560], [34, 84], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: HYBRID_EASING.smoothRotate,
  });

  const liveAmount =
    frame < 3300
      ? Math.round(interpolate(frame, [2870, 3260], [12000, 20000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
      : Math.round(interpolate(frame, [3450, 4050], [36000, 227000], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <HybridSceneContainer surface="emerald" durationFrames={5154} fadeInFrames={14} fadeOutFrames={14}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 880, height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {inFlip && (
              <svg width={820} height={480} viewBox="0 0 820 480">
                <line x1={120} y1={140} x2={700} y2={400} stroke={palette.secondary} strokeWidth={5} strokeLinecap="round" />
                <GrowArrow x0={200} y0={115} x1={610} y1={300} color={palette.gold} strokeWidth={7} startFrame={40} durationFrames={44} />
                <circle cx={460} cy={270} r={ballRadius} fill={palette.gold} opacity={reveal(20)} />
              </svg>
            )}

            {inLemonade && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <ProofStrikeout width={460} height={330} startFrame={940} strokeFrames={20}>
                  <HybridMaskedCard
                    src="assets/learn-money-long-part-1/s11_fresh_lemonade_stand_pitcher_sum_0_blur.jpg"
                    width={460}
                    height={330}
                    label="1 RISKY LEMONADE STAND"
                    sublabel={frame >= 940 ? "RAINY SUMMER = WIPED OUT" : "ALL EGGS IN ONE STAND"}
                    accentColor={palette.coral}
                    cardBg={palette.cardBg}
                    textColor={palette.text}
                    startFrame={685}
                  />
                </ProofStrikeout>
              </div>
            )}

            {inBasket && (
              <>
                <svg width={880} height={560} viewBox="0 0 880 560" style={{ position: "absolute", inset: 0 }}>
                  <GhostedLayer opacity={0.22}>
                    <circle cx={440} cy={280} r={240} fill="none" stroke={palette.gold} strokeWidth={4} strokeDasharray="8 8" />
                  </GhostedLayer>
                  <ArcSweep cx={440} cy={280} radius={240} startDeg={-90} endDeg={270} color={palette.gold} strokeWidth={7} startFrame={1150} durationFrames={60} showVector={false} />
                  {frame >= 1920 && (
                    <>
                      <GrowArrow x0={175} y0={140} x1={310} y1={220} color={palette.emerald} strokeWidth={5} startFrame={1920} durationFrames={28} />
                      <GrowArrow x0={705} y0={140} x1={570} y1={220} color={palette.emerald} strokeWidth={5} startFrame={1940} durationFrames={28} />
                    </>
                  )}
                </svg>

                <HybridCutout
                  src="assets/learn-money-long-part-1/s12_woven_wicker_picnic_basket_isola_0_cutout.png"
                  width={360}
                  height={320}
                  startFrame={1095}
                  durationFrames={20}
                  slideFrom="bottom"
                />

                {frame >= 1530 && (
                  <div style={{ position: "absolute", left: 45, top: 75, backgroundColor: palette.cardBg, border: `2px solid ${palette.gold}`, color: palette.text, fontSize: 26, fontWeight: 700, padding: "10px 18px", borderRadius: 12, opacity: reveal(1530) }}>
                    PHONES &amp; SHOES
                  </div>
                )}
                {frame >= 1610 && (
                  <div style={{ position: "absolute", right: 45, top: 75, backgroundColor: palette.cardBg, border: `2px solid ${palette.blue}`, color: palette.text, fontSize: 26, fontWeight: 700, padding: "10px 18px", borderRadius: 12, opacity: reveal(1610) }}>
                    BURGERS &amp; MOVIES
                  </div>
                )}
                {frame >= 1790 && (
                  <div style={{ position: "absolute", top: 14, backgroundColor: palette.gold, color: "#090C18", fontSize: 30, fontWeight: 800, padding: "8px 24px", borderRadius: 12, opacity: reveal(1790) }}>
                    INDEX FUND (500 COMPANIES)
                  </div>
                )}
              </>
            )}

            {inGrowth && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                <svg width={820} height={390} viewBox="0 0 820 390">
                  <line x1={90} y1={330} x2={740} y2={330} stroke={palette.secondary} strokeWidth={3} opacity={0.45} />
                  {/* Linear deposit ghosted trail */}
                  <GhostedLayer opacity={0.35}>
                    <line x1={100} y1={315} x2={700} y2={255} stroke={palette.blue} strokeWidth={5} strokeDasharray="10 8" />
                  </GhostedLayer>
                  {/* Exponential compounding curve */}
                  <GrowArrow
                    x0={100}
                    y0={315}
                    x1={frame >= 3320 ? 700 : 390}
                    y1={frame >= 3320 ? 55 : 215}
                    color={palette.gold}
                    strokeWidth={8}
                    startFrame={2860}
                    durationFrames={85}
                  />
                  {/* Cash Basket Milestone Ball */}
                  <circle
                    cx={frame >= 3320 ? 700 : 390}
                    cy={frame >= 3320 ? 55 : 215}
                    r={frame >= 3320 ? 22 : 16}
                    fill={palette.gold}
                    opacity={reveal(2920)}
                  />
                </svg>

                <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
                  <div
                    style={{
                      backgroundColor: palette.cardBg,
                      border: `2px solid ${palette.blue}`,
                      color: palette.blue,
                      fontSize: 32,
                      fontWeight: 800,
                      padding: "10px 24px",
                      borderRadius: 14,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {frame >= 3320 ? "YOUR CASH: $36,000" : "YOUR CASH: $12,000"}
                  </div>
                  <div
                    style={{
                      backgroundColor: palette.gold,
                      color: "#090C18",
                      fontSize: 38,
                      fontWeight: 900,
                      padding: "12px 28px",
                      borderRadius: 14,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    ${liveAmount.toLocaleString("en-US")}+ {frame >= 4420 ? "(6×)" : ""}
                  </div>
                </div>
              </div>
            )}
          </div>
        }
        headline={
          <HybridEditorialStack
            palette={palette}
            align="center"
            beats={[
              {
                startFrame: 0,
                endFrame: 680,
                line1: [
                  { text: "FLIP THE SNOWBALL.", font: "monument", size: 80, color: palette.gold, frameOffset: 15 },
                  { text: "Rule 3:", font: "prestige", size: 66, italic: true, color: palette.text, frameOffset: 280 },
                  { text: "REAL WEALTH.", font: "monument", size: 78, highlightBg: palette.emerald, highlightText: "#090C18", frameOffset: 380 },
                ],
              },
              {
                startFrame: 680,
                endFrame: 1090,
                line1: [
                  { text: "1 lemonade stand —", font: "authority", size: 58, color: palette.text, frameOffset: 710 },
                  { text: "WIPED OUT BY RAIN.", font: "monument", size: 74, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 940 },
                ],
              },
              {
                startFrame: 1090,
                endFrame: 2690,
                line1: [
                  { text: "500 HUGE COMPANIES", font: "monument", size: 78, color: palette.gold, frameOffset: 1280 },
                  { text: "working in one basket.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 1460 },
                ],
              },
              {
                startFrame: 2690,
                endFrame: 3320,
                line1: [
                  { text: "$100/mo × 10 yrs →", font: "authority", size: 60, color: palette.blue, frameOffset: 2710 },
                  { text: "$20,000+", font: "monument", size: 86, highlightBg: palette.gold, highlightText: "#090C18", frameOffset: 3120 },
                ],
              },
              {
                startFrame: 3320,
                endFrame: 5154,
                line1: [
                  { text: "30 YEARS:", font: "monument", size: 74, color: palette.text, frameOffset: 3340 },
                  { text: "$220,000+", font: "monument", size: 88, highlightBg: palette.gold, highlightText: "#090C18", frameOffset: 3850 },
                  { text: "6× YOUR MONEY.", font: "monument", size: 72, color: palette.emerald, frameOffset: 4440 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
