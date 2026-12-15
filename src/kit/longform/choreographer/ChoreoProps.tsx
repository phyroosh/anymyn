import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../../scene/fonts";
import { getGentleHover } from "./physics";

const SMOOTH_OUT = Easing.out(Easing.cubic);

export interface ChoreoPillProps {
  label: string;
  sublabel?: string;
  accentColor: string;
  bgColor: string;
  textColor?: string;
  startFrame?: number;
}

/** Focused minimalist UI label entering with pure smooth Easing.out(cubic). */
export const ChoreoPill: React.FC<ChoreoPillProps> = ({
  label,
  sublabel,
  accentColor,
  bgColor,
  textColor = "#121622",
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) return null;
  const p =
    startFrame === 0
      ? 1
      : interpolate(frame, [startFrame, startFrame + 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: SMOOTH_OUT,
        });

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        gap: 3,
        padding: "11px 22px",
        borderRadius: 16,
        backgroundColor: bgColor,
        border: `2px solid ${accentColor}77`,
        boxShadow: "0 14px 30px rgba(15,23,42,0.10)",
        fontFamily: FONTS.authority,
        opacity: p,
        transform: `translate3d(0, ${(1 - p) * 14}px, 0) scale(${interpolate(p, [0, 1], [0.96, 1])})`,
        willChange: "transform, opacity",
      }}
    >
      <span style={{ fontSize: 25, fontWeight: 800, color: textColor, letterSpacing: "0.02em", whiteSpace: "nowrap" }}>
        {label}
      </span>
      {sublabel && (
        <span style={{ fontSize: 17, fontWeight: 700, color: accentColor, whiteSpace: "nowrap" }}>{sublabel}</span>
      )}
    </div>
  );
};

export interface SmoothProgressGaugeProps {
  title: string;
  startValue: number;
  endValue: number;
  maxValue?: number;
  startFrame: number;
  durationFrames?: number;
  barColor: string;
  trackBg: string;
  textColor: string;
  unitPrefix?: string;
  unitSuffix?: string;
  width?: number;
}

/**
 * Silky cubicInOut progress gauge with smooth counting number and zero subpixel stutter.
 */
export const SmoothProgressGauge: React.FC<SmoothProgressGaugeProps> = ({
  title,
  startValue,
  endValue,
  maxValue = 1000,
  startFrame,
  durationFrames = 64,
  barColor,
  trackBg,
  textColor,
  unitPrefix = "$",
  unitSuffix = "",
  width = 580,
}) => {
  const frame = useCurrentFrame();
  const enterStart = Math.max(0, startFrame - 24);
  const enter =
    enterStart === 0
      ? 1
      : interpolate(frame, [enterStart, enterStart + 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: SMOOTH_OUT,
        });
  const p = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const currentValue = Math.round(interpolate(p, [0, 1], [startValue, endValue]));
  const fillPct = Math.max(0, Math.min(1, currentValue / maxValue));

  return (
    <div
      style={{
        width,
        padding: "16px 24px",
        borderRadius: 20,
        backgroundColor: trackBg,
        border: `1.5px solid ${barColor}55`,
        boxShadow: "0 16px 36px rgba(15, 23, 42, 0.08)",
        opacity: enter,
        transform: `translate3d(0, ${(1 - enter) * 14}px, 0)`,
        willChange: "transform, opacity",
        fontFamily: FONTS.authority,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <span style={{ fontSize: 20, fontWeight: 700, color: textColor, letterSpacing: "0.05em", textTransform: "uppercase" }}>
          {title}
        </span>
        <span style={{ fontSize: 38, fontWeight: 800, color: barColor, fontVariantNumeric: "tabular-nums" }}>
          {unitPrefix}
          {currentValue.toLocaleString("en-US")}
          {unitSuffix}
        </span>
      </div>
      <div style={{ width: "100%", height: 18, borderRadius: 10, backgroundColor: "rgba(15,23,42,0.10)", overflow: "hidden" }}>
        <div
          style={{
            width: `${fillPct * 100}%`,
            height: "100%",
            borderRadius: 10,
            backgroundColor: barColor,
          }}
        />
      </div>
    </div>
  );
};

export interface SmoothYearRollProps {
  fromYear?: number;
  toYear?: number;
  startFrame: number;
  durationFrames?: number;
  accentColor: string;
  bgColor: string;
  textColor: string;
  label?: string;
}

/** Smooth cubicInOut year counter (e.g., 2026 -> 2056). */
export const SmoothYearRoll: React.FC<SmoothYearRollProps> = ({
  fromYear = 2026,
  toYear = 2056,
  startFrame,
  durationFrames = 90,
  accentColor,
  bgColor,
  textColor,
  label = "TIME HORIZON",
}) => {
  const frame = useCurrentFrame();
  const enterStart = Math.max(0, startFrame - 18);
  const enter = interpolate(frame, [enterStart, enterStart + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SMOOTH_OUT,
  });
  const p = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const yr = Math.round(interpolate(p, [0, 1], [fromYear, toYear]));

  return (
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "16px 32px",
        borderRadius: 20,
        backgroundColor: bgColor,
        border: `2px solid ${accentColor}66`,
        boxShadow: "0 18px 36px rgba(15,23,42,0.10)",
        fontFamily: FONTS.authority,
        opacity: enter,
        transform: `translate3d(0, ${(1 - enter) * 12}px, 0)`,
        willChange: "transform, opacity",
      }}
    >
      <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.08em", color: textColor }}>{label}</span>
      <span style={{ fontSize: 56, fontWeight: 900, color: accentColor, fontVariantNumeric: "tabular-nums", lineHeight: 1.1 }}>
        {yr}
      </span>
    </div>
  );
};

