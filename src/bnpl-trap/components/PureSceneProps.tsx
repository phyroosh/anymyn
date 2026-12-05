import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * SCENE 02: Four Harmless Plans Collide (Light Studio)
 * Four separate $50 payment rails converging into a single 7-day calendar slot ("SAME WEEK").
 */
export const Scene02Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 180, mass: 0.9 },
  });
  const convergeP = interpolate(frame, [20, 115], [0.18, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  const lanes = [
    { label: "PLAN A", yOffset: -90 },
    { label: "PLAN B", yOffset: -30 },
    { label: "PLAN C", yOffset: 30 },
    { label: "PLAN D", yOffset: 90 },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="420" viewBox="0 0 780 420" fill="none">
        {/* Left Converging Rails + $50 Draft Pills */}
        {lanes.map((lane, i) => {
          const yStart = 210 + lane.yOffset;
          const xCurrent = interpolate(convergeP, [0, 1], [120, 405]);
          const yCurrent = interpolate(convergeP, [0, 1], [yStart, 210 + (i - 1.5) * 44]);
          return (
            <g key={lane.label} opacity={0.85 + 0.15 * settle}>
              <line
                x1="90"
                y1={yStart}
                x2="465"
                y2={210 + (i - 1.5) * 44}
                stroke="rgba(25,25,25,0.16)"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
              <rect
                x={xCurrent - 68}
                y={yCurrent - 17}
                width="136"
                height="34"
                rx="17"
                fill={convergeP > 0.85 ? "#D32F2F" : "#191919"}
              />
              <text
                x={xCurrent}
                y={yCurrent + 6}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Inter, sans-serif"
                fontWeight="800"
                fontSize="16"
                letterSpacing="0.06em"
              >
                {lane.label} • $50
              </text>
            </g>
          );
        })}

        {/* Right Bank Checking Collision Slot */}
        <g transform={`translate(595, 210) scale(${0.92 + 0.08 * settle})`}>
          <rect
            x="-105"
            y="-125"
            width="210"
            height="250"
            rx="22"
            fill="#FFFFFF"
            stroke={convergeP > 0.85 ? "#D32F2F" : "#191919"}
            strokeWidth="4"
          />
          <text
            x="0"
            y="-72"
            textAnchor="middle"
            fill="#525252"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="16"
            letterSpacing="0.12em"
          >
            SAME WEEK
          </text>
          <text
            x="0"
            y="16"
            textAnchor="middle"
            fill={convergeP > 0.85 ? "#D32F2F" : "#191919"}
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            fontSize="54"
          >
            $200
          </text>
          <text
            x="0"
            y="64"
            textAnchor="middle"
            fill="#D32F2F"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="17"
            letterSpacing="0.08em"
          >
            AUTO-DRAFT HIT
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 04: Brain's Spending Brake (Dark Void)
 * Precision mechanical brake caliper clamping onto a spinning spend flywheel ("PAIN OF PAYING").
 */
export const Scene04Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 170, mass: 0.9 },
  });
  const wheelRot = interpolate(frame, [0, 308], [0, 210]);
  const clampP = interpolate(frame, [130, 190], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="420" viewBox="0 0 780 420" fill="none">
        <defs>
          <radialGradient id="bnplS04Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D32F2F" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#D32F2F" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="390" cy="210" r="190" fill="url(#bnplS04Glow)" />

        {/* Rotating Spend Disc */}
        <g transform={`translate(390, 210) scale(${0.92 + 0.08 * settle}) rotate(${wheelRot})`}>
          <circle cx="0" cy="0" r="142" stroke="rgba(255,255,255,0.22)" strokeWidth="18" />
          <circle cx="0" cy="0" r="142" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="16 14" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="0"
              x2={Math.cos((deg * Math.PI) / 180) * 124}
              y2={Math.sin((deg * Math.PI) / 180) * 124}
              stroke="rgba(255,255,255,0.24)"
              strokeWidth="4"
            />
          ))}
          <circle cx="0" cy="0" r="36" fill="#181818" stroke="#FFFFFF" strokeWidth="4" />
        </g>

        {/* Left & Right Mechanical Brake Calipers */}
        <rect
          x={180 + 48 * clampP}
          y="150"
          width="56"
          height="120"
          rx="14"
          fill="#D32F2F"
          stroke="#FFFFFF"
          strokeWidth="3"
        />
        <rect
          x={544 - 48 * clampP}
          y="150"
          width="56"
          height="120"
          rx="14"
          fill="#D32F2F"
          stroke="#FFFFFF"
          strokeWidth="3"
        />

        <text
          x="390"
          y="392"
          textAnchor="middle"
          fill="#B8B8B8"
          fontFamily="Inter, sans-serif"
          fontWeight="800"
          fontSize="18"
          letterSpacing="0.14em"
        >
          PAIN OF PAYING = NATURAL SPENDING BRAKE
        </text>
      </svg>
    </div>
  );
};

