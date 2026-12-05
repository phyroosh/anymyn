import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene09Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Beam tilts smoothly from level 0° to 22° right-heavy over frames 10 to 60
  const tiltProgress = interpolate(frame, [10, 60], [0, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rad = (tiltProgress * Math.PI) / 180;
  const beamHalfLength = 125;
  const leftPanX = 240 - Math.cos(rad) * beamHalfLength;
  const leftPanY = 175 - Math.sin(rad) * beamHalfLength;
  const rightPanX = 240 + Math.cos(rad) * beamHalfLength;
  const rightPanY = 175 + Math.sin(rad) * beamHalfLength;

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        left: 0,
        right: 0,
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="480" height="400" viewBox="0 0 480 400" fill="none">
        <defs>
          <filter id="s09_scale_shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#000000" floodOpacity="0.2" />
          </filter>
          <linearGradient id="s09_brass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
        </defs>

        {/* Central Stand and Base */}
        <g filter="url(#s09_scale_shadow)">
          {/* Base */}
          <rect x="180" y="320" width="120" height="24" rx="6" fill="url(#s09_brass)" />
          <rect x="200" y="305" width="80" height="18" rx="4" fill="#B45309" />

          {/* Central Pillar Column */}
          <rect x="234" y="150" width="12" height="160" rx="3" fill="url(#s09_brass)" />
          <circle cx="240" cy="150" r="14" fill="#FDE047" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="240" cy="150" r="5" fill="#78350F" />
        </g>

        {/* Tilted Main Beam */}
        <line
          x1={leftPanX}
          y1={leftPanY}
          x2={rightPanX}
          y2={rightPanY}
          stroke="url(#s09_brass)"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* LEFT PAN (High - Single Gain Cash Bill) */}
        <g>
          {/* Strings */}
          <line x1={leftPanX} y1={leftPanY} x2={leftPanX - 35} y2={leftPanY + 70} stroke="#92400E" strokeWidth="1.5" />
          <line x1={leftPanX} y1={leftPanY} x2={leftPanX + 35} y2={leftPanY + 70} stroke="#92400E" strokeWidth="1.5" />
          {/* Pan Dish */}
          <path
            d={`M ${leftPanX - 42} ${leftPanY + 70} Q ${leftPanX} ${leftPanY + 84} ${leftPanX + 42} ${leftPanY + 70}`}
            stroke="url(#s09_brass)"
            strokeWidth="5"
            fill="none"
          />
          {/* Light Single Bill */}
          <rect
            x={leftPanX - 28}
            y={leftPanY + 50}
            width="56"
            height="20"
            rx="3"
            fill="#D1FAE5"
            stroke="#059669"
            strokeWidth="1.5"
          />
          <text x={leftPanX} y={leftPanY + 64} fill="#047857" fontSize="11" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">
            +$500
          </text>
        </g>

        {/* RIGHT PAN (Low / Heavy - Black Credit Card -$1,200) */}
        <g>
          {/* Strings */}
          <line x1={rightPanX} y1={rightPanY} x2={rightPanX - 40} y2={rightPanY + 70} stroke="#92400E" strokeWidth="1.5" />
          <line x1={rightPanX} y1={rightPanY} x2={rightPanX + 40} y2={rightPanY + 70} stroke="#92400E" strokeWidth="1.5" />
          {/* Pan Dish */}
          <path
            d={`M ${rightPanX - 48} ${rightPanY + 70} Q ${rightPanX} ${rightPanY + 86} ${rightPanX + 48} ${rightPanY + 70}`}
            stroke="url(#s09_brass)"
            strokeWidth="6"
            fill="none"
          />
          {/* Heavy Black Credit Card with Crimson Border */}
          <rect
            x={rightPanX - 38}
            y={rightPanY + 44}
            width="76"
            height="26"
            rx="4"
            fill="#18181B"
            stroke="#DC2626"
            strokeWidth="2"
          />
          <rect x={rightPanX - 32} y={rightPanY + 50} width="12" height="9" rx="2" fill="#F59E0B" />
          <text x={rightPanX + 4} y={rightPanY + 61} fill="#EF4444" fontSize="11" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">
            -$1,200
          </text>
        </g>
      </svg>
    </div>
  );
};

