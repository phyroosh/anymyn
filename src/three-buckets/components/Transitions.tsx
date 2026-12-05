import React from "react";
import { AbsoluteFill, interpolate } from "remotion";

export interface TransitionProps {
  progress: number; // 0 to 1 over transition duration
  type:
    | "diagonal_slice"
    | "diagonal_slice_rev"
    | "black_hole_iris"
    | "whip_pan_right"
    | "whip_pan_left"
    | "floor_dive"
    | "whip_tilt_down"
    | "epiphany_flash"
    | "z_tumble"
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

    case "diagonal_slice_rev": {
      // 45° reverse diagonal slice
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
              background: `linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.95) 48%, rgba(8,8,8,0.98) 52%, rgba(8,8,8,1) 100%)`,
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
              boxShadow: "0 0 80px rgba(0,0,0,0.9)",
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
            backdropFilter: `blur(${blur}px)`,
          }}
        />
      );
    }

    case "whip_pan_left": {
      // Aggressive horizontal motion blur wipe (R -> L)
      const blur = Math.sin(progress * Math.PI) * 75;
      const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.95, 0]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(8,91,58, ${opacity})`,
            backdropFilter: `blur(${blur}px)`,
          }}
        />
      );
    }

    case "whip_tilt_down": {
      // Snappy vertical motion blur wipe (top -> down)
      const blur = Math.sin(progress * Math.PI) * 75;
      const opacity = interpolate(progress, [0, 0.5, 1], [0, 0.95, 0]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(8,8,8, ${opacity})`,
            backdropFilter: `blur(${blur}px)`,
          }}
        />
      );
    }

    case "floor_dive": {
      // Zoom-down dive into floor
      const scale = interpolate(progress, [0, 1], [1, 2.2]);
      const opacity = interpolate(progress, [0, 0.7, 1], [0, 0.85, 1]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: `rgba(235,235,235, ${opacity})`,
            transform: `scale(${scale})`,
            filter: `blur(${progress * 30}px)`,
          }}
        />
      );
    }

    case "epiphany_flash": {
      // Full frame bloom flash to pure white
      const opacity = interpolate(progress, [0, 0.45, 1], [0, 1, 0]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: "#FFFFFF",
            opacity,
          }}
        />
      );
    }

    case "z_tumble": {
      // 3D rotation and fade into dark void
      const rot = interpolate(progress, [0, 1], [0, 25]);
      const opacity = interpolate(progress, [0, 0.4, 1], [0, 0.85, 1]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            perspective: 1200,
            backgroundColor: `rgba(8,8,8, ${opacity})`,
            transform: `rotateX(${rot}deg) scale(${1 - progress * 0.15})`,
          }}
        />
      );
    }

    case "resolving_fade": {
      // Smooth fade to pure black
      const opacity = interpolate(progress, [0, 1], [0, 1]);
      return (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            zIndex: 100,
            backgroundColor: "#000000",
            opacity,
          }}
        />
      );
    }

    default:
      return null;
  }
};
