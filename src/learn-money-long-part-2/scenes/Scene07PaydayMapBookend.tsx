import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { GrowArrow, ProofStrikeout } from "../../kit/longform/essay";
import { HYBRID_THEMES, HybridCenteredStage, HybridEditorialStack } from "../../kit/longform/hybrid";
import {
  ChoreoPill,
  ChoreoScene,
  GlideCutout,
  SmoothMorphSlot,
  SmoothProgressGauge,
  TranslucentGlassCase,
} from "../../kit/longform/choreographer";

/**
 * Scene 7 (16911..20160f | 0..3249f local | 281.85s..336.00s): Crisp Cool White (`studio`)
 */
export const Scene07PaydayMapBookend: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = HYBRID_THEMES.studio;

  const fadeSlot = (t0: number) =>
    interpolate(frame, [t0, t0 + 24], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

  return (
    <ChoreoScene
      surface="studio"
      durationFrames={3249}
      spotlightColor={frame >= 1645 && frame < 2050 ? palette.gold : palette.blue}
      spotlightOpacity={0.11}
      cameraMove="driftOut"
      fadeInFrames={22}
      fadeOutFrames={26}
    >
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 1160, height: 560 }}>
            <SmoothMorphSlot startFrame={0} endFrame={505} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <ChoreoPill label="1 · MATCH" accentColor={palette.gold} bgColor={palette.cardBg} textColor={palette.gold} startFrame={0} />
                <svg width={52} height={40} viewBox="0 0 52 40">
                  <GrowArrow x0={4} y0={20} x1={48} y1={20} color={palette.gold} strokeWidth={5} startFrame={45} durationFrames={26} />
                </svg>
                <div style={{ opacity: fadeSlot(75) }}>
                  <ChoreoPill label="2 · SHIELD" accentColor={palette.blue} bgColor={palette.cardBg} textColor={palette.blue} startFrame={75} />
                </div>
                <svg width={52} height={40} viewBox="0 0 52 40">
                  <GrowArrow x0={4} y0={20} x1={48} y1={20} color={palette.blue} strokeWidth={5} startFrame={120} durationFrames={26} />
                </svg>
                <div style={{ opacity: fadeSlot(150) }}>
                  <ChoreoPill label="3 · TAX-FREE" accentColor={palette.emerald} bgColor={palette.cardBg} textColor={palette.emerald} startFrame={150} />
                </div>
                <svg width={52} height={40} viewBox="0 0 52 40">
                  <GrowArrow x0={4} y0={20} x1={48} y1={20} color={palette.emerald} strokeWidth={5} startFrame={195} durationFrames={26} />
                </svg>
                <div style={{ opacity: fadeSlot(225) }}>
                  <ChoreoPill label="4 · FUN!" accentColor={palette.coral} bgColor={palette.cardBg} textColor={palette.coral} startFrame={225} />
                </div>
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={480} endFrame={820} exitFrames={28}>
              <TranslucentGlassCase width={410} height={310} accentColor={palette.gold} isLightSurface={true} startFrame={485}>
                <GlideCutout src="assets/hsa-vault/s08_strapped_cash_bundle_0_cutout.png" width={290} height={220} startFrame={480} slideFrom="bottom" />
              </TranslucentGlassCase>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={795} endFrame={1085} exitFrames={28}>
              <TranslucentGlassCase width={410} height={330} accentColor={palette.blue} isLightSurface={true} startFrame={800}>
                <GlideCutout src="assets/learn-money-part-4/s02_open_yellow_umbrella_0_cutout.png" width={275} height={260} startFrame={795} slideFrom="top" />
              </TranslucentGlassCase>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={1060} endFrame={1455} exitFrames={28}>
              <TranslucentGlassCase width={540} height={315} accentColor={palette.emerald} isLightSurface={true} startFrame={1065}>
                <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                  <GlideCutout src="assets/learn-money-long-part-2/doctor_kit_cutout.png" width={245} height={195} startFrame={1060} slideFrom="left" />
                  <GlideCutout src="assets/learn-money-long-part-2/lunchbox_cutout.png" width={230} height={205} startFrame={1095} slideFrom="right" />
                </div>
              </TranslucentGlassCase>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={1430} endFrame={1655} exitFrames={28}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
                <GlideCutout src="assets/learn-money-long-part-1/s01_us_hundred_dollar_bill_banknotes_0_cutout.png" width={300} height={215} startFrame={1430} slideFrom="bottom" />
                <SmoothProgressGauge
                  title="Bucket 4 · Leftover Cash"
                  startValue={0}
                  endValue={100}
                  maxValue={100}
                  startFrame={1455}
                  durationFrames={50}
                  barColor={palette.gold}
                  trackBg={palette.cardBg}
                  textColor={palette.secondary}
                  unitPrefix=""
                  unitSuffix="% GUILT-FREE"
                  width={560}
                />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={1630} endFrame={2060} exitFrames={28}>
              <TranslucentGlassCase width={560} height={325} accentColor={palette.gold} isLightSurface={true} startFrame={1635}>
                <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
                  <GlideCutout src="assets/learn-money-long-part-2/taco_cutout.png" width={255} height={220} startFrame={1630} slideFrom="left" />
                  <GlideCutout src="assets/learn-money-long-part-2/pizza_slice_cutout.png" width={235} height={175} startFrame={1665} slideFrom="right" />
                </div>
              </TranslucentGlassCase>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={2035} endFrame={2260} exitFrames={28}>
              <ProofStrikeout width={460} height={185} startFrame={2070} strokeFrames={22}>
                <div
                  style={{
                    width: 460,
                    height: 185,
                    borderRadius: 24,
                    backgroundColor: palette.cardBg,
                    border: `2.5px solid ${palette.coral}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <span style={{ fontSize: 34, fontWeight: 900, color: palette.coral }}>MESSY SPREADSHEET?</span>
                  <span style={{ fontSize: 22, fontWeight: 700, color: palette.secondary }}>No tiny jars required</span>
                </div>
              </ProofStrikeout>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={2235} endFrame={3249} exitFrames={20}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: fadeSlot(2240) }}>
                  <GlideCutout src="assets/hsa-vault/s08_strapped_cash_bundle_0_cutout.png" width={200} height={160} startFrame={2240} slideFrom="bottom" />
                  <ChoreoPill label="GRAB MATCH" accentColor={palette.gold} bgColor={palette.cardBg} textColor={palette.gold} startFrame={2265} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: fadeSlot(2405) }}>
                  <GlideCutout src="assets/learn-money-part-4/s02_open_yellow_umbrella_0_cutout.png" width={200} height={185} startFrame={2405} slideFrom="bottom" />
                  <ChoreoPill label="GUARD RAIN" accentColor={palette.blue} bgColor={palette.cardBg} textColor={palette.blue} startFrame={2430} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: fadeSlot(2555) }}>
                  <GlideCutout src="assets/learn-money-long-part-2/acorn_cutout.png" width={185} height={175} startFrame={2555} slideFrom="bottom" />
                  <ChoreoPill label="PLANT SEEDS" accentColor={palette.emerald} bgColor={palette.cardBg} textColor={palette.emerald} startFrame={2580} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: fadeSlot(2715) }}>
                  <GlideCutout src="assets/learn-money-long-part-2/taco_cutout.png" width={195} height={170} startFrame={2715} slideFrom="bottom" />
                  <ChoreoPill label="ENJOY PLATE" accentColor={palette.coral} bgColor={palette.cardBg} textColor={palette.coral} startFrame={2740} />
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
                  { text: "BUCKET 4:", font: "monument", size: 78, color: palette.gold, frameOffset: 0 },
                  { text: "4-Step Payday Map.", font: "prestige", size: 68, italic: true, color: palette.text, frameOffset: 8 },
                ],
              },
              {
                startFrame: 495,
                endFrame: 810,
                line1: [
                  { text: "STEP 1:", font: "monument", size: 78, color: palette.gold, frameOffset: 495 },
                  { text: "GRAB FREE MATCH", font: "monument", size: 80, highlightBg: palette.gold, highlightText: "#FFFFFF", frameOffset: 502 },
                ],
              },
              {
                startFrame: 810,
                endFrame: 1075,
                line1: [
                  { text: "STEP 2:", font: "monument", size: 78, color: palette.blue, frameOffset: 810 },
                  { text: "Rainy-day shield jar.", font: "prestige", size: 66, italic: true, color: palette.text, frameOffset: 818 },
                ],
              },
              {
                startFrame: 1075,
                endFrame: 1445,
                line1: [
                  { text: "STEP 3:", font: "monument", size: 78, color: palette.emerald, frameOffset: 1075 },
                  { text: "Feed HSA & Roth lunchboxes.", font: "prestige", size: 62, italic: true, color: palette.text, frameOffset: 1082 },
                ],
              },
              {
                startFrame: 1445,
                endFrame: 2050,
                line1: [
                  { text: "STEP 4:", font: "monument", size: 78, color: palette.gold, frameOffset: 1445 },
                  { text: "Pure guilt-free cash", font: "prestige", size: 64, italic: true, color: palette.blue, frameOffset: 1452 },
                  { text: "FOR FUN TODAY.", font: "monument", size: 76, highlightBg: palette.gold, highlightText: "#FFFFFF", frameOffset: 1460 },
                ],
              },
              {
                startFrame: 2050,
                endFrame: 2250,
                line1: [
                  { text: "NO MESSY", font: "monument", size: 78, color: palette.coral, frameOffset: 2050 },
                  { text: "spreadsheets.", font: "prestige", size: 66, italic: true, color: palette.text, frameOffset: 2058 },
                ],
              },
              {
                startFrame: 2250,
                endFrame: 3249,
                line1: [
                  { text: "POCKET RULE:", font: "monument", size: 74, color: palette.gold, frameOffset: 2250 },
                  { text: "Enjoy every dollar left on your plate.", font: "prestige", size: 62, italic: true, color: palette.text, frameOffset: 2258 },
                ],
              },
            ]}
          />
        }
      />
    </ChoreoScene>
  );
};
