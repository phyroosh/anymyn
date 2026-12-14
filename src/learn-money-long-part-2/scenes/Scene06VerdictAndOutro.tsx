import React from "react";
import { interpolate, Sequence, useCurrentFrame } from "remotion";
import {
  ArcSweep,
  ChapterResetEnvelope,
  ESSAY_COLORS,
  ESSAY_FONT_FAMILY,
  ESSAY_FONT_WEIGHT,
  EssayEmblemCTA,
  EssaySequelList,
  EssayTakeawayCard,
  ProofStrikeout,
} from "../../kit/longform/essay";

/**
 * Verdict Compression + Visual Bookend + Calm Outro (f19662..f21900 | local 0..2238):
 * - 0..200: Refuted messy spreadsheet (ProofStrikeout) + Callback Question
 * - 200..340: Brief Gold #EFC565 Punchline Card ("Match first. Shield second. Tax-free third.")
 * - 340..768: Visual Bookend Callback ($1,000 circle partitioned into its 4 clean colors)
 * - 768..1368: 4-line calm philosophical takeaway (1 Gold emphasis line)
 * - 1368..1878: 4-item vertical sequel teaser list (9px Gold/Blue/Coral/White bars)
 * - 1878..2238: Spinning triad emblem (45 deg/s CCW) over 2-line CTA + 30f clean fade-out
 */