/**
 * SCENE 07: 63% of Borrowers Stack Multiple Plans (Light Studio)
 * Radial 63% gauge + 4 overlapping stacked plan cards piling up.
 */
export const Scene07Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 175, mass: 0.9 },
  });
  const arcP = interpolate(frame, [20, 175], [0.22, 0.63], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });
  const stackCount = interpolate(frame, [190, 300], [1, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const radius = 120;
  const circum = 2 * Math.PI * radius;

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="780" height="420" viewBox="0 0 780 420" fill="none">
        {/* Left: 63% CFPB Ring */}
        <g transform={`translate(225, 210) scale(${0.92 + 0.08 * settle})`}>
          <circle cx="0" cy="0" r={radius} stroke="rgba(25,25,25,0.12)" strokeWidth="22" />
          <circle
            cx="0"
            cy="0"
            r={radius}
            stroke="#D32F2F"
            strokeWidth="22"
            strokeLinecap="round"
            strokeDasharray={circum}
            strokeDashoffset={circum * (1 - arcP)}
            transform="rotate(-90)"
          />
          <text
            x="0"
            y="14"
            textAnchor="middle"
            fill="#191919"
            fontFamily="Inter, sans-serif"
            fontWeight="900"
            fontSize="54"
          >
            {Math.round(arcP * 100)}%
          </text>
          <text
            x="0"
            y="50"
            textAnchor="middle"
            fill="#525252"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="15"
            letterSpacing="0.10em"
          >
            CFPB BORROWERS
          </text>
        </g>

        {/* Right: Stacked BNPL Plan Cards */}
        <g transform="translate(555, 210)">
          {[0, 1, 2, 3].map((idx) => {
            const visible = stackCount >= idx + 0.35;
            const cardOpacity = visible ? 1 : 0.22;
            const y = 78 - idx * 54;
            return (
              <g key={idx} transform={`translate(0, ${y})`} opacity={cardOpacity}>
                <rect
                  x="-135"
                  y="-28"
                  width="270"
                  height="52"
                  rx="14"
                  fill={visible ? "#191919" : "rgba(25,25,25,0.08)"}
                  stroke={visible ? "#D32F2F" : "rgba(25,25,25,0.2)"}
                  strokeWidth="3"
                />
                <text
                  x="-105"
                  y="6"
                  fill="#FFFFFF"
                  fontFamily="Inter, sans-serif"
                  fontWeight="800"
                  fontSize="18"
                >
                  BNPL PLAN #{idx + 1}
                </text>
                <text
                  x="105"
                  y="6"
                  textAnchor="end"
                  fill="#FF8A80"
                  fontFamily="Inter, sans-serif"
                  fontWeight="900"
                  fontSize="20"
                >
                  $50/2w
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 08: Week Six Collision Math (Dark Void)
 * Bi-weekly escalation timeline: W0 ($50) -> W2 ($100) -> W4 ($150) -> W6 ($200 every 2w = $400/mo).
 */
export const Scene08Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 170, mass: 0.9 },
  });

  const milestones = [
    { label: "WEEK 0", amt: "$50", h: 55, trigger: 0 },
    { label: "WEEK 2", amt: "$100", h: 105, trigger: 130 },
    { label: "WEEK 4", amt: "$150", h: 155, trigger: 180 },
    { label: "WEEK 6", amt: "$200 / 2W", h: 210, trigger: 225 },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="800" height="420" viewBox="0 0 800 420" fill="none">
        <line x1="80" y1="320" x2="720" y2="320" stroke="rgba(255,255,255,0.22)" strokeWidth="3" />

        {milestones.map((m, i) => {
          const prog = interpolate(frame, [m.trigger, m.trigger + 45], [0.25, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT_EXPO,
          });
          const x = 155 + i * 165;
          const barH = m.h * prog;
          const isPeak = i === 3;
          return (
            <g key={m.label} opacity={0.85 + 0.15 * settle}>
              <rect
                x={x - 52}
                y={320 - barH}
                width="104"
                height={barH}
                rx="14"
                fill={isPeak ? "#D32F2F" : "rgba(255,255,255,0.16)"}
                stroke={isPeak ? "#FFFFFF" : "rgba(255,255,255,0.35)"}
                strokeWidth={isPeak ? "3.5" : "2"}
              />
              <text
                x={x}
                y={306 - barH}
                textAnchor="middle"
                fill={isPeak ? "#FF8A80" : "#FFFFFF"}
                fontFamily="Inter, sans-serif"
                fontWeight="900"
                fontSize={isPeak ? "24" : "22"}
              >
                {m.amt}
              </text>
              <text
                x={x}
                y="356"
                textAnchor="middle"
                fill="#B8B8B8"
                fontFamily="Inter, sans-serif"
                fontWeight="800"
                fontSize="16"
                letterSpacing="0.08em"
              >
                {m.label}
              </text>
            </g>
          );
        })}

        <text
          x="400"
          y="400"
          textAnchor="middle"
          fill="#FF8A80"
          fontFamily="Inter, sans-serif"
          fontWeight="800"
          fontSize="18"
          letterSpacing="0.12em"
        >
          {frame >= 490 ? "4 ACTIVE DRAFTS = $400 / MONTH DRAIN" : "4 × $200 ORDERS SPACED 2 WEEKS APART"}
        </text>
      </svg>
    </div>
  );
};

/**
 * SCENE 10: Index Fund Reversal -> $298,072 (Deep Emerald Canvas)
 * 30-year compounding staircase growing $200/month @ 8% into nearly $300,000.
 */
export const Scene10Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 165, mass: 0.9 },
  });

  const bars = [
    { yr: "YR 5", val: "$14.7K", h: 42, trigger: 180 },
    { yr: "YR 10", val: "$36.6K", h: 72, trigger: 260 },
    { yr: "YR 20", val: "$117.8K", h: 138, trigger: 340 },
    { yr: "YR 30", val: "$298,072", h: 235, trigger: 420 },
  ];

  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <svg width="800" height="420" viewBox="0 0 800 420" fill="none">
        <line x1="80" y1="330" x2="720" y2="330" stroke="rgba(255,255,255,0.28)" strokeWidth="3" />

        {bars.map((b, i) => {
          const p = interpolate(frame, [b.trigger, b.trigger + 70], [0.22, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT_EXPO,
          });
          const x = 155 + i * 165;
          const h = b.h * p;
          const isClimax = i === 3;
          return (
            <g key={b.yr} opacity={0.88 + 0.12 * settle}>
              <rect
                x={x - 54}
                y={330 - h}
                width="108"
                height={h}
                rx="14"
                fill={isClimax ? "#22A06B" : "rgba(255,255,255,0.18)"}
                stroke="#FFFFFF"
                strokeWidth={isClimax ? "3.5" : "2"}
              />
              <text
                x={x}
                y={316 - h}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Inter, sans-serif"
                fontWeight="900"
                fontSize={isClimax ? "24" : "20"}
              >
                {b.val}
              </text>
              <text
                x={x}
                y="366"
                textAnchor="middle"
                fill="#C8E6D9"
                fontFamily="Inter, sans-serif"
                fontWeight="800"
                fontSize="16"
                letterSpacing="0.08em"
              >
                {b.yr}
              </text>
            </g>
          );
        })}

        <text
          x="400"
          y="404"
          textAnchor="middle"
          fill="#C8E6D9"
          fontFamily="Inter, sans-serif"
          fontWeight="800"
          fontSize="17"
          letterSpacing="0.10em"
        >
          $200 / MO @ 8% INDEX FUND COMPOUNDING
        </text>
      </svg>
    </div>
  );
};
