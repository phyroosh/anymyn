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
 * Scene 7 (16911..20160 | 0..3249f local, 281.85s..336.00s): Void Bookend — 4-Step Payday Map + Guilt-Free Fun + Pocket Rule
 */
export const Scene07PaydayMapBookend: React.FC = () => {
  const frame = useCurrentFrame(); // 0..3249 (offset = +16911)
  const palette = HYBRID_THEMES.void;

  // 0..1440 (281.85s..305.85s): Sequential 4-Step Payday Map (Steps 1 -> 2 -> 3 appear sequentially)
  // 1440..2240 (305.85s..319.18s): Step 4 Guilt-Free Fun (Tacos, Trips, Games — Pizza & Cash)
  // 2240..3249 (319.18s..336.00s): Clean Pocket Rule Bookend holding serenely
  const inSteps = frame < 1440;
  const inFun = frame >= 1440 && frame < 2240;
  const inPocket = frame >= 2240;

  const reveal = (t0: number) =>
    interpolate(frame, [t0, t0 + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <HybridSceneContainer surface="void" durationFrames={3249} fadeInFrames={14} fadeOutFrames={18}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 44 }}>
            {inSteps && (
              <>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: reveal(480) }}>
                  <HybridCutout src="assets/hsa-vault/s08_strapped_cash_bundle_0_cutout.png" width={235} height={190} startFrame={480} durationFrames={20} slideFrom="bottom" />
                  <div style={{ backgroundColor: palette.gold, color: "#090C18", fontSize: 24, fontWeight: 800, padding: "8px 20px", borderRadius: 12 }}>
                    1 · BOSS MATCH
                  </div>
                </div>

                {frame >= 795 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: reveal(795) }}>
                    <HybridCutout src="assets/learn-money-part-4/s02_open_yellow_umbrella_0_cutout.png" width={225} height={210} startFrame={795} durationFrames={20} slideFrom="bottom" />
                    <div style={{ backgroundColor: palette.blue, color: "#090C18", fontSize: 24, fontWeight: 800, padding: "8px 20px", borderRadius: 12 }}>
                      2 · SHIELD JAR
                    </div>
                  </div>
                )}

                {frame >= 1060 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: reveal(1060) }}>
                    <HybridCutout src="assets/learn-money-long-part-2/doctor_kit_cutout.png" width={245} height={190} startFrame={1060} durationFrames={20} slideFrom="bottom" />
                    <div style={{ backgroundColor: palette.emerald, color: "#090C18", fontSize: 24, fontWeight: 800, padding: "8px 20px", borderRadius: 12 }}>
                      3 · HSA &amp; ROTH
                    </div>
                  </div>
                )}
              </>
            )}

            {inFun && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 56 }}>
                <HybridCutout src="assets/learn-money-part-1/s08_whole_hot_cheesy_pepperoni_pizza_0_cutout.png" width={360} height={360} startFrame={1445} durationFrames={20} slideFrom="bottom" />
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
                  <HybridCutout src="assets/learn-money-long-part-1/s01_us_hundred_dollar_bill_banknotes_0_cutout.png" width={300} height={220} startFrame={1490} durationFrames={20} slideFrom="right" />
                  <div style={{ backgroundColor: palette.gold, color: "#090C18", fontSize: 28, fontWeight: 800, padding: "10px 24px", borderRadius: 12 }}>
                    STEP 4 · GUILT-FREE FUN
                  </div>
                </div>
              </div>
            )}

            {inPocket && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 52 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: reveal(2260) }}>
                  <HybridCutout src="assets/hsa-vault/s08_strapped_cash_bundle_0_cutout.png" width={210} height={175} startFrame={2260} durationFrames={20} slideFrom="bottom" />
                  <div style={{ backgroundColor: palette.gold, color: "#090C18", fontSize: 22, fontWeight: 800, padding: "8px 18px", borderRadius: 12 }}>
                    GRAB MATCH
                  </div>
                </div>
                {frame >= 2410 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: reveal(2410) }}>
                    <HybridCutout src="assets/learn-money-part-4/s02_open_yellow_umbrella_0_cutout.png" width={205} height={190} startFrame={2410} durationFrames={20} slideFrom="bottom" />
                    <div style={{ backgroundColor: palette.blue, color: "#090C18", fontSize: 22, fontWeight: 800, padding: "8px 18px", borderRadius: 12 }}>
                      GUARD RAIN
                    </div>
                  </div>
                )}
                {frame >= 2560 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: reveal(2560) }}>
                    <HybridCutout src="assets/learn-money-long-part-2/acorn_cutout.png" width={190} height={180} startFrame={2560} durationFrames={20} slideFrom="bottom" />
                    <div style={{ backgroundColor: palette.emerald, color: "#090C18", fontSize: 22, fontWeight: 800, padding: "8px 18px", borderRadius: 12 }}>
                      TAX-FREE SEEDS
                    </div>
                  </div>
                )}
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
                endFrame: 1440,
                line1: [
                  { text: "BUCKET 4:", font: "monument", size: 78, color: palette.gold, frameOffset: 240 },
                  { text: "4-Step Payday Map.", font: "prestige", size: 68, italic: true, color: palette.text, frameOffset: 380 },
                ],
              },
              {
                startFrame: 1440,
                endFrame: 2240,
                line1: [
                  { text: "STEP 4:", font: "monument", size: 78, color: palette.gold, frameOffset: 1450 },
                  { text: "Pure guilt-free cash", font: "prestige", size: 64, italic: true, color: palette.blue, frameOffset: 1730 },
                  { text: "FOR FUN TODAY.", font: "monument", size: 76, highlightBg: palette.gold, highlightText: "#090C18", frameOffset: 1850 },
                ],
              },
              {
                startFrame: 2240,
                endFrame: 3249,
                line1: [
                  { text: "POCKET RULE:", font: "monument", size: 74, color: palette.gold, frameOffset: 2250 },
                  { text: "Enjoy every dollar left on your plate.", font: "prestige", size: 62, italic: true, color: palette.text, frameOffset: 2680 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
