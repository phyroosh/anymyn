import { Easing, interpolate, random, spring } from "remotion";
import {
  CameraImpulse,
  KineticBehavior,
  TextSpan,
} from "../types";

export const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_QUAD = Easing.bezier(0.55, 0.085, 0.68, 0.53);

export const KINETIC_SPRINGS = {
  slam: { damping: 11, stiffness: 310, mass: 0.9 },
  elastic: { damping: 9, stiffness: 210, mass: 0.85 },
  recoil: { damping: 12, stiffness: 280, mass: 0.7 },
  hinge3d: { damping: 14, stiffness: 200, mass: 1.0 },
  snap: { damping: 20, stiffness: 260, mass: 0.7 },
} as const;

export const clamp01 = (v: number): number => Math.min(1, Math.max(0, v));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

interface RGB {
  r: number;
  g: number;
  b: number;
}

export function parseHexColor(hex: string): RGB {
  const clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    return {
      r: parseInt(clean[0] + clean[0], 16) || 0,
      g: parseInt(clean[1] + clean[1], 16) || 0,
      b: parseInt(clean[2] + clean[2], 16) || 0,
    };
  }
  const num = parseInt(clean.slice(0, 6), 16);
  if (Number.isNaN(num)) {
    return { r: 255, g: 255, b: 255 };
  }
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function interpolateHexColor(hexA: string, hexB: string, t: number): string {
  const p = clamp01(t);
  const a = parseHexColor(hexA);
  const b = parseHexColor(hexB);
  const r = Math.round(lerp(a.r, b.r, p));
  const g = Math.round(lerp(a.g, b.g, p));
  const bl = Math.round(lerp(a.b, b.b, p));
  return `rgb(${r}, ${g}, ${bl})`;
}

/**
 * 3-stage thermal ramp: base -> molten amber -> target crimson/impact -> white-hot flash.
 */
export function computeThermalColor(
  baseHex: string,
  impactHex: string,
  progress: number
): string {
  const p = clamp01(progress);
  if (p <= 0.01) return baseHex;
  if (p < 0.45) {
    return interpolateHexColor(baseHex, "#FF8F00", p / 0.45);
  }
  if (p < 0.85) {
    return interpolateHexColor("#FF8F00", impactHex, (p - 0.45) / 0.4);
  }
  return interpolateHexColor(impactHex, "#FFF0D6", (p - 0.85) / 0.15);
}

export interface ShatterShardSpec {
  id: number;
  clipPath: string;
  cxPct: number;
  cyPct: number;
  vx: number;
  vy: number;
  rotVel: number;
  gravity: number;
  delayFrames: number;
}

/**
 * Generates 8 gap-free tessellating triangular shards covering 0..100% of a word's bounds.
 */