export const Scene10Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // 17-tick horizontal timeline ruler wiping across from frames 20 to 140
  const rulerProgress = interpolate(frame, [20, 140], [0, 17], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Snowballing debt counter
  const debtCounter = Math.min(
    12000,
    Math.round(interpolate(frame, [40, 200], [5000, 12000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }))
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        left: 0,
        right: 0,
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="480" height="380" viewBox="0 0 480 380" fill="none">
        <defs>
          <radialGradient id="s10_red_boulder" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7F1D1D" />
            <stop offset="80%" stopColor="#450A0A" />
            <stop offset="100%" stopColor="#1C0606" />
          </radialGradient>
        </defs>

        {/* 17-Year Timeline Ruler Line */}
        <line x1="40" y1="260" x2="440" y2="260" stroke="#475569" strokeWidth="2" />

        {/* 17 Year Ticks */}
        {Array.from({ length: 17 }).map((_, i) => {
          const x = 50 + (i * 380) / 16;
          const isPassed = i <= Math.floor(rulerProgress);
          return (
            <g key={i}>
              <line
                x1={x}
                y1={isPassed ? 245 : 252}
                x2={x}
                y2="268"
                stroke={isPassed ? "#EF4444" : "#475569"}
                strokeWidth={isPassed ? "3" : "1.5"}
              />
              {isPassed && (
                <circle cx={x} cy={242} r="3" fill="#EF4444" />
              )}
            </g>
          );
        })}

        {/* Massive Compounding Debt Boulder Icon */}
        <g transform="translate(240, 140)">
          <circle
            cx="0"
            cy="0"
            r={interpolate(debtCounter, [5000, 12000], [55, 90])}
            fill="url(#s10_red_boulder)"
            stroke="#EF4444"
            strokeWidth="3.5"
          />
          <text x="0" y="-12" fill="#FCA5A5" fontSize="16" fontWeight="700" textAnchor="middle" fontFamily="sans-serif">
            COMPOUNDING DEBT
          </text>
          <text x="0" y="28" fill="#FFFFFF" fontSize="38" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
            ${debtCounter.toLocaleString()}
          </text>
        </g>
      </svg>
    </div>
  );
};

export const Scene11Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.7 },
  });

  const waveRadius = (frame * 3) % 160;

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        left: 0,
        right: 0,
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${interpolate(entrance, [0, 1], [0.88, 1.0])})`,
      }}
    >
      <svg width="480" height="400" viewBox="0 0 480 400" fill="none">
        <defs>
          <linearGradient id="s11_gold_shield" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="40%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>

        {/* Radiating Green Energy Wave Rings */}
        <circle
          cx="240"
          cy="200"
          r={70 + waveRadius}
          stroke="rgba(167, 243, 208, 0.45)"
          strokeWidth="2"
          fill="none"
          opacity={1 - waveRadius / 160}
        />

        {/* Central Golden Protective Shield */}
        <g transform="translate(240, 200)">
          <path
            d="M 0 -95 L 75 -60 L 75 25 C 75 75 0 115 0 115 C 0 115 -75 75 -75 25 L -75 -60 Z"
            fill="url(#s11_gold_shield)"
            stroke="#FEF08A"
            strokeWidth="4"
          />
          {/* Inner Inset */}
          <path
            d="M 0 -82 L 62 -52 L 62 20 C 62 62 0 98 0 98 C 0 98 -62 62 -62 20 L -62 -52 Z"
            fill="#064E3B"
            stroke="#FDE047"
            strokeWidth="2"
          />

          {/* 24% Emboss */}
          <text x="0" y="10" fill="#FEF08A" fontSize="42" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
            24%
          </text>
          <text x="0" y="38" fill="#A7F3D0" fontSize="15" fontWeight="800" textAnchor="middle" fontFamily="sans-serif" letterSpacing="1">
            GUARANTEED
          </text>

          {/* Golden Stars */}
          <circle cx="-32" cy="-40" r="4" fill="#FDE047" />
          <circle cx="0" cy="-52" r="5" fill="#FDE047" />
          <circle cx="32" cy="-40" r="4" fill="#FDE047" />
        </g>
      </svg>
    </div>
  );
};

export const Scene12Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Continuous Y-axis globe rotation at 0.3° / frame
  const rotationY = frame * 0.45;

  return (
    <div
      style={{
        position: "absolute",
        top: 20,
        left: 0,
        right: 0,
        height: 460,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="480" height="400" viewBox="0 0 480 400" fill="none">
        <defs>
          <radialGradient id="s12_cyan_glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Cyan Glow */}
        <circle cx="240" cy="200" r="160" fill="url(#s12_cyan_glow)" />

        {/* Stylized Wireframe Globe */}
        <g transform="translate(240, 200)">
          {/* Outer Sphere Rim */}
          <circle cx="0" cy="0" r="110" stroke="#00E5FF" strokeWidth="2.5" fill="none" />

          {/* Rotating Latitude and Longitude Arcs */}
          {[-60, -30, 0, 30, 60].map((lat, i) => (
            <ellipse
              key={i}
              cx="0"
              cy={lat * 1.3}
              rx={Math.cos((lat * Math.PI) / 180) * 110}
              ry={16}
              stroke="rgba(0, 229, 255, 0.35)"
              strokeWidth="1.5"
              fill="none"
            />
          ))}

          {/* Longitude Meridians modulated with rotation */}
          {[-70, -35, 0, 35, 70].map((lon, i) => {
            const currentLon = ((lon + rotationY + 180) % 360) - 180;
            const rx = Math.abs(Math.sin((currentLon * Math.PI) / 180) * 110);
            return (
              <ellipse
                key={i}
                cx="0"
                cy="0"
                rx={rx}
                ry="110"
                stroke="rgba(0, 229, 255, 0.4)"
                strokeWidth="1.5"
                fill="none"
              />
            );
          })}

          {/* Electric Cyan Crescent Rim Lighting on Upper-Right */}
          <path
            d="M 0 -110 A 110 110 0 0 1 110 0"
            stroke="#00E5FF"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
};
