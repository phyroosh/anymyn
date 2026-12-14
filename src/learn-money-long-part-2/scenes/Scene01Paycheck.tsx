import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ArcSweep, GhostedLayer } from "../../kit/longform/essay";
import {
  HYBRID_THEMES,
  HybridCenteredStage,
  HybridCutout,
  HybridEditorialStack,
  HybridSceneContainer,
} from "../../kit/longform/hybrid";

/**
 * Scene 1 (0..885f | 0.00s..14.75s): Void Studio — Paycheck Envelope -> -$220 Slice -> $780 Kept
 */
export const Scene01Paycheck: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = HYBRID_THEMES.void;
  const showCashOnly = frame >= 690;

  return (
    <HybridSceneContainer surface="void" durationFrames={885} fadeInFrames={0} fadeOutFrames={14}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 620, height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={620} height={560} viewBox="0 0 620 560" style={{ position: "absolute", inset: 0 }}>
              <GhostedLayer opacity={0.26}>
                <circle cx={310} cy={280} r={246} fill="none" stroke={palette.text} strokeWidth={3.5} strokeDasharray="8 8" />
              </GhostedLayer>
              <ArcSweep cx={310} cy={280} radius={246} startDeg={-11} endDeg={270} color={palette.blue} strokeWidth={8} startFrame={14} durationFrames={46} showVector={false} />
              {frame >= 375 && (
                <ArcSweep cx={310} cy={280} radius={246} startDeg={-90} endDeg={-11} color={palette.coral} strokeWidth={10} startFrame={375} durationFrames={44} showVector={false} />
              )}
            </svg>

            {!showCashOnly ? (
              <HybridCutout
                src="assets/learn-money-long-part-2/paycheck_envelope_cutout.png"
                width={380}
                height={340}
                startFrame={0}
                slideFrom="none"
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
                  opacity: interpolate(frame, [445, 468], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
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
                  { text: "READY TO CELEBRATE.", font: "monument", size: 74, highlightBg: palette.gold, highlightText: "#090C18", frameOffset: 285 },
                ],
              },
              {
                startFrame: 375,
                endFrame: 565,
                line1: [
                  { text: "WAIT—", font: "monument", size: 84, color: palette.coral, frameOffset: 380 },
                  { text: "where did", font: "authority", size: 58, color: palette.text, frameOffset: 420 },
                  { text: "$200+ GO?", font: "monument", size: 80, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 452 },
                ],
              },
              {
                startFrame: 565,
                endFrame: 885,
                line1: [
                  { text: "ONLY", font: "monument", size: 78, color: palette.text, frameOffset: 695 },
                  { text: "$780", font: "monument", size: 90, highlightBg: palette.blue, highlightText: "#090C18", frameOffset: 712 },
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
