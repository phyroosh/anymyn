import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const EASE_OUT_QUINT = Easing.bezier(0.22, 1, 0.36, 1);
const EASE_OUT_QUART = Easing.bezier(0.25, 1, 0.5, 1);

/**
 * SCENE 01: The 1% Illusion
 * Deliberate Dark Void restraint with subtle soft white optical bloom and minimalist geometric focus reticle.
 */
export const Scene01Hero: React.FC = () => {
  const frame = useCurrentFrame();

  const pulse = Math.sin((frame / 40) * Math.PI) * 0.04 + 1.0;
  const driftY = Math.sin((frame / 50) * Math.PI) * 3;
  const arcProgress = interpolate(frame, [0, 75], [0.35, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUART,
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${driftY}px)`,
      }}
    >
      <svg width="640" height="420" viewBox="0 0 640 420" fill="none">
        <defs>
          <radialGradient id="opfS01Bloom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft Optical Bloom */}
        <ellipse
          cx="320"
          cy="210"
          rx={230 * pulse}
          ry={140 * pulse}
          fill="url(#opfS01Bloom)"
        />

        {/* Minimalist Optical Focus Reticle */}
        <circle
          cx="320"
          cy="210"
          r="145"
          stroke="rgba(255,255,255,0.10)"
          strokeWidth="1.2"
          strokeDasharray="4 10"
        />
        <circle
          cx="320"
          cy="210"
          r="94"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1.5"
          strokeDasharray="590"
          strokeDashoffset={590 * (1 - arcProgress)}
        />
        {/* 1% Subtle Deceptive Sliver (3.6deg hairline sector) */}
        <path
          d="M 320 210 L 320 116 A 94 94 0 0 1 334 117 Z"
          fill="rgba(211,47,47,0.38)"
          stroke="#D32F2F"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};

/**
 * SCENE 02: The Missing Quarter
 * 3D Isometric Solid Walnut Architectural Cube with separable 90° quarter-wedge sliding out at "quarter".
 */
export const Scene02Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 180, mass: 0.9 },
  });
  // Visible from frame 0 (starts at -24px, never blank)
  const entryY = interpolate(settle, [0, 1], [-24, 0]);
  const shadowOpacity = interpolate(settle, [0, 1], [0.45, 0.9]);

  // Quarter-wedge separates smoothly starting at localFrame 142 ("quarter")
  const splitProgress = interpolate(frame, [142, 162], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUINT,
  });
  const wedgeOffsetX = splitProgress * 44;
  const wedgeOffsetY = splitProgress * 18;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="760" height="440" viewBox="0 0 760 440" fill="none">
        <defs>
          <radialGradient id="walnutShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#000000" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="walnutTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D4933" />
            <stop offset="100%" stopColor="#4B3222" />
          </linearGradient>

          <linearGradient id="walnutLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4B3222" />
            <stop offset="100%" stopColor="#322015" />
          </linearGradient>

          <linearGradient id="walnutRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B2619" />
            <stop offset="100%" stopColor="#24160E" />
          </linearGradient>

          <linearGradient id="rawCutGrain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DFBE97" />
            <stop offset="50%" stopColor="#C89F72" />
            <stop offset="100%" stopColor="#A97D50" />
          </linearGradient>

          <linearGradient id="steelSquare" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D7DCE0" />
            <stop offset="100%" stopColor="#8F989F" />
          </linearGradient>
        </defs>

        {/* BG Depth Plane: Out-of-focus Brushed Steel Drafting Square (Upper-Right) */}
        <g transform="translate(515, 36) rotate(14)" filter="blur(7px)" opacity="0.65">
          <path
            d="M 0 0 L 180 0 L 180 28 L 28 28 L 28 150 L 0 150 Z"
            fill="url(#steelSquare)"
          />
        </g>

        {/* Contact Shadows on Light Cyc Floor */}
        <ellipse
          cx="350"
          cy="346"
          rx="155"
          ry="32"
          fill="url(#walnutShadow)"
          opacity={shadowOpacity}
        />
        {splitProgress > 0.02 && (
          <ellipse
            cx={435 + wedgeOffsetX}
            cy={340 + wedgeOffsetY}
            rx="70"
            ry="20"
            fill="url(#walnutShadow)"
            opacity={shadowOpacity * splitProgress}
          />
        )}

        {/* MID Sharp Hero: Solid Walnut 3/4 Block + Separable 1/4 Wedge */}
        <g transform={`translate(0, ${entryY})`}>
          {/* Main 3/4 Block (Left + Back) */}
          <g transform="translate(360, 210)">
            {/* Back-left + front-left + back-right top surface (L-shaped 3/4 top) */}
            <path
              d="M 0 -110 L 110 -55 L 55 -27.5 L 0 -55 L -55 -27.5 L 0 0 L -110 -55 Z"
              fill="url(#walnutTop)"
              stroke="#2C1B11"
              strokeWidth="1.5"
            />
            {/* Top wood grain lines */}
            <path d="M -70 -55 L -15 -82 M -35 -42 L 28 -74 M 15 -42 L 70 -68" stroke="rgba(255,220,185,0.14)" strokeWidth="1.5" />

            {/* Left Outer Face */}
            <path
              d="M -110 -55 L 0 0 L 0 120 L -110 65 Z"
              fill="url(#walnutLeft)"
              stroke="#22140C"
              strokeWidth="1.5"
            />
            {/* Wood grain on Left Face */}
            <path d="M -85 -30 L -85 70 M -55 -15 L -55 86 M -25 0 L -25 102" stroke="rgba(0,0,0,0.22)" strokeWidth="1.6" />

            {/* Inner Exposed Raw Saw-Cut End Grain Faces (Revealed as Wedge Splits) */}
            {/* Inner vertical face facing right */}
            <path
              d="M 0 -55 L 0 65 L 55 92.5 L 55 -27.5 Z"
              fill="url(#rawCutGrain)"
              stroke="#8B6239"
              strokeWidth="1.5"
            />
            {/* Inner vertical face facing forward */}
            <path
              d="M 0 -55 L -55 -27.5 L -55 92.5 L 0 65 Z"
              fill="#B68A5C"
              stroke="#8B6239"
              strokeWidth="1.5"
            />
            {/* Outer Right-Back Face */}
            <path
              d="M 55 -27.5 L 110 -55 L 110 65 L 55 92.5 Z"
              fill="url(#walnutRight)"
              stroke="#22140C"
              strokeWidth="1.5"
            />
            {/* Front Lower Notch Corner */}
            <path
              d="M -55 -27.5 L 0 0 L 0 120 L -55 92.5 Z"
              fill="url(#walnutLeft)"
              stroke="#22140C"
              strokeWidth="1.5"
            />
          </g>

          {/* Separable 90-Degree Quarter Wedge */}
          <g transform={`translate(${360 + wedgeOffsetX}, ${210 + wedgeOffsetY})`}>
            {/* Top Face of Quarter Wedge */}
            <path
              d="M 0 -55 L 55 -27.5 L 0 0 L -55 -27.5 Z"
              fill="url(#walnutTop)"
              stroke="#2C1B11"
              strokeWidth="1.5"
            />
            {/* Exposed Raw Inner Cut Left Face */}
            <path
              d="M -55 -27.5 L 0 0 L 0 120 L -55 92.5 Z"
              fill="url(#rawCutGrain)"
              stroke="#8B6239"
              strokeWidth="1.5"
            />
            {/* Outer Oiled Walnut Right Face */}
            <path
              d="M 0 0 L 55 -27.5 L 55 92.5 L 0 120 Z"
              fill="url(#walnutRight)"
              stroke="#22140C"
              strokeWidth="1.5"
            />
            {/* Clean 1/4 Highlight Rim */}
            <line x1="0" y1="0" x2="0" y2="120" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          </g>
        </g>

        {/* FG Depth Plane: Blurred Walnut Ruler Edge (Bottom-Left) */}
        <g transform="translate(24, 320) rotate(-15)" filter="blur(8px)" opacity="0.82">
          <rect x="0" y="0" width="210" height="44" rx="4" fill="#3B2619" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1={16 + i * 16}
              y1="0"
              x2={16 + i * 16}
              y2={i % 2 === 0 ? 18 : 11}
              stroke="#C89F72"
              strokeWidth="2"
            />
          ))}
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 03: The Hidden Tax
 * Minimalist dark-void 1px schematic account frames (401k / Roth IRA) transitioning into a Cyan expense ratio bar.
 */
export const Scene03Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Sub-beat A: 0..162, Sub-beat B: 168+
  const drawA = interpolate(frame, [0, 32], [0.35, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUART,
  });
  const fadeA = interpolate(frame, [158, 166], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterB = interpolate(frame, [166, 182], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUART,
  });
  const cyanHighlight = interpolate(frame, [292, 312], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_QUART,
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="740" height="420" viewBox="0 0 740 420" fill="none">
        <defs>
          <radialGradient id="cyanRimGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="370" cy="210" rx="280" ry="140" fill="url(#cyanRimGlow)" />

        {/* Sub-beat A: Twin Schematic Account Wireframes */}
        {fadeA > 0.01 && (
          <g opacity={fadeA}>
            {/* Left Account Box (401k) */}
            <rect
              x="120"
              y="120"
              width="210"
              height="160"
              rx="12"
              stroke="rgba(0,229,255,0.45)"
              strokeWidth="1.8"
              strokeDasharray="740"
              strokeDashoffset={740 * (1 - drawA)}
            />
            <line x1="145" y1="165" x2="305" y2="165" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
            <text x="225" y="215" fill="#FFFFFF" fontSize="28" fontWeight="800" fontFamily="sans-serif" textAnchor="middle" opacity="0.88">
              401(k)
            </text>

            {/* Right Account Box (Roth IRA) */}
            <rect
              x="410"
              y="120"
              width="210"
              height="160"
              rx="12"
              stroke="rgba(0,229,255,0.45)"
              strokeWidth="1.8"
              strokeDasharray="740"
              strokeDashoffset={740 * (1 - drawA)}
            />
            <line x1="435" y1="165" x2="595" y2="165" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
            <text x="515" y="215" fill="#FFFFFF" fontSize="26" fontWeight="800" fontFamily="sans-serif" textAnchor="middle" opacity="0.88">
              ROTH IRA
            </text>
          </g>
        )}

        {/* Sub-beat B: Minimalist Expense Ratio Bar */}
        {enterB > 0.01 && (
          <g opacity={enterB}>
            <text
              x="370"
              y="165"
              fill="#9E9E9E"
              fontSize="16"
              fontWeight="700"
              fontFamily="sans-serif"
              letterSpacing="0.18em"
              textAnchor="middle"
            >
              ANNUAL EXPENSE RATIO
            </text>
            {/* Bar Track */}
            <rect
              x="110"
              y="196"
              width="520"
              height="36"
              rx="6"
              fill="#11161B"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.5"
            />
            {/* 99% Fund Share */}
            <rect x="114" y="200" width="465" height="28" rx="4" fill="rgba(255,255,255,0.12)" />
            {/* Cyan 1% Fee Slice */}
            <rect
              x="582"
              y="200"
              width={44 * Math.max(0.25, cyanHighlight)}
              height="28"
              rx="4"
              fill="#00E5FF"
            />
            <text
              x="604"
              y="264"
              fill="#00E5FF"
              fontSize="18"
              fontWeight="800"
              fontFamily="sans-serif"
              textAnchor="middle"
              opacity={0.35 + 0.65 * cyanHighlight}
            >
              FEE
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

/**
 * SCENE 04: Weightless on Paper
 * Curled 300gsm textured cotton ledger paper pinned by a matte-black brass fountain pen nib.
 */
export const Scene04Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const settle = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 180, mass: 0.9 },
  });
  const entryY = interpolate(settle, [0, 1], [-26, 0]);
  const curlOsc = Math.sin((frame / 36) * Math.PI) * 3;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="760" height="440" viewBox="0 0 760 440" fill="none">
        <defs>
          <radialGradient id="paperShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="cottonPaper" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF8F3" />
            <stop offset="75%" stopColor="#F2EFE8" />
            <stop offset="100%" stopColor="#E4E0D5" />
          </linearGradient>

          <linearGradient id="penBody" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#343638" />
            <stop offset="45%" stopColor="#1A1B1D" />
            <stop offset="100%" stopColor="#0B0C0D" />
          </linearGradient>

          <linearGradient id="goldNib" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8DC81" />
            <stop offset="50%" stopColor="#C89F3C" />
            <stop offset="100%" stopColor="#8A691B" />
          </linearGradient>
        </defs>

        {/* BG Depth Plane: Out-of-focus Ceramic Inkwell (Upper-Right) */}
        <g transform="translate(555, 55)" filter="blur(8px)" opacity="0.65">
          <ellipse cx="50" cy="70" rx="45" ry="18" fill="#1C1E21" />
          <rect x="12" y="25" width="76" height="45" rx="14" fill="#2A2D32" />
          <ellipse cx="50" cy="25" rx="24" ry="8" fill="#464A50" />
        </g>

        {/* Airy Contact Shadow under Curled Sheet */}
        <ellipse cx="385" cy="342" rx="220" ry="30" fill="url(#paperShadow)" />

        {/* MID Sharp Hero: Curled 300gsm Cotton Ledger Sheet + Fountain Pen */}
        <g transform={`translate(0, ${entryY})`}>
          {/* Cotton Sheet with Subtle Corner Curl */}
          <path
            d={`M 175 110 L 560 95 L 590 ${305 - curlOsc} Q 420 330, 195 ${318 + curlOsc * 0.4} Z`}
            fill="url(#cottonPaper)"
            stroke="#D6D1C5"
            strokeWidth="1.5"
          />

          {/* Faint Debossed Ledger Rules */}
          {[150, 184, 218, 252, 286].map((yPos, ri) => (
            <line
              key={ri}
              x1="215"
              y1={yPos}
              x2="545"
              y2={yPos - 6}
              stroke="rgba(25,25,25,0.10)"
              strokeWidth="1.2"
            />
          ))}

          {/* Printed "1.0%" Faint Ledger Line */}
          <text
            x="490"
            y="245"
            fill="#525252"
            fontSize="36"
            fontWeight="700"
            fontFamily="serif"
            textAnchor="end"
            opacity="0.72"
          >
            fee: 1.0%
          </text>

          {/* Pen Shadow on Paper */}
          <path
            d="M 185 112 L 385 248 L 378 258 L 178 122 Z"
            fill="rgba(0,0,0,0.14)"
          />

          {/* Matte-Black Lacquered Brass Fountain Pen */}
          <g transform="translate(175, 96) rotate(33)">
            {/* Pen Barrel */}
            <rect x="0" y="0" width="215" height="22" rx="11" fill="url(#penBody)" />
            {/* Gold Cap Band */}
            <rect x="190" y="-1" width="12" height="24" rx="2" fill="url(#goldNib)" />
            {/* Grip Section */}
            <path d="M 202 3 L 236 6 L 236 16 L 202 19 Z" fill="#141517" />
            {/* Fine Gold/Iridium Nib */}
            <path d="M 236 6 L 274 11 L 236 16 Z" fill="url(#goldNib)" stroke="#755712" strokeWidth="0.8" />
            <line x1="238" y1="11" x2="269" y2="11" stroke="#3E2723" strokeWidth="1" />
            <circle cx="250" cy="11" r="1.5" fill="#3E2723" />
          </g>
        </g>

        {/* FG Depth Plane: Matte-Black Metal Clip Edge (Bottom-Left) */}
        <g transform="translate(40, 315) rotate(12)" filter="blur(8px)" opacity="0.85">
          <rect x="0" y="0" width="110" height="58" rx="6" fill="#181818" />
        </g>
      </svg>
    </div>
  );
};
