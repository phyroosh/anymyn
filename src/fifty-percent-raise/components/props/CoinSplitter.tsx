import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";
import { CoinStack, GoldCoin } from "./GoldCoin";

export const CoinSplitter: React.FC<{
  dualChannels?: boolean;
}> = ({ dualChannels = false }) => {
  const frame = useCurrentFrame();

  // Knife / divider descends
  const sliceProgress = interpolate(frame, [4, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Split separation
  const splitProgress = interpolate(frame, [18, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const splitGap = splitProgress * 140;

  return (
    <div
      style={{
        position: "relative",
        width: 680,
        height: 600,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Precision Dividing Brass Blade */}
      <div
        style={{
          position: "absolute",
          top: interpolate(sliceProgress, [0, 1], [40, 140]),
          width: 8,
          height: 180,
          background: `linear-gradient(to bottom, #FFE082, ${COLORS.wealthGold}, #8A5A0A)`,
          borderRadius: 4,
          boxShadow: `0 0 25px ${COLORS.electricCyan}`,
          zIndex: 20,
        }}
      />

      {/* Electric Cyan Laser Slicing Line */}
      {sliceProgress > 0.8 && (
        <div
          style={{
            position: "absolute",
            width: 4,
            height: 380,
            backgroundColor: COLORS.electricCyan,
            boxShadow: `0 0 24px ${COLORS.electricCyan}, 0 0 8px #FFF`,
            zIndex: 15,
          }}
        />
      )}

      {/* Two Equal Portions Moving Symmetrically Left & Right */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: splitGap,
          marginTop: 60,
        }}
      >
        {/* Left 50% Portion (Future You) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            translate: `${-splitGap / 2}px 0`,
          }}
        >
          {dualChannels ? (
            <CoinStack count={6} coinSize={160} spacing={16} glow={true} />
          ) : (
            <GoldCoin size={220} label="50%" glow={true} />
          )}
          {splitProgress > 0.5 && (
            <div
              style={{
                marginTop: 20,
                fontSize: 16,
                fontWeight: 800,
                color: COLORS.electricCyan,
                letterSpacing: "0.2em",
              }}
            >
              FUTURE YOU
            </div>
          )}
        </div>

        {/* Right 50% Portion (Lifestyle Upgrade) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            translate: `${splitGap / 2}px 0`,
          }}
        >
          {dualChannels ? (
            <CoinStack count={6} coinSize={160} spacing={16} glow={false} />
          ) : (
            <GoldCoin size={220} label="50%" glow={false} />
          )}
          {splitProgress > 0.5 && (
            <div
              style={{
                marginTop: 20,
                fontSize: 16,
                fontWeight: 800,
                color: COLORS.wealthGold,
                letterSpacing: "0.2em",
              }}
            >
              LIFESTYLE
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
