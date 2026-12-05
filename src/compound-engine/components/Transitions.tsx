import React from "react";
import { AbsoluteFill, interpolate } from "remotion";

export interface TransitionProps {
  progress: number; // 0 to 1 over transition duration
  type:
    | "diagonal_slice"
    | "black_hole_iris"
    | "whip_pan_right"
    | "whip_pan_left"
    | "whip_tilt_down"
    | "floor_dive"
    | "z_tumble"
    | "epiphany_flash"
    | "resolving_fade";
}

export const SceneTransitionOverlay: React.FC<TransitionProps> = ({
  progress,
  type,
}) => {
  if (progress <= 0) return null;

  switch (type) {
    case "diagonal_slice": {
      // 45° diagonal wipe bar at -45deg
      const p = interpolate(progress, [0, 1], [-100, 120]);
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 100 }}>
          <div
            style={{
              position: "absolute",
              top: "-50%",
              left: "-50%",
              width: "200%",
              height: "200%",
              background: `linear-gradient(-45deg, transparent 40%, rgba(255,255,255,0.95) 48%, rgba(8,8,8,0.98) 52%, rgba(8,8,8,1) 100%)`,
              transform: `translateY(${p}%)`,
              filter: `blur(${Math.sin(progress * Math.PI) * 16}px)`,
            }}
          />
        </AbsoluteFill>
      );
    }

    case "black_hole_iris": {
      // Exponential expanding dark circle from center
      const radius = interpolate(progress, [0, 1], [0, 180]);
      return (
        <AbsoluteFill style={{ pointerEvents: "none", zIndex: 100 }}>
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: `${radius}%`,
              height: `${radius}%`,
              borderRadius: "50%",
              backgroundColor: "#080808",
              boxShadow: "0 0 80px rgba(0,0,0,0.95)",
              filter: `blur(${Math.sin(progress * Math.PI) * 18}px)`,
            }}
          />
        </AbsoluteFill>
      );
    }

    case "whip_pan_right": {
      // Aggressive horizontal motion blur wipe (L -> R)
      const blur = Math.sin(progress * Math.PI) * 75;
      const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.95, 0]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(235,235,235, ${opacity})`,
            backdropFilter: blur > 1 ? `blur(${blur}px)` : "none",
          }}
        >
          {/* Horizontal motion streaks */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: Math.sin(progress * Math.PI) * 0.7,
              background:
                "repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(255,255,255,0.4) 42px, transparent 44px)",
            }}
          />
        </AbsoluteFill>
      );
    }

    case "whip_pan_left": {
      // Maximum velocity R -> L whip pan for the Emerald Pivot
      const blur = Math.sin(progress * Math.PI) * 90;
      const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.98, 0]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(8,91,58, ${opacity})`,
            backdropFilter: blur > 1 ? `blur(${blur}px)` : "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: Math.sin(progress * Math.PI) * 0.8,
              background:
                "repeating-linear-gradient(90deg, transparent, transparent 30px, rgba(255,255,255,0.5) 32px, transparent 35px)",
            }}
          />
        </AbsoluteFill>
      );
    }

    case "whip_tilt_down": {
      // 90° downward plunge
      const blur = Math.sin(progress * Math.PI) * 80;
      const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.95, 0]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(235,235,235, ${opacity})`,
            backdropFilter: blur > 1 ? `blur(${blur}px)` : "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: Math.sin(progress * Math.PI) * 0.7,
              background:
                "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(200,200,200,0.5) 42px, transparent 44px)",
            }}
          />
        </AbsoluteFill>
      );
    }

    case "floor_dive": {
      // Perspective zoom plunge through the floor
      const scale = interpolate(progress, [0, 1], [1, 2.2]);
      const opacity = interpolate(progress, [0, 0.7, 1], [0, 0.95, 1]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(8,8,8, ${opacity})`,
            transform: `scale(${scale})`,
            filter: `blur(${Math.sin(progress * Math.PI) * 20}px)`,
          }}
        />
      );
    }

    case "z_tumble": {
      // 3D perspective rotation tilt (25° Z-axis into darkness)
      const rot = interpolate(progress, [0, 1], [0, 25]);
      const scale = interpolate(progress, [0, 1], [1, 0.75]);
      const opacity = interpolate(progress, [0, 0.8, 1], [0, 0.85, 1]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            perspective: 1000,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: `rgba(8,8,8, ${opacity})`,
              transform: `rotate(${rot}deg) scale(${scale})`,
              transformOrigin: "bottom left",
              filter: `blur(${Math.sin(progress * Math.PI) * 15}px)`,
            }}
          />
        </AbsoluteFill>
      );
    }

    case "epiphany_flash": {
      // Optical bloom expansion to 100% whiteout
      const opacity = interpolate(
        progress,
        [0, 0.45, 0.65, 1],
        [0, 1, 1, 0]
      );
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(255,255,255, ${opacity})`,
            boxShadow: "0 0 120px rgba(255,255,255,1)",
          }}
        />
      );
    }

    case "resolving_fade": {
      // 45-frame smooth fade to pure black
      const opacity = interpolate(progress, [0, 1], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(0,0,0, ${opacity})`,
          }}
        />
      );
    }

    default:
      return null;
  }
};
