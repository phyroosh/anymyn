import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ArcSweep, GhostedLayer, GrowArrow } from "../../kit/longform/essay";
import {
  HYBRID_THEMES,
  HybridCenteredStage,
  HybridCutout,
  HybridEditorialStack,
  HybridSceneContainer,
} from "../../kit/longform/hybrid";

/**
 * Scene 5 (6530..10854 | 0..4324f local, 108.83s..180.90s): Emerald — Bucket 2 Boss Match ($160 + $160 -> $720,000+)
 */
export const Scene05BossMatch: React.FC = () => {
  const frame = useCurrentFrame(); // 0..4324 (offset = +6530)
  const palette = HYBRID_THEMES.emerald;

  // 0..560: 8 warm slices remain -> Boss sets down glass work jar
  // 560..1690: $160 yours + $160 Boss match = 401(k) Match
  // 1690..2400: $320/mo rolls into 500-company picnic basket
  // 2400..4324: 30 yrs -> Your half $360,000+ -> Boss doubles pile past $720,000+ (+$360K free!)
  const inWarmIntro = frame < 560;
  const inMatch = frame >= 560 && frame < 1690;
  const inBasket = frame >= 1690 && frame < 2400;
  const inCurve = frame >= 2400;

  const reveal = (t0: number) =>
    interpolate(frame, [t0, t0 + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const totalLive =
    frame < 3370
      ? Math.round(interpolate(frame, [2880, 3260], [57600, 364692], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
      : Math.round(interpolate(frame, [3380, 3850], [364692, 729384], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  return (
    <HybridSceneContainer surface="emerald" durationFrames={4324} fadeInFrames={14} fadeOutFrames={14}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 920, height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {inWarmIntro && (
              <>
                {frame < 390 ? (
                  <>
                    <svg width={620} height={540} viewBox="0 0 620 540" style={{ position: "absolute" }}>
                      <ArcSweep cx={310} cy={270} radius={245} startDeg={-18} endDeg={270} color={palette.gold} strokeWidth={8} startFrame={16} durationFrames={42} showVector={false} />
                    </svg>
                    <HybridCutout src="assets/learn-money-part-1/s08_whole_hot_cheesy_pepperoni_pizza_0_cutout.png" width={420} height={420} startFrame={0} durationFrames={20} slideFrom="bottom" />
                  </>
                ) : (
                  <HybridCutout src="assets/learn-money-long-part-1/s05_glass_jar_us_dollar_coins_saving_0_cutout.png" width={310} height={370} startFrame={395} durationFrames={20} slideFrom="bottom" />
                )}
              </>
            )}

            {inMatch && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 38 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: reveal(570) }}>
                  <HybridCutout src="assets/learn-money-long-part-1/s01_us_hundred_dollar_bill_banknotes_0_cutout.png" width={250} height={190} startFrame={570} durationFrames={20} slideFrom="left" />
                  <div style={{ backgroundColor: palette.blue, color: "#090C18", fontSize: 28, fontWeight: 800, padding: "8px 20px", borderRadius: 12 }}>
                    YOU: $160 / MO
                  </div>
                </div>

                {frame >= 1075 && (
                  <svg width={90} height={90} viewBox="0 0 90 90">
                    <text x={45} y={58} textAnchor="middle" fill={palette.gold} fontSize={56} fontWeight={800}>+</text>
                  </svg>
                )}

                {frame >= 1075 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: reveal(1075) }}>
                    <HybridCutout src="assets/hsa-vault/s08_strapped_cash_bundle_0_cutout.png" width={250} height={190} startFrame={1075} durationFrames={20} slideFrom="right" />
                    <div style={{ backgroundColor: palette.gold, color: "#090C18", fontSize: 28, fontWeight: 800, padding: "8px 20px", borderRadius: 12 }}>
                      BOSS: +$160 FREE
                    </div>
                  </div>
                )}
              </div>
            )}

            {inBasket && (
              <>
                <svg width={760} height={540} viewBox="0 0 760 540" style={{ position: "absolute" }}>
                  <GhostedLayer opacity={0.25}>
                    <circle cx={380} cy={270} r={235} fill="none" stroke={palette.gold} strokeWidth={4} strokeDasharray="8 8" />
                  </GhostedLayer>
                  <ArcSweep cx={380} cy={270} radius={235} startDeg={-90} endDeg={270} color={palette.gold} strokeWidth={8} startFrame={1700} durationFrames={50} showVector={false} />
                </svg>
                <HybridCutout src="assets/learn-money-long-part-1/s12_woven_wicker_picnic_basket_isola_0_cutout.png" width={360} height={320} startFrame={1695} durationFrames={20} slideFrom="bottom" />
                <div style={{ position: "absolute", top: 14, backgroundColor: palette.gold, color: "#090C18", fontSize: 30, fontWeight: 800, padding: "8px 26px", borderRadius: 12 }}>
                  $320 / MO → 500 COMPANIES
                </div>
              </>
            )}

            {inCurve && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                <svg width={820} height={390} viewBox="0 0 820 390">
                  <line x1={90} y1={330} x2={740} y2={330} stroke={palette.secondary} strokeWidth={3} opacity={0.45} />
                  {/* Your Half Curve */}
                  <GrowArrow x0={100} y0={315} x1={700} y1={185} color={palette.blue} strokeWidth={7} startFrame={2880} durationFrames={70} />
                  {/* Boss Doubled Pile Curve */}
                  {frame >= 3370 && (
                    <GrowArrow x0={100} y0={315} x1={700} y1={45} color={palette.gold} strokeWidth={8} startFrame={3370} durationFrames={75} />
                  )}
                  <circle cx={700} cy={185} r={14} fill={palette.blue} opacity={reveal(2940)} />
                  {frame >= 3440 && <circle cx={700} cy={45} r={22} fill={palette.gold} opacity={reveal(3440)} />}
                </svg>

                <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
                  <div style={{ backgroundColor: palette.cardBg, border: `2px solid ${palette.blue}`, color: palette.blue, fontSize: 30, fontWeight: 800, padding: "10px 24px", borderRadius: 14, fontVariantNumeric: "tabular-nums" }}>
                    YOUR HALF: $364,692
                  </div>
                  {frame >= 3370 && (
                    <div style={{ backgroundColor: palette.gold, color: "#090C18", fontSize: 36, fontWeight: 900, padding: "12px 28px", borderRadius: 14, fontVariantNumeric: "tabular-nums", opacity: reveal(3370) }}>
                      TOTAL: ${totalLive.toLocaleString("en-US")}
                    </div>
                  )}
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
                endFrame: 560,
                line1: [
                  { text: "BUCKET 2:", font: "monument", size: 78, color: palette.gold, frameOffset: 220 },
                  { text: "Boss's Desk Jar.", font: "prestige", size: 68, italic: true, color: palette.text, frameOffset: 420 },
                ],
              },
              {
                startFrame: 560,
                endFrame: 1690,
                line1: [
                  { text: "YOU: $160", font: "monument", size: 76, color: palette.blue, frameOffset: 885 },
                  { text: "+ BOSS: $160 =", font: "monument", size: 76, color: palette.gold, frameOffset: 1085 },
                  { text: "401(K) MATCH", font: "monument", size: 80, highlightBg: palette.emerald, highlightText: "#090C18", frameOffset: 1600 },
                ],
              },
              {
                startFrame: 1690,
                endFrame: 2400,
                line1: [
                  { text: "$320 / MONTH", font: "monument", size: 82, color: palette.gold, frameOffset: 2300 },
                  { text: "into 500 companies.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 2340 },
                ],
              },
              {
                startFrame: 2400,
                endFrame: 3370,
                line1: [
                  { text: "30 YEARS LATER:", font: "authority", size: 58, color: palette.text, frameOffset: 2700 },
                  { text: "YOUR HALF: $360,000+", font: "monument", size: 80, highlightBg: palette.blue, highlightText: "#090C18", frameOffset: 2890 },
                ],
              },
              {
                startFrame: 3370,
                endFrame: 4324,
                line1: [
                  { text: "BOSS MATCH DOUBLES IT →", font: "authority", size: 54, color: palette.text, frameOffset: 3390 },
                  { text: "$720,000+", font: "monument", size: 88, highlightBg: palette.gold, highlightText: "#090C18", frameOffset: 3560 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
