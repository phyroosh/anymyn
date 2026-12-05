import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * SCENE 01: The Impossible Math (Dark Void Hook Restraint)
 * Subtle optical focus reticle contrasting 10-year arc vs 30-year arc.
 */
export const Scene01Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const pulse = Math.sin((frame / 42) * Math.PI) * 0.04 + 1.0;
  const arc30 = interpolate(frame, [165, 290], [0.18, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="680" height="420" viewBox="0 0 680 420" fill="none">
        <defs>
          <radialGradient id="ttrS01Bloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
            <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="340" cy="210" rx={240 * pulse} ry={145 * pulse} fill="url(#ttrS01Bloom)" />

        {/* Outer dashed 30-year reference orbit */}
        <circle
          cx="340"
          cy="210"
          r="142"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.5"
          strokeDasharray="4 10"
        />
        <circle
          cx="340"
          cy="210"
          r="142"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2"
          strokeDasharray="892"
          strokeDashoffset={892 * (1 - arc30)}
          transform="rotate(-90 340 210)"
        />

        {/* Inner crisp 10-year wedge arc (120 degrees) */}
        <path
          d="M 340 210 L 340 112 A 98 98 0 0 1 425 259 Z"
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.8"
        />
        <circle cx="340" cy="210" r="6" fill="#FFFFFF" fillOpacity="0.85" />
      </svg>
    </div>
  );
};

/**
 * SCENE 05: The Verdict (Dark Void Punctuation)
 * Minimalist dark tension reticle + crimson back-bloom igniting on "loses." (f0088).
 */
