import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, TIMING, TransitionType } from "../constants";

interface TransitionOverlayProps {
  type: TransitionType;
  accentColor?: string;
  nextSceneType?: "dark-void" | "light-studio" | "jewel-tone";
}

export const TransitionOverlay: React.FC<TransitionOverlayProps> = ({
  type,
  accentColor = COLORS.wealthGold,
}) => {
  const frame = useCurrentFrame();
  const transitionStart = TIMING.sceneFrames - 12; // Start at frame 75 of 87

  if (type === "none" || frame < transitionStart) {
    return null;
  }

  // DIAGONAL BAR SLICE (10 frames)
  if (type === "diagonal-slice") {
    const progress = interpolate(frame, [transitionStart, TIMING.sceneFrames], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 100,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-50%",
            left: "-50%",
            width: "200%",
            height: "200%",
            background: `linear-gradient(135deg, transparent ${100 - progress}%, ${accentColor} ${100 - progress + 2}%, ${COLORS.voidBlack} ${100 - progress + 8}%)`,
            boxShadow: `0 0 60px ${accentColor}`,
          }}
        />
      </div>
    );
  }

  // BLACK HOLE IRIS EXPANSION (10-12 frames)
  if (type === "black-hole-iris") {
    // easeInExpo(t) = 2^(10t - 10)
    const normalizedTime = interpolate(frame, [transitionStart, TIMING.sceneFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const expoProgress = normalizedTime === 0 ? 0 : Math.pow(2, 10 * normalizedTime - 10);
    const radius = expoProgress * 1600;

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: radius * 2,
            height: radius * 2,
            borderRadius: "50%",
            backgroundColor: COLORS.voidBlack,
            boxShadow: `0 0 60px ${COLORS.voidBlack}, inset 0 0 40px rgba(0, 229, 255, 0.4)`,
          }}
        />
      </div>
    );
  }

  // HORIZONTAL WHIP PAN (8-10 frames)
  if (type === "whip-pan") {
    const progress = interpolate(frame, [transitionStart, TIMING.sceneFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.7, 0, 0.84, 0),
    });

    const shiftX = progress * -1080;
    const blur = progress * 24;

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 100,
          backgroundColor: COLORS.voidBlack,
          opacity: progress * 0.95,
          translate: `${shiftX}px 0`,
          filter: `blur(${blur}px)`,
        }}
      />
    );
  }

  // FLOOR DIVE (10-12 frames)
  if (type === "floor-dive") {
    // Accelerates violently toward the floor
    const progress = interpolate(frame, [transitionStart, TIMING.sceneFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.7, 0, 0.84, 0),
    });

    const diveScale = interpolate(progress, [0, 1], [1, 2.2]);
    const diveY = interpolate(progress, [0, 1], [0, -1400]);

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 100,
          backgroundColor: COLORS.voidBlack,
          opacity: progress,
          scale: diveScale,
          translate: `0px ${diveY}px`,
        }}
      />
    );
  }

  // EPIPHANY FLASH (8 frames)
  if (type === "epiphany-flash") {
    const flashProgress = interpolate(frame, [transitionStart, TIMING.sceneFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    let flashOpacity = 0;
    if (flashProgress < 0.4) {
      flashOpacity = interpolate(flashProgress, [0, 0.4], [0, 0.35]);
    } else if (flashProgress < 0.8) {
      flashOpacity = interpolate(flashProgress, [0.4, 0.8], [0.35, 0.9]);
    } else {
      flashOpacity = 1;
    }

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 100,
          backgroundColor: "#FFFFFF",
          opacity: flashOpacity,
          mixBlendMode: "screen",
        }}
      />
    );
  }

  // 3D PERSPECTIVE Z-TUMBLE (10-12 frames)
  if (type === "z-tumble") {
    const tumbleProgress = interpolate(frame, [transitionStart, TIMING.sceneFrames], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    });

    const rotX = tumbleProgress * 25;
    const rotY = tumbleProgress * -15;
    const fadeOut = tumbleProgress * 0.95;

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 100,
          perspective: 1000,
          backgroundColor: COLORS.voidBlack,
          opacity: fadeOut,
          transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(-200px)`,
        }}
      />
    );
  }

  return null;
};
