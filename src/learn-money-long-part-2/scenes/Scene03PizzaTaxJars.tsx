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
 * Scene 3 (1779..2930 | 0..1151f local, 29.65s..48.83s): Studio Light — Pizza Dead Center -> 2 Slices Peel -> 2 Shared Jars
 */
export const Scene03PizzaTaxJars: React.FC = () => {
  const frame = useCurrentFrame(); // 0..1151
  const palette = HYBRID_THEMES.studio;

  const slicePeel = interpolate(frame, [265, 375], [0, 58], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: HYBRID_EASING.smoothRotate,
  });

  const spokesOpacity = interpolate(frame, [210, 250], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const groupShiftX = interpolate(frame, [500, 560], [0, -140], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: HYBRID_EASING.smoothRotate,
  });

  return (
    <HybridSceneContainer surface="studio" durationFrames={1151} fadeInFrames={14} fadeOutFrames={14}>
      <HybridCenteredStage
        visualHeight={580}
        visual={
          <div style={{ position: "relative", width: 1200, height: 580, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "relative", width: 560, height: 560, transform: `translateX(${groupShiftX.toFixed(1)}px)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <HybridCutout src="assets/learn-money-part-1/s08_whole_hot_cheesy_pepperoni_pizza_0_cutout.png" width={490} height={490} startFrame={0} slideFrom="bottom" />
              <svg width={560} height={560} viewBox="0 0 560 560" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
                <g opacity={spokesOpacity}>
                  {Array.from({ length: 10 }).map((_, idx) => {
                    const deg = -90 + idx * 36;
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <line key={idx} x1={280} y1={280} x2={280 + 252 * Math.cos(rad)} y2={280 + 252 * Math.sin(rad)} stroke="rgba(18, 22, 34, 0.32)" strokeWidth={2.5} strokeDasharray="6 6" />
                    );
                  })}
                </g>
                <ArcSweep cx={280} cy={280} radius={262} startDeg={-18} endDeg={270} color={palette.blue} strokeWidth={9} startFrame={220} durationFrames={44} showVector={false} />
                {frame >= 260 && (
                  <g transform={`translate(${(slicePeel * 0.85).toFixed(1)}, ${(-slicePeel * 0.72).toFixed(1)})`}>
                    <ArcSweep cx={280} cy={280} radius={262} startDeg={-90} endDeg={-18} color={palette.coral} strokeWidth={11} startFrame={260} durationFrames={44} showVector={true} />
                  </g>
                )}
              </svg>
            </div>

            {frame >= 510 && (
              <svg width={1200} height={580} viewBox="0 0 1200 580" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                <GrowArrow x0={710} y0={210} x1={805} y1={210} color={palette.coral} strokeWidth={6} startFrame={520} durationFrames={28} />
              </svg>
            )}

            {frame >= 510 && (
              <div style={{ position: "absolute", right: 205, top: 155 }}>
                <HybridCutout src="assets/learn-money-part-4/s04_glass_jar_dollar_coins_0_cutout.png" width={180} height={215} startFrame={510} durationFrames={24} slideFrom="right" />
              </div>
            )}

            {frame >= 585 && (
              <div style={{ position: "absolute", right: 20, top: 155 }}>
                <HybridCutout src="assets/learn-money-part-4/s04_glass_jar_dollar_coins_0_cutout.png" width={180} height={215} startFrame={585} durationFrames={24} slideFrom="right" />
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
                  { text: "PIZZA BOX", font: "monument", size: 86, highlightBg: palette.gold, highlightText: "#FFFFFF", frameOffset: 100 },
                ],
              },
              {
                startFrame: 255,
                endFrame: 505,
                line1: [
                  { text: "2 SLICES VANISH", font: "monument", size: 84, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 265 },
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
                  { text: "TAXES", font: "monument", size: 90, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 888 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
