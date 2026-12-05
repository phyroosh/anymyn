import React from "react";
import { interpolate, random } from "remotion";
import { clamp01 } from "./physics";

export type ParticleKind = "shards" | "sparks" | "embers" | "dust";

export interface KineticParticlesProps {
  seedKey: string;
  kind: ParticleKind;
  /** Frames elapsed since burst started (>= 0). */
  elapsedFrames: number;
  color: string;
  secondaryColor?: string;
  direction?: "left" | "right" | "up" | "down" | "center";
  count?: number;
  intensity?: number;
  /** Optional anchor overrides inside the word bounding box. */
  anchorLeft?: string;
  anchorTop?: string;
}

/**
 * Deterministic SVG particle emitter (glass shards, collision sparks, thermal embers, slam dust).
 */
export const KineticParticles: React.FC<KineticParticlesProps> = ({
  seedKey,
  kind,
  elapsedFrames,
  color,
  secondaryColor = "#FFFFFF",
  direction = "center",
  count = 14,
  intensity = 1,
  anchorLeft = "50%",
  anchorTop = "50%",
}) => {
  const maxLife = kind === "embers" ? 42 : 28;
  if (elapsedFrames < 0 || elapsedFrames > maxLife) return null;

  const tSec = elapsedFrames / 60;
  const dirBiasX = direction === "right" ? 190 : direction === "left" ? -190 : 0;
  const dirBiasY = direction === "up" ? -120 : direction === "down" ? 110 : 0;

  const items: React.ReactNode[] = [];

  for (let i = 0; i < count; i++) {
    const r1 = random(`${seedKey}-a-${i}`);
    const r2 = random(`${seedKey}-s-${i}`);
    const r3 = random(`${seedKey}-r-${i}`);
    const r4 = random(`${seedKey}-d-${i}`);

    const angle =
      kind === "dust"
        ? (r1 < 0.5 ? Math.PI : 0) + (r1 - 0.5) * 0.65
        : kind === "embers"
          ? -Math.PI / 2 + (r1 - 0.5) * 1.15
          : r1 * Math.PI * 2;

    const baseSpeed =
      kind === "shards"
        ? 170 + r2 * 240
        : kind === "sparks"
          ? 210 + r2 * 280
          : kind === "dust"
            ? 110 + r2 * 130
            : 55 + r2 * 95;

    const speed = baseSpeed * intensity;
    const vx = Math.cos(angle) * speed + dirBiasX * intensity;
    const vy = Math.sin(angle) * speed + dirBiasY * intensity;
    const gravity =
      kind === "embers" ? -90 : kind === "dust" ? 80 : 480 * intensity;

    const drag = kind === "dust" ? 0.92 : 0.96;
    const dragFactor = (1 - Math.pow(drag, elapsedFrames)) / Math.max(0.01, (1 - drag) * 60);

    const originSpreadX =
      kind === "embers" ? (random(`${seedKey}-ox-${i}`) - 0.5) * 190 : 0;
    const px = originSpreadX + vx * dragFactor;
    const py = vy * dragFactor + 0.5 * gravity * tSec * tSec;

    const rot = r3 * 360 + (r4 - 0.5) * 520 * tSec;
    const lifeNorm = clamp01(elapsedFrames / maxLife);
    const opacity = interpolate(lifeNorm, [0, 0.15, 0.7, 1], [0.95, 1, 0.72, 0]);
    const scale =
      kind === "dust"
        ? interpolate(lifeNorm, [0, 1], [0.6, 1.5])
        : interpolate(lifeNorm, [0, 1], [1.05, 0.45]);

    const fill = i % 3 === 0 ? secondaryColor : color;

    if (kind === "shards") {
      const sz = (5 + r2 * 8) * intensity;
      const tip = sz * (1.2 + r4 * 0.7);
      items.push(
        <polygon
          key={i}
          points={`${-sz * 0.6},${sz * 0.5} ${tip},0 ${-sz * 0.3},${-sz * 0.7}`}
          fill={fill}
          opacity={opacity}
          transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${scale.toFixed(2)})`}
        />
      );
    } else if (kind === "sparks") {
      const len = (8 + r2 * 12) * intensity;
      const moveAngle = (Math.atan2(vy + gravity * tSec, vx) * 180) / Math.PI;
      items.push(
        <line
          key={i}
          x1={-len * 0.5}
          y1={0}
          x2={len * 0.5}
          y2={0}
          stroke={fill}
          strokeWidth={2.4}
          strokeLinecap="round"
          opacity={opacity}
          transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${moveAngle.toFixed(1)})`}
        />
      );
    } else {
      const radius = (kind === "dust" ? 4.5 + r2 * 5 : 2.5 + r2 * 3.5) * intensity;
      items.push(
        <circle
          key={i}
          cx={px}
          cy={py}
          r={radius * scale}
          fill={fill}
          opacity={opacity * (kind === "dust" ? 0.55 : 0.9)}
        />
      );
    }
  }

  return (
    <svg
      width={360}
      height={240}
      viewBox="-180 -120 360 240"
      style={{
        position: "absolute",
        left: anchorLeft,
        top: anchorTop,
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 7,
        overflow: "visible",
      }}
    >
      {items}
    </svg>
  );
};
