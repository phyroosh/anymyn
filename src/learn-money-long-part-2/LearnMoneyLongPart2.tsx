import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { HYBRID_THEMES } from "../kit/longform/hybrid";
import { VIDEO_CONFIG } from "./constants";
import { Scene01Paycheck } from "./scenes/Scene01Paycheck";
import { Scene02BossAndJars } from "./scenes/Scene02BossAndJars";
import { Scene03PizzaTaxJars } from "./scenes/Scene03PizzaTaxJars";
import { Scene04TaxesDeepDive } from "./scenes/Scene04TaxesDeepDive";
import { Scene05BossMatch } from "./scenes/Scene05BossMatch";
import { Scene06AcornAndHSA } from "./scenes/Scene06AcornAndHSA";
import { Scene07PaydayMapBookend } from "./scenes/Scene07PaydayMapBookend";

/**
 * Learn Money Like a Baby — Ep. 2: Where Every Paycheck Dollar Goes (4 Hidden Buckets)
 * Full 5.6-minute (336.00s) Minimalist Centered Hybrid Master (1920x1080 @ 60 FPS)
 */
export const LearnMoneyLongPart2: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: HYBRID_THEMES.studio.bg }}>
      <Audio src={staticFile(VIDEO_CONFIG.audioSrc)} />

      <Sequence durationInFrames={885} name="S01_Paycheck_Mystery">
        <Scene01Paycheck />
      </Sequence>

      <Sequence from={885} durationInFrames={894} name="S02_Boss_And_Four_Jars">
        <Scene02BossAndJars />
      </Sequence>

      <Sequence from={1779} durationInFrames={1151} name="S03_Bucket1_Pizza_Tax_Jars">
        <Scene03PizzaTaxJars />
      </Sequence>

      <Sequence from={2930} durationInFrames={3600} name="S04_Bucket1_FireTruck_And_ColdPizza">
        <Scene04TaxesDeepDive />
      </Sequence>

      <Sequence from={6530} durationInFrames={4324} name="S05_Bucket2_401k_Boss_Match">
        <Scene05BossMatch />
      </Sequence>

      <Sequence from={10854} durationInFrames={6057} name="S06_Bucket3_Acorn_Oak_And_HSA">
        <Scene06AcornAndHSA />
      </Sequence>

      <Sequence from={16911} durationInFrames={3249} name="S07_Bucket4_Payday_Map_Bookend">
        <Scene07PaydayMapBookend />
      </Sequence>
    </AbsoluteFill>
  );
};
