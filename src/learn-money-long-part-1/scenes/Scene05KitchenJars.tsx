import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ArcSweep, GhostedLayer, GrowArrow, ProofStrikeout } from "../../kit/longform/essay";
import {
  HYBRID_THEMES,
  HybridCenteredStage,
  HybridCutout,
  HybridEditorialStack,
  HybridSceneContainer,
} from "../../kit/longform/hybrid";

/**
 * Scene 5 (14658..19140 | 0..4482f local, 244.30s..319.00s): Studio Light — 3 Forces Recap -> Rule 4 Three Kitchen Jars (50 / 30 / 20)
 */
export const Scene05KitchenJars: React.FC = () => {
  const frame = useCurrentFrame(); // 0..4482 (offset = +14658)
  const palette = HYBRID_THEMES.studio;

  // 0..900 (244.30s..259.30s): 3 Forces appear sequentially (Ice -> Card -> Basket)
  // 900..1540 (259.30s..269.97s): 3 Clear Kitchen Jars appear 1-by-1
  // 1540..2060 (269.97s..278.63s): Jar 1 ($50 Today Jar)
  // 2060..3600 (278.63s..304.30s): Jar 2 ($30 Umbrella Jar blocks surprise bills & debt hill)
  // 3600..4482 (304.30s..319.00s): Jar 3 ($20 Snowball Jar feeds 500-company basket)
  const inRecap = frame < 900;
  const inThreeJars = frame >= 900 && frame < 1540;
  const inJar1 = frame >= 1540 && frame < 2060;
  const inJar2 = frame >= 2060 && frame < 3600;
  const inJar3 = frame >= 3600;

  const reveal = (t0: number) =>
    interpolate(frame, [t0, t0 + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <HybridSceneContainer surface="studio" durationFrames={4482} fadeInFrames={14} fadeOutFrames={14}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 940, height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {inRecap && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 60 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: reveal(220) }}>
                  <HybridCutout src="assets/learn-money-long-part-1/ice_cube_cutout.png" width={200} height={175} startFrame={220} durationFrames={18} slideFrom="bottom" />
                  <div style={{ color: palette.blue, fontSize: 24, fontWeight: 800 }}>CASH MELTS</div>
                </div>
                {frame >= 340 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: reveal(340) }}>
                    <HybridCutout src="assets/bnpl-trap/s09_black_debit_credit_card_studio_0_cutout.png" width={220} height={165} startFrame={340} durationFrames={18} slideFrom="bottom" />
                    <div style={{ color: palette.coral, fontSize: 24, fontWeight: 800 }}>DEBT HURTS</div>
                  </div>
                )}
                {frame >= 490 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: reveal(490) }}>
                    <HybridCutout src="assets/learn-money-long-part-1/s12_woven_wicker_picnic_basket_isola_0_cutout.png" width={220} height={185} startFrame={490} durationFrames={18} slideFrom="bottom" />
                    <div style={{ color: palette.emerald, fontSize: 24, fontWeight: 800 }}>BASKET GROWS</div>
                  </div>
                )}
              </div>
            )}

            {inThreeJars && (
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 68 }}>
                {[
                  { start: 1120, color: palette.blue, label: "JAR 1 • TODAY", pct: "$50" },
                  { start: 1200, color: palette.gold, label: "JAR 2 • UMBRELLA", pct: "$30" },
                  { start: 1280, color: palette.emerald, label: "JAR 3 • SNOWBALL", pct: "$20" },
                ].map((jar) =>
                  frame >= jar.start ? (
                    <div key={jar.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: reveal(jar.start) }}>
                      <HybridCutout
                        src="assets/learn-money-part-4/s04_glass_jar_dollar_coins_0_cutout.png"
                        width={200}
                        height={240}
                        startFrame={jar.start}
                        durationFrames={20}
                        slideFrom="bottom"
                      />
                      <div
                        style={{
                          backgroundColor: jar.color,
                          color: "#FFFFFF",
                          fontSize: 26,
                          fontWeight: 800,
                          padding: "8px 20px",
                          borderRadius: 12,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {jar.label} ({jar.pct})
                      </div>
                    </div>
                  ) : null
                )}
              </div>
            )}

            {inJar1 && (
              <>
                <svg width={880} height={560} viewBox="0 0 880 560" style={{ position: "absolute", inset: 0 }}>
                  <GhostedLayer opacity={0.2}>
                    <circle cx={440} cy={275} r={225} fill="none" stroke={palette.blue} strokeWidth={4} strokeDasharray="8 8" />
                  </GhostedLayer>
                  <ArcSweep cx={440} cy={275} radius={225} startDeg={-90} endDeg={90} color={palette.blue} strokeWidth={10} startFrame={1548} durationFrames={42} showVector={false} />
                </svg>
                <HybridCutout src="assets/learn-money-part-4/s04_glass_jar_dollar_coins_0_cutout.png" width={290} height={340} startFrame={1540} durationFrames={20} slideFrom="bottom" />
                <div style={{ position: "absolute", right: -105, top: 235, backgroundColor: palette.blue, color: "#FFFFFF", fontSize: 30, fontWeight: 800, padding: "10px 24px", borderRadius: 14 }}>
                  $50 TODAY (GUILT-FREE)
                </div>
              </>
            )}

            {inJar2 && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 60 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                  <HybridCutout
                    src="assets/learn-money-part-4/s02_open_yellow_umbrella_0_cutout.png"
                    width={320}
                    height={300}
                    startFrame={2065}
                    durationFrames={20}
                    slideFrom="bottom"
                  />
                  <div style={{ backgroundColor: palette.gold, color: "#FFFFFF", fontSize: 28, fontWeight: 800, padding: "8px 22px", borderRadius: 12 }}>
                    $30 UMBRELLA SHIELD
                  </div>
                </div>
                {frame >= 2600 && (
                  <div style={{ opacity: reveal(2600) }}>
                    <ProofStrikeout width={330} height={190} startFrame={3060} strokeFrames={18}>
                      <div
                        style={{
                          width: 330,
                          height: 190,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 10,
                          backgroundColor: palette.cardBg,
                          border: `2px solid ${palette.coral}`,
                          borderRadius: 16,
                          padding: 20,
                        }}
                      >
                        <HybridCutout src="assets/bnpl-trap/s09_black_debit_credit_card_studio_0_cutout.png" width={170} height={110} startFrame={2600} durationFrames={18} slideFrom="none" />
                        <div style={{ color: palette.coral, fontSize: 24, fontWeight: 800 }}>NO CREDIT CARD HILL</div>
                      </div>
                    </ProofStrikeout>
                  </div>
                )}
              </div>
            )}

            {inJar3 && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 56 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <HybridCutout src="assets/learn-money-long-part-1/s05_glass_jar_us_dollar_coins_saving_0_cutout.png" width={235} height={270} startFrame={3605} durationFrames={18} slideFrom="bottom" />
                  <div style={{ backgroundColor: palette.emerald, color: "#FFFFFF", fontSize: 28, fontWeight: 800, padding: "8px 22px", borderRadius: 12 }}>
                    $20 SNOWBALL JAR
                  </div>
                </div>
                <svg width={130} height={100} viewBox="0 0 130 100">
                  <GrowArrow x0={10} y0={50} x1={120} y1={50} color={palette.emerald} strokeWidth={7} startFrame={3620} durationFrames={28} />
                </svg>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <HybridCutout src="assets/learn-money-long-part-1/s12_woven_wicker_picnic_basket_isola_0_cutout.png" width={260} height={235} startFrame={3625} durationFrames={20} slideFrom="right" />
                  <div style={{ color: palette.emerald, fontSize: 26, fontWeight: 800 }}>AUTO-FEEDS 500 COMPANIES</div>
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
                endFrame: 900,
                line1: [
                  { text: "THE 3 FORCES:", font: "monument", size: 74, color: palette.text, frameOffset: 20 },
                  { text: "Melt • Debt • Snowball", font: "prestige", size: 60, italic: true, color: palette.emerald, frameOffset: 230 },
                ],
              },
              {
                startFrame: 900,
                endFrame: 1540,
                line1: [
                  { text: "RULE 4:", font: "monument", size: 78, color: palette.emerald, frameOffset: 925 },
                  { text: "3 Kitchen Jars.", font: "prestige", size: 68, italic: true, color: palette.text, frameOffset: 1120 },
                ],
              },
              {
                startFrame: 1540,
                endFrame: 2060,
                line1: [
                  { text: "JAR 1: $50", font: "monument", size: 80, highlightBg: palette.blue, highlightText: "#FFFFFF", frameOffset: 1550 },
                  { text: "Room, food & fun.", font: "authority", size: 58, color: palette.text, frameOffset: 1755 },
                ],
              },
              {
                startFrame: 2060,
                endFrame: 3600,
                line1: [
                  { text: "JAR 2: $30", font: "monument", size: 80, highlightBg: palette.gold, highlightText: "#FFFFFF", frameOffset: 2080 },
                  { text: "Surprise bills pay cash.", font: "authority", size: 58, color: palette.text, frameOffset: 2880 },
                ],
              },
              {
                startFrame: 3600,
                endFrame: 4482,
                line1: [
                  { text: "JAR 3: $20", font: "monument", size: 80, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 3615 },
                  { text: "Slips in FIRST on payday.", font: "prestige", size: 62, italic: true, color: palette.text, frameOffset: 3930 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
