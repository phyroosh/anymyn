import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { GrowArrow, ProofStrikeout } from "../../kit/longform/essay";
import { HYBRID_THEMES, HybridCenteredStage, HybridEditorialStack } from "../../kit/longform/hybrid";
import {
  ChoreoScene,
  GlideCutout,
  SmoothGlassJar,
  SmoothGlassLock,
  SmoothMorphSlot,
  SmoothProgressGauge,
  SmoothYearRoll,
  TranslucentGlassCase,
} from "../../kit/longform/choreographer";

/**
 * Scene 6 (10854..16911f | 0..6057f local | 180.90s..281.85s): Warm Alabaster (`cream`)
 */
export const Scene06AcornAndHSA: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = HYBRID_THEMES.cream;

  return (
    <ChoreoScene
      surface="cream"
      durationFrames={6057}
      spotlightColor={
        frame >= 260 && frame < 495
          ? palette.coral
          : frame >= 4245
            ? palette.blue
            : palette.emerald
      }
      spotlightOpacity={0.11}
      cameraMove="driftIn"
      fadeInFrames={22}
      fadeOutFrames={24}
    >
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 1140, height: 560 }}>
            <SmoothMorphSlot startFrame={0} endFrame={275} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
                <SmoothGlassJar label="1 · SHARED JARS" fillLevel={0.68} fillColor={palette.coral} strokeColor={palette.text} textColor={palette.text} startFrame={0} width={200} height={240} />
                <SmoothGlassJar label="2 · BOSS JAR" fillLevel={0.85} fillColor={palette.gold} strokeColor={palette.text} textColor={palette.text} startFrame={24} width={200} height={240} />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={250} endFrame={505} exitFrames={28}>
              <TranslucentGlassCase width={430} height={335} accentColor={palette.coral} isLightSurface={true} startFrame={255}>
                <GlideCutout src="assets/learn-money-long-part-1/s12_woven_wicker_picnic_basket_isola_0_cutout.png" width={310} height={265} startFrame={250} slideFrom="left" />
              </TranslucentGlassCase>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={480} endFrame={760} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
                <TranslucentGlassCase width={360} height={310} accentColor={palette.emerald} isLightSurface={true} startFrame={485}>
                  <GlideCutout src="assets/learn-money-long-part-2/lunchbox_cutout.png" width={285} height={245} startFrame={480} slideFrom="left" />
                </TranslucentGlassCase>
                <TranslucentGlassCase width={360} height={310} accentColor={palette.blue} isLightSurface={true} startFrame={510}>
                  <GlideCutout src="assets/learn-money-long-part-2/doctor_kit_cutout.png" width={295} height={235} startFrame={505} slideFrom="right" />
                </TranslucentGlassCase>
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={735} endFrame={1125} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
                <TranslucentGlassCase width={330} height={290} accentColor={palette.gold} isLightSurface={true} startFrame={740}>
                  <GlideCutout src="assets/learn-money-long-part-2/acorn_cutout.png" width={215} height={205} startFrame={735} slideFrom="top" />
                </TranslucentGlassCase>
                <SmoothYearRoll
                  fromYear={2026}
                  toYear={2056}
                  startFrame={975}
                  durationFrames={120}
                  accentColor={palette.emerald}
                  bgColor={palette.cardBg}
                  textColor={palette.secondary}
                  label="SUNNY SOIL GROWTH"
                />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={1100} endFrame={1610} exitFrames={28}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 38 }}>
                  <GlideCutout src="assets/learn-money-long-part-2/acorn_cutout.png" width={155} height={150} startFrame={1100} slideFrom="none" />
                  <svg width={110} height={80} viewBox="0 0 110 80">
                    <GrowArrow x0={10} y0={40} x1={100} y1={40} color={palette.emerald} strokeWidth={7} startFrame={1115} durationFrames={36} />
                  </svg>
                  <GlideCutout src="assets/learn-money-long-part-2/oak_tree_cutout.png" width={345} height={345} startFrame={1135} slideFrom="bottom" />
                </div>
                <SmoothProgressGauge
                  title="30-Year Seed Growth"
                  startValue={1000}
                  endValue={17449}
                  maxValue={18000}
                  startFrame={1160}
                  durationFrames={68}
                  barColor={palette.emerald}
                  trackBg={palette.cardBg}
                  textColor={palette.secondary}
                  width={580}
                />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={1585} endFrame={3000} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48 }}>
                <div
                  style={{
                    width: 390,
                    height: 310,
                    borderRadius: 24,
                    backgroundColor: palette.cardBg,
                    border: `2.5px solid ${palette.emerald}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 12,
                  }}
                >
                  <GlideCutout src="assets/learn-money-long-part-2/acorn_cutout.png" width={175} height={165} startFrame={1585} slideFrom="bottom" />
                  <span style={{ fontSize: 28, fontWeight: 900, color: palette.emerald }}>CHOICE 1: $200 NOW</span>
                </div>

                <div
                  style={{
                    opacity: interpolate(frame, [2110, 2138], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.out(Easing.cubic),
                    }),
                  }}
                >
                  <ProofStrikeout width={390} height={310} startFrame={2635} strokeFrames={22}>
                    <div
                      style={{
                        width: 390,
                        height: 310,
                        borderRadius: 24,
                        backgroundColor: palette.cardBg,
                        border: `2.5px solid ${palette.coral}`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 12,
                      }}
                    >
                      <GlideCutout src="assets/learn-money-long-part-2/oak_tree_cutout.png" width={185} height={185} startFrame={2110} slideFrom="bottom" />
                      <span style={{ fontSize: 28, fontWeight: 900, color: palette.coral }}>CHOICE 2: ~$3,500</span>
                    </div>
                  </ProofStrikeout>
                </div>
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={2975} endFrame={4255} exitFrames={28}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                <TranslucentGlassCase width={510} height={310} accentColor={palette.emerald} isLightSurface={true} startFrame={2980}>
                  <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                    <GlideCutout src="assets/learn-money-long-part-2/lunchbox_cutout.png" width={250} height={225} startFrame={2975} slideFrom="left" />
                    <GlideCutout src="assets/learn-money-long-part-2/acorn_cutout.png" width={170} height={160} startFrame={3000} slideFrom="right" />
                  </div>
                </TranslucentGlassCase>
                <SmoothProgressGauge
                  title={frame >= 3710 ? "Roth Annual Room (US)" : "Tax Shield"}
                  startValue={0}
                  endValue={frame >= 3710 ? 7500 : 1000}
                  maxValue={8000}
                  startFrame={frame >= 3710 ? 3710 : 3060}
                  durationFrames={58}
                  barColor={palette.emerald}
                  trackBg={palette.cardBg}
                  textColor={palette.secondary}
                  width={590}
                />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={4230} endFrame={6057} exitFrames={24}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                <TranslucentGlassCase width={530} height={305} accentColor={palette.blue} isLightSurface={true} startFrame={4235}>
                  <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
                    <GlideCutout src="assets/learn-money-long-part-2/doctor_kit_cutout.png" width={275} height={215} startFrame={4230} slideFrom="left" />
                    <GlideCutout src="assets/learn-money-long-part-2/lunchbox_cutout.png" width={220} height={200} startFrame={4270} slideFrom="right" />
                  </div>
                </TranslucentGlassCase>

                <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                  <SmoothGlassLock label="1. $0 TAX IN" accentColor={palette.blue} bgColor={palette.cardBg} textColor={palette.text} startFrame={4775} unlockFrame={4800} />
                  <SmoothGlassLock label="2. $0 TAX GROWTH" accentColor={palette.emerald} bgColor={palette.cardBg} textColor={palette.text} startFrame={4925} unlockFrame={4950} />
                  <SmoothGlassLock label="3. $0 TAX DOCTOR" accentColor={palette.gold} bgColor={palette.cardBg} textColor={palette.text} startFrame={5105} unlockFrame={5130} />
                </div>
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
                endFrame: 495,
                line1: [
                  { text: "STOP TAXES FROM", font: "monument", size: 74, color: palette.text, frameOffset: 0 },
                  { text: "SHRINKING YOUR SNOWBALL.", font: "monument", size: 74, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 8 },
                ],
              },
              {
                startFrame: 495,
                endFrame: 750,
                line1: [
                  { text: "BUCKET 3:", font: "monument", size: 80, color: palette.emerald, frameOffset: 495 },
                  { text: "2 Magic Tax-Proof Lunchboxes.", font: "prestige", size: 60, italic: true, color: palette.text, frameOffset: 502 },
                ],
              },
              {
                startFrame: 750,
                endFrame: 1115,
                line1: [
                  { text: "TINY $1,000 ACORN", font: "monument", size: 80, color: palette.gold, frameOffset: 750 },
                  { text: "planted in sunny soil.", font: "prestige", size: 62, italic: true, color: palette.text, frameOffset: 758 },
                ],
              },
              {
                startFrame: 1115,
                endFrame: 1600,
                line1: [
                  { text: "30 YEARS LATER →", font: "authority", size: 56, color: palette.secondary, frameOffset: 1115 },
                  { text: "$17,449 GIANT OAK.", font: "monument", size: 82, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 1122 },
                ],
              },
              {
                startFrame: 1600,
                endFrame: 2115,
                line1: [
                  { text: "CHOICE 1:", font: "monument", size: 78, color: palette.emerald, frameOffset: 1600 },
                  { text: "PAY $200 ONCE", font: "monument", size: 82, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 1606 },
                  { text: "keep tree forever.", font: "prestige", size: 60, italic: true, color: palette.text, frameOffset: 1612 },
                ],
              },
              {
                startFrame: 2115,
                endFrame: 2990,
                line1: [
                  { text: "PAY $200 TODAY", font: "monument", size: 80, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 2115 },
                  { text: "instead of ~$3,500 later.", font: "prestige", size: 60, italic: true, color: palette.coral, frameOffset: 2122 },
                ],
              },
              {
                startFrame: 2990,
                endFrame: 4245,
                line1: [
                  { text: "ROTH IRA LUNCHBOX:", font: "monument", size: 78, color: palette.emerald, frameOffset: 2990 },
                  { text: "Tax-free forever.", font: "prestige", size: 66, italic: true, color: palette.text, frameOffset: 2998 },
                ],
              },
              {
                startFrame: 4245,
                endFrame: 5375,
                line1: [
                  { text: "3-LOCK HSA:", font: "monument", size: 80, highlightBg: palette.blue, highlightText: "#FFFFFF", frameOffset: 4245 },
                  { text: "Unicorn piggy bank.", font: "prestige", size: 64, italic: true, color: palette.emerald, frameOffset: 4252 },
                ],
              },
              {
                startFrame: 5375,
                endFrame: 6057,
                line1: [
                  { text: "DODGES TAX 3×:", font: "monument", size: 78, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 5375 },
                  { text: "Over $4,000 / year.", font: "prestige", size: 64, italic: true, color: palette.blue, frameOffset: 5382 },
                ],
              },
            ]}
          />
        }
      />
    </ChoreoScene>
  );
};
