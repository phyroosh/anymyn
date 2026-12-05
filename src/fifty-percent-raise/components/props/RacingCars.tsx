import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { FONTS } from "../../fonts";

export const RacingCars: React.FC<{
  sideView?: boolean;
}> = ({ sideView = false }) => {
  const frame = useCurrentFrame();

  const raceProgress = interpolate(frame, [0, 87], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Expense car accelerates faster
  const expenseLeadX = interpolate(raceProgress, [0, 1], [0, 180]);
  const incomeLeadX = interpolate(raceProgress, [0, 1], [0, 80]);

  return (
    <div
      style={{
        position: "relative",
        width: 720,
        height: 520,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Race Track Lines */}
      <div
        style={{
          width: "100%",
          height: 4,
          backgroundColor: sideView ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)",
          marginBottom: 60,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -24,
            left: 20,
            fontSize: 14,
            fontWeight: 800,
            fontFamily: FONTS.condensedGothic,
            letterSpacing: "0.2em",
            color: COLORS.warningCoral,
          }}
        >
          LANE 1: EXPENSES
        </div>
      </div>

      {/* CAR 1: EXPENSES (Coral Red, Accelerating ahead) */}
      <div
        style={{
          position: "relative",
          width: 240,
          height: 100,
          backgroundColor: COLORS.warningCoral,
          borderRadius: "24px 70px 20px 20px",
          boxShadow: `0 16px 36px rgba(229, 72, 77, 0.45), 0 0 20px rgba(229, 72, 77, 0.3)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          translate: `${expenseLeadX}px 0`,
          marginBottom: 70,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.condensedGothic,
            fontSize: 22,
            fontWeight: 900,
            color: "#FFF",
            letterSpacing: "0.1em",
          }}
        >
          EXPENSES
        </div>
        {/* Wind-up key */}
        <div
          style={{
            position: "absolute",
            top: -20,
            right: 40,
            width: 28,
            height: 28,
            borderRadius: "50%",
            border: "4px solid #FFF",
          }}
        />
        {/* Wheels */}
        <div
          style={{
            position: "absolute",
            bottom: -16,
            left: 30,
            width: 38,
            height: 38,
            borderRadius: "50%",
            backgroundColor: "#111",
            border: "3px solid #888",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -16,
            right: 30,
            width: 38,
            height: 38,
            borderRadius: "50%",
            backgroundColor: "#111",
            border: "3px solid #888",
          }}
        />
      </div>

      {/* Track Line 2 */}
      <div
        style={{
          width: "100%",
          height: 4,
          backgroundColor: sideView ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)",
          marginBottom: 60,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -24,
            left: 20,
            fontSize: 14,
            fontWeight: 800,
            fontFamily: FONTS.condensedGothic,
            letterSpacing: "0.2em",
            color: COLORS.electricCyan,
          }}
        >
          LANE 2: INCOME
        </div>
      </div>

      {/* CAR 2: INCOME (Electric Cyan, Trailing behind) */}
      <div
        style={{
          position: "relative",
          width: 240,
          height: 100,
          backgroundColor: COLORS.electricCyan,
          borderRadius: "24px 70px 20px 20px",
          boxShadow: `0 16px 36px rgba(0, 229, 255, 0.45), 0 0 20px rgba(0, 229, 255, 0.3)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          translate: `${incomeLeadX}px 0`,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.condensedGothic,
            fontSize: 22,
            fontWeight: 900,
            color: "#000",
            letterSpacing: "0.1em",
          }}
        >
          INCOME
        </div>
        {/* Wheels */}
        <div
          style={{
            position: "absolute",
            bottom: -16,
            left: 30,
            width: 38,
            height: 38,
            borderRadius: "50%",
            backgroundColor: "#111",
            border: "3px solid #888",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -16,
            right: 30,
            width: 38,
            height: 38,
            borderRadius: "50%",
            backgroundColor: "#111",
            border: "3px solid #888",
          }}
        />
      </div>
    </div>
  );
};
