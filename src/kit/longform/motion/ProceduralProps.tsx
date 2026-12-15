import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../../scene/fonts";
import { getIdleFloat, getMotionSpring } from "./physics";

export interface SpringBadgeProps {
  label: string;
  sublabel?: string;
  bgColor: string;
  textColor?: string;
  borderColor?: string;
  startFrame?: number;
  icon?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Crisp glass/pill badge with snappy After Effects spring entrance. */
export const SpringBadge: React.FC<SpringBadgeProps> = ({
  label,
  sublabel,
  bgColor,
  textColor = "#FFFFFF",
  borderColor,
  startFrame = 0,
  icon,
  style,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) return null;
  const s = getMotionSpring(frame, startFrame, "snappyPop");
  const scale = interpolate(s, [0, 1], [0.7, 1.0]);
  const alpha = Math.min(1, s * 1.6);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        backgroundColor: bgColor,
        color: textColor,
        border: borderColor ? `2.5px solid ${borderColor}` : undefined,
        borderRadius: 16,
        padding: "12px 24px",
        boxShadow: "0 16px 34px rgba(0, 0, 0, 0.35)",
        fontFamily: FONTS.authority,
        fontWeight: 800,
        fontVariantNumeric: "tabular-nums",
        opacity: alpha,
        transform: `scale(${scale.toFixed(3)})`,
        ...style,
      }}
    >
      {icon}
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontSize: 28, lineHeight: 1.1 }}>{label}</span>
        {sublabel && (
          <span style={{ fontSize: 18, fontWeight: 700, opacity: 0.85 }}>{sublabel}</span>
        )}
      </div>
    </div>
  );
};

export interface PaycheckMeterProps {
  title: string;
  startValue: number;
  endValue: number;
  maxValue?: number;
  startFrame: number;
  durationFrames?: number;
  barColor: string;
  trackColor: string;
  textColor: string;
  accentColor: string;
  unitPrefix?: string;
  width?: number;
}

/**
 * Procedural React/SVG PowerMeter for visualizing paycheck shrinkage, tax bites, or compounding growth.
 */
