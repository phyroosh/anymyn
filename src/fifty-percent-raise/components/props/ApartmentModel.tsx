import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";

export const ApartmentModel: React.FC<{
  crowdedTable?: boolean;
}> = ({ crowdedTable = false }) => {
  const frame = useCurrentFrame();

  // Walls expand outward
  const expandProgress = interpolate(frame, [4, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const wallWidth = interpolate(expandProgress, [0, 1], [300, 480]);
  const wallHeight = interpolate(expandProgress, [0, 1], [220, 320]);
  const keyEntryX = interpolate(expandProgress, [0, 1], [100, 0]);

  return (
    <div
      style={{
        position: "relative",
        width: 680,
        height: 600,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* 3D Isometric Architectural Floorplan */}
      <div
        style={{
          width: wallWidth,
          height: wallHeight,
          backgroundColor: "rgba(10, 37, 64, 0.45)",
          borderRadius: 24,
          border: `3px solid ${COLORS.wealthGold}`,
          boxShadow: `0 30px 80px rgba(0, 0, 0, 0.5), inset 0 0 40px rgba(0, 229, 255, 0.2)`,
          position: "relative",
          transform: "perspective(800px) rotateX(25deg) rotateY(-12deg)",
          display: "flex",
          flexDirection: "column",
          padding: 24,
        }}
      >
        {/* Interior Rooms Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gridTemplateRows: "1fr 1fr",
            gap: 16,
            height: "100%",
          }}
        >
          {/* Living Room */}
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              borderRadius: 12,
              border: "1px dashed rgba(255, 255, 255, 0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              color: "#FFF",
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            LIVING + BALCONY
          </div>

          {/* Master Bedroom */}
          <div
            style={{
              backgroundColor: "rgba(245, 186, 66, 0.12)",
              borderRadius: 12,
              border: `1px solid ${COLORS.wealthGold}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 14,
              color: COLORS.wealthGold,
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            MASTER SUITE
          </div>

          {/* Luxury Kitchen */}
          <div
            style={{
              backgroundColor: "rgba(0, 229, 255, 0.1)",
              borderRadius: 12,
              border: "1px dashed rgba(0, 229, 255, 0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              color: COLORS.electricCyan,
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            MODERN KITCHEN
          </div>

          {/* Walk-in Closet */}
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              borderRadius: 12,
              border: "1px dashed rgba(255, 255, 255, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              color: "rgba(255, 255, 255, 0.6)",
              fontWeight: 600,
            }}
          >
            WALK-IN CLOSET
          </div>
        </div>
      </div>

      {/* Gold Key Floating Entry */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          right: 60,
          display: "flex",
          alignItems: "center",
          gap: 12,
          translate: `${keyEntryX}px 0`,
          filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.5))",
        }}
      >
        <svg width="120" height="60" viewBox="0 0 120 60">
          <circle cx="30" cy="30" r="20" fill="none" stroke={COLORS.wealthGold} strokeWidth="6" />
          <line x1="50" y1="30" x2="110" y2="30" stroke={COLORS.wealthGold} strokeWidth="7" strokeLinecap="round" />
          <line x1="85" y1="30" x2="85" y2="46" stroke={COLORS.wealthGold} strokeWidth="6" strokeLinecap="round" />
          <line x1="102" y1="30" x2="102" y2="44" stroke={COLORS.wealthGold} strokeWidth="6" strokeLinecap="round" />
        </svg>
      </div>

      {/* Crowded Lifestyle Items (Scene 10) */}
      {crowdedTable && (
        <>
          {/* Ceramic Coffee Mug */}
          <div
            style={{
              position: "absolute",
              top: 30,
              left: 40,
              width: 110,
              height: 120,
              backgroundColor: "#FFF",
              borderRadius: 18,
              border: "3px solid #E0E0E0",
              boxShadow: "0 16px 36px rgba(0,0,0,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 70,
                height: 70,
                borderRadius: "50%",
                backgroundColor: "#422817",
                border: "4px solid #C4A482",
              }}
            />
          </div>

          {/* Restaurant ticket & bills */}
          <div
            style={{
              position: "absolute",
              top: 80,
              right: 40,
              width: 140,
              height: 90,
              backgroundColor: "#FFF",
              borderRadius: 8,
              boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
              padding: 10,
              fontSize: 10,
              fontFamily: "monospace",
              color: COLORS.warningCoral,
              transform: "rotate(16deg)",
            }}
          >
            <div>RENT INCREASE</div>
            <div style={{ fontWeight: 800, fontSize: 13, marginTop: 4 }}>+₹12,000</div>
          </div>
        </>
      )}
    </div>
  );
};
