import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { GrowArrow, ProofStrikeout } from "../../kit/longform/essay";
import {
  HYBRID_THEMES,
  HybridCenteredStage,
  HybridEditorialStack,
  HybridMaskedCard,
} from "../../kit/longform/hybrid";
import {
  ChoreoPill,
  ChoreoScene,
  GlideCutout,
  SmoothGlassJar,
  SmoothMorphSlot,
  SmoothProgressGauge,
  SmoothYearRoll,
  TranslucentGlassCase,
} from "../../kit/longform/choreographer";
import { InteractivePizzaWheel } from "../../kit/longform/motion";

/**
 * Scene 4 (2930..6530f | 0..3600f local | 48.83s..108.83s): Airy Ice Blue (`sky`)
 * Minimalist light-theme choreography with zero extra glass pills & zero layout jump.
 */
export const Scene04TaxesDeepDive: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = HYBRID_THEMES.sky;

  return (
    <ChoreoScene
      surface="sky"
      durationFrames={3600}
      spotlightColor={
        frame >= 435 && frame < 690
          ? palette.coral
          : frame >= 975 && frame < 2175
            ? palette.gold
            : palette.blue
      }
      spotlightOpacity={0.11}
      cameraMove="driftIn"
      fadeInFrames={22}
      fadeOutFrames={24}
    >
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 1120, height: 560 }}>
            <SmoothMorphSlot startFrame={0} endFrame={225} exitFrames={26}>
              <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
                <GlideCutout src="assets/learn-money-long-part-2/pizza_slice_cutout.png" width={220} height={160} startFrame={0} slideFrom="left" />
                <SmoothGlassJar
                  label="JAR 1 · TOWN & COUNTRY"
                  fillLevel={interpolate(frame, [10, 180], [0.28, 0.78], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) })}
                  fillColor={palette.coral}
                  strokeColor={palette.text}
                  startFrame={0}
                  width={220}
                  height={260}
                />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={200} endFrame={445} exitFrames={28}>
              <HybridMaskedCard
                src="assets/car-payment-trap/s13_open_highway_road_golden_sunrise_0.jpg"
                width={800}
                height={480}
                label="Paved Roads · Public Schools · Parks"
                sublabel="JAR 1"
                accentColor={palette.blue}
                cardBg={palette.cardBg}
                textColor={palette.text}
                startFrame={200}
                durationFrames={28}
              />
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={420} endFrame={695} exitFrames={28}>
              <TranslucentGlassCase width={760} height={440} accentColor={palette.coral} startFrame={425} isLightSurface={true}>
                <GlideCutout
                  src="assets/learn-money-long-part-2/fire_truck_cutout.png"
                  width={670}
                  height={385}
                  startFrame={420}
                  slideFrom="right"
                />
              </TranslucentGlassCase>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={670} endFrame={985} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 52 }}>
                <GlideCutout src="assets/learn-money-long-part-2/pizza_slice_cutout.png" width={235} height={175} startFrame={670} slideFrom="left" />
                <svg width={100} height={80} viewBox="0 0 100 80">
                  <GrowArrow x0={10} y0={40} x1={90} y1={40} color={palette.gold} strokeWidth={6} startFrame={705} durationFrames={36} />
                </svg>
                <ProofStrikeout width={340} height={160} startFrame={810} strokeFrames={22}>
                  <div
                    style={{
                      width: 340,
                      height: 160,
                      borderRadius: 20,
                      backgroundColor: palette.cardBg,
                      border: `2px solid ${palette.coral}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                    }}
                  >
                    <span style={{ fontSize: 30, fontWeight: 800, color: palette.coral }}>DIY HIGHWAY?</span>
                    <span style={{ fontSize: 21, fontWeight: 700, color: palette.secondary }}>Everyone chips in a slice</span>
                  </div>
                </ProofStrikeout>
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={960} endFrame={1225} exitFrames={28}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                <TranslucentGlassCase width={340} height={260} accentColor={palette.gold} startFrame={965} isLightSurface={true}>
                  <GlideCutout src="assets/time-to-run/s09_dime_united_states_coin_0_cutout.png" width={205} height={205} startFrame={960} slideFrom="bottom" />
                </TranslucentGlassCase>
                <SmoothProgressGauge
                  title="Neighborhood Club Bite"
                  startValue={0}
                  endValue={8}
                  maxValue={100}
                  startFrame={985}
                  durationFrames={50}
                  barColor={palette.gold}
                  trackBg={palette.cardBg}
                  textColor={palette.secondary}
                  unitPrefix="¢"
                  width={520}
                />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={1200} endFrame={1445} exitFrames={28}>
              <TranslucentGlassCase width={460} height={320} accentColor={palette.blue} startFrame={1205} isLightSurface={true}>
                <GlideCutout src="assets/learn-money-long-part-2/doctor_kit_cutout.png" width={310} height={240} startFrame={1200} slideFrom="bottom" />
              </TranslucentGlassCase>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={1420} endFrame={1770} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 72 }}>
                <SmoothGlassJar label="50% · OLDER FOLKS" amountLabel="When Work Stops" fillLevel={0.5} fillColor={palette.blue} strokeColor={palette.text} textColor={palette.blue} startFrame={1425} width={225} height={260} />
                <SmoothGlassJar label="50% · SENIOR DOCTORS" amountLabel="Medical Bills" fillLevel={0.5} fillColor={palette.emerald} strokeColor={palette.text} textColor={palette.emerald} startFrame={1450} width={225} height={260} />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={1745} endFrame={2185} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
                <GlideCutout src="assets/time-to-run/s10_vintage_pocket_watch_clock_dial_0_cutout.png" width={270} height={270} startFrame={1745} slideFrom="left" />
                <SmoothYearRoll
                  fromYear={2026}
                  toYear={2066}
                  startFrame={1820}
                  durationFrames={150}
                  accentColor={palette.blue}
                  bgColor={palette.cardBg}
                  textColor={palette.secondary}
                  label="FUTURE WORKERS CHIP IN"
                />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={2160} endFrame={2615} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 52 }}>
                <SmoothGlassJar label="OVER-WITHHELD" amountLabel="Job Guessed Too High" fillLevel={0.91} fillColor={palette.coral} strokeColor={palette.text} textColor={palette.coral} startFrame={2160} width={225} height={265} />
                <svg width={120} height={80} viewBox="0 0 120 80">
                  <GrowArrow x0={10} y0={40} x1={110} y1={40} color={palette.gold} strokeWidth={6} startFrame={2370} durationFrames={36} />
                </svg>
                <GlideCutout src="assets/learn-money-long-part-2/paycheck_envelope_cutout.png" width={285} height={250} startFrame={2160} slideFrom="right" />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={2590} endFrame={2955} exitFrames={28}>
              <ProofStrikeout width={430} height={190} startFrame={2635} strokeFrames={22}>
                <div
                  style={{
                    width: 430,
                    height: 190,
                    borderRadius: 24,
                    backgroundColor: palette.cardBg,
                    border: `2.5px solid ${palette.gold}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <span style={{ fontSize: 38, fontWeight: 900, color: palette.gold }}>SURPRISE PRIZE?</span>
                  <span style={{ fontSize: 22, fontWeight: 700, color: palette.secondary }}>Spring Tax Refund</span>
                </div>
              </ProofStrikeout>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={2930} endFrame={3300} exitFrames={28}>
              <TranslucentGlassCase width={540} height={355} accentColor={palette.blue} startFrame={2935} isLightSurface={true}>
                <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
                  <InteractivePizzaWheel peelProgress={0.1} coldMode={true} size={270} />
                  <GlideCutout
                    src="assets/learn-money-long-part-2/pizza_slice_cutout.png"
                    width={185}
                    height={135}
                    startFrame={2945}
                    slideFrom="right"
                    filterExtra="saturate(0.18) brightness(0.88) hue-rotate(175deg)"
                  />
                </div>
              </TranslucentGlassCase>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={3275} endFrame={3600} exitFrames={24}>
              <div style={{ display: "flex", alignItems: "center", gap: 64 }}>
                <SmoothGlassJar label="1 · TOWN & COUNTRY" fillLevel={0.76} fillColor={palette.coral} strokeColor={palette.text} startFrame={3275} width={215} height={255} />
                <ChoreoPill label="BUCKET 1 COMPLETE" sublabel="FED BEFORE DINNER" accentColor={palette.gold} bgColor={palette.cardBg} textColor={palette.text} startFrame={3290} />
                <SmoothGlassJar label="2 · 8¢ HEALTH CLUB" fillLevel={0.72} fillColor={palette.blue} strokeColor={palette.text} startFrame={3295} width={215} height={255} />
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
                endFrame: 215,
                line1: [
                  { text: "JAR 1 ·", font: "monument", size: 78, color: palette.coral, frameOffset: 0 },
                  { text: "Town & Country.", font: "prestige", size: 68, italic: true, color: palette.text, frameOffset: 6 },
                ],
              },
              {
                startFrame: 215,
                endFrame: 435,
                line1: [{ text: "PAVED ROADS,", font: "monument", size: 78, color: palette.blue, frameOffset: 215 }],
                line2: [{ text: "schools, bridges & parks.", font: "prestige", size: 60, italic: true, color: palette.text, frameOffset: 222 }],
              },
              {
                startFrame: 435,
                endFrame: 680,
                line1: [{ text: "SHINY RED FIRE TRUCKS", font: "monument", size: 78, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 435 }],
                line2: [{ text: "when someone calls 911.", font: "prestige", size: 58, italic: true, color: palette.text, frameOffset: 444 }],
              },
              {
                startFrame: 680,
                endFrame: 975,
                line1: [
                  { text: "EVERY WORKER CHIPS IN", font: "monument", size: 74, color: palette.gold, frameOffset: 680 },
                  { text: "no DIY highways.", font: "prestige", size: 62, italic: true, color: palette.text, frameOffset: 688 },
                ],
              },
              {
                startFrame: 975,
                endFrame: 1215,
                line1: [
                  { text: "JAR 2:", font: "monument", size: 78, color: palette.gold, frameOffset: 975 },
                  { text: "8¢ OUT OF EVERY DOLLAR.", font: "monument", size: 78, highlightBg: palette.gold, highlightText: "#FFFFFF", frameOffset: 982 },
                ],
              },
              {
                startFrame: 1215,
                endFrame: 1435,
                line1: [
                  { text: "NEIGHBORHOOD", font: "monument", size: 74, color: palette.text, frameOffset: 1215 },
                  { text: "Health & Grandpa Club.", font: "prestige", size: 66, italic: true, color: palette.blue, frameOffset: 1222 },
                ],
              },
              {
                startFrame: 1435,
                endFrame: 1760,
                line1: [
                  { text: "OLDER FOLKS +", font: "monument", size: 74, color: palette.blue, frameOffset: 1435 },
                  { text: "SENIOR DOCTORS.", font: "monument", size: 74, color: palette.emerald, frameOffset: 1442 },
                ],
              },
              {
                startFrame: 1760,
                endFrame: 2175,
                line1: [
                  { text: "8¢ NOW →", font: "monument", size: 78, color: palette.gold, frameOffset: 1760 },
                  { text: "future workers chip in for you.", font: "prestige", size: 60, italic: true, color: palette.blue, frameOffset: 1768 },
                ],
              },
              {
                startFrame: 2175,
                endFrame: 2610,
                line1: [
                  { text: "JOB GUESSED WRONG?", font: "monument", size: 76, color: palette.coral, frameOffset: 2175 },
                  { text: "Giant spring check.", font: "prestige", size: 62, italic: true, color: palette.gold, frameOffset: 2182 },
                ],
              },
              {
                startFrame: 2610,
                endFrame: 2950,
                line1: [
                  { text: "SPRING CHECK =", font: "authority", size: 58, color: palette.secondary, frameOffset: 2610 },
                  { text: "NOT A PRIZE.", font: "monument", size: 82, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 2618 },
                ],
              },
              {
                startFrame: 2950,
                endFrame: 3290,
                line1: [
                  { text: "YOUR OWN COLD PIZZA", font: "monument", size: 76, color: palette.blue, frameOffset: 2950 },
                  { text: "with no extra cheese.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 2958 },
                ],
              },
              {
                startFrame: 3290,
                endFrame: 3600,
                line1: [
                  { text: "BUCKET 1:", font: "monument", size: 78, color: palette.gold, frameOffset: 3290 },
                  { text: "Two shared jars fed first.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 3298 },
                ],
              },
            ]}
          />
        }
      />
    </ChoreoScene>
  );
};