export const PaycheckMeter: React.FC<PaycheckMeterProps> = ({
  title,
  startValue,
  endValue,
  maxValue = 1000,
  startFrame,
  durationFrames = 48,
  barColor,
  trackColor,
  textColor,
  accentColor,
  unitPrefix = "$",
  width = 580,
}) => {
  const frame = useCurrentFrame();
  const enterS = getMotionSpring(frame, Math.max(0, startFrame - 18), "smoothSlide");
  const p = interpolate(frame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const easedP = 1 - Math.pow(1 - p, 3);
  const currentValue = Math.round(interpolate(easedP, [0, 1], [startValue, endValue]));
  const fillPct = Math.max(0, Math.min(1, currentValue / maxValue));
  const delta = currentValue - startValue;

  return (
    <div
      style={{
        width,
        padding: "18px 24px",
        borderRadius: 20,
        backgroundColor: trackColor,
        border: `2px solid ${barColor}55`,
        boxShadow: "0 18px 40px rgba(0, 0, 0, 0.36)",
        opacity: Math.min(1, enterS * 1.4),
        transform: `translateY(${((1 - enterS) * 20).toFixed(1)}px)`,
        fontFamily: FONTS.authority,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 12,
        }}
      >
        <span style={{ fontSize: 22, fontWeight: 700, color: textColor, letterSpacing: "0.04em", textTransform: "uppercase" }}>
          {title}
        </span>
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          {delta !== 0 && (
            <span style={{ fontSize: 24, fontWeight: 800, color: accentColor, fontVariantNumeric: "tabular-nums" }}>
              {delta > 0 ? `+${unitPrefix}${delta.toLocaleString("en-US")}` : `-${unitPrefix}${Math.abs(delta).toLocaleString("en-US")}`}
            </span>
          )}
          <span style={{ fontSize: 40, fontWeight: 800, color: barColor, fontVariantNumeric: "tabular-nums" }}>
            {unitPrefix}
            {currentValue.toLocaleString("en-US")}
          </span>
        </div>
      </div>

      <div
        style={{
          width: "100%",
          height: 24,
          borderRadius: 12,
          backgroundColor: "rgba(128, 128, 128, 0.22)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <div
          style={{
            width: `${(fillPct * 100).toFixed(2)}%`,
            height: "100%",
            borderRadius: 12,
            background: `linear-gradient(90deg, ${barColor}CC 0%, ${barColor} 100%)`,
            boxShadow: `0 0 16px ${barColor}88`,
          }}
        />
      </div>
    </div>
  );
};

export interface ProceduralGlassJarProps {
  label: string;
  amountLabel?: string;
  fillLevel: number; // 0..1
  fillColor: string;
  strokeColor?: string;
  textColor?: string;
  startFrame?: number;
  width?: number;
  height?: number;
  iconText?: string;
}

/**
 * Procedural SVG Glass Jar with animated liquid/coin fill level, specular rim, and spring entrance.
 */
export const ProceduralGlassJar: React.FC<ProceduralGlassJarProps> = ({
  label,
  amountLabel,
  fillLevel,
  fillColor,
  strokeColor = "rgba(255,255,255,0.75)",
  textColor = "#FFFFFF",
  startFrame = 0,
  width = 210,
  height = 260,
  iconText,
}) => {
  const frame = useCurrentFrame();
  if (startFrame > 0 && frame < startFrame) return null;

  const s = getMotionSpring(frame, startFrame, "snappyPop");
  const idleY = getIdleFloat(frame - startFrame, 28, 5) * Math.min(1, s);
  const clampedFill = Math.max(0.06, Math.min(0.92, fillLevel));
  const liquidTop = 188 - clampedFill * 124;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity: Math.min(1, s * 1.5),
        transform: `scale(${interpolate(s, [0, 1], [0.75, 1]).toFixed(3)}) translateY(${idleY.toFixed(1)}px)`,
      }}
    >
      <svg width={width} height={height} viewBox="0 0 210 240" style={{ filter: "drop-shadow(0 18px 28px rgba(0,0,0,0.35))" }}>
        <defs>
          <clipPath id={`jar-clip-${label.replace(/[^a-zA-Z0-9]/g, "")}`}>
            <rect x={36} y={56} width={138} height={144} rx={24} />
          </clipPath>
        </defs>

        {/* Glass Lid */}
        <rect x={52} y={24} width={106} height={24} rx={8} fill={fillColor} opacity={0.9} />
        <rect x={48} y={42} width={114} height={12} rx={6} fill={strokeColor} opacity={0.85} />

        {/* Jar Interior */}
        <rect x={36} y={56} width={138} height={144} rx={24} fill="rgba(255,255,255,0.08)" />

        {/* Liquid / Coins Fill */}
        <g clipPath={`url(#jar-clip-${label.replace(/[^a-zA-Z0-9]/g, "")})`}>
          <rect
            x={36}
            y={liquidTop}
            width={138}
            height={210 - liquidTop}
            fill={fillColor}
            opacity={0.84}
          />
          <ellipse cx={105} cy={liquidTop} rx={69} ry={8} fill="#FFFFFF" opacity={0.28} />
          {/* Floating Coin Circles */}
          <circle cx={72} cy={Math.min(182, liquidTop + 26)} r={13} fill="#FCD34D" opacity={0.92} />
          <circle cx={128} cy={Math.min(184, liquidTop + 34)} r={11} fill="#FBBF24" opacity={0.88} />
          <circle cx={100} cy={Math.min(180, liquidTop + 18)} r={12} fill="#FDE68A" opacity={0.95} />
        </g>

        {/* Glass Rim & Specular Streak */}
        <rect x={36} y={56} width={138} height={144} rx={24} fill="none" stroke={strokeColor} strokeWidth={4.5} />
        <line x1={54} y1={72} x2={54} y2={176} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.35} />

        {/* Optional Center Icon / Emoji / Text */}
        {iconText && (
          <text x={105} y={136} textAnchor="middle" fill="#FFFFFF" fontSize={36} fontWeight={800}>
            {iconText}
          </text>
        )}
      </svg>

      <div
        style={{
          backgroundColor: fillColor,
          color: "#FFFFFF",
          fontFamily: FONTS.authority,
          fontSize: 23,
          fontWeight: 800,
          padding: "7px 18px",
          borderRadius: 12,
          letterSpacing: "0.02em",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </div>
      {amountLabel && (
        <div
          style={{
            fontFamily: FONTS.authority,
            fontSize: 22,
            fontWeight: 800,
            color: textColor,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {amountLabel}
        </div>
      )}
    </div>
  );
};

export interface InteractivePizzaWheelProps {
  /** 0..2 slices peeled off outward */
  peelProgress: number;
  peelColor?: string;
  keepColor?: string;
  size?: number;
  coldMode?: boolean;
}

/**
 * Procedural 10-Slice Pizza Wheel where 2 tax slices physically detach & peel out
 * while the remaining 8 slices stay warm (or freeze for the "cold pizza refund" metaphor).
 */
export const InteractivePizzaWheel: React.FC<InteractivePizzaWheelProps> = ({
  peelProgress,
  peelColor = "#E07890",
  keepColor = "#EFC565",
  size = 440,
  coldMode = false,
}) => {
  const slices = Array.from({ length: 10 }, (_, i) => i);
  const cx = 220;
  const cy = 220;
  const r = 175;

  return (
    <svg width={size} height={size} viewBox="0 0 440 440" style={{ overflow: "visible", filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.45))" }}>
      {slices.map((idx) => {
        const isTaxSlice = idx === 0 || idx === 1;
        const startDeg = -90 + idx * 36 + 1.4;
        const endDeg = -90 + (idx + 1) * 36 - 1.4;
        const midRad = (((startDeg + endDeg) / 2) * Math.PI) / 180;
        const sRad = (startDeg * Math.PI) / 180;
        const eRad = (endDeg * Math.PI) / 180;

        const x1 = cx + r * Math.cos(sRad);
        const y1 = cy + r * Math.sin(sRad);
        const x2 = cx + r * Math.cos(eRad);
        const y2 = cy + r * Math.sin(eRad);

        const cInner = r - 22;
        const cx1 = cx + cInner * Math.cos(sRad);
        const cy1 = cy + cInner * Math.sin(sRad);
        const cx2 = cx + cInner * Math.cos(eRad);
        const cy2 = cy + cInner * Math.sin(eRad);

        const peelDist = isTaxSlice ? peelProgress * 64 : 0;
        const tx = Math.cos(midRad) * peelDist;
        const ty = Math.sin(midRad) * peelDist;

        const cheeseFill = coldMode
          ? "#94A3B8"
          : isTaxSlice
            ? peelColor
            : "#FBBF24";
        const crustFill = coldMode ? "#64748B" : "#D97706";
        const pepColor = coldMode ? "#475569" : "#DC2626";

        const px = cx + 102 * Math.cos(midRad);
        const py = cy + 102 * Math.sin(midRad);
        const px2 = cx + 62 * Math.cos(midRad + 0.14);
        const py2 = cy + 62 * Math.sin(midRad + 0.14);

        return (
          <g
            key={idx}
            transform={`translate(${tx.toFixed(1)}, ${ty.toFixed(1)})`}
            opacity={isTaxSlice && peelProgress > 0.9 ? 0.92 : 1}
          >
            {/* Crust arc */}
            <path
              d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
              fill={crustFill}
              stroke="#1E293B"
              strokeWidth={2}
            />
            {/* Melted Cheese Wedge */}
            <path
              d={`M ${cx} ${cy} L ${cx1} ${cy1} A ${cInner} ${cInner} 0 0 1 ${cx2} ${cy2} Z`}
              fill={cheeseFill}
            />
            {/* Pepperoni dots */}
            <circle cx={px} cy={py} r={11} fill={pepColor} />
            <circle cx={px2} cy={py2} r={8} fill={pepColor} />
            {isTaxSlice && peelProgress > 0.15 && (
              <circle
                cx={cx + 125 * Math.cos(midRad)}
                cy={cy + 125 * Math.sin(midRad)}
                r={14}
                fill={peelColor}
                stroke="#FFFFFF"
                strokeWidth={2.5}
              />
            )}
          </g>
        );
      })}
      {/* Subtle ring highlight around remaining 8 slices */}
      {!coldMode && peelProgress > 0.2 && (
        <circle
          cx={cx}
          cy={cy}
          r={r + 16}
          fill="none"
          stroke={keepColor}
          strokeWidth={4}
          strokeDasharray="10 8"
          opacity={0.55}
        />
      )}
    </svg>
  );
};

export interface AnimatedPadlockProps {
  label: string;
  color: string;
  cardBg: string;
  textColor: string;
  startFrame: number;
  unlockFrame: number;
}

/**
 * Procedural SVG Padlock badge that physically unlocks on its Whisper beat.
 */
export const AnimatedPadlock: React.FC<AnimatedPadlockProps> = ({
  label,
  color,
  cardBg,
  textColor,
  startFrame,
  unlockFrame,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) return null;

  const enterS = getMotionSpring(frame, startFrame, "snappyPop");
  const unlockS = frame >= unlockFrame ? getMotionSpring(frame, unlockFrame, "heavySlam") : 0;
  const shackleLift = interpolate(unlockS, [0, 1], [0, -10]);
  const shackleTilt = interpolate(unlockS, [0, 1], [0, -24]);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        backgroundColor: cardBg,
        border: `2.5px solid ${color}`,
        borderRadius: 16,
        padding: "12px 22px",
        boxShadow: unlockS > 0.5 ? `0 12px 28px ${color}44` : "0 10px 24px rgba(0,0,0,0.22)",
        opacity: Math.min(1, enterS * 1.5),
        transform: `scale(${interpolate(enterS, [0, 1], [0.75, 1]).toFixed(3)})`,
      }}
    >
      <svg width={44} height={48} viewBox="0 0 44 48" style={{ overflow: "visible" }}>
        <g transform={`translate(22, 22) rotate(${shackleTilt.toFixed(1)}) translate(-22, ${(-22 + shackleLift).toFixed(1)})`}>
          <path
            d="M 13 22 V 14 A 9 9 0 0 1 31 14 V 22"
            fill="none"
            stroke={color}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
        </g>
        <rect x={8} y={22} width={28} height={22} rx={6} fill={color} />
        <circle cx={22} cy={33} r={3.5} fill="#FFFFFF" />
      </svg>
      <span
        style={{
          fontFamily: FONTS.authority,
          fontSize: 24,
          fontWeight: 800,
          color: unlockS > 0.5 ? color : textColor,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </div>
  );
};
