import React from "react";
import { ApartmentModel } from "./ApartmentModel";
import { BalanceScale } from "./BalanceScale";
import { CoinSplitter } from "./CoinSplitter";
import { DinnerPlate } from "./DinnerPlate";
import { DualContainers } from "./DualContainers";
import { GlassCracking } from "./GlassCracking";
import { CoinStack, GoldCoin } from "./GoldCoin";
import { GrowingPlant } from "./GrowingPlant";
import { PipeLeak } from "./PipeLeak";
import { PodiumCoin } from "./PodiumCoin";
import { RacingCars } from "./RacingCars";
import { SalaryEnvelopes } from "./SalaryEnvelopes";
import { SavingsJar } from "./SavingsJar";
import { SavingsLedger } from "./SavingsLedger";
import { SilhouetteCharacter } from "./SilhouetteCharacter";
import { WealthCylinder } from "./WealthCylinder";

interface ScenePropProps {
  propType: string;
}

export const SceneProp: React.FC<ScenePropProps> = ({ propType }) => {
  switch (propType) {
    case "coin-stack-hero":
      return <CoinStack count={8} coinSize={240} spacing={24} glow={true} />;

    case "salary-envelopes":
      return <SalaryEnvelopes leftAmount="₹60,000" rightAmount="₹80,000" highlightRight={true} />;

    case "glass-cracking-coins":
      return <GlassCracking />;

    case "oversized-coin-podium":
      return <PodiumCoin />;

    case "salary-stack-rising":
      return <SalaryEnvelopes leftAmount="₹60,000" rightAmount="₹80,000" highlightRight={true} />;

    case "silhouette-desk":
      return <SilhouetteCharacter isRelaxed={false} />;

    case "dinner-plate":
      return <DinnerPlate showReceiptsOverload={false} />;

    case "empty-wallet-receipts":
      return <DinnerPlate showReceiptsOverload={true} />;

    case "expanding-apartment":
      return <ApartmentModel crowdedTable={false} />;

    case "table-items-growing":
      return <ApartmentModel crowdedTable={true} />;

    case "rolling-coin-macro":
    case "coin-off-table":
      return (
        <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <GoldCoin size={240} label="₹" glow={true} />
        </div>
      );

    case "emergency-buffer-jar":
      return <SavingsJar amount="₹90,000" hasCrack={true} hasSafetyNet={false} />;

    case "safety-net-shield":
      return <SavingsJar amount="₹90,000" hasCrack={false} hasSafetyNet={true} />;

    case "financial-journal":
      return <SavingsLedger isJump={false} />;

    case "towering-bills":
    case "calendar-bills":
      return (
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              width: 380,
              backgroundColor: "#FFF",
              borderRadius: 16,
              padding: 24,
              boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
              border: "2px solid #E5484D",
              fontFamily: "monospace",
              color: "#000",
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 18, color: "#E5484D", marginBottom: 8 }}>
              EXPENSES MOUNTING
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span>RENT & UTILITIES</span>
              <span>₹35,000</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span>DINING & LIFESTYLE</span>
              <span>₹22,000</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span>SUBSCRIPTIONS & EMIs</span>
              <span>₹18,000</span>
            </div>
            <div
              style={{
                borderTop: "2px solid #000",
                paddingTop: 8,
                fontWeight: 900,
                fontSize: 20,
                display: "flex",
                justifyContent: "space-between",
                color: "#E5484D",
              }}
            >
              <span>BURN RATE:</span>
              <span>₹75,000/mo</span>
            </div>
          </div>
          <div style={{ marginTop: 24 }}>
            <SavingsJar amount="₹90,000 (1.2 mos)" hasCrack={true} />
          </div>
        </div>
      );

    case "growing-income-stack":
      return <SilhouetteCharacter isRelaxed={false} />;

    case "tipping-balance-scale":
      return <BalanceScale />;

    case "cracking-protective-dome":
      return <SavingsJar amount="₹90,000" isDome={true} hasCrack={true} />;

    case "leaking-pipe":
      return <PipeLeak isFixed={false} />;

    case "wrench-closing-valve":
      return <PipeLeak isFixed={true} />;

    case "precision-coin-divider":
      return <CoinSplitter dualChannels={false} />;

    case "dual-channel-splitter":
      return <CoinSplitter dualChannels={true} />;

    case "payday-calendar-envelope":
      return <SalaryEnvelopes leftAmount="OLD PAY" rightAmount="PAYDAY 50/50" highlightRight={true} />;

    case "hand-splitting-coins":
      return <CoinSplitter dualChannels={true} />;

    case "dual-labelled-jars":
      return <DualContainers showLifestyleItems={false} />;

    case "lifestyle-still-life":
      return <DualContainers showLifestyleItems={true} />;

    case "ten-k-pedestal":
      return <PodiumCoin />;

    case "everyday-fun":
      return <DinnerPlate showReceiptsOverload={false} />;

    case "guilt-free-stamp":
      return <SilhouetteCharacter isRelaxed={true} withStamp={true} />;

    case "measured-equal-stacks":
      return <DualContainers showLifestyleItems={false} />;

    case "savings-ledger-entry":
      return <SavingsLedger isJump={false} />;

    case "monthly-savings-jump":
      return <SavingsLedger isJump={true} />;

    case "five-calendar-blocks":
      return <WealthCylinder isFiveYearCalendar={true} />;

    case "wealth-cylinder-scale":
      return <WealthCylinder isFiveYearCalendar={false} />;

    case "racing-cars-top":
      return <RacingCars sideView={false} />;

    case "racing-cars-side":
      return <RacingCars sideView={true} />;

    case "coin-splitter-return":
      return <CoinSplitter dualChannels={true} />;

    case "balanced-jars-overhead":
      return <DualContainers showLifestyleItems={false} />;

    case "plant-growth-pot":
      return <GrowingPlant showFullTableau={false} />;

    case "final-resolution-tableau":
      return <GrowingPlant showFullTableau={true} />;

    default:
      return <CoinStack count={6} coinSize={200} spacing={20} glow={true} />;
  }
};
