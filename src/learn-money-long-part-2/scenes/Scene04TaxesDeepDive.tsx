import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ArcSweep, GhostedLayer, GrowArrow, ProofStrikeout } from "../../kit/longform/essay";
import {
  HYBRID_THEMES,
  HybridCenteredStage,
  HybridCutout,
  HybridEditorialStack,
  HybridMaskedCard,
  HybridSceneContainer,
} from "../../kit/longform/hybrid";

/**
 * Scene 4 (2930..6530 | 0..3600f local, 48.83s..108.83s): Void — Fire Truck -> Jar 2 8¢ Grandpa Club -> Spring Check Cold Pizza
 */
export const Scene04TaxesDeepDive: React.FC = () => {
  const frame = useCurrentFrame(); // 0..3600 (offset = +2930)
  const palette = HYBRID_THEMES.void;

  // 0..215 (48.83s..52.42s): Jar 1 Town & Country
  // 215..440 (52.42s..56.17s): Paved Roads, Schools & Bridges
  // 440..980 (56.17s..65.17s): Fire Truck -> Everyone chips in
  // 980..2175 (65.17s..85.08s): Jar 2 -> 8¢ / $1 -> Grandpa & Doctor Club (You today -> Future workers for you)
  // 2175..3600 (85.08s..108.83s): Over-withheld Tax Check -> Not a prize -> Your own cold pizza late!
  const reveal = (t0: number) =>
    interpolate(frame, [t0, t0 + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <HybridSceneContainer surface="void" durationFrames={3600} fadeInFrames={14} fadeOutFrames={14}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 920, height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {frame < 215 && (
              <HybridCutout src="assets/learn-money-long-part-1/s05_glass_jar_us_dollar_coins_saving_0_cutout.png" width={380} height={450} startFrame={0} slideFrom="bottom" />
            )}

            {frame >= 215 && frame < 440 && (
              <HybridMaskedCard
                src="assets/car-payment-trap/s13_open_highway_road_golden_sunrise_0.jpg"
                width={840}
                height={520}
                label="Paved Roads, Schools & Bridges"
                sublabel="Jar 1 Slice"
                accentColor={palette.blue}
                cardBg={palette.cardBg}
                textColor={palette.text}
                startFrame={215}
                durationFrames={24}
              />
            )}

            {frame >= 440 && frame < 980 && (
              <>
                <svg width={840} height={540} viewBox="0 0 840 540" style={{ position: "absolute", inset: 0 }}>
                  <GhostedLayer opacity={0.28}>
                    <circle cx={420} cy={270} r={245} fill="none" stroke={palette.coral} strokeWidth={3.5} strokeDasharray="8 8" />
                  </GhostedLayer>
                  <ArcSweep cx={420} cy={270} radius={245} startDeg={-90} endDeg={90} color={palette.coral} strokeWidth={8} startFrame={445} durationFrames={44} showVector={false} />
                </svg>
                <HybridCutout src="assets/learn-money-long-part-2/fire_truck_cutout.png" width={740} height={440} startFrame={440} durationFrames={24} slideFrom="right" />
              </>
            )}

            {frame >= 980 && frame < 2175 && (
              <>
                <svg width={840} height={540} viewBox="0 0 840 540" style={{ position: "absolute", inset: 0 }}>
                  <GhostedLayer opacity={0.22}>
                    <circle cx={420} cy={270} r={235} fill="none" stroke={palette.gold} strokeWidth={4} strokeDasharray="8 8" />
                  </GhostedLayer>
                  <ArcSweep cx={420} cy={270} radius={235} startDeg={-90} endDeg={-58} color={palette.gold} strokeWidth={12} startFrame={995} durationFrames={40} showVector={false} />
                  {frame >= 1400 && (
                    <GrowArrow x0={130} y0={270} x1={275} y1={270} color={palette.blue} strokeWidth={6} startFrame={1400} durationFrames={28} />
                  )}
                  {frame >= 1880 && (
                    <GrowArrow x0={565} y0={270} x1={710} y1={270} color={palette.emerald} strokeWidth={6} startFrame={1880} durationFrames={28} />
                  )}
                </svg>
                <HybridCutout
                  src={frame >= 1750 ? "assets/time-to-run/s10_vintage_pocket_watch_clock_dial_0_cutout.png" : "assets/learn-money-part-4/s04_glass_jar_dollar_coins_0_cutout.png"}
                  width={310}
                  height={350}
                  startFrame={985}
                  durationFrames={22}
                  slideFrom="bottom"
                />
                <div style={{ position: "absolute", top: 14, backgroundColor: palette.gold, color: "#090C18", fontSize: 32, fontWeight: 800, padding: "8px 26px", borderRadius: 12, fontVariantNumeric: "tabular-nums" }}>
                  8¢ OUT OF EVERY DOLLAR
                </div>
                {frame >= 1400 && (
                  <div style={{ position: "absolute", left: -20, top: 185, backgroundColor: palette.cardBg, border: `2px solid ${palette.blue}`, color: palette.blue, fontSize: 24, fontWeight: 800, padding: "10px 18px", borderRadius: 12, opacity: reveal(1400) }}>
                    SENIOR PENSIONS
                  </div>
                )}
                {frame >= 1580 && (
                  <div style={{ position: "absolute", right: -20, top: 185, backgroundColor: palette.cardBg, border: `2px solid ${palette.emerald}`, color: palette.emerald, fontSize: 24, fontWeight: 800, padding: "10px 18px", borderRadius: 12, opacity: reveal(1580) }}>
                    DOCTOR BILLS
                  </div>
                )}
              </>
            )}

            {frame >= 2175 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                {frame < 2920 ? (
                  <HybridCutout src="assets/learn-money-long-part-2/paycheck_envelope_cutout.png" width={360} height={320} startFrame={2180} durationFrames={20} slideFrom="bottom" />
                ) : (
                  <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
                    <ProofStrikeout width={290} height={105} startFrame={2940} strokeFrames={18}>
                      <div style={{ width: 290, height: 105, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: palette.cardBg, border: `2px solid ${palette.gold}`, borderRadius: 16, color: palette.gold, fontSize: 30, fontWeight: 800 }}>
                        SURPRISE PRIZE?
                      </div>
                    </ProofStrikeout>
                    <div style={{ filter: "saturate(0.42) brightness(0.88)" }}>
                      <HybridCutout src="assets/learn-money-part-1/s08_whole_hot_cheesy_pepperoni_pizza_0_cutout.png" width={340} height={340} startFrame={2960} durationFrames={20} slideFrom="right" />
                    </div>
                  </div>
                )}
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
                endFrame: 215,
                line1: [
                  { text: "JAR 1 ·", font: "monument", size: 78, color: palette.coral, frameOffset: 0 },
                  { text: "Town & Country", font: "prestige", size: 68, italic: true, color: palette.text, frameOffset: 90 },
                ],
              },
              {
                startFrame: 215,
                endFrame: 440,
                line1: [{ text: "PAVED ROADS,", font: "monument", size: 78, color: palette.blue, frameOffset: 220 }],
                line2: [{ text: "schools, bridges & parks.", font: "prestige", size: 60, italic: true, color: palette.text, frameOffset: 280 }],
              },
              {
                startFrame: 440,
                endFrame: 980,
                line1: [{ text: "SHINY RED FIRE TRUCKS", font: "monument", size: 78, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 448 }],
                line2: [{ text: "every worker chips in.", font: "prestige", size: 58, italic: true, color: palette.text, frameOffset: 680 }],
              },
              {
                startFrame: 980,
                endFrame: 2175,
                line1: [
                  { text: "JAR 2: 8¢", font: "monument", size: 80, highlightBg: palette.gold, highlightText: "#090C18", frameOffset: 1000 },
                  { text: "Grandpa & Doctor Club.", font: "prestige", size: 64, italic: true, color: palette.blue, frameOffset: 1200 },
                ],
              },
              {
                startFrame: 2175,
                endFrame: 2920,
                line1: [
                  { text: "Spring check =", font: "authority", size: 58, color: palette.secondary, frameOffset: 2640 },
                  { text: "NOT A PRIZE.", font: "monument", size: 78, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 2820 },
                ],
              },
              {
                startFrame: 2920,
                endFrame: 3600,
                line1: [
                  { text: "YOUR OWN COLD PIZZA", font: "monument", size: 76, color: palette.blue, frameOffset: 2960 },
                  { text: "coming back late.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 3110 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
