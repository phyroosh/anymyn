import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ArcSweep, GhostedLayer, GrowArrow } from "../../kit/longform/essay";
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
 * Scene 3 (5526..9504 | 0..3978f local, 92.10s..158.40s): Void — Bank Lending -> $1,000 Gaming Setup -> Uphill Debt Snowball ($1,800)
 */
export const Scene03DebtSnowball: React.FC = () => {
  const frame = useCurrentFrame(); // 0..3978 (offset = +5526)
  const palette = HYBRID_THEMES.void;

  // 0..970: Bank lends higher -> Intro uphill hill (hill arrives f810)
  // 970..1850: $1,000 Gaming controller + Credit Card ($25/mo min)
  // 1850..3290: Uphill snowball hill cycle (scoop -$25, fresh Coral snowballs roll down, 6 YEARS)
  // 3290..3978: Nearly $1,800 paid -> 1 setup bought, ~2 paid for
  const inIntro = frame < 970;
  const inCard = frame >= 970 && frame < 1850;
  const inHill = frame >= 1850 && frame < 3290;
  const inDouble = frame >= 3290;

  const reveal = (t0: number) =>
    interpolate(frame, [t0, t0 + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const snowballGrow = interpolate(frame, [2250, 2900], [34, 86], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: HYBRID_EASING.smoothRotate,
  });

  return (
    <HybridSceneContainer surface="void" durationFrames={3978} fadeInFrames={14} fadeOutFrames={14}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 880, height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {inIntro && (
              <>
                {frame < 780 ? (
                  <>
                    <HybridMaskedCard
                      src="assets/learn-money-long-part-1/s07_bank_building_columns_architectu_0_blur.jpg"
                      width={480}
                      height={340}
                      label="HOW BANKS PROFIT"
                      sublabel={frame >= 260 ? "LEND OUT FOR WAY MORE" : "PAY YOU $4"}
                      accentColor={frame >= 260 ? palette.coral : palette.blue}
                      cardBg={palette.cardBg}
                      textColor={palette.text}
                      startFrame={0}
                    />
                  </>
                ) : (
                  <svg width={760} height={460} viewBox="0 0 760 460">
                    <GrowArrow x0={140} y0={380} x1={620} y1={130} color={palette.coral} strokeWidth={6} startFrame={785} durationFrames={30} />
                    <circle cx={210} cy={320} r={34} fill={palette.coral} opacity={reveal(835)} />
                  </svg>
                )}
              </>
            )}

            {inCard && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 64 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                  <HybridCutout
                    src="assets/learn-money-long-part-1/s08_modern_wireless_gaming_controlle_0_cutout.png"
                    width={330}
                    height={250}
                    startFrame={975}
                    durationFrames={20}
                    slideFrom="bottom"
                  />
                  <div
                    style={{
                      backgroundColor: palette.gold,
                      color: "#090C18",
                      fontSize: 30,
                      fontWeight: 800,
                      padding: "8px 22px",
                      borderRadius: 12,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    $1,000 SETUP
                  </div>
                </div>

                {frame >= 1335 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: reveal(1335) }}>
                    <HybridCutout
                      src="assets/bnpl-trap/s09_black_debit_credit_card_studio_0_cutout.png"
                      width={310}
                      height={220}
                      startFrame={1335}
                      durationFrames={20}
                      slideFrom="right"
                    />
                    <div
                      style={{
                        backgroundColor: palette.coral,
                        color: "#FFFFFF",
                        fontSize: 28,
                        fontWeight: 800,
                        padding: "8px 22px",
                        borderRadius: 12,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      $25 / MO MINIMUM
                    </div>
                  </div>
                )}
              </div>
            )}

            {inHill && (
              <>
                <svg width={820} height={500} viewBox="0 0 820 500">
                  {/* Uphill Slope */}
                  <line x1={120} y1={420} x2={700} y2={130} stroke={palette.secondary} strokeWidth={5} strokeLinecap="round" />
                  {/* Tiny $25 spoon effort uphill */}
                  <GrowArrow x0={200} y0={365} x1={290} y1={320} color={palette.blue} strokeWidth={6} startFrame={2130} durationFrames={32} />
                  {/* Coral Debt Snowball rolling downhill onto you */}
                  <GhostedLayer opacity={0.28}>
                    <circle cx={580} cy={155} r={34} fill={palette.coral} />
                  </GhostedLayer>
                  <circle cx={420} cy={235} r={snowballGrow} fill={palette.coral} opacity={reveal(2250)} />
                  {frame >= 2830 && (
                    <ArcSweep cx={410} cy={250} radius={220} startDeg={-90} endDeg={270} color={palette.coral} strokeWidth={6} startFrame={2830} durationFrames={60} showVector={false} />
                  )}
                </svg>
                <div
                  style={{
                    position: "absolute",
                    left: 60,
                    top: 60,
                    backgroundColor: palette.cardBg,
                    border: `2px solid ${palette.blue}`,
                    color: palette.blue,
                    fontSize: 28,
                    fontWeight: 800,
                    padding: "8px 20px",
                    borderRadius: 12,
                    opacity: reveal(2130),
                  }}
                >
                  YOU SCOOP -$25
                </div>
                {frame >= 2290 && (
                  <div
                    style={{
                      position: "absolute",
                      right: 45,
                      top: 60,
                      backgroundColor: palette.coral,
                      color: "#FFFFFF",
                      fontSize: 28,
                      fontWeight: 800,
                      padding: "8px 20px",
                      borderRadius: 12,
                      opacity: reveal(2290),
                    }}
                  >
                    INTEREST GROWS IT BACK
                  </div>
                )}
                {frame >= 2835 && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 24,
                      backgroundColor: palette.gold,
                      color: "#090C18",
                      fontSize: 32,
                      fontWeight: 800,
                      padding: "8px 26px",
                      borderRadius: 12,
                      fontVariantNumeric: "tabular-nums",
                      opacity: reveal(2835),
                    }}
                  >
                    6 WHOLE YEARS
                  </div>
                )}
              </>
            )}

            {inDouble && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 60 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <HybridCutout
                    src="assets/learn-money-long-part-1/s08_modern_wireless_gaming_controlle_0_cutout.png"
                    width={310}
                    height={230}
                    startFrame={3295}
                    durationFrames={18}
                    slideFrom="none"
                  />
                  <div style={{ color: palette.blue, fontSize: 30, fontWeight: 800 }}>1 YOU KEEP ($1,000)</div>
                </div>
                {frame >= 3520 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: reveal(3520) }}>
                    <div style={{ opacity: 0.42, filter: "grayscale(0.5)" }}>
                      <HybridCutout
                        src="assets/learn-money-long-part-1/s08_modern_wireless_gaming_controlle_0_cutout.png"
                        width={310}
                        height={230}
                        startFrame={3520}
                        durationFrames={18}
                        slideFrom="right"
                      />
                    </div>
                    <div style={{ color: palette.coral, fontSize: 30, fontWeight: 800 }}>~2 PAID ($1,800)</div>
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
                endFrame: 970,
                line1: [
                  { text: "RULE 2:", font: "monument", size: 78, color: palette.coral, frameOffset: 430 },
                  { text: "Borrowing builds an", font: "authority", size: 56, color: palette.text, frameOffset: 640 },
                  { text: "UPHILL SNOWBALL.", font: "monument", size: 74, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 810 },
                ],
              },
              {
                startFrame: 970,
                endFrame: 1850,
                line1: [
                  { text: "One swipe today —", font: "authority", size: 60, color: palette.text, frameOffset: 1340 },
                  { text: "$25 A MONTH.", font: "monument", size: 80, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 1745 },
                ],
              },
              {
                startFrame: 1850,
                endFrame: 3290,
                line1: [
                  { text: "You dig.", font: "authority", size: 62, color: palette.blue, frameOffset: 2540 },
                  { text: "The hill grows back.", font: "prestige", size: 68, italic: true, color: palette.coral, frameOffset: 2670 },
                  { text: "6 YEARS.", font: "monument", size: 78, highlightBg: palette.gold, highlightText: "#090C18", frameOffset: 2840 },
                ],
              },
              {
                startFrame: 3290,
                endFrame: 3978,
                line1: [
                  { text: "NEARLY", font: "monument", size: 72, color: palette.text, frameOffset: 3310 },
                  { text: "$1,800 PAID", font: "monument", size: 84, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 3340 },
                  { text: "for 1 setup.", font: "prestige", size: 64, italic: true, color: palette.gold, frameOffset: 3490 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
