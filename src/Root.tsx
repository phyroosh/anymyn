import React from "react";
import { Composition, Still } from "remotion";
import { LearnMoneyLongPart2 } from "./learn-money-long-part-2/LearnMoneyLongPart2";
import {
  HYBRID_SHOWCASE_CONFIG,
  LearnMoneyLongPart2HybridShowcase,
} from "./learn-money-long-part-2/HybridShowcase";
import { LearnMoneyLongPart2Thumbnail } from "./learn-money-long-part-2/Thumbnail";
import { VIDEO_CONFIG as LEARN_MONEY_LONG_PART_2_CONFIG } from "./learn-money-long-part-2/constants";
import { MoneyManagementPart17 } from "./money-management-part-17/MoneyManagementPart17";
import { VIDEO_CONFIG as MONEY_MANAGEMENT_PART_17_CONFIG } from "./money-management-part-17/constants";
import { LearnMoneyLongPart1 } from "./learn-money-long-part-1/LearnMoneyLongPart1";
import { LearnMoneyLongPart1Thumbnail } from "./learn-money-long-part-1/Thumbnail";
import { VIDEO_CONFIG as LEARN_MONEY_LONG_PART_1_CONFIG } from "./learn-money-long-part-1/constants";
import { LongformShowcase } from "./longform-showcase/LongformShowcase";
import { VIDEO_CONFIG as LONGFORM_SHOWCASE_CONFIG } from "./longform-showcase/constants";
import { LifethingsPart7 } from "./lifethings-part-7/LifethingsPart7";
import { VIDEO_CONFIG as LIFETHINGS_PART_7_CONFIG } from "./lifethings-part-7/constants";
import { MoneyManagementPart16 } from "./money-management-part-16/MoneyManagementPart16";
import { VIDEO_CONFIG as MONEY_MANAGEMENT_PART_16_CONFIG } from "./money-management-part-16/constants";
import { LifethingsPart6 } from "./lifethings-part-6/LifethingsPart6";
import { VIDEO_CONFIG as LIFETHINGS_PART_6_CONFIG } from "./lifethings-part-6/constants";
import { MoneyManagementPart15 } from "./money-management-part-15/MoneyManagementPart15";
import { VIDEO_CONFIG as MONEY_MANAGEMENT_PART_15_CONFIG } from "./money-management-part-15/constants";
import { LifethingsPart5 } from "./lifethings-part-5/LifethingsPart5";
import { VIDEO_CONFIG as LIFETHINGS_PART_5_CONFIG } from "./lifethings-part-5/constants";
import { LearnMoneyPart3 } from "./learn-money-part-3/LearnMoneyPart3";
import { VIDEO_CONFIG as LEARN_MONEY_PART_3_CONFIG } from "./learn-money-part-3/constants";
import { LifethingsPart4 } from "./lifethings-part-4/LifethingsPart4";
import { VIDEO_CONFIG as LIFETHINGS_PART_4_CONFIG } from "./lifethings-part-4/constants";
import { MoneyManagementPart14 } from "./money-management-part-14/MoneyManagementPart14";
import { VIDEO_CONFIG as MONEY_MANAGEMENT_PART_14_CONFIG } from "./money-management-part-14/constants";
import { LearnMoneyPart2 } from "./learn-money-part-2/LearnMoneyPart2";
import { VIDEO_CONFIG as LEARN_MONEY_PART_2_CONFIG } from "./learn-money-part-2/constants";
import { LearnMoneyPart1 } from "./learn-money-part-1/LearnMoneyPart1";
import { VIDEO_CONFIG as LEARN_MONEY_PART_1_CONFIG } from "./learn-money-part-1/constants";
import { KineticShowcase } from "./kinetic-showcase/KineticShowcase";
import { VIDEO_CONFIG as KINETIC_SHOWCASE_CONFIG } from "./kinetic-showcase/constants";
import { LifethingsPart3 } from "./lifethings-part-3/LifethingsPart3";
import { VIDEO_CONFIG as LIFETHINGS_PART_3_CONFIG } from "./lifethings-part-3/constants";
import { LifethingsPart2 } from "./lifethings-part-2/LifethingsPart2";
import { VIDEO_CONFIG as LIFETHINGS_PART_2_CONFIG } from "./lifethings-part-2/constants";
import { LifethingsPart1 } from "./lifethings-part-1/LifethingsPart1";
import { VIDEO_CONFIG as LIFETHINGS_PART_1_CONFIG } from "./lifethings-part-1/constants";
import { BnplTrap } from "./bnpl-trap/BnplTrap";
import { VIDEO_CONFIG as BNPL_TRAP_CONFIG } from "./bnpl-trap/constants";
import { CarPaymentTrap } from "./car-payment-trap/CarPaymentTrap";
import { VIDEO_CONFIG as CAR_PAYMENT_TRAP_CONFIG } from "./car-payment-trap/constants";
import { HsaVault } from "./hsa-vault/HsaVault";
import { VIDEO_CONFIG as HSA_VAULT_CONFIG } from "./hsa-vault/constants";
import { TimeToRun } from "./time-to-run/TimeToRun";
import { VIDEO_CONFIG as TIME_TO_RUN_CONFIG } from "./time-to-run/constants";
import { OnePercentFee } from "./one-percent-fee/OnePercentFee";
import { VIDEO_CONFIG as ONE_PERCENT_FEE_CONFIG } from "./one-percent-fee/constants";
import { RothOrchard } from "./roth-orchard/RothOrchard";
import { VIDEO_CONFIG as ROTH_ORCHARD_CONFIG } from "./roth-orchard/constants";
import { LegalDouble } from "./legal-double/LegalDouble";
import { VIDEO_CONFIG as LEGAL_DOUBLE_CONFIG } from "./legal-double/constants";
import { HighestReturn } from "./highest-return/HighestReturn";
import { VIDEO_CONFIG as HIGHEST_RETURN_CONFIG } from "./highest-return/constants";
import { CompoundEngine } from "./compound-engine/CompoundEngine";
import { VIDEO_CONFIG as COMPOUND_CONFIG } from "./compound-engine/constants";
import { ThreeBucketsBudget } from "./three-buckets/ThreeBucketsBudget";
import { VIDEO_CONFIG as BUCKETS_CONFIG } from "./three-buckets/constants";
import { FiftyPercentRaiseRule } from "./fifty-percent-raise/FiftyPercentRaiseRule";
import { TIMING } from "./fifty-percent-raise/constants";
import { IPhoneTimeline } from "./IPhoneTimeline";
import { MyComposition } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LearnMoneyLongPart2HybridShowcase"
        component={LearnMoneyLongPart2HybridShowcase}
        durationInFrames={HYBRID_SHOWCASE_CONFIG.totalFrames}
        fps={HYBRID_SHOWCASE_CONFIG.fps}
        width={HYBRID_SHOWCASE_CONFIG.width}
        height={HYBRID_SHOWCASE_CONFIG.height}
      />
      <Composition
        id="LearnMoneyLongPart2"
        component={LearnMoneyLongPart2}
        durationInFrames={LEARN_MONEY_LONG_PART_2_CONFIG.totalFrames}
        fps={LEARN_MONEY_LONG_PART_2_CONFIG.fps}
        width={LEARN_MONEY_LONG_PART_2_CONFIG.width}
        height={LEARN_MONEY_LONG_PART_2_CONFIG.height}
      />
      <Still
        id="LearnMoneyLongPart2Thumb"
        component={LearnMoneyLongPart2Thumbnail}
        width={1280}
        height={720}
      />
      <Composition
        id="MoneyManagementPart17"
        component={MoneyManagementPart17}
        durationInFrames={MONEY_MANAGEMENT_PART_17_CONFIG.totalFrames}
        fps={MONEY_MANAGEMENT_PART_17_CONFIG.fps}
        width={MONEY_MANAGEMENT_PART_17_CONFIG.width}
        height={MONEY_MANAGEMENT_PART_17_CONFIG.height}
      />
      <Composition
        id="LearnMoneyLongPart1"
        component={LearnMoneyLongPart1}
        durationInFrames={LEARN_MONEY_LONG_PART_1_CONFIG.totalFrames}
        fps={LEARN_MONEY_LONG_PART_1_CONFIG.fps}
        width={LEARN_MONEY_LONG_PART_1_CONFIG.width}
        height={LEARN_MONEY_LONG_PART_1_CONFIG.height}
      />
      <Still
        id="LearnMoneyLongPart1Thumb"
        component={LearnMoneyLongPart1Thumbnail}
        width={1280}
        height={720}
      />
      <Composition
        id="MoneyManagementPart16"
        component={MoneyManagementPart16}
        durationInFrames={MONEY_MANAGEMENT_PART_16_CONFIG.totalFrames}
        fps={MONEY_MANAGEMENT_PART_16_CONFIG.fps}
        width={MONEY_MANAGEMENT_PART_16_CONFIG.width}
        height={MONEY_MANAGEMENT_PART_16_CONFIG.height}
      />
      <Composition
        id="LifethingsPart7"
        component={LifethingsPart7}
        durationInFrames={LIFETHINGS_PART_7_CONFIG.totalFrames}
        fps={LIFETHINGS_PART_7_CONFIG.fps}
        width={LIFETHINGS_PART_7_CONFIG.width}
        height={LIFETHINGS_PART_7_CONFIG.height}
      />
      <Composition
        id="LongformShowcase"
        component={LongformShowcase}
        durationInFrames={LONGFORM_SHOWCASE_CONFIG.totalFrames}
        fps={LONGFORM_SHOWCASE_CONFIG.fps}
        width={LONGFORM_SHOWCASE_CONFIG.width}
        height={LONGFORM_SHOWCASE_CONFIG.height}
      />
      <Composition
        id="LifethingsPart6"
        component={LifethingsPart6}
        durationInFrames={LIFETHINGS_PART_6_CONFIG.totalFrames}
        fps={LIFETHINGS_PART_6_CONFIG.fps}
        width={LIFETHINGS_PART_6_CONFIG.width}
        height={LIFETHINGS_PART_6_CONFIG.height}
      />
      <Composition
        id="MoneyManagementPart15"
        component={MoneyManagementPart15}
        durationInFrames={MONEY_MANAGEMENT_PART_15_CONFIG.totalFrames}
        fps={MONEY_MANAGEMENT_PART_15_CONFIG.fps}
        width={MONEY_MANAGEMENT_PART_15_CONFIG.width}
        height={MONEY_MANAGEMENT_PART_15_CONFIG.height}
      />
      <Composition
        id="LifethingsPart5"
        component={LifethingsPart5}
        durationInFrames={LIFETHINGS_PART_5_CONFIG.totalFrames}
        fps={LIFETHINGS_PART_5_CONFIG.fps}
        width={LIFETHINGS_PART_5_CONFIG.width}
        height={LIFETHINGS_PART_5_CONFIG.height}
      />
      <Composition
        id="LearnMoneyPart3"
        component={LearnMoneyPart3}
        durationInFrames={LEARN_MONEY_PART_3_CONFIG.totalFrames}
        fps={LEARN_MONEY_PART_3_CONFIG.fps}
        width={LEARN_MONEY_PART_3_CONFIG.width}
        height={LEARN_MONEY_PART_3_CONFIG.height}
      />
      <Composition
        id="MoneyManagementPart14"
        component={MoneyManagementPart14}
        durationInFrames={MONEY_MANAGEMENT_PART_14_CONFIG.totalFrames}
        fps={MONEY_MANAGEMENT_PART_14_CONFIG.fps}
        width={MONEY_MANAGEMENT_PART_14_CONFIG.width}
        height={MONEY_MANAGEMENT_PART_14_CONFIG.height}
      />
      <Composition
        id="LifethingsPart4"
        component={LifethingsPart4}
        durationInFrames={LIFETHINGS_PART_4_CONFIG.totalFrames}
        fps={LIFETHINGS_PART_4_CONFIG.fps}
        width={LIFETHINGS_PART_4_CONFIG.width}
        height={LIFETHINGS_PART_4_CONFIG.height}
      />
      <Composition
        id="LearnMoneyPart2"
        component={LearnMoneyPart2}
        durationInFrames={LEARN_MONEY_PART_2_CONFIG.totalFrames}
        fps={LEARN_MONEY_PART_2_CONFIG.fps}
        width={LEARN_MONEY_PART_2_CONFIG.width}
        height={LEARN_MONEY_PART_2_CONFIG.height}
      />
      <Composition
        id="LearnMoneyPart1"
        component={LearnMoneyPart1}
        durationInFrames={LEARN_MONEY_PART_1_CONFIG.totalFrames}
        fps={LEARN_MONEY_PART_1_CONFIG.fps}
        width={LEARN_MONEY_PART_1_CONFIG.width}
        height={LEARN_MONEY_PART_1_CONFIG.height}
      />
      <Composition
        id="KineticShowcase"
        component={KineticShowcase}
        durationInFrames={KINETIC_SHOWCASE_CONFIG.totalFrames}
        fps={KINETIC_SHOWCASE_CONFIG.fps}
        width={KINETIC_SHOWCASE_CONFIG.width}
        height={KINETIC_SHOWCASE_CONFIG.height}
      />
      <Composition
        id="BnplTrap"
        component={BnplTrap}
        durationInFrames={BNPL_TRAP_CONFIG.totalFrames}
        fps={BNPL_TRAP_CONFIG.fps}
        width={BNPL_TRAP_CONFIG.width}
        height={BNPL_TRAP_CONFIG.height}
      />
      <Composition
        id="LifethingsPart3"
        component={LifethingsPart3}
        durationInFrames={LIFETHINGS_PART_3_CONFIG.totalFrames}
        fps={LIFETHINGS_PART_3_CONFIG.fps}
        width={LIFETHINGS_PART_3_CONFIG.width}
        height={LIFETHINGS_PART_3_CONFIG.height}
      />
      <Composition
        id="LifethingsPart2"
        component={LifethingsPart2}
        durationInFrames={LIFETHINGS_PART_2_CONFIG.totalFrames}
        fps={LIFETHINGS_PART_2_CONFIG.fps}
        width={LIFETHINGS_PART_2_CONFIG.width}
        height={LIFETHINGS_PART_2_CONFIG.height}
      />
      <Composition
        id="LifethingsPart1"
        component={LifethingsPart1}
        durationInFrames={LIFETHINGS_PART_1_CONFIG.totalFrames}
        fps={LIFETHINGS_PART_1_CONFIG.fps}
        width={LIFETHINGS_PART_1_CONFIG.width}
        height={LIFETHINGS_PART_1_CONFIG.height}
      />
      <Composition
        id="CarPaymentTrap"
        component={CarPaymentTrap}
        durationInFrames={CAR_PAYMENT_TRAP_CONFIG.totalFrames}
        fps={CAR_PAYMENT_TRAP_CONFIG.fps}
        width={CAR_PAYMENT_TRAP_CONFIG.width}
        height={CAR_PAYMENT_TRAP_CONFIG.height}
      />
      <Composition
        id="HsaVault"
        component={HsaVault}
        durationInFrames={HSA_VAULT_CONFIG.totalFrames}
        fps={HSA_VAULT_CONFIG.fps}
        width={HSA_VAULT_CONFIG.width}
        height={HSA_VAULT_CONFIG.height}
      />
      <Composition
        id="TimeToRun"
        component={TimeToRun}
        durationInFrames={TIME_TO_RUN_CONFIG.totalFrames}
        fps={TIME_TO_RUN_CONFIG.fps}
        width={TIME_TO_RUN_CONFIG.width}
        height={TIME_TO_RUN_CONFIG.height}
      />
      <Composition
        id="OnePercentFee"
        component={OnePercentFee}
        durationInFrames={ONE_PERCENT_FEE_CONFIG.totalFrames}
        fps={ONE_PERCENT_FEE_CONFIG.fps}
        width={ONE_PERCENT_FEE_CONFIG.width}
        height={ONE_PERCENT_FEE_CONFIG.height}
      />
      <Composition
        id="RothOrchard"
        component={RothOrchard}
        durationInFrames={ROTH_ORCHARD_CONFIG.totalFrames}
        fps={ROTH_ORCHARD_CONFIG.fps}
        width={ROTH_ORCHARD_CONFIG.width}
        height={ROTH_ORCHARD_CONFIG.height}
      />
      <Composition
        id="LegalDouble"
        component={LegalDouble}
        durationInFrames={LEGAL_DOUBLE_CONFIG.totalFrames}
        fps={LEGAL_DOUBLE_CONFIG.fps}
        width={LEGAL_DOUBLE_CONFIG.width}
        height={LEGAL_DOUBLE_CONFIG.height}
      />
      <Composition
        id="HighestReturn"
        component={HighestReturn}
        durationInFrames={HIGHEST_RETURN_CONFIG.totalFrames}
        fps={HIGHEST_RETURN_CONFIG.fps}
        width={HIGHEST_RETURN_CONFIG.width}
        height={HIGHEST_RETURN_CONFIG.height}
      />
      <Composition
        id="CompoundEngine"
        component={CompoundEngine}
        durationInFrames={COMPOUND_CONFIG.totalFrames}
        fps={COMPOUND_CONFIG.fps}
        width={COMPOUND_CONFIG.width}
        height={COMPOUND_CONFIG.height}
      />
      <Composition
        id="ThreeBucketsBudget"
        component={ThreeBucketsBudget}
        durationInFrames={BUCKETS_CONFIG.totalFrames}
        fps={BUCKETS_CONFIG.fps}
        width={BUCKETS_CONFIG.width}
        height={BUCKETS_CONFIG.height}
      />
      <Composition
        id="FiftyPercentRaiseRule"
        component={FiftyPercentRaiseRule}
        durationInFrames={TIMING.totalFrames}
        fps={TIMING.fps}
        width={TIMING.width}
        height={TIMING.height}
      />
      <Composition
        id="IPhoneTimeline"
        component={IPhoneTimeline}
        durationInFrames={1200}
        fps={30}
        width={1920}
        height={1080}
      />
      <MyComposition />
    </>
  );
};
