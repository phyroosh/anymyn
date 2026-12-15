import React from "react";
import { useCurrentFrame } from "remotion";
import { getSmoothMorphWindow } from "./physics";

export interface SmoothMorphSlotProps {
  startFrame: number;
  endFrame: number;
  exitFrames?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/**
 * Choreographed continuity slot: smoothly glides in and fades/scales out over
 * 26-34f using Easing.out(cubic) and full-precision GPU translate3d.
 */
export const SmoothMorphSlot: React.FC<SmoothMorphSlotProps> = ({
  startFrame,
  endFrame,
  exitFrames = 30,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const win = getSmoothMorphWindow(frame, startFrame, endFrame, exitFrames);
  if (!win.active) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: win.opacity,
        transform: `translate3d(0, ${win.yOffset}px, 0) scale(${win.scale})`,
        willChange: "transform, opacity",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
