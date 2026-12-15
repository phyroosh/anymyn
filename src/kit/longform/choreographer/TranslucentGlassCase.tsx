import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface TranslucentGlassCaseProps {
  width?: number;
  height?: number;
  accentColor: string;
  startFrame?: number;
  /** Optional frame where the glass case gently dissolves/lifts open. */
  dissolveStartFrame?: number;
  dissolveDuration?: number;
  isLightSurface?: boolean;
  children: React.ReactNode;
}

const SMOOTH_OUT = Easing.out(Easing.cubic);

/**
 * Pure Minimalist Glass Display Frame:
 * Clean crystal glass enclosure with subtle specular rim and zero header pills or extra text.
 */
export const TranslucentGlassCase: React.FC<TranslucentGlassCaseProps> = ({
  width = 480,
  height = 360,
  accentColor,
  startFrame = 0,
  dissolveStartFrame,
  dissolveDuration = 32,
  isLightSurface = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const isInitial = startFrame === 0;

  const enterP = isInitial
    ? 1
    : interpolate(frame, [startFrame, startFrame + 28], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: SMOOTH_OUT,
      });

  const dissolveP =
    dissolveStartFrame !== undefined && frame >= dissolveStartFrame
      ? interpolate(frame, [dissolveStartFrame, dissolveStartFrame + dissolveDuration], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: SMOOTH_OUT,
        })
      : 0;

  const caseOpacity = enterP * (1 - dissolveP);
  const caseDropY = (1 - enterP) * -28 - dissolveP * 20;
  const caseScale = interpolate(enterP, [0, 1], [0.96, 1.0]) * interpolate(dissolveP, [0, 1], [1.0, 1.04]);

  const glassBg = isLightSurface
    ? "linear-gradient(155deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.14) 55%, rgba(255,255,255,0.32) 100%)"
    : "linear-gradient(155deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 55%, rgba(255,255,255,0.07) 100%)";

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Hero object inside the glass space (100% razor-sharp) */}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>

      {/* Minimalist Crystal Glass Enclosure (zero extra pills or clutter) */}
      {caseOpacity > 0.005 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            borderRadius: 28,
            background: glassBg,
            border: `2px solid ${accentColor}77`,
            boxShadow: isLightSurface
              ? "0 20px 46px rgba(15,23,42,0.09), inset 0 1px 0 rgba(255,255,255,0.9)"
              : "0 24px 50px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.3)",
            opacity: caseOpacity,
            transform: `translate3d(0, ${caseDropY}px, 0) scale(${caseScale})`,
            willChange: "transform, opacity",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 18,
              right: 18,
              height: 3,
              borderRadius: 4,
              background: "linear-gradient(90deg, rgba(255,255,255,0.65) 0%, transparent 75%)",
            }}
          />
        </div>
      )}
    </div>
  );
};
