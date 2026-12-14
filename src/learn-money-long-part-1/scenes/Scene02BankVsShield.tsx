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
 * Scene 2 (2658..5526 | 0..2868f local, 44.30s..92.10s): Studio Light — Sleepy Bank vs. Shield Jar ($400 vs $4,802 = 12x)
 */
export const Scene02BankVsShield: React.FC = () => {
  const frame = useCurrentFrame(); // 0..2868 (offset = +2658 from global)
  const palette = HYBRID_THEMES.studio;

  // Sub-phases synced strictly to Whisper:
  // 0..1190 (44.30s..64.13s): Piggy bank 40c drip vs store prices rising
  // 1190..1900 (64.13s..75.97s): High-yield Shield Jar replaces 40c with $4
  // 1900..2868 (75.97s..92.10s): $10,000 scale-up -> Sleepy Bank +$400 vs Shield Jar +$4,802 (12x)
  const inPiggy = frame < 1190;
  const inShield = frame >= 1190 && frame < 1900;
  const inScale = frame >= 1900;

  const reveal = (t0: number) =>
    interpolate(frame, [t0, t0 + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <HybridSceneContainer surface="studio" durationFrames={2868} fadeInFrames={14} fadeOutFrames={14}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 880, height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {inPiggy && (
              <>
                <svg width={880} height={560} viewBox="0 0 880 560" style={{ position: "absolute", inset: 0 }}>
                  {frame >= 490 && (
                    <GrowArrow x0={240} y0={380} x1={240} y1={350} color={palette.blue} strokeWidth={7} startFrame={490} durationFrames={30} />
                  )}
                  {frame >= 840 && (
                    <GrowArrow x0={650} y0={385} x1={650} y1={115} color={palette.coral} strokeWidth={7} startFrame={840} durationFrames={36} />
                  )}
                </svg>
                <HybridCutout
                  src="assets/learn-money-long-part-1/s04_pink_ceramic_piggy_bank_isolated_0_cutout.png"
                  width={360}
                  height={330}
                  startFrame={0}
                  durationFrames={20}
                  slideFrom="bottom"
                />
                {frame >= 490 && (
                  <div
                    style={{
                      position: "absolute",
                      left: 55,
                      top: 295,
                      backgroundColor: palette.cardBg,
                      border: `2px solid ${palette.blue}`,
                      color: palette.blue,
                      fontSize: 30,
                      fontWeight: 800,
                      padding: "10px 22px",
                      borderRadius: 12,
                      opacity: reveal(490),
                    }}
                  >
                    BANK PAYS 40¢
                  </div>
                )}
                {frame >= 845 && (
                  <div
                    style={{
                      position: "absolute",
                      right: 45,
                      top: 60,
                      backgroundColor: palette.coral,
                      color: "#FFFFFF",
                      fontSize: 30,
                      fontWeight: 800,
                      padding: "10px 22px",
                      borderRadius: 12,
                      opacity: reveal(845),
                    }}
                  >
                    PRICES JUMP FASTER ↗
                  </div>
                )}
              </>
            )}

            {inShield && (
              <>
                <svg width={880} height={560} viewBox="0 0 880 560" style={{ position: "absolute", inset: 0 }}>
                  <GhostedLayer opacity={0.22}>
                    <circle cx={440} cy={280} r={240} fill="none" stroke={palette.emerald} strokeWidth={4} strokeDasharray="8 8" />
                  </GhostedLayer>
                  <ArcSweep
                    cx={440}
                    cy={280}
                    radius={240}
                    startDeg={-90}
                    endDeg={270}
                    color={palette.emerald}
                    strokeWidth={8}
                    startFrame={1200}
                    durationFrames={50}
                    showVector={false}
                  />
                </svg>
                <HybridCutout
                  src="assets/learn-money-long-part-1/s05_glass_jar_us_dollar_coins_saving_0_cutout.png"
                  width={340}
                  height={360}
                  startFrame={1195}
                  durationFrames={20}
                  slideFrom="bottom"
                />
                {frame >= 1490 && (
                  <div style={{ position: "absolute", left: -45, top: 215, opacity: reveal(1490) }}>
                    <ProofStrikeout width={190} height={68} startFrame={1535} strokeFrames={16}>
                      <div
                        style={{
                          width: 190,
                          height: 68,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: palette.cardBg,
                          border: `2px solid ${palette.coral}`,
                          borderRadius: 12,
                          color: palette.coral,
                          fontSize: 30,
                          fontWeight: 800,
                        }}
                      >
                        40¢ / YR
                      </div>
                    </ProofStrikeout>
                  </div>
                )}
                {frame >= 1570 && (
                  <div
                    style={{
                      position: "absolute",
                      right: -45,
                      top: 215,
                      backgroundColor: palette.emerald,
                      color: "#FFFFFF",
                      fontSize: 36,
                      fontWeight: 800,
                      padding: "12px 28px",
                      borderRadius: 14,
                      opacity: reveal(1570),
                    }}
                  >
                    ~$4.00 / YR
                  </div>
                )}
              </>
            )}

            {inScale && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 60 }}>
                {/* Sequential left: Sleepy Bank $400 */}
                {frame >= 2090 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: reveal(2090) }}>
                    <HybridMaskedCard
                      src="assets/learn-money-long-part-1/s07_bank_building_columns_architectu_0_blur.jpg"
                      width={310}
                      height={220}
                      label="SLEEPY BANK (10 YRS)"
                      sublabel="+$407 EXTRA"
                      accentColor={palette.coral}
                      cardBg={palette.cardBg}
                      textColor={palette.text}
                      startFrame={2090}
                    />
                  </div>
                )}

                {/* Sequential right: Shield Jar $4,802 (12x) */}
                {frame >= 2325 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: reveal(2325) }}>
                    <div
                      style={{
                        backgroundColor: palette.emerald,
                        color: "#FFFFFF",
                        fontSize: 28,
                        fontWeight: 800,
                        padding: "8px 24px",
                        borderRadius: 12,
                      }}
                    >
                      12× MORE CASH
                    </div>
                    <HybridCutout
                      src="assets/learn-money-long-part-1/s05_glass_jar_us_dollar_coins_saving_0_cutout.png"
                      width={260}
                      height={290}
                      startFrame={2325}
                      durationFrames={20}
                      slideFrom="bottom"
                    />
                    <div
                      style={{
                        backgroundColor: palette.cardBg,
                        border: `2px solid ${palette.emerald}`,
                        color: palette.emerald,
                        fontSize: 32,
                        fontWeight: 800,
                        padding: "8px 22px",
                        borderRadius: 12,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      SHIELD JAR: +$4,802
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
                endFrame: 1190,
                line1: [
                  { text: "Normal bank:", font: "authority", size: 60, color: palette.secondary, frameOffset: 20 },
                  { text: "40 CENTS A YEAR.", font: "monument", size: 78, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 495 },
                ],
              },
              {
                startFrame: 1190,
                endFrame: 1900,
                line1: [
                  { text: "High-Yield", font: "prestige", size: 68, italic: true, color: palette.emerald, frameOffset: 1215 },
                  { text: "SHIELD JAR:", font: "monument", size: 76, color: palette.text, frameOffset: 1420 },
                  { text: "$4.00", font: "monument", size: 84, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 1575 },
                ],
              },
              {
                startFrame: 1900,
                endFrame: 2868,
                line1: [
                  { text: "$10,000 × 10 yrs →", font: "authority", size: 58, color: palette.text, frameOffset: 1920 },
                  { text: "12× BIGGER", font: "monument", size: 84, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 2630 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
