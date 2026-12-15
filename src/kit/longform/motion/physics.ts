import { spring } from "remotion";

export const MOTION_FPS = 60;

export const SPRING_PRESETS = {
  snappyPop: { damping: 12, stiffness: 200, mass: 0.8 },
  heavySlam: { damping: 15, stiffness: 280, mass: 1.2 },
  smoothSlide: { damping: 18, stiffness: 140, mass: 0.9 },
} as const;

export type SpringPresetName = keyof typeof SPRING_PRESETS;

/**
 * Compute an After Effects-style spring value (0 -> 1) at 60 FPS.
 * Preserves Zero-Blank-Frame invariant when startFrame === 0 and frame === 0.
 */
export function getMotionSpring(
  frame: number,
  startFrame = 0,
  preset: SpringPresetName = "snappyPop",
  fps: number = MOTION_FPS
): number {
  if (startFrame === 0 && frame === 0) {
    return 1;
  }
  const local = frame - startFrame;
  if (local < 0) return 0;
  return spring({
    frame: local,
    fps,
    config: SPRING_PRESETS[preset],
  });
}

/** Smooth continuous vertical idle float after object settles. */
export function getIdleFloat(frame: number, speed = 24, amplitudePx = 8): number {
  return Math.sin(frame / speed) * amplitudePx;
}

/** Subtle continuous breathing scale pulse. */
export function getIdlePulse(frame: number, speed = 20, amplitude = 0.025): number {
  return 1 + Math.sin(frame / speed) * amplitude;
}