export const Scene05Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const crimsonBloom = interpolate(frame, [76, 98], [0.18, 0.85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const beamTilt = interpolate(frame, [60, 100], [4, 15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="700" height="420" viewBox="0 0 700 420" fill="none">
        <defs>
          <radialGradient id="ttrS05Crimson" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#D32F2F" stopOpacity={0.34 * crimsonBloom} />
            <stop offset="60%" stopColor="#D32F2F" stopOpacity={0.1 * crimsonBloom} />
            <stop offset="100%" stopColor="#D32F2F" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="350" cy="230" rx="260" ry="150" fill="url(#ttrS05Crimson)" />
        <circle cx="350" cy="210" r="118" stroke="rgba(211,47,47,0.35)" strokeWidth="1.5" strokeDasharray="5 9" />

        {/* Tilting clinical scale beam */}
        <g transform={`translate(350, 210) rotate(${beamTilt})`}>
          <line x1="-145" y1="0" x2="145" y2="0" stroke="rgba(255,255,255,0.48)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="-145" cy="0" r="8" fill="#D32F2F" />
          <circle cx="145" cy="0" r="6" fill="rgba(255,255,255,0.45)" />
        </g>
        <polygon points="350,218 338,242 362,242" fill="rgba(255,255,255,0.28)" />
      </svg>
    </div>
  );
};

/**
 * SCENE 06: The Non-Linear Thesis (Deep Emerald Pivot)
 * 2px pure white horizontal rule slashed at "not" (f0080) and bending upward into
 * an exponential curve on "straight line." (f0125 - f0165).
 */
export const Scene06Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const drawProgress = interpolate(frame, [0, 48], [0.35, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  const slashP = interpolate(frame, [78, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  const bendP = interpolate(frame, [120, 162], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  // Control point & endpoint lift smoothly from flat Y=270 up to Y=78
  const ctrlY = interpolate(bendP, [0, 1], [270, 255]);
  const endY = interpolate(bendP, [0, 1], [270, 76]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="780" height="400" viewBox="0 0 780 400" fill="none">
        {/* Faint ghost straight line after curve lifts */}
        {bendP > 0.05 && (
          <line
            x1="150"
            y1="270"
            x2="630"
            y2="270"
            stroke="rgba(255,255,255,0.20)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
        )}

        {/* Primary 2.5px pure white rule bending upward into exponential curve */}
        <path
          d={`M 150 270 Q 410 ${ctrlY} 630 ${endY}`}
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="620"
          strokeDashoffset={620 * (1 - drawProgress)}
        />

        {/* Hairline diagonal slash on "not" */}
        {slashP > 0 && (
          <line
            x1="365"
            y1="296"
            x2={interpolate(slashP, [0, 1], [365, 415])}
            y2={interpolate(slashP, [0, 1], [296, 244])}
            stroke="#38E1E5"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}

        {/* Luminous terminal node */}
        <circle
          cx="630"
          cy={endY}
          r={6 + bendP * 5}
          fill="#FFFFFF"
          fillOpacity={0.6 + bendP * 0.4}
        />
        <circle
          cx="630"
          cy={endY}
          r={14 + bendP * 10}
          stroke="#FFFFFF"
          strokeOpacity={0.25 * bendP}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
};

/**
 * SCENE 07: The Top of the Hill (Light Studio Architectural Climb)
 * Sculpted matte-white 2.5D architectural plaster exponential terrace +
 * doubling ceramic tiles (1 -> 2 -> 4 -> 8) + brushed-brass sphere resting at apex.
 */
export const Scene07Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.9 },
  });
  const baseOpacity = interpolate(settle, [0, 1], [0.85, 1]);

  // Step timings aligned to "dollars double roughly every 9 years"
  const stepTriggers = [35, 92, 138, 178];
  const stepCounts = [1, 2, 4, 8];
  const stepCoords = [
    { x: 150, y: 310, w: 96 },
    { x: 266, y: 264, w: 96 },
    { x: 382, y: 204, w: 96 },
    { x: 498, y: 132, w: 120 },
  ];

  // Brass sphere settles onto apex at "top of the hill" (f0270)
  const sphereSpring = spring({
    frame: Math.max(0, frame - 260),
    fps,
    config: { damping: 16, stiffness: 170, mass: 0.95 },
  });
  const sphereVisible = frame >= 150 ? 1 : 0.45;
  const sphereY = frame >= 260 ? interpolate(sphereSpring, [0, 1], [-46, 0]) : -46;
  const flashGlow = interpolate(frame, [365, 387], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: baseOpacity,
      }}
    >
      <svg width="780" height="430" viewBox="0 0 780 430" fill="none">
        <defs>
          <linearGradient id="plasterFace" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DCDCDC" />
          </linearGradient>
          <linearGradient id="plasterSide" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D2D2D2" />
            <stop offset="100%" stopColor="#B8B8B8" />
          </linearGradient>
          <radialGradient id="brassSphere" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFF5D6" />
            <stop offset="32%" stopColor="#E6BE6A" />
            <stop offset="78%" stopColor="#9E7324" />
            <stop offset="100%" stopColor="#5C4010" />
          </radialGradient>
        </defs>

        {/* Soft architectural horizon contact shadow */}
        <ellipse cx="420" cy="378" rx="310" ry="22" fill="rgba(0,0,0,0.12)" />

        {/* Stepped Architectural Plaster Exponential Terrace */}
        <path
          d="M 110 368 L 110 326 L 236 326 L 236 280 L 354 280 L 354 220 L 474 220 L 474 148 L 664 148 L 664 368 Z"
          fill="url(#plasterFace)"
          stroke="#C8C8C8"
          strokeWidth="1.5"
        />
        {/* 3D Side Bevel Depth */}
        <path
          d="M 664 148 L 692 162 L 692 380 L 664 368 Z"
          fill="url(#plasterSide)"
        />
        <path
          d="M 110 326 L 138 314 L 264 314 L 236 326 Z M 236 280 L 264 268 L 382 268 L 354 280 Z M 354 220 L 382 208 L 502 208 L 474 220 Z M 474 148 L 502 136 L 692 162 L 664 148 Z"
          fill="#F9F9F9"
          stroke="#D6D6D6"
          strokeWidth="1"
        />

        {/* Doubling Ceramic Tile Stacks (1 -> 2 -> 4 -> 8) */}
        {stepCoords.map((sc, sIdx) => {
          const trigger = stepTriggers[sIdx];
          const p = interpolate(frame, [trigger, trigger + 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT_QUINT,
          });
          const count = stepCounts[sIdx];
          const visibleRatio = sIdx === 0 ? Math.max(0.7, p) : p;
          const tiles = [];
          for (let t = 0; t < count; t++) {
            const tileY = sc.y - t * 11 - (1 - visibleRatio) * 18;
            tiles.push(
              <g key={t} opacity={visibleRatio}>
                <rect
                  x={sc.x}
                  y={tileY}
                  width={sc.w}
                  height="9"
                  rx="2"
                  fill={t === count - 1 ? "#22A06B" : "#F3F3F3"}
                  stroke={t === count - 1 ? "#17724B" : "#C5C5C5"}
                  strokeWidth="1"
                />
              </g>
            );
          }
          return (
            <g key={sIdx}>
              {tiles}
              {visibleRatio > 0.4 && (
                <text
                  x={sc.x + sc.w / 2}
                  y={sc.y - count * 11 - 8}
                  textAnchor="middle"
                  fill="#191919"
                  fontFamily="Inter, sans-serif"
                  fontWeight="800"
                  fontSize="18"
                  opacity={visibleRatio}
                >
                  {count}×
                </text>
              )}
            </g>
          );
        })}

        {/* Heavy Brushed-Brass Sphere on Apex Plateau */}
        <g transform={`translate(612, ${102 + sphereY})`} opacity={sphereVisible}>
          <ellipse cx="0" cy={38 - sphereY * 0.4} rx="34" ry="8" fill="rgba(0,0,0,0.22)" />
          <circle cx="0" cy="0" r="36" fill="url(#brassSphere)" />
          <circle
            cx="-11"
            cy="-12"
            r={10 + flashGlow * 28}
            fill="#FFFFFF"
            fillOpacity={0.35 + flashGlow * 0.6}
          />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 08: The Million-Dollar Gap (Dark Void Revelation)
 * Twin neon-rim architectural vector monoliths: Leo ($745K tungsten-grey) vs
 * Maya ($1M+ towering electric cyan) crossing the $745k datum line.
 */
export const Scene08Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const leoRise = interpolate(frame, [0, 105], [0.42, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  const mayaRise = interpolate(frame, [226, 308], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  const mayaActive = frame >= 225 ? 1 : 0.28;

  const baseBottom = 395;
  const leoMaxH = 215;
  const mayaMaxH = 320;
  const leoH = Math.round(leoMaxH * leoRise);
  const mayaH = Math.round(mayaMaxH * mayaRise);
  const datumY = baseBottom - leoMaxH;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="780" height="430" viewBox="0 0 780 430" fill="none">
        <defs>
          <linearGradient id="leoMono" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#26292D" />
            <stop offset="100%" stopColor="#101113" />
          </linearGradient>
          <linearGradient id="mayaMono" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0E2E36" />
            <stop offset="100%" stopColor="#081216" />
          </linearGradient>
          <radialGradient id="mayaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Horizontal $745K Datum Line */}
        <line
          x1="90"
          y1={datumY}
          x2="690"
          y2={datumY}
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
        <text
          x="100"
          y={datumY - 10}
          fill="rgba(255,255,255,0.38)"
          fontFamily="Inter, sans-serif"
          fontWeight="700"
          fontSize="16"
        >
          $745K DATUM
        </text>

        {/* Left Monolith: LEO */}
        <g opacity={frame >= 228 ? 0.55 : 1}>
          <rect
            x="200"
            y={baseBottom - leoH}
            width="145"
            height={leoH}
            rx="6"
            fill="url(#leoMono)"
            stroke="#6C7278"
            strokeWidth="2"
          />
          <text
            x="272"
            y={baseBottom - leoH - 16}
            textAnchor="middle"
            fill="#C8CDD2"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="24"
          >
            $745K
          </text>
        </g>

        {/* Right Monolith: MAYA (Towering Electric Cyan) */}
        <g opacity={mayaActive}>
          <ellipse cx="507" cy={baseBottom - mayaH / 2} rx="135" ry="180" fill="url(#mayaGlow)" />
          <rect
            x="435"
            y={baseBottom - mayaH}
            width="145"
            height={mayaH}
            rx="6"
            fill="url(#mayaMono)"
            stroke="#00E5FF"
            strokeWidth="2.5"
          />
          <text
            x="507"
            y={baseBottom - mayaH - 16}
            textAnchor="middle"
            fill="#00E5FF"
            fontFamily="Inter, sans-serif"
            fontWeight="800"
            fontSize="28"
          >
            $1.0M+
          </text>
        </g>

        {/* Floor Baseline */}
        <line x1="120" y1={baseBottom} x2="660" y2={baseBottom} stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
      </svg>
    </div>
  );
};

/**
 * SCENE 11: The Earliest Day Left (Deep Emerald Manifesto)
 * Radiant emerald energy arc framing "today is the earliest day".
 */
export const Scene11Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const expand = interpolate(frame, [0, 80], [0.68, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="680" height="400" viewBox="0 0 680 400" fill="none">
        <defs>
          <radialGradient id="ttrS11Glow" cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#38E1E5" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#085B3A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="340" cy="220" rx={240 * expand} ry={140 * expand} fill="url(#ttrS11Glow)" />
        <path
          d="M 150 280 A 190 190 0 0 1 530 280"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="2"
          strokeDasharray="6 10"
        />
        <line x1="210" y1="280" x2="470" y2="280" stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
        <circle cx="340" cy="142" r={10 * expand} fill="#FFFFFF" />
      </svg>
    </div>
  );
};
