import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ArcSweep, GhostedLayer, GrowArrow } from "../../kit/longform/essay";
import {
  HYBRID_EASING,
  HYBRID_THEMES,
  HybridCenteredStage,
  HybridCutout,
  HybridEditorialStack,
  HybridSceneContainer,
} from "../../kit/longform/hybrid";

/**
 * Scene 1 (0..2658f | 0.00s..44.30s): Void — Glass Box -> Grocery Cart -> Rising Prices -> Melting Ice Cube
 * Strict center-first choreography, one prop per beat, synced to Whisper.
 */
export const Scene01GlassBox: React.FC = () => {
  const frame = useCurrentFrame(); // 0..2658
  const palette = HYBRID_THEMES.void;

  // Sub-phases synced strictly to Whisper:
  // 0..1020: Glass Box ($100 inside crystal cube, 25 yr sweep, opens at f622 -> feels lighter)
  // 1020..1600: Full Cart -> Half Cart (f1042..f1620)
  // 1600..2230: Pizza + Rising Price Ticks (Pizza, Shoes, Rent -> Inflation)
  // 2230..2658: Melting Ice Cube ("Rule 1: money sitting still is moving backward")
  const inBox = frame < 1020;
  const inCart = frame >= 1020 && frame < 1600;
  const inPrices = frame >= 1600 && frame < 2230;
  const inIce = frame >= 2230;

  const boxBroken = frame >= 622;
  const iceMeltScale = interpolate(frame, [2246, 2600], [1.0, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: HYBRID_EASING.smoothRotate,
  });

  const pill = (showAt: number, fadeLen = 18) =>
    interpolate(frame, [showAt, showAt + fadeLen], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <HybridSceneContainer surface="void" durationFrames={2658} fadeInFrames={0} fadeOutFrames={14}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 760, height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {inBox && (
              <>
                <svg width={760} height={560} viewBox="0 0 760 560" style={{ position: "absolute", inset: 0 }}>
                  <GhostedLayer opacity={boxBroken ? 0.16 : 0.78}>
                    <rect
                      x={170}
                      y={105}
                      width={420}
                      height={330}
                      rx={20}
                      fill="rgba(89, 192, 223, 0.05)"
                      stroke={palette.blue}
                      strokeWidth={4}
                      strokeDasharray={boxBroken ? "14 10" : undefined}
                    />
                  </GhostedLayer>
                  {frame >= 400 && (
                    <ArcSweep
                      cx={380}
                      cy={270}
                      radius={235}
                      startDeg={-90}
                      endDeg={270}
                      color={palette.gold}
                      strokeWidth={5}
                      startFrame={400}
                      durationFrames={150}
                      showVector={false}
                    />
                  )}
                </svg>
                <div style={{ opacity: boxBroken ? 0.78 : 1.0 }}>
                  <HybridCutout
                    src="assets/learn-money-long-part-1/s01_us_hundred_dollar_bill_banknotes_0_cutout.png"
                    width={390}
                    height={250}
                    startFrame={0}
                    durationFrames={16}
                    slideFrom="none"
                  />
                </div>
                {frame >= 416 && frame < 622 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 26,
                      backgroundColor: palette.gold,
                      color: "#090C18",
                      fontSize: 30,
                      fontWeight: 800,
                      padding: "8px 24px",
                      borderRadius: 12,
                      fontVariantNumeric: "tabular-nums",
                      opacity: pill(416),
                    }}
                  >
                    WAIT 25 YEARS
                  </div>
                )}
                {frame >= 838 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 26,
                      backgroundColor: palette.coral,
                      color: "#FFFFFF",
                      fontSize: 30,
                      fontWeight: 800,
                      padding: "8px 24px",
                      borderRadius: 12,
                      opacity: pill(838),
                    }}
                  >
                    STILL $100 — WAY LIGHTER
                  </div>
                )}
              </>
            )}

            {inCart && (
              <>
                <svg width={760} height={560} viewBox="0 0 760 560" style={{ position: "absolute", inset: 0 }}>
                  <GhostedLayer opacity={0.22}>
                    <circle cx={380} cy={280} r={242} fill="none" stroke={palette.text} strokeWidth={4} strokeDasharray="8 8" />
                  </GhostedLayer>
                  <ArcSweep
                    cx={380}
                    cy={280}
                    radius={242}
                    startDeg={-90}
                    endDeg={frame >= 1254 ? 90 : 270}
                    color={frame >= 1254 ? palette.coral : palette.blue}
                    strokeWidth={9}
                    startFrame={1028}
                    durationFrames={36}
                    showVector={false}
                  />
                </svg>
                <div
                  style={{
                    transform: `scale(${frame >= 1254 ? 0.84 : 1.0})`,
                    opacity: frame >= 1254 ? 0.82 : 1.0,
                  }}
                >
                  <HybridCutout
                    src="assets/learn-money-long-part-1/s02_shopping_cart_groceries_food_iso_0_cutout.png"
                    width={360}
                    height={340}
                    startFrame={1020}
                    durationFrames={20}
                    slideFrom="bottom"
                  />
                </div>
                {frame >= 1254 && (
                  <div
                    style={{
                      position: "absolute",
                      right: 12,
                      top: 42,
                      backgroundColor: palette.coral,
                      color: "#FFFFFF",
                      fontSize: 30,
                      fontWeight: 800,
                      padding: "10px 22px",
                      borderRadius: 12,
                      opacity: pill(1254),
                    }}
                  >
                    ½ CART GONE
                  </div>
                )}
              </>
            )}

            {inPrices && (
              <>
                <svg width={760} height={560} viewBox="0 0 760 560" style={{ position: "absolute", inset: 0 }}>
                  {frame >= 1832 && (
                    <GrowArrow x0={145} y0={400} x1={145} y1={130} color={palette.coral} strokeWidth={6} startFrame={1832} durationFrames={26} />
                  )}
                  {frame >= 1910 && (
                    <GrowArrow x0={615} y0={400} x1={615} y1={130} color={palette.gold} strokeWidth={6} startFrame={1910} durationFrames={26} />
                  )}
                </svg>
                <HybridCutout
                  src="assets/learn-money-part-1/s01_whole_hot_cheesy_pepperoni_pizza_1_cutout.png"
                  width={360}
                  height={360}
                  startFrame={1605}
                  durationFrames={22}
                  slideFrom="bottom"
                />
                {frame >= 1835 && (
                  <div
                    style={{
                      position: "absolute",
                      left: 10,
                      top: 66,
                      backgroundColor: palette.cardBg,
                      border: `2px solid ${palette.coral}`,
                      color: palette.text,
                      fontSize: 26,
                      fontWeight: 700,
                      padding: "10px 18px",
                      borderRadius: 12,
                      opacity: pill(1835),
                    }}
                  >
                    PIZZA ↗
                  </div>
                )}
                {frame >= 1915 && (
                  <div
                    style={{
                      position: "absolute",
                      right: 10,
                      top: 66,
                      backgroundColor: palette.cardBg,
                      border: `2px solid ${palette.gold}`,
                      color: palette.text,
                      fontSize: 26,
                      fontWeight: 700,
                      padding: "10px 18px",
                      borderRadius: 12,
                      opacity: pill(1915),
                    }}
                  >
                    RENT &amp; SHOES ↗
                  </div>
                )}
                {frame >= 2115 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 12,
                      backgroundColor: palette.coral,
                      color: "#FFFFFF",
                      fontSize: 30,
                      fontWeight: 800,
                      padding: "8px 24px",
                      borderRadius: 12,
                      opacity: pill(2115),
                    }}
                  >
                    INFLATION
                  </div>
                )}
              </>
            )}

            {inIce && (
              <>
                <svg width={760} height={560} viewBox="0 0 760 560" style={{ position: "absolute", inset: 0 }}>
                  <ArcSweep
                    cx={380}
                    cy={275}
                    radius={230}
                    startDeg={-90}
                    endDeg={270}
                    color={palette.coral}
                    strokeWidth={8}
                    startFrame={2240}
                    durationFrames={60}
                    showVector={false}
                  />
                </svg>
                <div style={{ transform: `scale(${iceMeltScale})` }}>
                  <HybridCutout
                    src="assets/learn-money-long-part-1/ice_cube_cutout.png"
                    width={370}
                    height={310}
                    startFrame={2232}
                    durationFrames={20}
                    slideFrom="bottom"
                  />
                </div>
                {frame >= 2424 && (
                  <div
                    style={{
                      position: "absolute",
                      top: 14,
                      backgroundColor: palette.gold,
                      color: "#090C18",
                      fontSize: 30,
                      fontWeight: 800,
                      padding: "8px 24px",
                      borderRadius: 12,
                      opacity: pill(2424),
                    }}
                  >
                    RULE 1
                  </div>
                )}
              </>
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
                endFrame: 610,
                line1: [
                  { text: "LOCK", font: "monument", size: 80, color: palette.gold, frameOffset: 0 },
                  { text: "$100", font: "monument", size: 88, color: palette.text, frameOffset: 55 },
                  { text: "in a glass box.", font: "prestige", size: 68, italic: true, color: palette.blue, frameOffset: 105 },
                ],
              },
              {
                startFrame: 610,
                endFrame: 1020,
                line1: [
                  { text: "25 years later—", font: "authority", size: 60, color: palette.secondary, frameOffset: 615 },
                  { text: "WAY LIGHTER.", font: "monument", size: 78, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 840 },
                ],
              },
              {
                startFrame: 1020,
                endFrame: 1600,
                line1: [
                  { text: "DAY 1:", font: "monument", size: 72, color: palette.blue, frameOffset: 1030 },
                  { text: "FULL CART.", font: "monument", size: 72, color: palette.text, frameOffset: 1090 },
                  { text: "NOW: HALF.", font: "monument", size: 72, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 1255 },
                ],
              },
              {
                startFrame: 1600,
                endFrame: 2230,
                line1: [
                  { text: "Price tags nudge up—", font: "authority", size: 60, color: palette.text, frameOffset: 1835 },
                  { text: "INFLATION.", font: "monument", size: 78, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 2118 },
                ],
              },
              {
                startFrame: 2230,
                endFrame: 2658,
                line1: [
                  { text: "Sitting cash melts.", font: "prestige", size: 70, italic: true, color: palette.blue, frameOffset: 2245 },
                  { text: "MOVING BACKWARD.", font: "monument", size: 76, color: palette.gold, frameOffset: 2430 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