export const Scene06VerdictAndOutro: React.FC<{ durationFrames: number }> = ({
  durationFrames,
}) => {
  const frame = useCurrentFrame();

  // Final 30f fade-out of the whole composition onto #0B0E20
  const endFade = interpolate(
    frame,
    [durationFrames - 30, durationFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div style={{ position: "absolute", inset: 0, opacity: endFade }}>
      {/* Verdict Phase A: Messy Spreadsheet Refuted (0..200) */}
      <Sequence durationInFrames={200} name="Verdict_Spreadsheet">
        <ChapterResetEnvelope durationFrames={200} fadeInFrames={16} fadeOutFrames={12}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 34,
              fontFamily: ESSAY_FONT_FAMILY,
              fontWeight: ESSAY_FONT_WEIGHT,
            }}
          >
            <ProofStrikeout width={760} height={110} startFrame={24}>
              <div
                style={{
                  fontSize: 48,
                  color: ESSAY_COLORS.slate,
                  textAlign: "center",
                  lineHeight: 1.4,
                }}
              >
                47 Budget Categories &amp; Messy Spreadsheets
              </div>
            </ProofStrikeout>
            <div style={{ fontSize: 54, color: ESSAY_COLORS.white }}>
              Four buckets. One order.
            </div>
          </div>
        </ChapterResetEnvelope>
      </Sequence>

      {/* Verdict Phase B: Shortest Gold #EFC565 Punchline Card (200..340) */}
      <Sequence from={200} durationInFrames={140} name="Verdict_Gold_Punchline">
        <ChapterResetEnvelope durationFrames={140} fadeInFrames={12} fadeOutFrames={14}>
          <EssayTakeawayCard
            staggerFrames={12}
            fadeFrames={18}
            lines={[
              {
                text: "Match first. Shield second. Tax-free third.",
                role: "gold",
                fontSize: 64,
              },
            ]}
          />
        </ChapterResetEnvelope>
      </Sequence>

      {/* Verdict Phase C: Visual Bookend Callback (340..768) */}
      <Sequence from={340} durationInFrames={428} name="Verdict_Bookend">
        <ChapterResetEnvelope durationFrames={428} fadeInFrames={18} fadeOutFrames={28}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 36,
              fontFamily: ESSAY_FONT_FAMILY,
              fontWeight: ESSAY_FONT_WEIGHT,
            }}
          >
            <svg width={480} height={480} viewBox="-240 -240 480 480">
              <ArcSweep
                cx={0}
                cy={0}
                radius={175}
                startDeg={-90}
                endDeg={-11}
                color={ESSAY_COLORS.coral}
                strokeWidth={9}
                startFrame={10}
                durationFrames={44}
                showVector={false}
              />
              <ArcSweep
                cx={0}
                cy={0}
                radius={175}
                startDeg={-11}
                endDeg={115}
                color={ESSAY_COLORS.gold}
                strokeWidth={9}
                startFrame={40}
                durationFrames={48}
                showVector={false}
              />
              <ArcSweep
                cx={0}
                cy={0}
                radius={175}
                startDeg={115}
                endDeg={210}
                color={ESSAY_COLORS.blue}
                strokeWidth={9}
                startFrame={80}
                durationFrames={44}
                showVector={false}
              />
              <ArcSweep
                cx={0}
                cy={0}
                radius={175}
                startDeg={210}
                endDeg={270}
                color={ESSAY_COLORS.white}
                strokeWidth={9}
                startFrame={120}
                durationFrames={40}
                showVector={false}
              />
              <circle cx={0} cy={0} r={7} fill={ESSAY_COLORS.white} />
            </svg>
            <div style={{ fontSize: 44, color: ESSAY_COLORS.white }}>
              Every paycheck dollar finally has a home.
            </div>
          </div>
        </ChapterResetEnvelope>
      </Sequence>

      {/* Outro Part 1: Calm 4-Line Philosophical Takeaway (768..1368, 10.0s) */}
      <Sequence from={768} durationInFrames={600} name="Outro_Takeaway">
        <ChapterResetEnvelope durationFrames={600} fadeInFrames={28} fadeOutFrames={28}>
          <EssayTakeawayCard
            staggerFrames={64}
            fadeFrames={28}
            lineGap={28}
            lines={[
              {
                text: "Wealth isn't built by pinching every coffee.",
                role: "white",
                fontSize: 50,
              },
              {
                text: "It's built by routing each paycheck automatically,",
                role: "slate",
                fontSize: 44,
              },
              {
                text: "capturing free match dollars and tax-free time,",
                role: "gold",
                fontSize: 48,
              },
              {
                text: "so what remains is genuinely yours to enjoy.",
                role: "white",
                fontSize: 46,
              },
            ]}
          />
        </ChapterResetEnvelope>
      </Sequence>

      {/* Outro Part 2: 4-Item Vertical Sequel Teaser List (1368..1878, 8.5s) */}
      <Sequence from={1368} durationInFrames={510} name="Outro_Sequel_List">
        <ChapterResetEnvelope durationFrames={510} fadeInFrames={28} fadeOutFrames={28}>
          <EssaySequelList
            heading="Where these numbers lead next"
            staggerFrames={52}
            items={[
              {
                title: "Why a 1% annual fee quietly steals 28% of your oak tree",
                subtitle: "Compounding friction over 30 years",
                role: "coral",
              },
              {
                title: "How index funds turn 500 companies into one calm engine",
                subtitle: "The math behind broad market ownership",
                role: "gold",
              },
              {
                title: "Building a 6-month shield without losing to inflation",
                subtitle: "High-yield liquidity vs. hidden purchasing drag",
                role: "blue",
              },
              {
                title: "The exact age where compounding out-earns your salary",
                subtitle: "Crossing the financial momentum threshold",
                role: "white",
              },
            ]}
          />
        </ChapterResetEnvelope>
      </Sequence>

      {/* Outro Part 3: Spinning Triad Emblem over 2-Line CTA (1878..2238, 6.0s) */}
      <Sequence from={1878} durationInFrames={360} name="Outro_CTA">
        <ChapterResetEnvelope durationFrames={360} fadeInFrames={28} skipFadeOut>
          <EssayEmblemCTA
            line1="Learn Money Like a Baby"
            line2="Subscribe for Part 3 — the quiet power of compounding fees."
          />
        </ChapterResetEnvelope>
      </Sequence>
    </div>
  );
};
