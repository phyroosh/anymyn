import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { CoinStack } from "./GoldCoin";

export const BalanceScale: React.FC = () => {
  const frame = useCurrentFrame();

  // Balance scale tipping animation
  const tipProgress = interpolate(frame, [8, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Left pan sinks (heavier income side) or right pan sinks (security drops)
  // Blueprint: "Income side rises, Safety side sinks"
  const beamAngle = interpolate(tipProgress, [0, 1], [0, -18]);
  const leftPanY = interpolate(tipProgress, [0, 1], [0, -50]);
  const rightPanY = interpolate(tipProgress, [0, 1], [0, 50]);

  return (
    <div
      style={{
        position: "relative",
        width: 680,
        height: 560,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Central Brass Fulcrum Post */}
      <div
        style={{
          width: 24,
          height: 380,
          background: `linear-gradient(to right, #8A5A0A, #F5BA42, #FFF2B2, #8A5A0A)`,
          borderRadius: 12,
          position: "relative",
          zIndex: 5,
          boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
        }}
      >
        {/* Base of Scale */}
        <div
          style={{
            position: "absolute",
            bottom: -30,
            left: -80,
            width: 184,
            height: 48,
            borderRadius: "50%",
            background: `radial-gradient(ellipse at 50% 30%, #F5BA42 0%, #8A5A0A 100%)`,
            border: "2px solid #FFE082",
            boxShadow: "0 12px 30px rgba(0,0,0,0.7)",
          }}
        />

        {/* Top Pivot Joint */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: -16,
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: `radial-gradient(circle, #FFF2B2 0%, #D4931C 70%, #664104 100%)`,
            border: "2px solid #FFF",
            boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
          }}
        />
      </div>

      {/* Rotating Scale Beam */}
      <div
        style={{
          position: "absolute",
          top: 140,
          width: 520,
          height: 18,
          background: `linear-gradient(to right, #8A5A0A, #F5BA42, #FFF2B2, #F5BA42, #8A5A0A)`,
          borderRadius: 9,
          transform: `rotate(${beamAngle}deg)`,
          transformOrigin: "center center",
          zIndex: 6,
          boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
        }}
      >
        {/* Left Pan Chains & Plate (Income Side) */}
        <div
          style={{
            position: "absolute",
            left: 20,
            top: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            translate: `0px ${leftPanY}px`,
          }}
        >
          {/* Chains */}
          <div
            style={{
              width: 110,
              height: 120,
              borderLeft: "2px dashed #F5BA42",
              borderRight: "2px dashed #F5BA42",
              borderTop: "none",
              borderBottom: "none",
            }}
          />
          {/* Brass Plate */}
          <div
            style={{
              width: 170,
              height: 24,
              borderRadius: "50%",
              background: `radial-gradient(ellipse, #F5BA42 0%, #8A5A0A 100%)`,
              border: "2px solid #FFE082",
              boxShadow: "0 12px 28px rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div style={{ marginTop: -80 }}>
              <CoinStack count={6} coinSize={90} spacing={10} glow={true} />
            </div>
          </div>
        </div>

        {/* Right Pan Chains & Damaged Safety Net (Safety Side) */}
        <div
          style={{
            position: "absolute",
            right: 20,
            top: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            translate: `0px ${rightPanY}px`,
          }}
        >
          {/* Chains */}
          <div
            style={{
              width: 110,
              height: 120,
              borderLeft: "2px dashed #E5484D",
              borderRight: "2px dashed #E5484D",
            }}
          />
          {/* Net Plate */}
          <div
            style={{
              width: 170,
              height: 24,
              borderRadius: "50%",
              background: `radial-gradient(ellipse, rgba(229, 72, 77, 0.4) 0%, rgba(10, 37, 64, 0.8) 100%)`,
              border: `2px solid ${COLORS.warningCoral}`,
              boxShadow: `0 12px 28px rgba(229, 72, 77, 0.35)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontSize: 11,
                color: COLORS.warningCoral,
                fontWeight: 800,
                letterSpacing: "0.1em",
              }}
            >
              BUFFER LOW
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
