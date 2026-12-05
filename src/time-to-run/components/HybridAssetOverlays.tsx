import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * SCENE 02 MIDGROUND: Twin identical heavy-walled borosilicate glass banking tumblers
 * flanking the centered real strapped $100 cash bundle cutout, plus distant steel weight.
 */
export const Scene02GlassTumblersMidground: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 185, mass: 0.9 },
  });
  const dropY = interpolate(settle, [0, 1], [-26, 0]);

  const renderTumbler = (cx: number, label: string) => (
    <g key={label} transform={`translate(${cx}, ${210 + dropY})`}>
      <ellipse cx="0" cy="118" rx="64" ry="14" fill="rgba(0,0,0,0.16)" />
      {/* Back glass rim */}
      <ellipse cx="0" cy="-68" rx="52" ry="14" fill="rgba(255,255,255,0.45)" stroke="rgba(120,135,145,0.48)" strokeWidth="2" />
      {/* Glass body */}
      <path
        d="M -52 -68 L -44 102 C -44 114 44 114 44 102 L 52 -68 Z"
        fill="url(#borosilicateBody)"
        stroke="rgba(130,145,155,0.52)"
        strokeWidth="2"
      />
      {/* Heavy 10mm refractive glass base */}
      <path
        d="M -45 84 C -45 96 45 96 45 84 L 44 104 C 44 116 -44 116 -44 104 Z"
        fill="rgba(195,212,222,0.58)"
      />
      {/* Specular vertical catchlight */}
      <path d="M -38 -52 L -33 88" stroke="rgba(255,255,255,0.75)" strokeWidth="4" strokeLinecap="round" />
      <text
        x="0"
        y="148"
        textAnchor="middle"
        fill="#525252"
        fontFamily="Inter, sans-serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="0.12em"
      >
        {label}
      </text>
    </g>
  );

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <defs>
        <linearGradient id="borosilicateBody" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(220,234,242,0.52)" />
          <stop offset="40%" stopColor="rgba(255,255,255,0.22)" />
          <stop offset="100%" stopColor="rgba(195,214,226,0.48)" />
        </linearGradient>
      </defs>

      {/* Distant out-of-focus brushed steel calibration weight */}
      <g transform="translate(805, 74)" opacity="0.55" filter="blur(3px)">
        <rect x="-26" y="0" width="52" height="58" rx="6" fill="#9CA5AC" />
        <rect x="-14" y="-12" width="28" height="14" rx="4" fill="#B5BDC4" />
      </g>

      {renderTumbler(128, "MAYA")}
      {renderTumbler(772, "LEO")}
    </svg>
  );
};

/**
 * SCENE 03 OVERLAY: Glowing Mint #22A06B 12-to-2 o'clock arc sweeping across
 * the real matte-black titanium chronograph cutout (stops forever at 35).
 */