export function getShatterShards(
  seedKey: string,
  direction: "left" | "right" | "up" | "down" | "center",
  intensity: number
): ShatterShardSpec[] {
  const jx1 = 30 + random(`${seedKey}-jx1`) * 12; // ~30-42%
  const jy1 = 42 + random(`${seedKey}-jy1`) * 16; // ~42-58%
  const jx2 = 60 + random(`${seedKey}-jx2`) * 12; // ~60-72%
  const jy2 = 40 + random(`${seedKey}-jy2`) * 18; // ~40-58%

  const p0 = [0, 0];
  const p1 = [50 + (random(`${seedKey}-top`) - 0.5) * 14, 0];
  const p2 = [100, 0];
  const p3 = [100, 100];
  const p4 = [50 + (random(`${seedKey}-bot`) - 0.5) * 14, 100];
  const p5 = [0, 100];
  const c1 = [jx1, jy1];
  const c2 = [jx2, jy2];

  const triangles: number[][][] = [
    [p0, p1, c1],
    [p0, c1, p5],
    [p1, c2, c1],
    [p1, p2, c2],
    [p2, p3, c2],
    [c1, c2, p4],
    [c1, p4, p5],
    [c2, p3, p4],
  ];

  const dirBiasX =
    direction === "right" ? 260 : direction === "left" ? -260 : 0;
  const dirBiasY =
    direction === "up" ? -160 : direction === "down" ? 140 : -55;

  return triangles.map((tri, idx) => {
    const cxPct = (tri[0][0] + tri[1][0] + tri[2][0]) / 3;
    const cyPct = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
    const normX = (cxPct - 50) / 50;
    const normY = (cyPct - 50) / 50;

    const jitterX = (random(`${seedKey}-vx-${idx}`) - 0.5) * 140;
    const jitterY = (random(`${seedKey}-vy-${idx}`) - 0.5) * 140;

    const vx = (normX * 190 + dirBiasX + jitterX) * intensity;
    const vy = (normY * 140 + dirBiasY + jitterY) * intensity;
    const rotVel = (random(`${seedKey}-rot-${idx}`) - 0.5) * 420 * intensity;

    const poly = tri
      .map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}%`)
      .join(", ");

    return {
      id: idx,
      clipPath: `polygon(${poly})`,
      cxPct,
      cyPct,
      vx,
      vy,
      rotVel,
      gravity: 540 * intensity,
      delayFrames: Math.floor(random(`${seedKey}-del-${idx}`) * 2),
    };
  });
}

export interface IncomingImpact {
  impactFrame: number;
  direction: "left" | "right" | "up" | "down";
  strength: number;
  color?: string;
  sourceBehavior: KineticBehavior;
}

/**
 * Resolves trigger frame for a span consistently across kinetic rendering & neighbor coupling.
 */
export function resolveSpanTriggerFrame(
  span: TextSpan,
  beatStartFrame: number,
  fallbackLineDelay: number
): number {
  const enterAt =
    span.sceneFrameOffset !== undefined
      ? span.sceneFrameOffset
      : beatStartFrame + fallbackLineDelay;
  return span.kineticConfig?.triggerFrameOffset ?? enterAt;
}

/**
 * Computes physical shockwaves received by span `index` from neighboring words on the same line.
 */
export function computeIncomingImpulse(
  spans: TextSpan[],
  index: number,
  beatStartFrame: number,
  fallbackLineDelay: number
): IncomingImpact | undefined {
  const curr = spans[index];
  const prev = index > 0 ? spans[index - 1] : undefined;

  // Bilateral collide pairs manage their own symmetrical slam & recoil at the seam
  if (curr.kinetic === "collide") {
    return undefined;
  }

  if (prev && prev.kinetic && prev.kinetic !== "none") {
    const prevTrigger = resolveSpanTriggerFrame(
      prev,
      beatStartFrame,
      fallbackLineDelay
    );
    const prevIntensity = prev.kineticConfig?.intensity ?? 1;
    const transfers =
      prev.kineticConfig?.transferImpactToNext ??
      (prev.kinetic === "shatter" || prev.kinetic === "collide");

    if (transfers) {
      if (prev.kinetic === "shatter") {
        return {
          impactFrame: prevTrigger + 4,
          direction: "right",
          strength: 1.05 * prevIntensity,
          color: prev.kineticConfig?.impactColor ?? "#D32F2F",
          sourceBehavior: "shatter",
        };
      }
      if (prev.kinetic === "slam") {
        return {
          impactFrame: prevTrigger + 3,
          direction: "up",
          strength: 0.85 * prevIntensity,
          color: prev.kineticConfig?.impactColor,
          sourceBehavior: "slam",
        };
      }
      if (prev.kinetic === "collide") {
        return {
          impactFrame: prevTrigger + 2,
          direction: "right",
          strength: 0.95 * prevIntensity,
          color: prev.kineticConfig?.impactColor,
          sourceBehavior: "collide",
        };
      }
    }
  }

  return undefined;
}

export interface RecoilState {
  dx: number;
  dy: number;
  rotDeg: number;
  scaleX: number;
  scaleY: number;
  flashProgress: number;
}

export function computeWordRecoil(
  frame: number,
  fps: number,
  incoming?: IncomingImpact
): RecoilState {
  if (!incoming || frame < incoming.impactFrame) {
    return { dx: 0, dy: 0, rotDeg: 0, scaleX: 1, scaleY: 1, flashProgress: 0 };
  }

  const dt = frame - incoming.impactFrame;
  const s = spring({
    frame: dt,
    fps,
    config: KINETIC_SPRINGS.recoil,
  });
  // Impulse envelope peaks quickly around frame 2..4 then springs back to 0
  const strikeEnvelope = Math.exp(-dt * 0.22) * Math.sin(Math.min(Math.PI, (dt / 6) * Math.PI));
  const springSettle = (1 - s) * Math.exp(-dt * 0.08);
  const magnitude = Math.max(strikeEnvelope, springSettle * 0.65) * incoming.strength;

  let dx = 0;
  let dy = 0;
  let rotDeg = 0;

  if (incoming.direction === "right") {
    dx = magnitude * 30;
    dy = magnitude * -5;
    rotDeg = magnitude * 6.5;
  } else if (incoming.direction === "left") {
    dx = magnitude * -30;
    dy = magnitude * -5;
    rotDeg = magnitude * -6.5;
  } else if (incoming.direction === "up") {
    dy = magnitude * -18;
    rotDeg = magnitude * -3;
  } else {
    dy = magnitude * 18;
    rotDeg = magnitude * 3;
  }

  const squash = magnitude * 0.14;
  const flashProgress = clamp01(Math.exp(-dt * 0.25));

  return {
    dx,
    dy,
    rotDeg,
    scaleX: 1 - squash * 0.65,
    scaleY: 1 + squash * 0.55,
    flashProgress,
  };
}

export interface CameraImpulseResult {
  x: number;
  y: number;
  scaleDelta: number;
  rotDeg: number;
  skewXDeg: number;
  flashAlpha: number;
}

/**
 * Evaluates all beat-locked CameraImpulses additively and safely clamps displacement
 * so foreground content never crosses into YouTube Shorts dead-zones.
 */
export function computeCameraImpulses(
  frame: number,
  fps: number,
  impulses?: CameraImpulse[]
): CameraImpulseResult {
  if (!impulses || impulses.length === 0) {
    return { x: 0, y: 0, scaleDelta: 0, rotDeg: 0, skewXDeg: 0, flashAlpha: 0 };
  }

  let x = 0;
  let y = 0;
  let scaleDelta = 0;
  let rotDeg = 0;
  let skewXDeg = 0;
  let flashAlpha = 0;

  for (let i = 0; i < impulses.length; i++) {
    const imp = impulses[i];
    const dt = frame - imp.frameOffset;
    if (dt < 0) continue;

    const dur = imp.durationFrames ?? 16;
    if (dt > dur + 18) continue;

    const intensity = Math.min(1.6, Math.max(0.25, imp.intensity ?? 1.0));
    const decay = Math.exp((-dt / Math.max(4, dur)) * 3.2);

    switch (imp.type) {
      case "punch_in": {
        const up = clamp01(dt / 3);
        const s = spring({
          frame: Math.max(0, dt - 3),
          fps,
          config: { damping: 14, stiffness: 220, mass: 0.8 },
        });
        const curve = dt < 3 ? up : 1 - s * 0.82;
        scaleDelta += curve * 0.048 * intensity;
        flashAlpha = Math.max(flashAlpha, Math.exp(-dt * 0.35) * 0.14 * intensity);
        break;
      }
      case "shake": {
        const jx = (random(`cam-sx-${i}-${dt}`) - 0.5) * 24 * intensity * decay;
        const jy = (random(`cam-sy-${i}-${dt}`) - 0.5) * 20 * intensity * decay;
        const jr = (random(`cam-sr-${i}-${dt}`) - 0.5) * 2.4 * intensity * decay;
        x += jx;
        y += jy;
        rotDeg += jr;
        scaleDelta += 0.014 * intensity * decay;
        break;
      }
      case "impact_jolt": {
        const dir = imp.direction ?? "down";
        const joltWave = Math.sin(clamp01(dt / 4) * Math.PI * 0.5) * decay;
        const amp = 18 * intensity;
        if (dir === "down") y += joltWave * amp;
        else if (dir === "up") y -= joltWave * amp;
        else if (dir === "left") x -= joltWave * amp;
        else x += joltWave * amp;
        scaleDelta += 0.022 * intensity * decay;
        flashAlpha = Math.max(flashAlpha, Math.exp(-dt * 0.32) * 0.12 * intensity);
        break;
      }
      case "tilt_kick": {
        const sign = imp.direction === "left" ? -1 : 1;
        rotDeg += sign * 2.4 * intensity * decay;
        scaleDelta += 0.015 * intensity * decay;
        break;
      }
      case "whip_snap": {
        const sign = imp.direction === "left" ? -1 : 1;
        const snap = interpolate(dt, [0, 4, dur], [26 * sign * intensity, -6 * sign * intensity, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT_EXPO,
        });
        x += snap;
        skewXDeg += interpolate(dt, [0, 3, 10], [4.5 * sign * intensity, -1.2 * sign * intensity, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        break;
      }
    }
  }

  return {
    x: Math.max(-28, Math.min(28, x)),
    y: Math.max(-24, Math.min(24, y)),
    scaleDelta: Math.max(-0.04, Math.min(0.08, scaleDelta)),
    rotDeg: Math.max(-3.5, Math.min(3.5, rotDeg)),
    skewXDeg: Math.max(-6, Math.min(6, skewXDeg)),
    flashAlpha: clamp01(flashAlpha),
  };
}
