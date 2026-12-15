import { Easing, interpolate, spring } from "remotion";

export const CHOREO_FPS = 60;

export const CHOREO_SPRINGS = {
  /** Critically damped silky glide, zero overshoot or stutter. */
  smoothGlide: { damping: 28, stiffness: 100, mass: 1.0, overshootClamping: true },
  /** Ultra-smooth gentle float-in for glass cases & UI elements. */
  softFloatIn: { damping: 32, stiffness: 80, mass: 1.15, overshootClamping: true },
} as const;

export type ChoreoSpringName = keyof typeof CHOREO_SPRINGS;

const SMOOTH_OUT_CUBIC = Easing.out(Easing.cubic);

/**
 * Critically damped spring (0 -> 1) at 60 FPS with Zero-Blank-Frame guard.
 */
export function getChoreoSpring(
  frame: number,
  startFrame = 0,
  preset: ChoreoSpringName = "smoothGlide",
  fps: number = CHOREO_FPS
): number {
  if (startFrame === 0 && frame === 0) {
    return 1;
  }
  const local = frame - startFrame;
  if (local < 0) return 0;
  return spring({
    frame: local,
    fps,
    config: CHOREO_SPRINGS[preset],
  });
}

/**
 * Smooth entrance + Easing.out(Easing.cubic) fade/scale exit (26-34f @ 60fps)
 * with zero quantization or abrupt pops.
 */
export function getSmoothMorphWindow(
  frame: number,
  startFrame: number,
  endFrame: number,
  exitFrames = 30
): { active: boolean; opacity: number; scale: number; yOffset: number } {
  const isInitial = startFrame === 0 && frame === 0;
  if (frame < startFrame || frame >= endFrame) {
    return { active: false, opacity: 0, scale: 0.97, yOffset: 0 };
  }

  const enterP = isInitial
    ? 1
    : interpolate(frame, [startFrame, startFrame + 28], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: SMOOTH_OUT_CUBIC,
      });

  const exitStart = Math.max(startFrame + 1, endFrame - exitFrames);
  const exitP =
    frame >= exitStart
      ? interpolate(frame, [exitStart, endFrame], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: SMOOTH_OUT_CUBIC,
        })
      : 0;

  const opacity = isInitial ? 1 : enterP * (1 - exitP);
  const scale = interpolate(enterP, [0, 1], [0.95, 1.0]) * interpolate(exitP, [0, 1], [1.0, 0.97]);
  const yOffset = (1 - enterP) * 20 - exitP * 12;

  return { active: opacity > 0.002, opacity, scale, yOffset };
}

/** Smooth continuous hover motion. */
export function getGentleHover(frame: number, speed = 46, amplitudePx = 5): number {
  return Math.sin(frame / speed) * amplitudePx;
}
