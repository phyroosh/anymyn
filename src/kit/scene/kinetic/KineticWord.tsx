import React from "react";
import {
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS } from "../fonts";
import { TextSpan } from "../types";
import { KineticParticles } from "./KineticParticles";
import { ImpactShockwave, ShatterCrackOverlay } from "./KineticSvgEffects";
import {
  clamp01,
  computeThermalColor,
  computeWordRecoil,
  EASE_IN_QUAD,
  EASE_OUT_EXPO,
  getShatterShards,
  IncomingImpact,
  KINETIC_SPRINGS,
} from "./physics";

const EASE_OUT_QUART = (t: number): number => 1 - Math.pow(1 - clamp01(t), 4);

export interface KineticWordProps {
  span: TextSpan;
  index: number;
  isAnchorWord: boolean;
  beatStartFrame: number;
  fallbackLineDelay: number;
  insideSharedBox: boolean;
  defaultTextColor: string;
  incomingImpact?: IncomingImpact;
  seedPrefix: string;
}

function getFontFamily(
  role?: "authority" | "prestige" | "human" | "monument"
): string {
  switch (role) {
    case "prestige":
      return FONTS.prestige;
    case "human":
      return FONTS.human;
    case "monument":
      return FONTS.monument;
    case "authority":
    default:
      return FONTS.authority;
  }
}

function getFontWeight(
  role?: "authority" | "prestige" | "human" | "monument"
): number {
  if (role === "prestige" || role === "monument") return 900;
  if (role === "human") return 700;
  return 800;
}

/**
 * Physical actor renderer for a single TextSpan: supports slam, shatter (with shard-to-next
 * impact transfer), collide, tremble, stretch, heat_up, scatter, morph, hinge_3d, and type_strike.
 */