export const Scene03ChronoArcOverlay: React.FC = () => {
  const frame = useCurrentFrame();

  // Sweep from 12 o'clock (0 deg) to 2 o'clock (60 deg) between f0048 and f0232
  const sweep = interpolate(frame, [48, 232], [0.15, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  const cx = 442;
  const cy = 230;
  const r = 148;
  const maxAngle = (Math.PI / 3) * sweep; // 60 degrees = 10-year 12->2 arc
  const endX = cx + r * Math.sin(maxAngle);
  const endY = cy - r * Math.cos(maxAngle);

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      {/* Subtle 12:00 anchor marker ("25") */}
      <circle cx={cx} cy={cy - r} r="5" fill="#22A06B" />

      {/* Mint Green luminous 10-year window arc */}
      <path
        d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${endX.toFixed(1)} ${endY.toFixed(1)}`}
        stroke="#22A06B"
        strokeWidth="7"
        strokeLinecap="round"
        style={{ filter: "drop-shadow(0 0 12px rgba(34, 160, 107, 0.85))" }}
      />

      {/* Stopped steel mechanical detent dot at current arc tip ("35") */}
      <circle cx={endX} cy={endY} r="7" fill="#FFFFFF" stroke="#22A06B" strokeWidth="3" />
    </svg>
  );
};

/**
 * SCENE 04 MIDGROUND: Relentless 100 BPM tempo pulse rings + distant archival ledger silhouettes
 * behind the real brass metronome + three cash stacks cutout.
 */
export const Scene04MetronomeMidground: React.FC = () => {
  const frame = useCurrentFrame();
  // 100 BPM = 36 frames per beat -> subtle pulse ring
  const beatPhase = (frame % 36) / 36;
  const ringR = 145 + beatPhase * 48;
  const ringOp = (1 - beatPhase) * 0.28;

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      {/* Distant ledger book spine silhouettes (BG blur depth) */}
      <g transform="translate(710, 48)" opacity="0.28" filter="blur(3px)">
        <rect x="0" y="0" width="38" height="240" rx="4" fill="#6E6E6E" />
        <rect x="44" y="16" width="42" height="224" rx="4" fill="#525252" />
        <rect x="92" y="8" width="34" height="232" rx="4" fill="#787878" />
      </g>

      {/* Metronome beat pulse ring */}
      <circle
        cx="330"
        cy="215"
        r={ringR}
        stroke="#D32F2F"
        strokeWidth="2"
        strokeOpacity={ringOp}
      />
    </svg>
  );
};

/**
 * SCENE 09 RIGHT CUSTOM SLOT: Thick cast-acrylic optical prism block
 * refracting a Mint Green #22A06B edge glow beside the real US silver dime cutout.
 */
export const Scene09AcrylicPrismSlot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.9 },
  });
  const scale = interpolate(settle, [0, 1], [0.92, 1]);
  const causticGlow = interpolate(frame, [240, 390], [0.35, 0.95], {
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
        transform: `scale(${scale})`,
      }}
    >
      <svg width="380" height="380" viewBox="0 0 380 380" fill="none">
        <defs>
          <linearGradient id="prismFace" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.88)" />
            <stop offset="55%" stopColor="rgba(220,238,232,0.58)" />
            <stop offset="100%" stopColor="rgba(34,160,107,0.34)" />
          </linearGradient>
          <radialGradient id="mintCaustic" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22A06B" stopOpacity={0.45 * causticGlow} />
            <stop offset="100%" stopColor="#22A06B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Mint Green floor caustic refraction */}
        <ellipse cx="195" cy="316" rx="135" ry="26" fill="url(#mintCaustic)" />

        {/* Cast-acrylic 2.5D prism slab */}
        <polygon
          points="120,76 260,52 292,296 142,320"
          fill="url(#prismFace)"
          stroke="rgba(255,255,255,0.95)"
          strokeWidth="2.5"
        />
        <polygon
          points="94,92 120,76 142,320 112,304"
          fill="rgba(195,222,212,0.68)"
          stroke="rgba(160,185,175,0.72)"
          strokeWidth="1.5"
        />
        {/* Internal crisp light facet */}
        <line x1="145" y1="88" x2="165" y2="296" stroke="rgba(255,255,255,0.85)" strokeWidth="3" strokeLinecap="round" />

        <text
          x="204"
          y="200"
          textAnchor="middle"
          fill="#191919"
          fontFamily="Inter, sans-serif"
          fontWeight="900"
          fontSize="30"
        >
          +$255K
        </text>
      </svg>
    </div>
  );
};

/**
 * SCENE 10 OVERLAY: Crimson #D32F2F hairline sapphire glass fracture cracks
 * grazing the real vintage pocket watch cutout at "cannot" (f0024).
 */
export const Scene10FractureOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const crackP = interpolate(frame, [20, 46], [0.25, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <path
        d="M 425 232 L 468 278 L 512 296 M 468 278 L 448 338 M 468 278 L 534 252"
        stroke="#D32F2F"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="240"
        strokeDashoffset={240 * (1 - crackP)}
        style={{ filter: "drop-shadow(0 0 8px rgba(211,47,47,0.85))" }}
      />
      <circle cx="468" cy="278" r="5" fill="#D32F2F" opacity={crackP} />
    </svg>
  );
};

/**
 * SCENE 12 OVERLAY: Warm #FFF0BD & Resolution Cyan #38E1E5 minimalist starting-block rail
 * framing the sprinter photo card.
 */
export const Scene12HorizonRailOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const railReveal = interpolate(frame, [0, 32], [0.45, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });

  return (
    <svg width={900} height={460} viewBox="0 0 900 460" fill="none">
      <line
        x1={450 - 320 * railReveal}
        y1="428"
        x2={450 + 320 * railReveal}
        y2="428"
        stroke="#FFF0BD"
        strokeWidth="2.5"
        strokeOpacity="0.88"
        strokeLinecap="round"
      />
      <circle cx={450 + 320 * railReveal} cy="428" r="5" fill="#38E1E5" />
    </svg>
  );
};
