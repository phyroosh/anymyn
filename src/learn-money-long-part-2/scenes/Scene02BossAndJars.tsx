import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ArcSweep, GrowArrow } from "../../kit/longform/essay";
import {
  HYBRID_EASING,
  HYBRID_THEMES,
  HybridCenteredStage,
  HybridCutout,
  HybridEditorialStack,
  HybridSceneContainer,
} from "../../kit/longform/hybrid";

/**
 * Scene 2 (885..1779 | 0..894f local, 14.75s..29.65s): Wealth Emerald — Boss Bonus -> Shrink -> 4 Jars 1-by-1
 */
export const Scene02BossAndJars: React.FC = () => {
  const frame = useCurrentFrame(); // 0..894
  const palette = HYBRID_THEMES.emerald;

  const isPhaseA = frame < 340;
  const isPhaseB = frame >= 340 && frame < 660;
  const isPhaseC = frame >= 660;

  const shrinkScale = interpolate(frame, [355, 500], [1.0, 0.78], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: HYBRID_EASING.smoothRotate,
  });

  const fourJars = [
    { label: "1 · Taxes", color: palette.coral, delay: 0 },
    { label: "2 · Match", color: palette.gold, delay: 36 },
    { label: "3 · Tax-Free", color: palette.blue, delay: 72 },
    { label: "4 · Spend", color: "#FFFFFF", delay: 108 },
  ];

  return (
    <HybridSceneContainer surface="emerald" durationFrames={894} fadeInFrames={14} fadeOutFrames={14}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <>
            {isPhaseA && (
              <div style={{ position: "relative", width: 880, height: 520, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ position: "absolute", right: 130, top: 80 }}>
                  <HybridCutout src="assets/learn-money-long-part-1/s05_glass_jar_us_dollar_coins_saving_0_cutout.png" width={290} height={350} startFrame={0} slideFrom="bottom" />
                </div>
                {frame >= 110 && (
                  <div style={{ position: "absolute", left: 110, top: 145 }}>
                    <HybridCutout src="assets/learn-money-long-part-1/s01_us_hundred_dollar_bill_banknotes_0_cutout.png" width={300} height={240} startFrame={110} durationFrames={24} slideFrom="left" />
                  </div>
                )}
                {frame >= 165 && (
                  <svg width={880} height={520} viewBox="0 0 880 520" style={{ position: "absolute", inset: 0 }}>
                    <GrowArrow x0={405} y0={255} x1={515} y1={255} color={palette.gold} strokeWidth={7} startFrame={165} durationFrames={34} />
                  </svg>
                )}
              </div>
            )}

            {isPhaseB && (
              <div style={{ position: "relative", width: 560, height: 540, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width={560} height={540} viewBox="0 0 560 540" style={{ position: "absolute", inset: 0 }}>
                  <ArcSweep cx={280} cy={270} radius={235} startDeg={-90} endDeg={270} color={palette.coral} strokeWidth={7} startFrame={345} durationFrames={56} showVector={false} />
                </svg>
                <div style={{ transform: `scale(${shrinkScale.toFixed(3)})` }}>
                  <HybridCutout src="assets/learn-money-long-part-2/paycheck_envelope_cutout.png" width={380} height={340} startFrame={340} slideFrom="none" />
                </div>
              </div>
            )}

            {isPhaseC && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 64 }}>
                {fourJars.map((jar, idx) => {
                  const enterAt = 665 + jar.delay;
                  const op = interpolate(frame, [enterAt, enterAt + 22], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: HYBRID_EASING.growArrow,
                  });
                  const dy = interpolate(frame, [enterAt, enterAt + 22], [24, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: HYBRID_EASING.growArrow,
                  });
                  return (
                    <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, opacity: op, transform: `translateY(${dy.toFixed(1)}px)` }}>
                      <HybridCutout src="assets/learn-money-part-4/s04_glass_jar_dollar_coins_0_cutout.png" width={210} height={250} startFrame={enterAt} slideFrom="none" />
                      <div style={{ fontSize: 30, fontWeight: 800, color: jar.color, letterSpacing: "0.02em" }}>{jar.label}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        }
        headline={
          <HybridEditorialStack
            palette={palette}
            align="center"
            beats={[
              {
                startFrame: 0,
                endFrame: 340,
                line1: [
                  { text: "FREE BONUS CASH", font: "monument", size: 84, highlightBg: palette.gold, highlightText: "#073E29", frameOffset: 105 },
                  { text: "on your boss's desk.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 185 },
                ],
              },
              {
                startFrame: 340,
                endFrame: 660,
                line1: [
                  { text: "WHY DOES A PAYCHECK", font: "monument", size: 78, color: palette.text, frameOffset: 345 },
                  { text: "SHRINK?", font: "monument", size: 86, color: palette.coral, underlineColor: palette.coral, frameOffset: 385 },
                ],
              },
              {
                startFrame: 660,
                endFrame: 894,
                line1: [
                  { text: "4 SIMPLE", font: "monument", size: 84, highlightBg: palette.gold, highlightText: "#073E29", frameOffset: 675 },
                  { text: "kitchen jars.", font: "prestige", size: 68, italic: true, color: palette.text, frameOffset: 720 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