export const KineticWord: React.FC<KineticWordProps> = ({
  span,
  index,
  isAnchorWord,
  beatStartFrame,
  fallbackLineDelay,
  insideSharedBox,
  defaultTextColor,
  incomingImpact,
  seedPrefix,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const behavior = span.kinetic ?? "none";
  const cfg = span.kineticConfig ?? {};
  const intensity = Math.min(1.6, Math.max(0.35, cfg.intensity ?? 1.0));
  const direction =
    cfg.direction ?? (behavior === "shatter" ? "right" : "center");
  const impactColor = cfg.impactColor ?? "#D32F2F";
  const emitParticles =
    cfg.emitParticles ??
    (behavior === "shatter" ||
      behavior === "slam" ||
      behavior === "collide" ||
      behavior === "heat_up");

  const enterAt =
    span.sceneFrameOffset !== undefined
      ? span.sceneFrameOffset
      : beatStartFrame + fallbackLineDelay;
  const isInitialZeroBlankAnchor = isAnchorWord && beatStartFrame === 0;
  const wordSeed = `${seedPrefix}-w${index}-${span.text}`;

  // Baseline entrance physics (Zero-Blank-Frame compliant)
  let baseOpacity: number;
  let baseScale: number;
  let baseBlur: number;
  let baseTranslateY: number;

  if (isInitialZeroBlankAnchor && enterAt > 0) {
    if (frame < enterAt) {
      const preP = interpolate(frame, [0, enterAt], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      baseOpacity = interpolate(preP, [0, 1], [0.82, 0.9]);
      baseScale = interpolate(preP, [0, 1], [0.96, 0.99]);
      baseBlur = interpolate(preP, [0, 1], [1.5, 0.8]);
      baseTranslateY = interpolate(preP, [0, 1], [5, 2]);
    } else {
      const snapP = interpolate(frame, [enterAt, enterAt + 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_OUT_EXPO,
      });
      baseOpacity = interpolate(snapP, [0, 1], [0.9, 1]);
      baseScale = interpolate(snapP, [0, 1], [0.99, 1]);
      baseBlur = interpolate(snapP, [0, 1], [0.8, 0]);
      baseTranslateY = interpolate(snapP, [0, 1], [2, 0]);
    }
  } else {
    const p = interpolate(frame, [enterAt, enterAt + 8], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT_EXPO,
    });
    const minOpacity = isAnchorWord ? 0.8 : 0;
    baseOpacity = interpolate(p, [0, 1], [minOpacity, 1]);
    baseScale = interpolate(p, [0, 1], [0.92, 1]);
    baseBlur = interpolate(p, [0, 1], [isAnchorWord ? 2 : 10, 0]);
    baseTranslateY = interpolate(p, [0, 1], [12, 0]);
  }

  // Highlight / Underline / Strikethrough progress
  const highlightAt = span.highlightFrameOffset ?? enterAt;
  const highlightProgress =
    !insideSharedBox && span.highlightBoxColor
      ? EASE_OUT_QUART((frame - highlightAt) / 10)
      : 0;

  const underlineAt = span.underlineFrameOffset ?? enterAt;
  const underlineProgress = span.underlineColor
    ? EASE_OUT_QUART((frame - underlineAt) / 10)
    : 0;

  const strikeAt = span.strikethroughFrameOffset ?? enterAt + 12;
  const strikeProgress = span.strikethroughColor
    ? EASE_OUT_QUART((frame - strikeAt) / 10)
    : 0;

  const baseTextColor = insideSharedBox
    ? span.highlightTextColor || span.color || defaultTextColor
    : span.highlightBoxColor && highlightProgress > 0.15
      ? span.highlightTextColor || span.color || defaultTextColor
      : span.color || defaultTextColor;

  // Incoming shockwave / recoil from neighboring word impact
  const recoil = computeWordRecoil(frame, fps, incomingImpact);

  // Kinetic actor state
  let actorX = 0;
  let actorY = 0;
  let actorScaleX = 1;
  let actorScaleY = 1;
  let actorRotZ = 0;
  let actorRotX = 0;
  let actorRotY = 0;
  let actorSkewX = 0;
  let actorBlur = 0;
  let actorOpacity = baseOpacity;
  let activeColor = baseTextColor;
  let activeTracking = span.tracking || "-0.02em";
  let clipPathCss: string | undefined;
  let textShadowCss: string | undefined;
  let transformOriginCss = "center center";

  // Specialized sub-renders
  let crackProgress = 0;
  let shatterElapsed = -1;
  let slamImpactElapsed = -1;
  let collideImpactElapsed = -1;
  let heatActive = false;
  let trembleActive = false;
  let trembleAmp = 0;

  if (behavior === "slam") {
    const rawTrigger = cfg.triggerFrameOffset ?? enterAt;
    const impactFrame = rawTrigger >= 5 ? rawTrigger : rawTrigger + 5;
    const dropStart = impactFrame - 5;

    if (frame < dropStart) {
      actorOpacity = isInitialZeroBlankAnchor ? 0.82 : 0;
      actorY = -90 * intensity;
      actorScaleX = 0.88;
      actorScaleY = 1.18;
    } else if (frame < impactFrame) {
      const dropP = interpolate(frame, [dropStart, impactFrame], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_IN_QUAD,
      });
      actorOpacity = isInitialZeroBlankAnchor
        ? interpolate(dropP, [0, 1], [0.85, 1])
        : interpolate(dropP, [0, 0.35, 1], [0.25, 0.92, 1]);
      actorY = interpolate(dropP, [0, 1], [-115 * intensity, 0]);
      actorScaleX = interpolate(dropP, [0, 1], [0.85, 0.92]);
      actorScaleY = interpolate(dropP, [0, 1], [1.24, 1.12]);
      actorBlur = interpolate(dropP, [0, 0.8, 1], [3.5, 2.0, 0.4]);
    } else {
      const dt = frame - impactFrame;
      slamImpactElapsed = dt;
      const s = spring({ frame: dt, fps, config: KINETIC_SPRINGS.slam });
      const squashWave = Math.exp(-dt * 0.24) * Math.cos(dt * 0.55);
      actorOpacity = 1;
      actorY = (1 - s) * -10 * intensity;
      actorScaleX = 1 + squashWave * 0.24 * intensity;
      actorScaleY = 1 - squashWave * 0.20 * intensity;
      actorBlur = 0;
      baseScale = 1;
      baseTranslateY = 0;
      baseBlur = 0;
    }
  } else if (behavior === "shatter") {
    const buildup = cfg.buildupFrames ?? 16;
    const defaultShatterAt = enterAt + Math.max(14, buildup);
    const shatterAt = Math.max(enterAt + 8, cfg.triggerFrameOffset ?? defaultShatterAt);
    const heatStart = Math.max(enterAt, shatterAt - buildup);

    if (frame >= heatStart && frame < shatterAt) {
      const ramp = clamp01((frame - heatStart) / Math.max(1, shatterAt - heatStart));
      activeColor = computeThermalColor(baseTextColor, impactColor, ramp);
      crackProgress = clamp01((ramp - 0.15) / 0.85);
      const vib = ramp * ramp * 5.2 * intensity;
      actorX = (random(`${wordSeed}-shx-${frame}`) - 0.5) * 2 * vib;
      actorY = (random(`${wordSeed}-shy-${frame}`) - 0.5) * 2 * vib;
      actorRotZ = (random(`${wordSeed}-shr-${frame}`) - 0.5) * 4.5 * ramp * intensity;
      actorScaleX = 1 + ramp * 0.06 * intensity;
      actorScaleY = 1 + ramp * 0.06 * intensity;
      textShadowCss = `0 0 ${Math.round(18 * ramp)}px ${impactColor}`;
      trembleActive = ramp > 0.35;
      trembleAmp = ramp * 3.5;
    } else if (frame >= shatterAt) {
      shatterElapsed = frame - shatterAt;
      activeColor = impactColor;
    }
  } else if (behavior === "collide") {
    const impactFrame = cfg.triggerFrameOffset ?? enterAt;
    const approachFrames = 7;
    const startFrame = Math.max(0, impactFrame - approachFrames);
    const sign = direction === "left" ? -1 : 1; // direction of travel into collision seam
    const originOffset = -sign * 92 * intensity;

    if (frame < startFrame) {
      actorOpacity = isInitialZeroBlankAnchor ? 0.82 : 0;
      actorX = originOffset;
    } else if (frame < impactFrame) {
      const p = interpolate(frame, [startFrame, impactFrame], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_IN_QUAD,
      });
      actorOpacity = isInitialZeroBlankAnchor
        ? interpolate(p, [0, 1], [0.85, 1])
        : interpolate(p, [0, 0.4, 1], [0.3, 0.95, 1]);
      actorX = interpolate(p, [0, 1], [originOffset, sign * 15 * intensity]);
      actorScaleX = interpolate(p, [0, 1], [1.14, 0.92]);
      actorScaleY = interpolate(p, [0, 1], [0.92, 1.08]);
      actorBlur = interpolate(p, [0, 1], [4.5, 0.5]);
    } else {
      const dt = frame - impactFrame;
      collideImpactElapsed = dt;
      const s = spring({ frame: dt, fps, config: KINETIC_SPRINGS.recoil });
      const impactSquash = Math.exp(-dt * 0.28);
      actorOpacity = 1;
      actorX = lerpSafe(sign * 15 * intensity, 0, s);
      actorScaleX = 1 - impactSquash * 0.22 * intensity;
      actorScaleY = 1 + impactSquash * 0.18 * intensity;
      actorRotZ = sign * impactSquash * -4.2 * intensity;
      if (dt < 5) {
        activeColor = impactColor;
      }
      baseScale = 1;
      baseTranslateY = 0;
      baseBlur = 0;
    }
  } else if (behavior === "tremble") {
    const trig = cfg.triggerFrameOffset ?? enterAt;
    const end = cfg.wordEndFrameOffset ?? trig + (cfg.holdFrames ?? 34);
    if (frame >= trig) {
      const activeEnv =
        frame <= end
          ? clamp01((frame - trig) / 4)
          : Math.max(0.18, Math.exp(-(frame - end) * 0.15));
      const amp = 4.6 * intensity * activeEnv;
      actorX = (random(`${wordSeed}-tx-${frame}`) - 0.5) * 2 * amp;
      actorY = (random(`${wordSeed}-ty-${frame}`) - 0.5) * 2 * amp;
      actorRotZ = (random(`${wordSeed}-tr-${frame}`) - 0.5) * 3.8 * activeEnv * intensity;
      trembleActive = activeEnv > 0.25;
      trembleAmp = amp;
      if (cfg.impactColor) {
        activeColor = computeThermalColor(baseTextColor, cfg.impactColor, activeEnv * 0.78);
      }
    }
  } else if (behavior === "stretch") {
    const trig = cfg.triggerFrameOffset ?? enterAt;
    const end = cfg.wordEndFrameOffset ?? trig + (cfg.holdFrames ?? 26);
    if (frame >= trig && frame < end) {
      const stretchP = interpolate(frame, [trig, end], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_OUT_EXPO,
      });
      actorScaleX = 1 + stretchP * 0.26 * intensity;
      actorScaleY = 1 - stretchP * 0.12 * intensity;
      activeTracking = `${(-0.02 + stretchP * 0.12 * intensity).toFixed(3)}em`;
    } else if (frame >= end) {
      const s = spring({
        frame: frame - end,
        fps,
        config: KINETIC_SPRINGS.elastic,
      });
      actorScaleX = lerpSafe(1 + 0.26 * intensity, 1, s);
      actorScaleY = lerpSafe(1 - 0.12 * intensity, 1, s);
      const trackVal = lerpSafe(-0.02 + 0.12 * intensity, -0.02, s);
      activeTracking = `${trackVal.toFixed(3)}em`;
    }
  } else if (behavior === "heat_up") {
    const trig = cfg.triggerFrameOffset ?? enterAt;
    const buildup = cfg.buildupFrames ?? 18;
    const start = Math.max(enterAt, trig);
    if (frame >= start) {
      const heatP = clamp01((frame - start) / Math.max(1, buildup));
      heatActive = heatP > 0.25;
      activeColor = computeThermalColor(baseTextColor, impactColor, heatP * 0.9);
      const shimmer = Math.sin(frame * 0.85) * 1.6 * heatP * intensity;
      actorY = shimmer;
      actorScaleX = 1 + heatP * 0.08 * intensity;
      actorScaleY = 1 + heatP * 0.08 * intensity;
      textShadowCss = `0 0 ${Math.round(22 * heatP)}px ${impactColor}`;
    }
  } else if (behavior === "morph") {
    const trig = cfg.triggerFrameOffset ?? enterAt;
    const p = interpolate(frame, [trig, trig + 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT_EXPO,
    });
    if (isInitialZeroBlankAnchor && frame < trig) {
      actorOpacity = 0.84;
    } else {
      actorOpacity = interpolate(p, [0, 0.2, 1], [0, 0.9, 1]);
      const slant = (1 - p) * 42;
      const topLeft = (1 - p) * 50;
      const botRight = 100 - (1 - p) * 50;
      clipPathCss = `polygon(${topLeft.toFixed(1)}% 0%, ${(100 - slant * 0.4).toFixed(1)}% 0%, ${botRight.toFixed(1)}% 100%, ${(slant * 0.4).toFixed(1)}% 100%)`;
      actorSkewX = (1 - p) * -18 * intensity;
      actorScaleX = interpolate(p, [0, 1], [1.22, 1]);
      actorScaleY = interpolate(p, [0, 1], [0.82, 1]);
      baseScale = 1;
      baseTranslateY = 0;
      baseBlur = 0;
    }
  } else if (behavior === "hinge_3d") {
    const trig = cfg.triggerFrameOffset ?? enterAt;
    if (frame < trig) {
      actorOpacity = isInitialZeroBlankAnchor ? 0.84 : 0;
      if (direction === "left" || direction === "right") {
        actorRotY = (direction === "left" ? -78 : 78) * intensity;
        transformOriginCss = direction === "left" ? "left center" : "right center";
      } else {
        actorRotX = -82 * intensity;
        transformOriginCss = "center top";
      }
    } else {
      const s = spring({
        frame: frame - trig,
        fps,
        config: KINETIC_SPRINGS.hinge3d,
      });
      actorOpacity = isInitialZeroBlankAnchor
        ? interpolate(s, [0, 1], [0.85, 1])
        : clamp01(s * 2.2);
      if (direction === "left" || direction === "right") {
        const startAng = (direction === "left" ? -78 : 78) * intensity;
        actorRotY = lerpSafe(startAng, 0, s);
        transformOriginCss = direction === "left" ? "left center" : "right center";
      } else {
        actorRotX = lerpSafe(-82 * intensity, 0, s);
        transformOriginCss = "center top";
      }
      baseScale = 1;
      baseTranslateY = 0;
      baseBlur = 0;
    }
  }

  // Combine incoming shockwave recoil from upstream word impact
  actorX += recoil.dx;
  actorY += recoil.dy;
  actorRotZ += recoil.rotDeg;
  actorScaleX *= recoil.scaleX;
  actorScaleY *= recoil.scaleY;

  if (recoil.flashProgress > 0.15 && incomingImpact?.color && behavior === "none") {
    textShadowCss = `0 0 ${Math.round(16 * recoil.flashProgress)}px ${incomingImpact.color}`;
  }

  const wordFontSize = span.size || 64;
  const rightSpace = span.noTrailingSpace
    ? 0
    : !insideSharedBox && span.highlightBoxColor
      ? Math.round(wordFontSize * 0.36)
      : Math.round(wordFontSize * 0.28);

  const fontStyle: React.CSSProperties = {
    fontFamily: getFontFamily(span.font),
    fontSize: wordFontSize,
    color: activeColor,
    letterSpacing: activeTracking,
    fontWeight: getFontWeight(span.font),
    lineHeight: 1.12,
    textShadow: textShadowCss,
  };

  // Render character-split modes (scatter & type_strike)
  const chars = Array.from(span.text);
  const renderWordBody = () => {
    // Shatter fracture phase: replace intact text with 8 flying triangular shard clones
    if (behavior === "shatter" && shatterElapsed >= 0) {
      const shards = getShatterShards(wordSeed, direction, intensity);
      const tSec = shatterElapsed / fps;
      return (
        <span style={{ position: "relative", display: "inline-block" }}>
          {/* Invisible layout placeholder preserves line width */}
          <span style={{ ...fontStyle, opacity: 0 }}>{span.text}</span>
          {shards.map((shard) => {
            const dt = Math.max(0, shatterElapsed - shard.delayFrames);
            const dtSec = dt / fps;
            const sx = shard.vx * dtSec;
            const sy = shard.vy * dtSec + 0.5 * shard.gravity * dtSec * dtSec;
            const srot = shard.rotVel * dtSec;
            const sop = interpolate(dt, [0, 12, 24], [1, 0.85, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const sScale = interpolate(dt, [0, 22], [1, 0.72], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            if (sop <= 0.01) return null;
            return (
              <span
                key={shard.id}
                style={{
                  ...fontStyle,
                  position: "absolute",
                  left: 0,
                  top: 0,
                  whiteSpace: "nowrap",
                  clipPath: shard.clipPath,
                  opacity: sop,
                  transformOrigin: `${shard.cxPct.toFixed(1)}% ${shard.cyPct.toFixed(1)}%`,
                  transform: `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) rotate(${srot.toFixed(1)}deg) scale(${sScale.toFixed(3)})`,
                  filter: tSec > 0.05 ? `blur(${Math.min(2.5, dt * 0.1).toFixed(1)}px)` : "none",
                }}
              >
                {span.text}
              </span>
            );
          })}
        </span>
      );
    }

    // Per-character scatter
    if (behavior === "scatter") {
      const scatterAt = cfg.triggerFrameOffset ?? enterAt + 18;
      if (frame >= scatterAt) {
        const dt = frame - scatterAt;
        return (
          <span style={{ position: "relative", display: "inline-flex" }}>
            {chars.map((ch, cIdx) => {
              const r1 = random(`${wordSeed}-sc1-${cIdx}`);
              const r2 = random(`${wordSeed}-sc2-${cIdx}`);
              const r3 = random(`${wordSeed}-sc3-${cIdx}`);
              const angle =
                direction === "up"
                  ? -Math.PI / 2 + (r1 - 0.5) * 1.4
                  : direction === "right"
                    ? (r1 - 0.5) * 1.3
                    : direction === "left"
                      ? Math.PI + (r1 - 0.5) * 1.3
                      : r1 * Math.PI * 2;
              const speed = (220 + r2 * 280) * intensity;
              const tSec = dt / fps;
              const cx = Math.cos(angle) * speed * tSec;
              const cy = Math.sin(angle) * speed * tSec + 180 * tSec * tSec;
              const crot = (r3 - 0.5) * 340 * tSec * intensity;
              const cop = interpolate(dt, [0, 10, 22], [1, 0.8, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <span
                  key={cIdx}
                  style={{
                    ...fontStyle,
                    display: "inline-block",
                    whiteSpace: "pre",
                    opacity: cop,
                    transform: `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px) rotate(${crot.toFixed(1)}deg)`,
                    filter: dt > 3 ? `blur(${Math.min(3, dt * 0.15).toFixed(1)}px)` : "none",
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
        );
      }
    }

    // Per-character mechanical type_strike
    if (behavior === "type_strike") {
      const stepFrames = 2;
      return (
        <span style={{ position: "relative", display: "inline-flex", alignItems: "baseline" }}>
          {chars.map((ch, cIdx) => {
            const charAt = enterAt + cIdx * stepFrames;
            const dt = frame - charAt;
            const visible = isInitialZeroBlankAnchor && cIdx === 0 ? true : dt >= 0;
            const s = dt >= 0
              ? spring({ frame: dt, fps, config: KINETIC_SPRINGS.snap })
              : 0;
            const charScale = visible ? (dt >= 0 ? lerpSafe(1.34, 1, s) : 0.96) : 0.7;
            const charOp = visible ? (dt >= 0 ? clamp01(dt / 2 + 0.35) : 0.84) : 0;
            return (
              <span
                key={cIdx}
                style={{
                  ...fontStyle,
                  display: "inline-block",
                  whiteSpace: "pre",
                  opacity: charOp,
                  transform: `scale(${charScale.toFixed(3)})`,
                }}
              >
                {ch}
              </span>
            );
          })}
        </span>
      );
    }

    return (
      <span
        style={{
          ...fontStyle,
          position: "relative",
          zIndex: 1,
          display: "inline-block",
          clipPath: clipPathCss,
        }}
      >
        {span.text}
      </span>
    );
  };

  const totalBlur = Math.max(baseBlur, actorBlur);
  const totalTranslateY = baseTranslateY + actorY;
  const totalScaleX = baseScale * actorScaleX;
  const totalScaleY = baseScale * actorScaleY;

  const transformString = [
    actorRotX !== 0 || actorRotY !== 0 ? "perspective(900px)" : "",
    `translate3d(${actorX.toFixed(2)}px, ${totalTranslateY.toFixed(2)}px, 0)`,
    `scale(${totalScaleX.toFixed(4)}, ${totalScaleY.toFixed(4)})`,
    actorRotZ !== 0 ? `rotate(${actorRotZ.toFixed(2)}deg)` : "",
    actorRotX !== 0 ? `rotateX(${actorRotX.toFixed(2)}deg)` : "",
    actorRotY !== 0 ? `rotateY(${actorRotY.toFixed(2)}deg)` : "",
    actorSkewX !== 0 ? `skewX(${actorSkewX.toFixed(2)}deg)` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        marginRight: rightSpace,
        opacity: actorOpacity,
        transform: transformString,
        transformOrigin: transformOriginCss,
        filter: totalBlur > 0.15 ? `blur(${totalBlur.toFixed(2)}px)` : "none",
        verticalAlign: "baseline",
        transformStyle: "preserve-3d",
      }}
    >
      {/* Shared/Single Highlight Box Wipe */}
      {!insideSharedBox && span.highlightBoxColor && (
        <span
          style={{
            position: "absolute",
            inset: "-4px -16px",
            backgroundColor: span.highlightBoxColor,
            borderRadius: 8,
            transformOrigin: "left center",
            transform: `scaleX(${highlightProgress})`,
            zIndex: 0,
            boxShadow: "0 8px 24px rgba(0,0,0,0.28)",
          }}
        />
      )}

      {/* Chromatic anxiety ghosts during peak tremble */}
      {trembleActive && (
        <>
          <span
            aria-hidden="true"
            style={{
              ...fontStyle,
              position: "absolute",
              left: 0,
              top: 0,
              color: "#00E5FF",
              opacity: 0.42,
              transform: `translate(${(-trembleAmp * 0.85).toFixed(1)}px, ${(trembleAmp * 0.35).toFixed(1)}px)`,
              pointerEvents: "none",
              zIndex: 0,
            }}
          >
            {span.text}
          </span>
          <span
            aria-hidden="true"
            style={{
              ...fontStyle,
              position: "absolute",
              left: 0,
              top: 0,
              color: impactColor,
              opacity: 0.48,
              transform: `translate(${(trembleAmp * 0.85).toFixed(1)}px, ${(-trembleAmp * 0.35).toFixed(1)}px)`,
              pointerEvents: "none",
              zIndex: 0,
            }}
          >
            {span.text}
          </span>
        </>
      )}

      {renderWordBody()}

      {/* Pre-shatter hairline fracture SVG overlay */}
      {behavior === "shatter" && crackProgress > 0 && shatterElapsed < 0 && (
        <ShatterCrackOverlay crackProgress={crackProgress} color={impactColor} />
      )}

      {/* Shockwave rings on slam & collision impacts */}
      {behavior === "slam" && slamImpactElapsed >= 0 && (
        <ImpactShockwave
          elapsedFrames={slamImpactElapsed}
          color={cfg.impactColor ?? baseTextColor}
          intensity={intensity}
          variant="ring"
        />
      )}
      {behavior === "collide" && collideImpactElapsed >= 0 && (
        <ImpactShockwave
          elapsedFrames={collideImpactElapsed}
          color={cfg.impactColor ?? "#FFFFFF"}
          intensity={intensity}
          variant="seam_burst"
          anchorLeft={
            direction === "left" ? "0%" : direction === "right" ? "100%" : "50%"
          }
        />
      )}

      {/* Deterministic SVG Particle Emitter */}
      {emitParticles && behavior === "shatter" && shatterElapsed >= 0 && (
        <KineticParticles
          seedKey={`${wordSeed}-shards`}
          kind="shards"
          elapsedFrames={shatterElapsed}
          color={impactColor}
          secondaryColor="#FFE8D6"
          direction={direction}
          count={16}
          intensity={intensity}
        />
      )}
      {emitParticles && behavior === "slam" && slamImpactElapsed >= 0 && (
        <KineticParticles
          seedKey={`${wordSeed}-dust`}
          kind="dust"
          elapsedFrames={slamImpactElapsed}
          color={cfg.impactColor ?? baseTextColor}
          secondaryColor="#FFFFFF"
          direction="center"
          count={12}
          intensity={intensity}
          anchorTop="92%"
        />
      )}
      {emitParticles && behavior === "collide" && collideImpactElapsed >= 0 && (
        <KineticParticles
          seedKey={`${wordSeed}-sparks`}
          kind="sparks"
          elapsedFrames={collideImpactElapsed}
          color={cfg.impactColor ?? "#FFAB00"}
          secondaryColor="#FFFFFF"
          direction="center"
          count={14}
          intensity={intensity}
          anchorLeft={
            direction === "left" ? "0%" : direction === "right" ? "100%" : "50%"
          }
        />
      )}
      {emitParticles && behavior === "heat_up" && heatActive && (
        <KineticParticles
          seedKey={`${wordSeed}-embers`}
          kind="embers"
          elapsedFrames={Math.max(0, frame - (cfg.triggerFrameOffset ?? enterAt))}
          color={impactColor}
          secondaryColor="#FFD54F"
          direction="up"
          count={12}
          intensity={intensity}
          anchorTop="22%"
        />
      )}

      {/* Editorial Underline & Strikethrough */}
      {span.underlineColor && (
        <span
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: -6,
            height: 5,
            backgroundColor: span.underlineColor,
            borderRadius: 3,
            transformOrigin: "left center",
            transform: `scaleX(${underlineProgress})`,
            zIndex: 2,
          }}
        />
      )}

      {span.strikethroughColor && (
        <span
          style={{
            position: "absolute",
            left: "-4%",
            right: "-4%",
            top: "54%",
            height: 4,
            backgroundColor: span.strikethroughColor,
            borderRadius: 2,
            transformOrigin: "left center",
            transform: `scaleX(${strikeProgress})`,
            zIndex: 2,
          }}
        />
      )}
    </span>
  );
};

function lerpSafe(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}
