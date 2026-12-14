import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { VIDEO_CONFIG } from "./constants";
import { Scene01GlassBox } from "./scenes/Scene01GlassBox";
import { Scene02BankVsShield } from "./scenes/Scene02BankVsShield";
import { Scene03DebtSnowball } from "./scenes/Scene03DebtSnowball";
import { Scene04CompanySnowball } from "./scenes/Scene04CompanySnowball";
import { Scene05KitchenJars } from "./scenes/Scene05KitchenJars";
import { Scene06PocketRule } from "./scenes/Scene06PocketRule";

/**
 * Learn Money Like a Baby — Ep. 1: The Whole Money Game From Zero
 * Recreated in the Minimalist Centered Hybrid Standard (1920x1080 @ 60 FPS, 336.00s)
 */
export const LearnMoneyLongPart1: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#090C18" }}>
      <Audio src={staticFile(VIDEO_CONFIG.audioSrc)} />

      {/* 1. Glass Box -> Cart -> Inflation Prices -> Melting Ice Cube (0..2658f) */}
      <Sequence durationInFrames={2658}>
        <Scene01GlassBox />
      </Sequence>

      {/* 2. Sleepy Bank vs. High-Yield Shield Jar ($400 vs $4,802 = 12x) (2658..5526f) */}
      <Sequence from={2658} durationInFrames={2868}>
        <Scene02BankVsShield />
      </Sequence>

      {/* 3. Rule 2: Uphill Debt Snowball ($1,000 setup -> $1,800 paid) (5526..9504f) */}
      <Sequence from={5526} durationInFrames={3978}>
        <Scene03DebtSnowball />
      </Sequence>

      {/* 4. Rule 3: Downhill 500-Company Snowball ($100/mo -> $220K+ / 6x) (9504..14658f) */}
      <Sequence from={9504} durationInFrames={5154}>
        <Scene04CompanySnowball />
      </Sequence>

      {/* 5. Rule 4: The Three Kitchen Jars ($50 Today / $30 Umbrella / $20 Snowball) (14658..19140f) */}
      <Sequence from={14658} durationInFrames={4482}>
        <Scene05KitchenJars />
      </Sequence>

      {/* 6. Pocket Rule Bookend (19140..20160f) */}
      <Sequence from={19140} durationInFrames={1020}>
        <Scene06PocketRule />
      </Sequence>
    </AbsoluteFill>
  );
};
