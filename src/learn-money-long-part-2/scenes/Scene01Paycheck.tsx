import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { ArcSweep, GhostedLayer, ProofStrikeout } from "../../kit/longform/essay";
import { HYBRID_THEMES, HybridCenteredStage, HybridEditorialStack } from "../../kit/longform/hybrid";
import {
  ChoreoScene,
  GlideCutout,
  SmoothMorphSlot,
  SmoothProgressGauge,
  TranslucentGlassCase,
} from "../../kit/longform/choreographer";

/**
 * Scene 1 (0..885f | 0.00s..14.75s): Crisp Cool White (`studio`)
 * Pure minimalist light-theme choreography with zero extra header pills & zero layout stutter.
 */
export const Scene01Paycheck: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = HYBRID_THEMES.studio;

  const lighterDriftY =
    frame >= 375
      ? interpolate(frame, [375, 555], [0, -48], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;
  const lighterFade =
    frame >= 375
      ? interpolate(frame, [375, 545], [1, 0.15], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 1;

  return (
    <ChoreoScene
      surface="studio"
      durationFrames={885}
      spotlightColor={frame >= 380 && frame < 700 ? palette.coral : palette.gold}
      spotlightOpacity={0.11}
      cameraMove="driftIn"
      fadeInFrames={0}
      fadeOutFrames={24}
    >
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div
            style={{
              position: "relative",
              width: 960,
              height: 560,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
            }}
          >
            <div style={{ position: "relative", width: 820, height: 390 }}>
              <SmoothMorphSlot startFrame={0} endFrame={575} exitFrames={30}>
                <TranslucentGlassCase
                  width={450}
                  height={335}
                  accentColor={frame >= 375 ? palette.coral : palette.gold}
                  startFrame={0}
                  dissolveStartFrame={375}
                  dissolveDuration={34}
                  isLightSurface={true}
                >
                  <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {frame >= 205 && (
                      <div
                        style={{
                          position: "absolute",
                          top: -36 + lighterDriftY,
                          opacity: lighterFade,
                        }}
                      >
                        <GlideCutout
                          src="assets/learn-money-long-part-1/s01_us_hundred_dollar_bill_banknotes_0_cutout.png"
                          width={240}
                          height={165}
                          startFrame={205}
                          slideFrom="bottom"
                        />
                      </div>
                    )}
                    <GlideCutout
                      src="assets/learn-money-long-part-2/paycheck_envelope_cutout.png"
                      width={325}
                      height={270}
                      startFrame={0}
                      slideFrom="none"
                    />
                  </div>
                </TranslucentGlassCase>
              </SmoothMorphSlot>

              <SmoothMorphSlot startFrame={550} endFrame={720} exitFrames={28}>
                <ProofStrikeout width={340} height={155} startFrame={575} strokeFrames={22}>
                  <div
                    style={{
                      width: 340,
                      height: 155,
                      borderRadius: 22,
                      backgroundColor: palette.cardBg,
                      border: `2px solid ${palette.coral}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                    }}
                  >
                    <span style={{ fontSize: 30, fontWeight: 800, color: palette.coral }}>DROPPED OR ROBBED?</span>
                    <span style={{ fontSize: 21, fontWeight: 700, color: palette.secondary }}>Neither happened.</span>
                  </div>
                </ProofStrikeout>
              </SmoothMorphSlot>

              <SmoothMorphSlot startFrame={695} endFrame={885} exitFrames={20}>
                <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width={430} height={365} viewBox="0 0 430 365" style={{ position: "absolute" }}>
                    <GhostedLayer opacity={0.22}>
                      <circle cx={215} cy={182} r={162} fill="none" stroke={palette.blue} strokeWidth={3} strokeDasharray="8 8" />
                    </GhostedLayer>
                    <ArcSweep cx={215} cy={182} radius={162} startDeg={-90} endDeg={190} color={palette.blue} strokeWidth={8} startFrame={705} durationFrames={46} showVector={false} />
                  </svg>
                  <GlideCutout
                    src="assets/learn-money-long-part-1/s01_us_hundred_dollar_bill_banknotes_0_cutout.png"
                    width={310}
                    height={220}
                    startFrame={695}
                    slideFrom="bottom"
                  />
                </div>
              </SmoothMorphSlot>
            </div>

            <SmoothProgressGauge
              title={frame >= 380 ? "Take-Home Balance" : "Monthly Paycheck"}
              startValue={1000}
              endValue={frame >= 380 ? 780 : 1000}
              maxValue={1000}
              startFrame={380}
              durationFrames={58}
              barColor={frame >= 695 ? palette.blue : frame >= 380 ? palette.coral : palette.gold}
              trackBg={palette.cardBg}
              textColor={palette.secondary}
              width={590}
            />
          </div>
        }
        headline={
          <HybridEditorialStack
            palette={palette}
            align="center"
            beats={[
              {
                startFrame: 0,
                endFrame: 225,
                line1: [
                  { text: "A CRISP", font: "monument", size: 80, color: palette.gold, frameOffset: 0 },
                  { text: "$1,000", font: "monument", size: 88, color: palette.text, frameOffset: 0 },
                  { text: "paycheck.", font: "prestige", size: 70, italic: true, color: palette.text, frameOffset: 0 },
                ],
              },
              {
                startFrame: 225,
                endFrame: 380,
                line1: [
                  { text: "Rip it open,", font: "authority", size: 62, color: palette.text, frameOffset: 225 },
                  { text: "READY TO CELEBRATE.", font: "monument", size: 74, highlightBg: palette.gold, highlightText: "#FFFFFF", frameOffset: 232 },
                ],
              },
              {
                startFrame: 380,
                endFrame: 565,
                line1: [
                  { text: "WAIT—", font: "monument", size: 84, color: palette.coral, frameOffset: 380 },
                  { text: "where did", font: "authority", size: 58, color: palette.text, frameOffset: 386 },
                  { text: "$200+ GO?", font: "monument", size: 80, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 392 },
                ],
              },
              {
                startFrame: 565,
                endFrame: 705,
                line1: [
                  { text: "NOT DROPPED.", font: "monument", size: 76, color: palette.text, frameOffset: 565 },
                  { text: "Nobody robbed you.", font: "prestige", size: 64, italic: true, color: palette.gold, frameOffset: 572 },
                ],
              },
              {
                startFrame: 705,
                endFrame: 885,
                line1: [
                  { text: "ONLY", font: "monument", size: 78, color: palette.text, frameOffset: 705 },
                  { text: "$780", font: "monument", size: 90, highlightBg: palette.blue, highlightText: "#FFFFFF", frameOffset: 710 },
                  { text: "hit your bank.", font: "prestige", size: 66, italic: true, color: palette.blue, frameOffset: 716 },
                ],
              },
            ]}
          />
        }
      />
    </ChoreoScene>
  );
};
