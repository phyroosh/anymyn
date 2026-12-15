import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ArcSweep, GrowArrow } from "../../kit/longform/essay";
import { HYBRID_THEMES, HybridCenteredStage, HybridEditorialStack } from "../../kit/longform/hybrid";
import {
  ChoreoScene,
  GlideCutout,
  SmoothGlassJar,
  SmoothMorphSlot,
  SmoothProgressGauge,
  TranslucentGlassCase,
} from "../../kit/longform/choreographer";

/**
 * Scene 2 (885..1779f | 0..894f local | 14.75s..29.65s): Soft Mint Mist (`sage`)
 */
export const Scene02BossAndJars: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = HYBRID_THEMES.sage;

  const jarFill = interpolate(frame, [20, 315], [0.2, 0.84], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const shrinkScale = interpolate(frame, [340, 515], [1.0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const fourJars = [
    { label: "1 · TAXES", color: palette.coral, fill: 0.25, delay: 0 },
    { label: "2 · MATCH", color: palette.gold, fill: 0.72, delay: 24 },
    { label: "3 · TAX-FREE", color: palette.blue, fill: 0.62, delay: 48 },
    { label: "4 · SPEND", color: palette.emerald, fill: 0.82, delay: 72 },
  ];

  return (
    <ChoreoScene
      surface="sage"
      durationFrames={894}
      spotlightColor={frame >= 335 && frame < 550 ? palette.coral : palette.emerald}
      spotlightOpacity={0.11}
      cameraMove="floatPan"
      fadeInFrames={22}
      fadeOutFrames={24}
    >
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 1100, height: 560 }}>
            <SmoothMorphSlot startFrame={0} endFrame={350} exitFrames={30}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48 }}>
                <TranslucentGlassCase width={340} height={270} accentColor={palette.gold} startFrame={0} isLightSurface={true}>
                  <GlideCutout
                    src="assets/hsa-vault/s08_strapped_cash_bundle_0_cutout.png"
                    width={255}
                    height={195}
                    startFrame={0}
                    slideFrom="left"
                  />
                </TranslucentGlassCase>

                <svg width={120} height={80} viewBox="0 0 120 80">
                  <GrowArrow x0={10} y0={40} x1={110} y1={40} color={palette.gold} strokeWidth={7} startFrame={95} durationFrames={38} />
                </svg>

                <SmoothGlassJar
                  label="BOSS'S DESK"
                  amountLabel="+$1,000s LEFT BEHIND"
                  fillLevel={jarFill}
                  fillColor={palette.gold}
                  strokeColor={palette.text}
                  textColor={palette.secondary}
                  startFrame={18}
                  width={215}
                  height={245}
                />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={325} endFrame={665} exitFrames={30}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
                <div style={{ position: "relative", width: 410, height: 325, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width={410} height={325} viewBox="0 0 410 325" style={{ position: "absolute" }}>
                    <ArcSweep cx={205} cy={162} radius={148} startDeg={-90} endDeg={270} color={palette.coral} strokeWidth={8} startFrame={335} durationFrames={58} showVector={false} />
                  </svg>
                  <div style={{ transform: `scale(${shrinkScale})` }}>
                    <GlideCutout
                      src="assets/learn-money-long-part-2/paycheck_envelope_cutout.png"
                      width={300}
                      height={260}
                      startFrame={325}
                      slideFrom="none"
                    />
                  </div>
                </div>
                <SmoothProgressGauge
                  title="Paycheck Machine"
                  startValue={1000}
                  endValue={780}
                  maxValue={1000}
                  startFrame={345}
                  durationFrames={64}
                  barColor={palette.coral}
                  trackBg={palette.cardBg}
                  textColor={palette.secondary}
                  width={540}
                />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={640} endFrame={894} exitFrames={20}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44 }}>
                {fourJars.map((jar, idx) => {
                  const enterAt = 646 + jar.delay;
                  const fillP = interpolate(frame, [enterAt, enterAt + 52], [0.08, jar.fill], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.out(Easing.cubic),
                  });
                  return (
                    <SmoothGlassJar
                      key={idx}
                      label={jar.label}
                      fillLevel={fillP}
                      fillColor={jar.color}
                      strokeColor={palette.text}
                      startFrame={enterAt}
                      width={195}
                      height={235}
                    />
                  );
                })}
              </div>
            </SmoothMorphSlot>
          </div>
        }
        headline={
          <HybridEditorialStack
            palette={palette}
            align="center"
            beats={[
              {
                startFrame: 0,
                endFrame: 335,
                line1: [
                  { text: "FREE BONUS CASH", font: "monument", size: 82, highlightBg: palette.gold, highlightText: "#FFFFFF", frameOffset: 0 },
                  { text: "on your boss's desk.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 6 },
                ],
              },
              {
                startFrame: 335,
                endFrame: 650,
                line1: [
                  { text: "WHY DOES A PAYCHECK", font: "monument", size: 78, color: palette.text, frameOffset: 335 },
                  { text: "SHRINK?", font: "monument", size: 86, color: palette.coral, underlineColor: palette.coral, frameOffset: 342 },
                ],
              },
              {
                startFrame: 650,
                endFrame: 894,
                line1: [
                  { text: "4 SIMPLE", font: "monument", size: 84, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 650 },
                  { text: "kitchen jars.", font: "prestige", size: 68, italic: true, color: palette.text, frameOffset: 656 },
                ],
              },
            ]}
          />
        }
      />
    </ChoreoScene>
  );
};
