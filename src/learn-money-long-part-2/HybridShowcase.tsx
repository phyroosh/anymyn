import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ArcSweep, GhostedLayer, GrowArrow } from "../kit/longform/essay";
import {
  HYBRID_EASING,
  HYBRID_THEMES,
  HybridCenteredStage,
  HybridCutout,
  HybridEditorialStack,
  HybridMaskedCard,
  HybridSceneContainer,
} from "../kit/longform/hybrid";

export const HYBRID_SHOWCASE_CONFIG = {
  width: 1920,
  height: 1080,
  fps: 60,
  totalFrames: 3600, // Exact 1-minute (60.00s) Minimalist Centered Hybrid Showcase
  audioSrc: "audio/learn-money-long-part-2/hybrid_showcase_60s.mp3",
} as const;

/**
 * Scene 1 (f0..f885 | 0.00s..14.75s): Void Studio — Centered Paycheck -> -$220 Slice -> $780 Kept
 */
const HybridScene01Paycheck: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = HYBRID_THEMES.void;

  // Sequential stages:
  // 0..375: Envelope centered
  // 375..690: Coral 22% ArcSweep slices off -$220 (badge enters after arc at f455)
  // 690..885: Clean $100 Cash Stack + Blue 78% ring ("ONLY $780 arrived.")
  const showCashOnly = frame >= 690;

  return (
    <HybridSceneContainer
      surface="void"
      durationFrames={885}
      fadeInFrames={0}
      fadeOutFrames={14}
    >
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 620, height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={620} height={560} viewBox="0 0 620 560" style={{ position: "absolute", inset: 0 }}>
              <GhostedLayer opacity={0.26}>
                <circle
                  cx={310}
                  cy={280}
                  r={246}
                  fill="none"
                  stroke={palette.text}
                  strokeWidth={3.5}
                  strokeDasharray="8 8"
                />
              </GhostedLayer>

              {/* 78% Blue Arc appears cleanly when $780 lands or frames the paycheck */}
              <ArcSweep
                cx={310}
                cy={280}
                radius={246}
                startDeg={-11}
                endDeg={270}
                color={palette.blue}
                strokeWidth={8}
                startFrame={14}
                durationFrames={46}
                showVector={false}
              />

              {/* Coral -$220 Slice Arc appears on "Wait, where did over 200 bucks go?" */}
              {frame >= 375 && (
                <ArcSweep
                  cx={310}
                  cy={280}
                  radius={246}
                  startDeg={-90}
                  endDeg={-11}
                  color={palette.coral}
                  strokeWidth={10}
                  startFrame={375}
                  durationFrames={44}
                  showVector={false}
                />
              )}
            </svg>

            {!showCashOnly ? (
              <HybridCutout
                src="assets/learn-money-long-part-2/paycheck_envelope_cutout.png"
                width={380}
                height={340}
                startFrame={0}
                slideFrom="bottom"
              />
            ) : (
              <HybridCutout
                src="assets/learn-money-long-part-1/s01_us_hundred_dollar_bill_banknotes_0_cutout.png"
                width={390}
                height={320}
                startFrame={690}
                durationFrames={22}
                slideFrom="bottom"
              />
            )}

            {/* -$220 pill appears sequentially AFTER Coral arc sweeps */}
            {frame >= 445 && frame < 690 && (
              <div
                style={{
                  position: "absolute",
                  right: -20,
                  top: 32,
                  backgroundColor: palette.coral,
                  color: "#FFFFFF",
                  fontSize: 34,
                  fontWeight: 800,
                  padding: "10px 22px",
                  borderRadius: 14,
                  fontVariantNumeric: "tabular-nums",
                  opacity: interpolate(frame, [445, 468], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                -$220 GONE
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
                endFrame: 225,
                line1: [
                  { text: "A CRISP", font: "monument", size: 80, color: palette.gold, frameOffset: 0 },
                  { text: "$1,000", font: "monument", size: 88, color: palette.text, frameOffset: 75 },
                  { text: "paycheck.", font: "prestige", size: 70, italic: true, color: palette.text, frameOffset: 105 },
                ],
              },
              {
                startFrame: 225,
                endFrame: 375,
                line1: [
                  { text: "Rip it open,", font: "authority", size: 62, color: palette.text, frameOffset: 230 },
                  {
                    text: "READY TO CELEBRATE.",
                    font: "monument",
                    size: 74,
                    highlightBg: palette.gold,
                    highlightText: "#090C18",
                    frameOffset: 285,
                  },
                ],
              },
              {
                startFrame: 375,
                endFrame: 565,
                line1: [
                  { text: "WAIT—", font: "monument", size: 84, color: palette.coral, frameOffset: 380 },
                  { text: "where did", font: "authority", size: 58, color: palette.text, frameOffset: 420 },
                  {
                    text: "$200+ GO?",
                    font: "monument",
                    size: 80,
                    highlightBg: palette.coral,
                    highlightText: "#FFFFFF",
                    frameOffset: 452,
                  },
                ],
              },
              {
                startFrame: 565,
                endFrame: 885,
                line1: [
                  { text: "ONLY", font: "monument", size: 78, color: palette.text, frameOffset: 695 },
                  {
                    text: "$780",
                    font: "monument",
                    size: 90,
                    highlightBg: palette.blue,
                    highlightText: "#090C18",
                    frameOffset: 712,
                  },
                  { text: "hit your bank.", font: "prestige", size: 66, italic: true, color: palette.blue, frameOffset: 745 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};

/**
 * Scene 2 (f885..f1779 | 14.75s..29.65s): Wealth Emerald — Sequential Boss Jar -> Shrink -> 4 Jars 1-by-1
 */
const HybridScene02BossAndFourJars: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..894
  const palette = HYBRID_THEMES.emerald;

  // Phase A (0..340): Boss's desk free bonus cash (jar enters first, then cash -> GrowArrow -> jar)
  // Phase B (340..660): Paycheck envelope shrinks gently inside Coral ring ("WHY DOES IT SHRINK?")
  // Phase C (660..894): 4 real Glass Jars appear ONE BY ONE across center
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
    <HybridSceneContainer
      surface="emerald"
      durationFrames={894}
      fadeInFrames={14}
      fadeOutFrames={14}
    >
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <>
            {isPhaseA && (
              <div style={{ position: "relative", width: 880, height: 520, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* Step 1: Glass Jar enters first at right-center */}
                <div style={{ position: "absolute", right: 130, top: 80 }}>
                  <HybridCutout
                    src="assets/learn-money-long-part-1/s05_glass_jar_us_dollar_coins_saving_0_cutout.png"
                    width={290}
                    height={350}
                    startFrame={0}
                    slideFrom="bottom"
                  />
                </div>

                {/* Step 2 (f110): Free bonus cash bundle appears at left-center */}
                {frame >= 110 && (
                  <div style={{ position: "absolute", left: 110, top: 145 }}>
                    <HybridCutout
                      src="assets/learn-money-long-part-1/s01_us_hundred_dollar_bill_banknotes_0_cutout.png"
                      width={300}
                      height={240}
                      startFrame={110}
                      durationFrames={24}
                      slideFrom="left"
                    />
                  </div>
                )}

                {/* Step 3 (f165): Clean Gold GrowArrow draws from Cash -> Jar */}
                {frame >= 165 && (
                  <svg width={880} height={520} viewBox="0 0 880 520" style={{ position: "absolute", inset: 0 }}>
                    <GrowArrow
                      x0={405}
                      y0={255}
                      x1={515}
                      y1={255}
                      color={palette.gold}
                      strokeWidth={7}
                      startFrame={165}
                      durationFrames={34}
                    />
                  </svg>
                )}
              </div>
            )}

            {isPhaseB && (
              <div style={{ position: "relative", width: 560, height: 540, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width={560} height={540} viewBox="0 0 560 540" style={{ position: "absolute", inset: 0 }}>
                  <ArcSweep
                    cx={280}
                    cy={270}
                    radius={235}
                    startDeg={-90}
                    endDeg={270}
                    color={palette.coral}
                    strokeWidth={7}
                    startFrame={345}
                    durationFrames={56}
                    showVector={false}
                  />
                </svg>
                <div style={{ transform: `scale(${shrinkScale.toFixed(3)})` }}>
                  <HybridCutout
                    src="assets/learn-money-long-part-2/paycheck_envelope_cutout.png"
                    width={380}
                    height={340}
                    startFrame={340}
                    slideFrom="none"
                  />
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
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 18,
                        opacity: op,
                        transform: `translateY(${dy.toFixed(1)}px)`,
                      }}
                    >
                      <HybridCutout
                        src="assets/learn-money-part-4/s04_glass_jar_dollar_coins_0_cutout.png"
                        width={210}
                        height={250}
                        startFrame={enterAt}
                        slideFrom="none"
                      />
                      <div
                        style={{
                          fontSize: 30,
                          fontWeight: 800,
                          color: jar.color,
                          letterSpacing: "0.02em",
                        }}
                      >
                        {jar.label}
                      </div>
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

/**
 * Scene 3 (f1779..f2930 | 29.65s..48.83s): Crisp Light Studio — PIZZA DEAD CENTER + Sequential Peel -> 2 Jars
 */
const HybridScene03PizzaCentered: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..1151
  const palette = HYBRID_THEMES.studio;

  // Step 1 (0..260): Real Pepperoni Pizza DEAD CENTER alone ("YOUR $1,000 PIZZA BOX")
  // Step 2 (260..500): 10 radial spokes draw + 2 slices (72 deg Coral wedge) peel cleanly ("2 SLICES VANISH")
  // Step 3 (500..1151): 2 real Coin Jars fade in ONE BY ONE beside the peeled wedge + clean GrowArrows ("2 SHARED JARS FED FIRST")
  const slicePeel = interpolate(frame, [265, 375], [0, 58], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: HYBRID_EASING.smoothRotate,
  });

  const spokesOpacity = interpolate(frame, [210, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Slightly shift pizza center left only AFTER the 2 jars arrive at f500 so all 3 stay centered together
  const groupShiftX = interpolate(frame, [500, 560], [0, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: HYBRID_EASING.smoothRotate,
  });

  return (
    <HybridSceneContainer
      surface="studio"
      durationFrames={1151}
      fadeInFrames={14}
      fadeOutFrames={14}
    >
      <HybridCenteredStage
        visualHeight={580}
        visual={
          <div style={{ position: "relative", width: 1200, height: 580, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {/* Centered Pizza + Radial Overlay */}
            <div
              style={{
                position: "relative",
                width: 560,
                height: 560,
                transform: `translateX(${groupShiftX.toFixed(1)}px)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <HybridCutout
                src="assets/learn-money-part-1/s08_whole_hot_cheesy_pepperoni_pizza_0_cutout.png"
                width={490}
                height={490}
                startFrame={0}
                slideFrom="bottom"
              />

              <svg
                width={560}
                height={560}
                viewBox="0 0 560 560"
                style={{ position: "absolute", inset: 0, overflow: "visible" }}
              >
                {/* 10 radial slice ticks */}
                <g opacity={spokesOpacity}>
                  {Array.from({ length: 10 }).map((_, idx) => {
                    const deg = -90 + idx * 36;
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <line
                        key={idx}
                        x1={280}
                        y1={280}
                        x2={280 + 252 * Math.cos(rad)}
                        y2={280 + 252 * Math.sin(rad)}
                        stroke="rgba(18, 22, 34, 0.32)"
                        strokeWidth={2.5}
                        strokeDasharray="6 6"
                      />
                    );
                  })}
                </g>

                {/* 8 Warm Slices Blue Arc */}
                <ArcSweep
                  cx={280}
                  cy={280}
                  radius={262}
                  startDeg={-18}
                  endDeg={270}
                  color={palette.blue}
                  strokeWidth={9}
                  startFrame={220}
                  durationFrames={44}
                  showVector={false}
                />

                {/* 2 Vanished Slices Coral Peel */}
                {frame >= 260 && (
                  <g
                    transform={`translate(${(slicePeel * 0.85).toFixed(1)}, ${(-slicePeel * 0.72).toFixed(1)})`}
                  >
                    <ArcSweep
                      cx={280}
                      cy={280}
                      radius={262}
                      startDeg={-90}
                      endDeg={-18}
                      color={palette.coral}
                      strokeWidth={11}
                      startFrame={260}
                      durationFrames={44}
                      showVector={true}
                    />
                  </g>
                )}
              </svg>
            </div>

            {/* Two Shared Jars appear ONE BY ONE at f510 and f580 + clean flow arrow */}
            {frame >= 510 && (
              <svg width={1200} height={580} viewBox="0 0 1200 580" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                <GrowArrow
                  x0={710}
                  y0={210}
                  x1={805}
                  y1={210}
                  color={palette.coral}
                  strokeWidth={6}
                  startFrame={520}
                  durationFrames={28}
                />
              </svg>
            )}

            {frame >= 510 && (
              <div style={{ position: "absolute", right: 205, top: 155 }}>
                <HybridCutout
                  src="assets/learn-money-part-4/s04_glass_jar_dollar_coins_0_cutout.png"
                  width={180}
                  height={215}
                  startFrame={510}
                  durationFrames={24}
                  slideFrom="right"
                />
              </div>
            )}

            {frame >= 585 && (
              <div style={{ position: "absolute", right: 20, top: 155 }}>
                <HybridCutout
                  src="assets/learn-money-part-4/s04_glass_jar_dollar_coins_0_cutout.png"
                  width={180}
                  height={215}
                  startFrame={585}
                  durationFrames={24}
                  slideFrom="right"
                />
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
                endFrame: 255,
                line1: [
                  { text: "YOUR $1,000", font: "monument", size: 80, color: palette.gold, frameOffset: 55 },
                  {
                    text: "PIZZA BOX",
                    font: "monument",
                    size: 86,
                    highlightBg: palette.gold,
                    highlightText: "#FFFFFF",
                    frameOffset: 100,
                  },
                ],
              },
              {
                startFrame: 255,
                endFrame: 505,
                line1: [
                  {
                    text: "2 SLICES VANISH",
                    font: "monument",
                    size: 84,
                    highlightBg: palette.coral,
                    highlightText: "#FFFFFF",
                    frameOffset: 265,
                  },
                  { text: "before it hits your table.", font: "prestige", size: 58, italic: true, color: palette.text, frameOffset: 310 },
                ],
              },
              {
                startFrame: 505,
                endFrame: 855,
                line1: [
                  { text: "2 SHARED JARS", font: "monument", size: 84, color: palette.coral, frameOffset: 560 },
                  { text: "fed first.", font: "prestige", size: 66, italic: true, color: palette.text, frameOffset: 625 },
                ],
              },
              {
                startFrame: 855,
                endFrame: 1151,
                line1: [
                  { text: "PAYCHECK", font: "monument", size: 82, color: palette.text, frameOffset: 860 },
                  {
                    text: "TAXES",
                    font: "monument",
                    size: 90,
                    highlightBg: palette.coral,
                    highlightText: "#FFFFFF",
                    frameOffset: 888,
                  },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};

/**
 * Scene 4 (f2930..f3600 | 48.83s..60.00s): Void Studio — Centered Jar 1 -> Roads -> Fire Truck
 */
const HybridScene04TownAndFireTruck: React.FC = () => {
  const frame = useCurrentFrame(); // local 0..670
  const palette = HYBRID_THEMES.void;

  // Strictly sequential 1-object-at-a-time centered beats:
  // 0..215: Jar 1 centered
  // 215..440: Paved Highway Card centered
  // 440..670: Shiny Red Fire Truck cutout centered inside Coral ArcSweep
  const showJar = frame < 215;
  const showHighway = frame >= 215 && frame < 440;
  const showFireTruck = frame >= 440;

  return (
    <HybridSceneContainer
      surface="void"
      durationFrames={670}
      fadeInFrames={14}
      fadeOutFrames={24}
    >
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <>
            {showJar && (
              <HybridCutout
                src="assets/learn-money-long-part-1/s05_glass_jar_us_dollar_coins_saving_0_cutout.png"
                width={380}
                height={450}
                startFrame={0}
                slideFrom="bottom"
              />
            )}

            {showHighway && (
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

            {showFireTruck && (
              <div style={{ position: "relative", width: 840, height: 540, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width={840} height={540} viewBox="0 0 840 540" style={{ position: "absolute", inset: 0 }}>
                  <GhostedLayer opacity={0.28}>
                    <circle
                      cx={420}
                      cy={270}
                      r={245}
                      fill="none"
                      stroke={palette.coral}
                      strokeWidth={3.5}
                      strokeDasharray="8 8"
                    />
                  </GhostedLayer>
                  <ArcSweep
                    cx={420}
                    cy={270}
                    radius={245}
                    startDeg={-90}
                    endDeg={90}
                    color={palette.coral}
                    strokeWidth={8}
                    startFrame={445}
                    durationFrames={44}
                    showVector={false}
                  />
                </svg>

                <HybridCutout
                  src="assets/learn-money-long-part-2/fire_truck_cutout.png"
                  width={740}
                  height={440}
                  startFrame={440}
                  durationFrames={24}
                  slideFrom="right"
                />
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
                endFrame: 215,
                line1: [
                  { text: "JAR 1 ·", font: "monument", size: 78, color: palette.coral, frameOffset: 0 },
                  { text: "Town & Country", font: "prestige", size: 68, italic: true, color: palette.text, frameOffset: 90 },
                ],
              },
              {
                startFrame: 215,
                endFrame: 440,
                line1: [
                  { text: "PAVED ROADS,", font: "monument", size: 78, color: palette.blue, frameOffset: 220 },
                ],
                line2: [
                  { text: "schools, bridges & parks.", font: "prestige", size: 60, italic: true, color: palette.text, frameOffset: 280 },
                ],
              },
              {
                startFrame: 440,
                endFrame: 670,
                line1: [
                  {
                    text: "SHINY RED FIRE TRUCKS",
                    font: "monument",
                    size: 78,
                    highlightBg: palette.coral,
                    highlightText: "#FFFFFF",
                    frameOffset: 448,
                  },
                ],
                line2: [
                  { text: "when someone calls 911.", font: "prestige", size: 58, italic: true, color: palette.text, frameOffset: 540 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};

export const LearnMoneyLongPart2HybridShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: HYBRID_THEMES.void.bg }}>
      <Audio src={staticFile(HYBRID_SHOWCASE_CONFIG.audioSrc)} volume={1} />

      <Sequence durationInFrames={885} name="Hybrid_01_Paycheck_Mystery">
        <HybridScene01Paycheck />
      </Sequence>

      <Sequence from={885} durationInFrames={894} name="Hybrid_02_Boss_And_Jars">
        <HybridScene02BossAndFourJars />
      </Sequence>

      <Sequence from={1779} durationInFrames={1151} name="Hybrid_03_Pizza_Taxes">
        <HybridScene03PizzaCentered />
      </Sequence>

      <Sequence from={2930} durationInFrames={670} name="Hybrid_04_Roads_And_FireTruck">
        <HybridScene04TownAndFireTruck />
      </Sequence>
    </AbsoluteFill>
  );
};
