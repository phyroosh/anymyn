import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export interface FlashEvent {
  frame: number;
  color?: string;
  intensity?: number;
  durationFrames?: number;
}

export interface ImpactFlashProps {
  flashes: FlashEvent[];
}

/**
 * Brief 6-10 frame radial impact flash for shock reveals, shatters, or doubled wealth beats.
 * Confined inside the inner stage so outer safe margins remain untouched.
 */
export const ImpactFlash: React.FC<ImpactFlashProps> = ({ flashes }) => {
  const frame = useCurrentFrame();

  let activeAlpha = 0;
  let activeColor = "#FFFFFF";

  for (const fl of flashes) {
    const dur = fl.durationFrames ?? 10;
    const dt = frame - fl.frame;
    if (dt >= 0 && dt <= dur) {
      const alpha = interpolate(dt, [0, 2, dur], [0, fl.intensity ?? 0.28, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      if (alpha > activeAlpha) {
        activeAlpha = alpha;
        activeColor = fl.color ?? "#FFFFFF";
      }
    }
  }

  if (activeAlpha <= 0.005) return null;

  return (
    <AbsoluteFill
      style={{
        left: 110,
        right: 110,
        top: 75,
        bottom: 75,
        pointerEvents: "none",
        background: `radial-gradient(circle at center, ${activeColor} 0%, transparent 72%)`,
        opacity: activeAlpha,
      }}
    />
  );
};
