import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { GrowArrow, ProofStrikeout } from "../../kit/longform/essay";
import { HYBRID_THEMES, HybridCenteredStage, HybridEditorialStack } from "../../kit/longform/hybrid";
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
 * Scene 5 (6530..10854f | 0..4324f local | 108.83s..180.90s): Soft Mint Mist (`sage`)
 */
export const Scene05BossMatch: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = HYBRID_THEMES.sage;

  const soloLive = Math.round(
    interpolate(frame, [2890, 3260], [57600, 364692], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    })
  );
  const totalLive = Math.round(
    interpolate(frame, [3380, 3760], [364692, 729384], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    })
  );

  const jarFill =
    frame < 1085
      ? interpolate(frame, [880, 1055], [0.16, 0.48], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) })
      : interpolate(frame, [1085, 1265], [0.48, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });

  return (
    <ChoreoScene
      surface="sage"
      durationFrames={4324}
      spotlightColor={frame >= 1305 && frame < 1695 ? palette.coral : palette.emerald}
      spotlightOpacity={0.11}
      cameraMove="floatPan"
      fadeInFrames={22}
      fadeOutFrames={24}
    >
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 1120, height: 560 }}>
            <SmoothMorphSlot startFrame={0} endFrame={220} exitFrames={26}>
              <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
                <InteractivePizzaWheel peelProgress={1} peelColor={palette.coral} keepColor={palette.gold} size={390} />
                <ChoreoPill label="8 WARM SLICES" sublabel="STILL IN YOUR BOX" accentColor={palette.gold} bgColor={palette.cardBg} textColor={palette.text} startFrame={0} />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={200} endFrame={895} exitFrames={28}>
              <TranslucentGlassCase width={400} height={340} accentColor={palette.emerald} startFrame={205} isLightSurface={true}>
                <SmoothGlassJar label="BOSS MATCH JAR" fillLevel={0.22} fillColor={palette.gold} strokeColor={palette.text} startFrame={200} width={215} height={245} />
              </TranslucentGlassCase>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={870} endFrame={1315} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 38 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                  <GlideCutout src="assets/learn-money-long-part-1/s01_us_hundred_dollar_bill_banknotes_0_cutout.png" width={235} height={175} startFrame={875} slideFrom="left" />
                  <ChoreoPill label="YOU: $160/MO" accentColor={palette.blue} bgColor={palette.cardBg} textColor={palette.blue} startFrame={880} />
                </div>

                <SmoothGlassJar
                  label={frame >= 1085 ? "$320 / MONTH" : "$160 / MONTH"}
                  fillLevel={jarFill}
                  fillColor={frame >= 1085 ? palette.gold : palette.blue}
                  strokeColor={palette.text}
                  startFrame={870}
                  width={215}
                  height={255}
                />

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                    opacity: interpolate(frame, [1080, 1106], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }),
                  }}
                >
                  <GlideCutout src="assets/hsa-vault/s08_strapped_cash_bundle_0_cutout.png" width={235} height={175} startFrame={1080} slideFrom="right" />
                  <ChoreoPill label="BOSS: +$160 FREE" accentColor={palette.gold} bgColor={palette.cardBg} textColor={palette.gold} startFrame={1085} />
                </div>
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={1290} endFrame={1705} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
                <GlideCutout src="assets/learn-money-part-4/s08_pink_ceramic_piggy_bank_0_cutout.png" width={260} height={260} startFrame={1290} slideFrom="left" />
                <ProofStrikeout width={380} height={165} startFrame={1460} strokeFrames={22}>
                  <div
                    style={{
                      width: 380,
                      height: 165,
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
                    <span style={{ fontSize: 32, fontWeight: 800, color: palette.coral }}>SKIP FREE CASH?</span>
                    <span style={{ fontSize: 21, fontWeight: 700, color: palette.secondary }}>Millions of folks do</span>
                  </div>
                </ProofStrikeout>
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={1680} endFrame={2415} exitFrames={28}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
                <TranslucentGlassCase width={390} height={295} accentColor={palette.emerald} startFrame={1685} isLightSurface={true}>
                  <SmoothGlassJar label="$320 / MONTH" fillLevel={0.9} fillColor={palette.gold} strokeColor={palette.text} startFrame={1680} width={190} height={225} />
                </TranslucentGlassCase>
                <SmoothProgressGauge
                  title="Monthly Match Flow"
                  startValue={160}
                  endValue={frame >= 2030 ? 320 : 160}
                  maxValue={360}
                  startFrame={2030}
                  durationFrames={58}
                  barColor={palette.emerald}
                  trackBg={palette.cardBg}
                  textColor={palette.secondary}
                  width={580}
                />
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={2390} endFrame={2895} exitFrames={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 56 }}>
                <TranslucentGlassCase width={390} height={330} accentColor={palette.blue} startFrame={2395} isLightSurface={true}>
                  <GlideCutout src="assets/learn-money-long-part-1/s12_woven_wicker_picnic_basket_isola_0_cutout.png" width={310} height={270} startFrame={2390} slideFrom="bottom" />
                </TranslucentGlassCase>
                <div style={{ opacity: interpolate(frame, [2690, 2720], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }) }}>
                  <SmoothYearRoll
                    fromYear={2026}
                    toYear={2056}
                    startFrame={2715}
                    durationFrames={150}
                    accentColor={palette.emerald}
                    bgColor={palette.cardBg}
                    textColor={palette.secondary}
                    label="30 YEARS ROLLING"
                  />
                </div>
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={2870} endFrame={3865} exitFrames={28}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                <svg width={860} height={370} viewBox="0 0 860 370">
                  <line x1={80} y1={320} x2={780} y2={320} stroke={palette.secondary} strokeWidth={3} opacity={0.4} />
                  <line x1={80} y1={40} x2={80} y2={320} stroke={palette.secondary} strokeWidth={3} opacity={0.4} />
                  <GrowArrow x0={90} y0={310} x1={740} y1={185} color={palette.blue} strokeWidth={8} startFrame={2885} durationFrames={72} />
                  <circle cx={740} cy={185} r={14} fill={palette.blue} />
                  {frame >= 3375 && (
                    <>
                      <GrowArrow x0={90} y0={310} x1={740} y1={45} color={palette.emerald} strokeWidth={10} startFrame={3375} durationFrames={72} />
                      <circle cx={740} cy={45} r={20} fill={palette.emerald} />
                    </>
                  )}
                </svg>

                <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
                  <ChoreoPill
                    label={`YOUR HALF: $${soloLive.toLocaleString("en-US")}`}
                    accentColor={palette.blue}
                    bgColor={palette.cardBg}
                    textColor={palette.blue}
                    startFrame={2885}
                  />
                  <div style={{ opacity: interpolate(frame, [3370, 3398], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }) }}>
                    <ChoreoPill
                      label={`WITH BOSS MATCH: $${totalLive.toLocaleString("en-US")}`}
                      sublabel="+$364,692 FREE BONUS"
                      accentColor={palette.emerald}
                      bgColor={palette.cardBg}
                      textColor={palette.emerald}
                      startFrame={3375}
                    />
                  </div>
                </div>
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={3840} endFrame={4324} exitFrames={24}>
              <TranslucentGlassCase width={430} height={335} accentColor={palette.emerald} startFrame={3845} isLightSurface={true}>
                <SmoothGlassJar label="$729,384 PILE" fillLevel={0.92} fillColor={palette.emerald} strokeColor={palette.text} startFrame={3840} width={215} height={250} />
              </TranslucentGlassCase>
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
                endFrame: 210,
                line1: [
                  { text: "8 SLICES", font: "monument", size: 82, color: palette.gold, frameOffset: 0 },
                  { text: "still warm in the box.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 6 },
                ],
              },
              {
                startFrame: 210,
                endFrame: 880,
                line1: [
                  { text: "BUCKET 2:", font: "monument", size: 78, color: palette.emerald, frameOffset: 210 },
                  { text: "Boss's Desk Jar.", font: "prestige", size: 68, italic: true, color: palette.text, frameOffset: 218 },
                ],
              },
              {
                startFrame: 880,
                endFrame: 1305,
                line1: [
                  { text: "YOU: $160", font: "monument", size: 78, color: palette.blue, frameOffset: 880 },
                  { text: "+ BOSS: $160 FREE", font: "monument", size: 80, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 888 },
                ],
              },
              {
                startFrame: 1305,
                endFrame: 1695,
                line1: [
                  { text: "WOULD ANYONE", font: "monument", size: 76, color: palette.text, frameOffset: 1305 },
                  { text: "WALK PAST FREE CASH?", font: "monument", size: 78, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 1312 },
                ],
              },
              {
                startFrame: 1695,
                endFrame: 2405,
                line1: [
                  { text: "401(K) MATCH:", font: "monument", size: 80, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 1695 },
                  { text: "Instant double.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 1702 },
                ],
              },
              {
                startFrame: 2405,
                endFrame: 2885,
                line1: [
                  { text: "$320 / MONTH", font: "monument", size: 82, color: palette.gold, frameOffset: 2405 },
                  { text: "into 500 companies for 30 yrs.", font: "prestige", size: 58, italic: true, color: palette.text, frameOffset: 2412 },
                ],
              },
              {
                startFrame: 2885,
                endFrame: 3375,
                line1: [
                  { text: "YOUR HALF:", font: "authority", size: 58, color: palette.text, frameOffset: 2885 },
                  { text: "$360,000+", font: "monument", size: 86, highlightBg: palette.blue, highlightText: "#FFFFFF", frameOffset: 2892 },
                ],
              },
              {
                startFrame: 3375,
                endFrame: 3850,
                line1: [
                  { text: "BOSS MATCH DOUBLES IT →", font: "authority", size: 54, color: palette.text, frameOffset: 3375 },
                  { text: "$720,000+", font: "monument", size: 90, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 3382 },
                ],
              },
              {
                startFrame: 3850,
                endFrame: 4324,
                line1: [
                  { text: "BUCKET 2 RULE:", font: "monument", size: 78, color: palette.emerald, frameOffset: 3850 },
                  { text: "Never walk past free cash.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 3858 },
                ],
              },
            ]}
          />
        }
      />
    </ChoreoScene>
  );
};
