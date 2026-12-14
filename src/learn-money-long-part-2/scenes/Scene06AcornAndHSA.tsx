import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ArcSweep, GhostedLayer, GrowArrow, ProofStrikeout } from "../../kit/longform/essay";
import {
  HYBRID_THEMES,
  HybridCenteredStage,
  HybridCutout,
  HybridEditorialStack,
  HybridSceneContainer,
} from "../../kit/longform/hybrid";

/**
 * Scene 6 (10854..16911 | 0..6057f local, 180.90s..281.85s): Studio Light — Bucket 3 Acorn -> Giant Oak -> Roth IRA -> 3-Lock HSA Kit
 */
export const Scene06AcornAndHSA: React.FC = () => {
  const frame = useCurrentFrame(); // 0..6057 (offset = +10854)
  const palette = HYBRID_THEMES.studio;

  // 0..740: Tax-proof lunchboxes intro
  // 740..1600: Acorn ($1,000) -> 30-Yr Oak ($17,449)
  // 1600..2980: Tax Choice ($200 now on Acorn vs ~$3,500 lost on Oak)
  // 2980..4220: Roth IRA Vault ($7,500 / yr tax-free forever)
  // 4220..6057: 3-Lock Doctor HSA Lunchbox ($4,400 / yr triple tax-free)
  const inIntro = frame < 740;
  const inAcornOak = frame >= 740 && frame < 1600;
  const inChoice = frame >= 1600 && frame < 2980;
  const inRoth = frame >= 2980 && frame < 4220;
  const inHSA = frame >= 4220;

  const reveal = (t0: number) =>
    interpolate(frame, [t0, t0 + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <HybridSceneContainer surface="studio" durationFrames={6057} fadeInFrames={14} fadeOutFrames={14}>
      <HybridCenteredStage
        visualHeight={560}
        visual={
          <div style={{ position: "relative", width: 960, height: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {inIntro && (
              <>
                {frame < 320 ? (
                  <div style={{ position: "relative", width: 640, height: 520, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width={640} height={520} viewBox="0 0 640 520" style={{ position: "absolute", inset: 0 }}>
                      <ArcSweep cx={320} cy={260} radius={220} startDeg={-90} endDeg={270} color={palette.coral} strokeWidth={8} startFrame={12} durationFrames={46} showVector={false} />
                    </svg>
                    <HybridCutout src="assets/learn-money-long-part-1/s12_woven_wicker_picnic_basket_isola_0_cutout.png" width={340} height={300} startFrame={0} durationFrames={18} slideFrom="bottom" />
                    {frame >= 180 && (
                      <div style={{ position: "absolute", top: 14, backgroundColor: palette.coral, color: "#FFFFFF", fontSize: 28, fontWeight: 800, padding: "8px 24px", borderRadius: 12, opacity: reveal(180) }}>
                        STOP TAXES FROM SHRINKING IT
                      </div>
                    )}
                  </div>
                ) : (
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 64 }}>
                    <HybridCutout src="assets/hsa-vault/s02_stainless_steel_combination_safe_0_cutout.png" width={310} height={310} startFrame={320} durationFrames={22} slideFrom="bottom" />
                    {frame >= 490 && (
                      <HybridCutout src="assets/learn-money-long-part-2/doctor_kit_cutout.png" width={340} height={270} startFrame={490} durationFrames={22} slideFrom="right" />
                    )}
                  </div>
                )}
              </>
            )}

            {inAcornOak && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 46 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                  <HybridCutout src="assets/learn-money-long-part-2/acorn_cutout.png" width={220} height={210} startFrame={745} durationFrames={20} slideFrom="bottom" />
                  <div style={{ backgroundColor: palette.gold, color: "#FFFFFF", fontSize: 28, fontWeight: 800, padding: "8px 22px", borderRadius: 12 }}>
                    ACORN: $1,000
                  </div>
                </div>

                {frame >= 1110 && (
                  <svg width={130} height={100} viewBox="0 0 130 100">
                    <GrowArrow x0={10} y0={50} x1={120} y1={50} color={palette.emerald} strokeWidth={7} startFrame={1110} durationFrames={30} />
                  </svg>
                )}

                {frame >= 1120 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, opacity: reveal(1120) }}>
                    <HybridCutout src="assets/learn-money-long-part-2/oak_tree_cutout.png" width={390} height={390} startFrame={1120} durationFrames={24} slideFrom="bottom" />
                    <div style={{ backgroundColor: palette.emerald, color: "#FFFFFF", fontSize: 30, fontWeight: 800, padding: "8px 24px", borderRadius: 12 }}>
                      30 YRS OAK: $17,449
                    </div>
                  </div>
                )}
              </div>
            )}

            {inChoice && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 60 }}>
                {/* Choice 1: Pay $200 today -> $0 later */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, backgroundColor: palette.cardBg, border: `3px solid ${palette.emerald}`, borderRadius: 20, padding: "26px 34px" }}>
                  <HybridCutout src="assets/learn-money-long-part-2/acorn_cutout.png" width={170} height={160} startFrame={1605} durationFrames={18} slideFrom="none" />
                  <div style={{ color: palette.emerald, fontSize: 32, fontWeight: 800 }}>CHOICE 1: PAY $200 NOW</div>
                  <div style={{ color: palette.text, fontSize: 24, fontWeight: 700 }}>$0 TAX ON OAK LATER</div>
                </div>

                {/* Choice 2: Wait & lose ~$3,500 -> struck out */}
                {frame >= 2110 && (
                  <div style={{ opacity: reveal(2110) }}>
                    <ProofStrikeout width={420} height={330} startFrame={2630} strokeFrames={20}>
                      <div style={{ width: 420, height: 330, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, backgroundColor: palette.cardBg, border: `3px solid ${palette.coral}`, borderRadius: 20, padding: "26px 34px" }}>
                        <HybridCutout src="assets/learn-money-long-part-2/oak_tree_cutout.png" width={190} height={190} startFrame={2110} durationFrames={18} slideFrom="none" />
                        <div style={{ color: palette.coral, fontSize: 32, fontWeight: 800 }}>CHOICE 2: PAY ~$3,500</div>
                      </div>
                    </ProofStrikeout>
                  </div>
                )}
              </div>
            )}

            {inRoth && (
              <>
                <svg width={760} height={540} viewBox="0 0 760 540" style={{ position: "absolute" }}>
                  <GhostedLayer opacity={0.22}>
                    <circle cx={380} cy={270} r={230} fill="none" stroke={palette.emerald} strokeWidth={4} strokeDasharray="8 8" />
                  </GhostedLayer>
                  <ArcSweep cx={380} cy={270} radius={230} startDeg={-90} endDeg={270} color={palette.emerald} strokeWidth={8} startFrame={2990} durationFrames={46} showVector={false} />
                </svg>
                <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
                  <HybridCutout src="assets/learn-money-long-part-2/acorn_cutout.png" width={230} height={220} startFrame={2985} durationFrames={20} slideFrom="bottom" />
                  <HybridCutout src="assets/hsa-vault/s02_stainless_steel_combination_safe_0_cutout.png" width={260} height={260} startFrame={3060} durationFrames={20} slideFrom="right" />
                </div>
                {frame >= 3710 && (
                  <div style={{ position: "absolute", top: 14, backgroundColor: palette.emerald, color: "#FFFFFF", fontSize: 32, fontWeight: 800, padding: "8px 26px", borderRadius: 12, opacity: reveal(3710) }}>
                    ROTH IRA • OVER $7,000 / YR
                  </div>
                )}
              </>
            )}

            {inHSA && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
                <HybridCutout src="assets/learn-money-long-part-2/doctor_kit_cutout.png" width={400} height={310} startFrame={4230} durationFrames={22} slideFrom="bottom" />

                <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                  {[
                    { showAt: 4780, label: "1. $0 TAX IN", color: palette.blue },
                    { showAt: 4930, label: "2. $0 TAX GROWTH", color: palette.emerald },
                    { showAt: 5110, label: "3. $0 TAX DOCTOR", color: palette.gold },
                  ].map((lk) =>
                    frame >= lk.showAt ? (
                      <div key={lk.label} style={{ display: "flex", alignItems: "center", gap: 10, backgroundColor: palette.cardBg, border: `2px solid ${lk.color}`, color: lk.color, fontSize: 24, fontWeight: 800, padding: "10px 20px", borderRadius: 12, whiteSpace: "nowrap", opacity: reveal(lk.showAt) }}>
                        <HybridCutout src="assets/hsa-vault/s11_unlocked_brushed_brass_padlock_0_cutout.png" width={42} height={42} startFrame={lk.showAt} durationFrames={12} slideFrom="none" softShadow={false} />
                        <span>{lk.label}</span>
                      </div>
                    ) : null
                  )}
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
                endFrame: 320,
                line1: [
                  { text: "HOW DO YOU", font: "monument", size: 76, color: palette.text, frameOffset: 10 },
                  { text: "SHIELD YOUR SNOWBALL", font: "monument", size: 76, highlightBg: palette.coral, highlightText: "#FFFFFF", frameOffset: 170 },
                  { text: "from future taxes?", font: "prestige", size: 62, italic: true, color: palette.emerald, frameOffset: 240 },
                ],
              },
              {
                startFrame: 320,
                endFrame: 740,
                line1: [
                  { text: "BUCKET 3:", font: "monument", size: 78, color: palette.emerald, frameOffset: 330 },
                  { text: "2 Tax-Proof Lunchboxes.", font: "prestige", size: 64, italic: true, color: palette.text, frameOffset: 490 },
                ],
              },
              {
                startFrame: 740,
                endFrame: 1600,
                line1: [
                  { text: "Tiny $1,000 Acorn →", font: "authority", size: 58, color: palette.gold, frameOffset: 750 },
                  { text: "$17,449 GIANT OAK.", font: "monument", size: 78, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 1120 },
                ],
              },
              {
                startFrame: 1600,
                endFrame: 2980,
                line1: [
                  { text: "PAY $200 ONCE", font: "monument", size: 80, highlightBg: palette.emerald, highlightText: "#FFFFFF", frameOffset: 1625 },
                  { text: "instead of ~$3,500 later.", font: "prestige", size: 60, italic: true, color: palette.coral, frameOffset: 2305 },
                ],
              },
              {
                startFrame: 2980,
                endFrame: 4220,
                line1: [
                  { text: "ROTH IRA:", font: "monument", size: 80, color: palette.emerald, frameOffset: 3000 },
                  { text: "Tax-free forever.", font: "prestige", size: 66, italic: true, color: palette.text, frameOffset: 3600 },
                ],
              },
              {
                startFrame: 4220,
                endFrame: 6057,
                line1: [
                  { text: "3-LOCK HSA:", font: "monument", size: 78, highlightBg: palette.blue, highlightText: "#FFFFFF", frameOffset: 4540 },
                  { text: "Over $4,000/yr triple tax-free.", font: "prestige", size: 58, italic: true, color: palette.emerald, frameOffset: 5560 },
                ],
              },
            ]}
          />
        }
      />
    </HybridSceneContainer>
  );
};
