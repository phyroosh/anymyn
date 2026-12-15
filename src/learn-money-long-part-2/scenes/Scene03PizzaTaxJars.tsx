import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { GrowArrow } from "../../kit/longform/essay";
import { HYBRID_THEMES, HybridCenteredStage, HybridEditorialStack } from "../../kit/longform/hybrid";
import {
  ChoreoScene,
  GlideCutout,
  SmoothGlassJar,
  SmoothMorphSlot,
  TranslucentGlassCase,
} from "../../kit/longform/choreographer";
import { InteractivePizzaWheel } from "../../kit/longform/motion";

/**
 * Scene 3 (1779..2930f | 0..1151f local | 29.65s..48.83s): Warm Alabaster (`cream`)
 */
export const Scene03PizzaTaxJars: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = HYBRID_THEMES.cream;

  const peelProgress = interpolate(frame, [265, 385], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const pizzaShiftX = interpolate(frame, [475, 555], [0, -185], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const sliceGlide = interpolate(frame, [500, 650], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const jarFill = interpolate(frame, [535, 760], [0.16, 0.74], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <ChoreoScene
      surface="cream"
      durationFrames={1151}
      spotlightColor={frame >= 260 ? palette.coral : palette.gold}
      spotlightOpacity={0.11}
      cameraMove="driftOut"
      fadeInFrames={22}
      fadeOutFrames={24}
    >
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 1200, height: 560 }}>
            <SmoothMorphSlot startFrame={0} endFrame={925} exitFrames={30}>
              <div style={{ position: "relative", width: 1140, height: 540, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ transform: `translate3d(${pizzaShiftX}px, 0, 0)` }}>
                  <TranslucentGlassCase
                    width={480}
                    height={460}
                    accentColor={frame >= 265 ? palette.coral : palette.gold}
                    startFrame={0}
                    dissolveStartFrame={475}
                    dissolveDuration={36}
                    isLightSurface={true}
                  >
                    <InteractivePizzaWheel
                      peelProgress={peelProgress}
                      peelColor={palette.coral}
                      keepColor={palette.gold}
                      size={395}
                    />
                  </TranslucentGlassCase>
                </div>

                {frame >= 490 && frame < 760 && (
                  <div
                    style={{
                      position: "absolute",
                      left: 500 + sliceGlide * 165,
                      top: 175 - Math.sin(sliceGlide * Math.PI) * 50,
                      opacity: 1 - sliceGlide * 0.9,
                      transform: `scale(${0.95 - sliceGlide * 0.35})`,
                    }}
                  >
                    <GlideCutout
                      src="assets/learn-money-long-part-2/pizza_slice_cutout.png"
                      width={185}
                      height={130}
                      startFrame={490}
                      slideFrom="left"
                    />
                  </div>
                )}

                {frame >= 485 && (
                  <>
                    <svg width={1140} height={540} viewBox="0 0 1140 540" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                      <GrowArrow x0={560} y0={270} x1={670} y1={270} color={palette.coral} strokeWidth={6} startFrame={495} durationFrames={38} />
                    </svg>
                    <div style={{ position: "absolute", right: 35, display: "flex", alignItems: "center", gap: 32 }}>
                      <SmoothGlassJar
                        label="JAR 1 · TOWN"
                        fillLevel={jarFill}
                        fillColor={palette.coral}
                        strokeColor={palette.text}
                        startFrame={490}
                        width={190}
                        height={235}
                      />
                      <SmoothGlassJar
                        label="JAR 2 · HEALTH"
                        fillLevel={jarFill}
                        fillColor={palette.blue}
                        strokeColor={palette.text}
                        startFrame={535}
                        width={190}
                        height={235}
                      />
                    </div>
                  </>
                )}
              </div>
            </SmoothMorphSlot>

            <SmoothMorphSlot startFrame={900} endFrame={1151} exitFrames={20}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 80 }}>
                <SmoothGlassJar
                  label="1 · TOWN & COUNTRY"
                  amountLabel="Roads & Fire Trucks"
                  fillLevel={0.76}
                  fillColor={palette.coral}
                  strokeColor={palette.text}
                  textColor={palette.secondary}
                  startFrame={900}
                  width={225}
                  height={265}
                />
                <SmoothGlassJar
                  label="2 · HEALTH & GRANDPA"
                  amountLabel="8¢ Out of $1"
                  fillLevel={0.72}
                  fillColor={palette.blue}
                  strokeColor={palette.text}
                  textColor={palette.secondary}
                  startFrame={920}
                  width={225}
                  height={265}
                />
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
                endFrame: 255,
                line1: [
                  { text: "YOUR $1,000", font: "monument", size: 80, color: palette.gold, frameOffset: 0 },
                  { text: "PIZZA BOX.", font: "monument", size: 86, highlightBg: palette.gold, highlightText: "#FFFFFF", frameOffset: 6 },
                ],
              },
              {
                startFrame: 255,
                endFrame: 485,
                line1: [
                  { text: "2 SLICES VANISH", font: "monument", size: 84, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 255 },
                  { text: "before it hits your table.", font: "prestige", size: 58, italic: true, color: palette.text, frameOffset: 262 },
                ],
              },
              {
                startFrame: 485,
                endFrame: 715,
                line1: [
                  { text: "2 SHARED JARS", font: "monument", size: 84, color: palette.coral, frameOffset: 485 },
                  { text: "fed automatically.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 492 },
                ],
              },
              {
                startFrame: 715,
                endFrame: 925,
                line1: [
                  { text: "PAYCHECK", font: "monument", size: 82, color: palette.text, frameOffset: 715 },
                  { text: "TAXES.", font: "monument", size: 90, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 722 },
                ],
              },
              {
                startFrame: 925,
                endFrame: 1151,
                line1: [
                  { text: "PEEK INSIDE", font: "monument", size: 82, color: palette.blue, frameOffset: 925 },
                  { text: "so nothing feels sneaky.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 932 },
                ],
              },
            ]}
          />
        }
      />
    </ChoreoScene>
  );
};
