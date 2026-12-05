import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface ShowcaseHeroProps {
  sceneId: number;
  peakFrame?: number;
}

/**
 * Editorial SVG visual sculptures paired to each KineticShowcase scene.
 * Strictly obeys Zero-Blank-Frame (opacity > 0 at localFrame = 0) and Golden Action Box bounds.
 */
export const ShowcaseHero: React.FC<ShowcaseHeroProps> = ({
  sceneId,
  peakFrame = 90,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.9 },
  });
  const baseOpacity = interpolate(frame, [0, 8], [0.84, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterScale = interpolate(enter, [0, 1], [0.93, 1]);

  if (sceneId === 1) {
    // Scene 1: Resonant Glass Tension Prism heating toward crimson shatter
    const heat = interpolate(frame, [20, peakFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const post = Math.max(0, frame - peakFrame);
    const split = interpolate(post, [0, 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const strokeCol = heat > 0.55 ? "#D32F2F" : "#FFFFFF";
    const glowOp = 0.14 + heat * 0.34;

    return (
      <div
        style={{
          width: 900,
          height: 460,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: baseOpacity,
          transform: `scale(${enterScale})`,
        }}
      >
        <svg width={520} height={360} viewBox="0 0 520 360" fill="none">
          <defs>
            <radialGradient id="ks-heat-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#D32F2F" stopOpacity={glowOp} />
              <stop offset="100%" stopColor="#D32F2F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="260" cy="180" r="150" fill="url(#ks-heat-glow)" />
          {/* Left fractured half */}
          <g transform={`translate(${-split * 26}, ${-split * 10}) rotate(${-split * 7} 260 180)`}>
            <polygon
              points="260,42 150,180 260,318 242,180"
              fill="rgba(255,255,255,0.06)"
              stroke={strokeCol}
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </g>
          {/* Right fractured half */}
          <g transform={`translate(${split * 32}, ${split * 8}) rotate(${split * 9} 260 180)`}>
            <polygon
              points="260,42 370,180 260,318 278,180"
              fill={heat > 0.5 ? "rgba(211,47,47,0.16)" : "rgba(255,255,255,0.08)"}
              stroke={strokeCol}
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </g>
          {/* Center stress seam */}
          <line
            x1="260"
            y1="48"
            x2="260"
            y2="312"
            stroke="#FFFFFF"
            strokeOpacity={0.35 + heat * 0.65}
            strokeWidth={1.5 + heat * 2}
            strokeDasharray="6 6"
          />
        </svg>
      </div>
    );
  }

  if (sceneId === 2) {
    // Scene 2: Twin Kinetic Blocks colliding on Light Studio Cyc
    const dt = frame - peakFrame;
    const approach = interpolate(frame, [Math.max(0, peakFrame - 14), peakFrame], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const recoil =
      dt >= 0
        ? spring({ frame: dt, fps, config: { damping: 12, stiffness: 250, mass: 0.8 } })
        : 0;
    const gap = dt < 0 ? interpolate(approach, [0, 1], [115, 2]) : interpolate(recoil, [0, 1], [2, 28]);
    const flashOp = dt >= 0 && dt < 16 ? Math.exp(-dt * 0.25) : 0;

    return (
      <div
        style={{
          width: 900,
          height: 460,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: baseOpacity,
          transform: `scale(${enterScale})`,
        }}
      >
        <svg width={560} height={360} viewBox="0 0 560 360" fill="none">
          {/* Studio Ground Rail */}
          <line x1="70" y1="278" x2="490" y2="278" stroke="#191919" strokeOpacity="0.22" strokeWidth="2" />
          {/* Left Charcoal Block */}
          <g transform={`translate(${-gap}, 0)`}>
            <rect x="130" y="106" width="126" height="148" rx="14" fill="#191919" />
            <rect x="148" y="126" width="38" height="8" rx="4" fill="#EBEBEB" fillOpacity="0.4" />
          </g>
          {/* Right Crimson Block */}
          <g transform={`translate(${gap}, 0)`}>
            <rect x="304" y="106" width="126" height="148" rx="14" fill="#D32F2F" />
            <rect x="374" y="126" width="38" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.5" />
          </g>
          {/* Seam Spark Ring */}
          {flashOp > 0.02 && (
            <g opacity={flashOp}>
              <circle cx="280" cy="180" r={18 + (1 - flashOp) * 58} stroke="#D32F2F" strokeWidth="3.5" />
              <line x1="280" y1="84" x2="280" y2="276" stroke="#191919" strokeWidth="2.5" strokeDasharray="5 5" />
            </g>
          )}
        </svg>
      </div>
    );
  }

  if (sceneId === 3) {
    // Scene 3: Elastic Acoustic Wave & 3D Flip Reticle on Deep Emerald
    const stretchPhase = Math.sin((frame / 28) * Math.PI) * 0.22;
    const rot = interpolate(frame, [0, 180], [0, 35], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          width: 900,
          height: 460,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: baseOpacity,
          transform: `scale(${enterScale})`,
        }}
      >
        <svg width={560} height={360} viewBox="0 0 560 360" fill="none">
          <g transform={`translate(280, 180) scale(${1 + stretchPhase}, ${1 - stretchPhase * 0.35})`}>
            <rect
              x="-140"
              y="-82"
              width="280"
              height="164"
              rx="82"
              stroke="#FFFFFF"
              strokeOpacity="0.82"
              strokeWidth="3"
              fill="rgba(255,255,255,0.06)"
            />
            <rect
              x="-94"
              y="-52"
              width="188"
              height="104"
              rx="52"
              stroke="#C8E6D9"
              strokeWidth="2"
              strokeDasharray="8 8"
              transform={`rotate(${rot})`}
            />
            <circle cx="0" cy="0" r="18" fill="#FFFFFF" />
          </g>
        </svg>
      </div>
    );
  }

  // Scene 4: Resolution Precision Crosshair & Cyan Halo
  const pulse = 1 + Math.sin((frame / 36) * Math.PI) * 0.04;
  return (
    <div
      style={{
        width: 900,
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: baseOpacity,
        transform: `scale(${enterScale * pulse})`,
      }}
    >
      <svg width={520} height={360} viewBox="0 0 520 360" fill="none">
        <defs>
          <radialGradient id="ks-cyan-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="180" r="145" fill="url(#ks-cyan-glow)" />
        <circle cx="260" cy="180" r="102" stroke="#00E5FF" strokeWidth="2.5" strokeOpacity="0.72" />
        <circle cx="260" cy="180" r="64" stroke="#FFF0BD" strokeWidth="2" strokeDasharray="6 8" />
        <line x1="260" y1="54" x2="260" y2="306" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.5" />
        <line x1="134" y1="180" x2="386" y2="180" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.5" />
        <circle cx="260" cy="180" r="12" fill="#00E5FF" />
      </svg>
    </div>
  );
};
