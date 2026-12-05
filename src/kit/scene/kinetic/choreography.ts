import {
  CameraImpulse,
  KineticBehavior,
  SceneLine,
  SceneMeta,
  TextSpan,
} from "../types";

/**
 * Selective Impact budget: keeping heavy physical moments at 1-2 per scene
 * preserves readability and makes hooks/punchlines land twice as hard.
 */
export const RECOMMENDED_MAX_PEAKS_PER_SCENE = 2;

const HEAVY_KINETIC_MODES: ReadonlyArray<KineticBehavior> = [
  "shatter",
  "slam",
  "collide",
  "scatter",
  "hinge_3d",
];

function countLinePeaks(line: SceneLine): number {
  const groups = [line.spans1, line.spans2, line.spans3];
  let total = 0;
  for (const spans of groups) {
    if (!spans) continue;
    for (const sp of spans) {
      if (
        sp.emphasisTier === "peak" ||
        (sp.kinetic && HEAVY_KINETIC_MODES.includes(sp.kinetic))
      ) {
        total += 1;
      }
    }
  }
  return total;
}

/** Counts peak / heavy kinetic actors across a scene's baseline lines and subBeats. */
export function countPeakWordsInScene(scene: SceneMeta): number {
  let count = countLinePeaks(scene.lines);
  if (scene.subBeats) {
    for (const sb of scene.subBeats) {
      count += countLinePeaks(sb.lines);
    }
  }
  return count;
}

/**
 * Maps a Whisper phonetic marker array ([P], [S], [!], [~]) to a recommended
 * expressive kinetic behavior when authoring a peak word.
 */
export function suggestKineticForWhisperMarkers(
  markers: string[],
  semanticRole: "friction" | "impact" | "growth" | "reveal" = "impact"
): KineticBehavior {
  const hasPeak = markers.includes("[!]");
  const hasPlosive = markers.includes("[P]");
  const hasSustain = markers.includes("[S]");
  const hasTail = markers.includes("[~]");

  if (semanticRole === "friction" && hasPeak) return "shatter";
  if (hasPeak && hasPlosive) return "slam";
  if (hasPeak && semanticRole === "reveal") return "hinge_3d";
  if (hasSustain && semanticRole === "growth") return "stretch";
  if (hasSustain && semanticRole === "friction") return "heat_up";
  if (hasTail) return "scatter";
  if (hasPlosive) return "type_strike";
  return "none";
}

/**
 * Creates a beat-locked CameraImpulse paired automatically to a physical word behavior.
 */
export function createCameraImpulseFromPeak(
  frameOffset: number,
  behavior: KineticBehavior,
  direction?: "left" | "right" | "up" | "down"
): CameraImpulse {
  switch (behavior) {
    case "shatter":
      return {
        frameOffset,
        type: "shake",
        intensity: 1.15,
        durationFrames: 16,
      };
    case "slam":
      return {
        frameOffset,
        type: "impact_jolt",
        intensity: 1.15,
        durationFrames: 14,
        direction: "down",
      };
    case "collide":
      return {
        frameOffset,
        type: "impact_jolt",
        intensity: 1.05,
        durationFrames: 14,
        direction: direction ?? "right",
      };
    case "hinge_3d":
      return {
        frameOffset,
        type: "tilt_kick",
        intensity: 0.9,
        durationFrames: 14,
        direction: direction === "left" ? "left" : "right",
      };
    default:
      return {
        frameOffset,
        type: "punch_in",
        intensity: 1.0,
        durationFrames: 16,
      };
  }
}

/** Helper to detect whether a span or its immediate neighbors require the kinetic renderer. */
export function spanNeedsKineticEngine(
  spans: TextSpan[],
  index: number
): boolean {
  const curr = spans[index];
  if (curr.kinetic && curr.kinetic !== "none") return true;
  const prev = index > 0 ? spans[index - 1] : undefined;
  if (prev?.kinetic && prev.kinetic !== "none") {
    const transfers =
      prev.kineticConfig?.transferImpactToNext ??
      (prev.kinetic === "shatter" || prev.kinetic === "collide");
    if (transfers) return true;
  }
  return false;
}
