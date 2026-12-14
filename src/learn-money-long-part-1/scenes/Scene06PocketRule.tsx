import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import {
  HYBRID_THEMES,
  HybridCenteredStage,
  HybridCutout,
  HybridEditorialStack,
  HybridSceneContainer,
} from "../../kit/longform/hybrid";

/**
 * Scene 6 (19140..20160 | 0..1020f local, 319.00s..336.00s): Void Bookend — The Pocket Rule
 */
export const Scene06PocketRule: React.FC = () => {
  const frame = useCurrentFrame(); // 0..1020 (offset = +19140)
  const palette = HYBRID_THEMES.void;

  const reveal = (t0: number) =>
    interpolate(frame, [t0, t0 + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <HybridSceneContainer surface="void" durationFrames={1020} fadeInFrames={14} fadeOutFrames={18}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 68 }}>
            {/* Pillar 1: Shield Jar -> Safety */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, opacity: reveal(140) }}>
              <HybridCutout
                src="assets/learn-money-long-part-1/s05_glass_jar_us_dollar_coins_saving_0_cutout.png"
                width={215}
                height={245}
                startFrame={140}
                durationFrames={20}
                slideFrom="bottom"
              />
              <div style={{ backgroundColor: palette.blue, color: "#090C18", fontSize: 26, fontWeight: 800, padding: "8px 22px", borderRadius: 12 }}>
                SHIELD JAR (SAFETY)
              </div>
            </div>

            {/* Pillar 2: Picnic Basket Snowball -> Growth */}
            {frame >= 400 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, opacity: reveal(400) }}>
                <HybridCutout
                  src="assets/learn-money-long-part-1/s12_woven_wicker_picnic_basket_isola_0_cutout.png"
                  width={235}
                  height={220}
                  startFrame={400}
                  durationFrames={20}
                  slideFrom="bottom"
                />
                <div style={{ backgroundColor: palette.gold, color: "#090C18", fontSize: 26, fontWeight: 800, padding: "8px 22px", borderRadius: 12 }}>
                  SNOWBALL JAR (GROWTH)
                </div>
              </div>
            )}

            {/* Pillar 3: Time Clock -> Heavy Lifting */}
            {frame >= 665 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, opacity: reveal(665) }}>
                <HybridCutout
                  src="assets/time-to-run/s10_vintage_pocket_watch_clock_dial_0_cutout.png"
                  width={215}
                  height={220}
                  startFrame={665}
                  durationFrames={20}
                  slideFrom="bottom"
                />
                <div style={{ backgroundColor: palette.emerald, color: "#090C18", fontSize: 26, fontWeight: 800, padding: "8px 22px", borderRadius: 12 }}>
                  TIME DOES THE LIFTING
                </div>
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
                endFrame: 1020,
                line1: [
                  { text: "THE POCKET RULE:", font: "monument", size: 74, color: palette.gold, frameOffset: 10 },
                  { text: "Guard safety.", font: "prestige", size: 62, italic: true, color: palette.blue, frameOffset: 170 },
                  { text: "Feed the snowball.", font: "prestige", size: 62, italic: true, color: palette.emerald, frameOffset: 420 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
