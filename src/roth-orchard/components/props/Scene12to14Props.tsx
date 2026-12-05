import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

/**
 * SCENE 12: The $113,000 Amputation
 * Gunmetal guillotine shear blade slices horizontally across top discs; severed discs tilt into darkness.
 */
export const Scene12Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Guillotine blade slice at frame 186 (55.9s, "-$113,000")
  const bladeX = interpolate(frame, [186, 196], [220, -60], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Severed top discs drift right and tilt into darkness
  const severX = interpolate(frame, [192, 214], [0, 36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const severTilt = interpolate(frame, [192, 214], [0, 14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const severOpacity = interpolate(frame, [192, 224], [1.0, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
          <linearGradient id="bladeSteel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ECEFF1" />
            <stop offset="50%" stopColor="#90A4AE" />
            <stop offset="100%" stopColor="#37474F" />
          </linearGradient>

          <linearGradient id="severedSilver" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#CFD8DC" />
            <stop offset="50%" stopColor="#ECEFF1" />
            <stop offset="100%" stopColor="#90A4AE" />
          </linearGradient>
        </defs>

        {/* Cold Rim Light in Dark Void */}
        <ellipse cx="370" cy="230" rx="200" ry="120" fill="rgba(255,255,255,0.03)" />

        {/* Base Intact Silver Column (Lower 70%) */}
        <g transform="translate(370, 330)">
          <path
            d="M -60 0 C -60 12, 60 12, 60 0 L 60 -120 C 60 -132, -60 -132, -60 -120 Z"
            fill="url(#severedSilver)"
            stroke="#263238"
            strokeWidth="1.5"
          />
          <ellipse cx="0" cy="-120" rx="60" ry="12" fill="#B0BEC5" stroke="#37474F" strokeWidth="1" />
        </g>

        {/* Severed Top Discs ($113,000 Tax Amputation) */}
        <g
          transform={`translate(${370 + severX}, ${205}) rotate(${severTilt}, 0, 0)`}
          opacity={severOpacity}
        >
          <path
            d="M -60 0 C -60 12, 60 12, 60 0 L 60 -65 C 60 -77, -60 -77, -60 -65 Z"
            fill="url(#severedSilver)"
            stroke="#D32F2F"
            strokeWidth="2"
          />
          <ellipse cx="0" cy="-65" rx="60" ry="12" fill="#CFD8DC" stroke="#37474F" strokeWidth="1" />

          {/* Red Loss Callout */}
          <rect x="-55" y="-45" width="110" height="26" rx="4" fill="#D32F2F" />
          <text x="0" y="-28" fill="#FFFFFF" fontSize="14" fontWeight="800" fontFamily="sans-serif" textAnchor="middle">
            -$113,000 TAX
          </text>
        </g>

        {/* Guillotine Shear Blade Slicing Across */}
        <g transform={`translate(${bladeX}, 205)`}>
          <path
            d="M 520 -15 L 250 -15 L 200 8 L 520 8 Z"
            fill="url(#bladeSteel)"
            stroke="#212121"
            strokeWidth="2"
          />
          {/* Beveled Razor Edge */}
          <line x1="200" y1="8" x2="520" y2="8" stroke="#FFFFFF" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 13: Zero Taxes, Every Penny
 * Pristine uncirculated copper penny standing balanced on edge, backed by 4 intact Honeycrisp apples.
 */
export const Scene13Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle studio camera track
  const trackX = interpolate(frame, [0, 372], [0, -20]);

  // Copper specular gleam roll
  const gleamOffset = interpolate(frame, [210, 260], [-80, 80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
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
        transform: `translateX(${trackX}px)`,
      }}
    >
      <svg width="760" height="420" viewBox="0 0 760 420" fill="none">
        <defs>
          <radialGradient
            id="pennyShadow"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#000000" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="copperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E28743" />
            <stop offset="35%" stopColor="#B85D19" />
            <stop offset="70%" stopColor="#D97A2E" />
            <stop offset="100%" stopColor="#7D3C08" />
          </linearGradient>

          <linearGradient id="bgApple" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7043" />
            <stop offset="60%" stopColor="#D32F2F" />
            <stop offset="100%" stopColor="#670000" />
          </linearGradient>
        </defs>

        {/* Background 4 Whole Honeycrisp Apples (Soft Focus 14px blur) */}
        <g filter="blur(6px)" opacity="0.65" transform="translate(100, 170)">
          {[120, 240, 360, 480].map((ax, ai) => (
            <g key={ai} transform={`translate(${ax}, 0)`}>
              <ellipse cx="0" cy="50" rx="42" ry="46" fill="url(#bgApple)" />
              <path d="M 0 6 Q 5 -8, 10 -15" stroke="#4E342E" strokeWidth="4" strokeLinecap="round" />
            </g>
          ))}
        </g>

        {/* Floor Contact Shadow for Standing Coin */}
        <ellipse cx="380" cy="335" rx="55" ry="12" fill="url(#pennyShadow)" />

        {/* Standing Uncirculated Copper Cent */}
        <g transform="translate(380, 220)">
          {/* Outer Coin Disk Body */}
          <circle
            cx="0"
            cy="0"
            r="95"
            fill="url(#copperGrad)"
            stroke="#632E06"
            strokeWidth="3.5"
          />

          {/* Reeded/Milled Rim Border */}
          <circle
            cx="0"
            cy="0"
            r="86"
            fill="none"
            stroke="#FFA726"
            strokeWidth="2.5"
            strokeDasharray="4 3"
          />

          {/* Rolling Specular Glint */}
          <ellipse
            cx={gleamOffset}
            cy="0"
            rx="18"
            ry="90"
            fill="rgba(255,255,255,0.35)"
            transform="rotate(25)"
            pointerEvents="none"
          />

          {/* Inner Relief Head / Typography */}
          <text
            x="0"
            y="-20"
            fill="#FFF3E0"
            fontSize="18"
            fontWeight="900"
            fontFamily="serif"
            textAnchor="middle"
            letterSpacing="0.1em"
          >
            LIBERTY
          </text>
          <text
            x="0"
            y="28"
            fill="#FFE0B2"
            fontSize="48"
            fontWeight="900"
            fontFamily="sans-serif"
            textAnchor="middle"
          >
            1¢
          </text>
          <text
            x="0"
            y="62"
            fill="#FFCC80"
            fontSize="13"
            fontWeight="700"
            fontFamily="sans-serif"
            textAnchor="middle"
            letterSpacing="0.08em"
          >
            EVERY SINGLE PENNY
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 14: The Final Maxim — Tomorrow's Orchard
 * Stylized minimal vector orchard horizon glowing against dark void with warm #FFF0BD glow.
 */
export const Scene14Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Horizon draws outward cleanly
  const drawProgress = interpolate(frame, [150, 200], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Warm monitor horizon glow pulse
  const warmGlow = Math.sin((frame / 28) * Math.PI) * 0.15 + 0.85;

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
      <svg width="760" height="420" viewBox="0 0 760 420" fill="none">
        <defs>
          <radialGradient
            id="horizonGlow"
            cx="50%"
            cy="80%"
            r="60%"
            fx="50%"
            fy="80%"
          >
            <stop offset="0%" stopColor="#FFF0BD" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#FFF0BD" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FFF0BD" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Warm Horizon Pool */}
        <ellipse
          cx="380"
          cy="300"
          rx={280 * warmGlow}
          ry={110 * warmGlow}
          fill="url(#horizonGlow)"
        />

        {/* Minimalist 1.5px Vector Orchard Horizon Line */}
        <g stroke="#FFF0BD" strokeWidth="1.8" strokeLinecap="round" opacity={drawProgress}>
          {/* Ground Baseline */}
          <line x1="80" y1="320" x2="680" y2="320" opacity="0.65" />

          {/* Tree 1 (Left) */}
          <g transform="translate(200, 320)">
            <line x1="0" y1="0" x2="0" y2="-75" />
            <circle cx="0" cy="-105" r="34" fill="none" />
            <circle cx="-12" cy="-110" r="4" fill="#38E1E5" />
            <circle cx="14" cy="-98" r="4" fill="#38E1E5" />
          </g>

          {/* Tree 2 (Hero Center) */}
          <g transform="translate(380, 320)">
            <line x1="0" y1="0" x2="0" y2="-100" strokeWidth="2.5" />
            <circle cx="0" cy="-145" r="50" fill="none" strokeWidth="2.5" />
            <circle cx="-18" cy="-155" r="5" fill="#38E1E5" />
            <circle cx="20" cy="-138" r="5" fill="#38E1E5" />
            <circle cx="0" cy="-170" r="5" fill="#38E1E5" />
            <circle cx="-8" cy="-125" r="4" fill="#38E1E5" />
          </g>

          {/* Tree 3 (Right) */}
          <g transform="translate(560, 320)">
            <line x1="0" y1="0" x2="0" y2="-80" />
            <circle cx="0" cy="-110" r="36" fill="none" />
            <circle cx="-10" cy="-118" r="4" fill="#38E1E5" />
            <circle cx="15" cy="-102" r="4" fill="#38E1E5" />
          </g>
        </g>
      </svg>
    </div>
  );
};