export interface SmoothGlassJarProps {
  label: string;
  amountLabel?: string;
  fillLevel: number;
  fillColor: string;
  strokeColor?: string;
  textColor?: string;
  startFrame?: number;
  width?: number;
  height?: number;
}

/** Translucent glass jar on light studio backgrounds with zero quantization stutter. */
export const SmoothGlassJar: React.FC<SmoothGlassJarProps> = ({
  label,
  amountLabel,
  fillLevel,
  fillColor,
  strokeColor = "#1E293B",
  textColor = "#334155",
  startFrame = 0,
  width = 210,
  height = 250,
}) => {
  const frame = useCurrentFrame();
  if (startFrame > 0 && frame < startFrame) return null;

  const p =
    startFrame === 0
      ? 1
      : interpolate(frame, [startFrame, startFrame + 24], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: SMOOTH_OUT,
        });
  const hoverY = getGentleHover(frame - startFrame, 48, 4) * p;
  const clamped = Math.max(0.06, Math.min(0.92, fillLevel));
  const liquidTop = 188 - clamped * 124;
  const clipId = `choreo-jar-${label.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity: p,
        transform: `translate3d(0, ${(1 - p) * 16 + hoverY}px, 0) scale(${interpolate(p, [0, 1], [0.95, 1])})`,
        willChange: "transform, opacity",
      }}
    >
      <svg width={width} height={height} viewBox="0 0 210 240" style={{ filter: "drop-shadow(0 18px 28px rgba(15,23,42,0.16))" }}>
        <defs>
          <clipPath id={clipId}>
            <rect x={36} y={56} width={138} height={144} rx={24} />
          </clipPath>
        </defs>
        <rect x={52} y={24} width={106} height={24} rx={8} fill={fillColor} opacity={0.92} />
        <rect x={48} y={42} width={114} height={12} rx={6} fill={strokeColor} opacity={0.85} />
        <rect x={36} y={56} width={138} height={144} rx={24} fill="rgba(255,255,255,0.65)" />
        <g clipPath={`url(#${clipId})`}>
          <rect x={36} y={liquidTop} width={138} height={210 - liquidTop} fill={fillColor} opacity={0.86} />
          <ellipse cx={105} cy={liquidTop} rx={69} ry={7} fill="#FFFFFF" opacity={0.35} />
        </g>
        <rect x={36} y={56} width={138} height={144} rx={24} fill="none" stroke={strokeColor} strokeWidth={4} />
        <line x1={54} y1={72} x2={54} y2={176} stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" opacity={0.55} />
      </svg>

      <div
        style={{
          backgroundColor: fillColor,
          color: "#FFFFFF",
          fontFamily: FONTS.authority,
          fontSize: 22,
          fontWeight: 800,
          padding: "7px 18px",
          borderRadius: 12,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      {amountLabel && (
        <span style={{ fontFamily: FONTS.authority, fontSize: 20, fontWeight: 700, color: textColor }}>
          {amountLabel}
        </span>
      )}
    </div>
  );
};

export interface SmoothGlassLockProps {
  label: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
  startFrame: number;
  unlockFrame: number;
}

/** Translucent glass shield lock that glides open smoothly without jarring sibling jumps. */
export const SmoothGlassLock: React.FC<SmoothGlassLockProps> = ({
  label,
  accentColor,
  bgColor,
  textColor,
  startFrame,
  unlockFrame,
}) => {
  const frame = useCurrentFrame();
  const enterP = interpolate(frame, [startFrame, startFrame + 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SMOOTH_OUT,
  });
  const unlockP =
    frame >= unlockFrame
      ? interpolate(frame, [unlockFrame, unlockFrame + 22], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: SMOOTH_OUT,
        })
      : 0;

  const lift = interpolate(unlockP, [0, 1], [0, -9]);
  const tilt = interpolate(unlockP, [0, 1], [0, -20]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        backgroundColor: bgColor,
        border: `2px solid ${accentColor}`,
        borderRadius: 16,
        padding: "12px 22px",
        boxShadow: "0 14px 28px rgba(15,23,42,0.10)",
        opacity: enterP,
        transform: `translate3d(0, ${(1 - enterP) * 14}px, 0)`,
        willChange: "transform, opacity",
        pointerEvents: enterP <= 0.01 ? "none" : "auto",
      }}
    >
      <svg width={44} height={48} viewBox="0 0 44 48" style={{ overflow: "visible" }}>
        <g transform={`translate(22, 22) rotate(${tilt}) translate(-22, ${-22 + lift})`}>
          <path d="M 13 22 V 14 A 9 9 0 0 1 31 14 V 22" fill="none" stroke={accentColor} strokeWidth={4.5} strokeLinecap="round" />
        </g>
        <rect x={8} y={22} width={28} height={22} rx={6} fill={accentColor} />
        <circle cx={22} cy={33} r={3.5} fill="#FFFFFF" />
      </svg>
      <span style={{ fontFamily: FONTS.authority, fontSize: 23, fontWeight: 800, color: unlockP > 0.5 ? accentColor : textColor, whiteSpace: "nowrap" }}>
        {label}
      </span>
    </div>
  );
};
