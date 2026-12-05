import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * SCENE 05: The Jewel-Tone Pivot — Roth IRA
 * Solid brushed stainless-steel Vernier caliper with sliding measurement jaw.
 */
export const Scene05Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Settle onto emerald floor
  const settleSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.8 },
  });
  const translateY = interpolate(settleSpring, [0, 1], [-30, 0]);

  // Sliding Vernier caliper jaw moves at frame 176 (17.5s, "powerful tool")
  const jawSlide = interpolate(frame, [176, 210], [0, 60], {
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
      <svg width="760" height="420" viewBox="0 0 760 420" fill="none">
        <defs>
          <radialGradient
            id="caliperShadow"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#032618" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#085B3A" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="steelGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F5F5F5" />
            <stop offset="40%" stopColor="#D8D8D8" />
            <stop offset="80%" stopColor="#A0A0A0" />
            <stop offset="100%" stopColor="#757575" />
          </linearGradient>

          <linearGradient id="jawGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E0E0E0" />
            <stop offset="50%" stopColor="#BDBDBD" />
            <stop offset="100%" stopColor="#9E9E9E" />
          </linearGradient>
        </defs>

        {/* Emerald Contact Shadow */}
        <ellipse
          cx="380"
          cy="310"
          rx="320"
          ry="25"
          fill="url(#caliperShadow)"
        />

        <g transform={`translate(0, ${translateY}) rotate(-3, 380, 210)`}>
          {/* Main Caliper Beam Scale */}
          <rect
            x="80"
            y="180"
            width="580"
            height="36"
            rx="4"
            fill="url(#steelGrad)"
            stroke="#555555"
            strokeWidth="1.5"
          />

          {/* Millimeter Scale Tick Marks */}
          {Array.from({ length: 45 }).map((_, i) => (
            <line
              key={i}
              x1={180 + i * 10}
              y1="180"
              x2={180 + i * 10}
              y2={i % 5 === 0 ? 198 : 190}
              stroke="#2B2B2B"
              strokeWidth={i % 5 === 0 ? 1.5 : 1}
            />
          ))}

          {/* Fixed Outer Measurement Jaw (Left) */}
          <path
            d="M 80 180 L 80 280 C 80 295, 105 285, 115 260 L 125 180 Z"
            fill="url(#steelGrad)"
            stroke="#555555"
            strokeWidth="1.5"
          />
          {/* Fixed Inner Measurement Jaw (Top-Left) */}
          <path
            d="M 80 180 L 80 120 C 80 110, 100 115, 110 135 L 120 180 Z"
            fill="url(#steelGrad)"
            stroke="#555555"
            strokeWidth="1.5"
          />

          {/* Sliding Vernier Unit */}
          <g transform={`translate(${jawSlide}, 0)`}>
            {/* Slider Housing */}
            <rect
              x="170"
              y="168"
              width="90"
              height="60"
              rx="4"
              fill="url(#jawGrad)"
              stroke="#444444"
              strokeWidth="2"
            />
            {/* Thumb Screw Lock */}
            <circle cx="215" cy="155" r="9" fill="#D4AF37" stroke="#7A6516" strokeWidth="1.5" />

            {/* Sliding Lower Jaw */}
            <path
              d="M 170 216 L 170 280 C 170 295, 145 285, 135 260 L 140 216 Z"
              fill="url(#jawGrad)"
              stroke="#444444"
              strokeWidth="1.5"
            />
            {/* Sliding Upper Jaw */}
            <path
              d="M 170 168 L 170 120 C 170 110, 150 115, 140 135 L 145 168 Z"
              fill="url(#jawGrad)"
              stroke="#444444"
              strokeWidth="1.5"
            />

            {/* Vernier Window Cutout */}
            <rect x="185" y="184" width="60" height="20" fill="none" stroke="#222" strokeWidth="1" />
            {Array.from({ length: 6 }).map((_, vi) => (
              <line
                key={vi}
                x1={190 + vi * 9}
                y1="184"
                x2={190 + vi * 9}
                y2="196"
                stroke="#222"
                strokeWidth="1"
              />
            ))}
          </g>

          {/* Depth Rod Extending Right */}
          <rect
            x={660 + jawSlide * 0.5}
            y="194"
            width="60"
            height="6"
            fill="#CCCCCC"
            stroke="#666"
            strokeWidth="1"
          />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 06: The Apple Orchard Analogy
 * Heirloom Honeycrisp apple with speckled skin, woody stem, dew droplets, and cedar crate rim.
 */
export const Scene06Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Apple settles with soft bounce
  const settleSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.9 },
  });
  const translateY = interpolate(settleSpring, [0, 1], [-35, 0]);

  // Subtle orbital rotation drift
  const rot = interpolate(frame, [0, 150], [-2, 2]);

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
      <svg width="720" height="420" viewBox="0 0 720 420" fill="none">
        <defs>
          <radialGradient
            id="appleShadow"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#000000" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#000000" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          <radialGradient
            id="honeycrispGrad"
            cx="35%"
            cy="35%"
            r="65%"
            fx="30%"
            fy="30%"
          >
            <stop offset="0%" stopColor="#FFC837" />
            <stop offset="25%" stopColor="#FF5722" />
            <stop offset="65%" stopColor="#D32F2F" />
            <stop offset="100%" stopColor="#670000" />
          </radialGradient>

          <linearGradient id="crateWood" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A1724E" />
            <stop offset="50%" stopColor="#C49A6C" />
            <stop offset="100%" stopColor="#8D5F3A" />
          </linearGradient>
        </defs>

        {/* Background Depth Apples (Soft Blur) */}
        <g filter="blur(6px)" opacity="0.65" transform="translate(480, 170) scale(0.65)">
          <ellipse cx="60" cy="80" rx="55" ry="60" fill="url(#honeycrispGrad)" />
          <path d="M 60 25 Q 68 8, 75 0" stroke="#4E342E" strokeWidth="6" strokeLinecap="round" />
        </g>
        <g filter="blur(7px)" opacity="0.50" transform="translate(560, 190) scale(0.55)">
          <ellipse cx="60" cy="80" rx="55" ry="60" fill="url(#honeycrispGrad)" />
        </g>

        {/* Floor Contact Shadow */}
        <ellipse
          cx="360"
          cy="330"
          rx="120"
          ry="26"
          fill="url(#appleShadow)"
        />

        {/* Foreground Cedar Crate Rim (Bottom-Left, Shallow Blur) */}
        <g filter="blur(4px)" opacity="0.85" transform="translate(20, 270) rotate(-10)">
          <rect x="0" y="0" width="220" height="40" rx="4" fill="url(#crateWood)" stroke="#5D4037" strokeWidth="2" />
          <line x1="10" y1="20" x2="210" y2="20" stroke="rgba(0,0,0,0.18)" strokeWidth="2" />
        </g>

        {/* Hero Heirloom Honeycrisp Apple */}
        <g transform={`translate(0, ${translateY}) rotate(${rot}, 360, 220)`}>
          {/* Apple Silhouette Body */}
          <path
            d="M 360 145 
               C 330 115, 270 125, 260 180 
               C 248 245, 280 320, 360 320 
               C 440 320, 472 245, 460 180 
               C 450 125, 390 115, 360 145 Z"
            fill="url(#honeycrispGrad)"
            stroke="rgba(0,0,0,0.15)"
            strokeWidth="1.5"
          />

          {/* Top Stem Dimple Shadow */}
          <ellipse cx="360" cy="144" rx="22" ry="7" fill="rgba(0,0,0,0.35)" />

          {/* Woody Stem with Natural Curve */}
          <path
            d="M 360 144 C 362 120, 375 95, 390 85"
            stroke="#4E342E"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 361 144 C 363 120, 376 96, 389 86"
            stroke="#795548"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Speckled Gold Lenticels (Apple Texture Dots) */}
          <circle cx="310" cy="190" r="1.5" fill="#FFE082" opacity="0.8" />
          <circle cx="330" cy="230" r="2.0" fill="#FFE082" opacity="0.75" />
          <circle cx="380" cy="210" r="1.8" fill="#FFE082" opacity="0.8" />
          <circle cx="410" cy="245" r="2.0" fill="#FFE082" opacity="0.7" />
          <circle cx="350" cy="270" r="1.5" fill="#FFE082" opacity="0.6" />
          <circle cx="290" cy="250" r="1.7" fill="#FFE082" opacity="0.75" />

          {/* Specular Condensation Water Droplets */}
          <g transform="translate(325, 185)">
            <ellipse cx="0" cy="0" rx="7" ry="5" fill="rgba(255,255,255,0.75)" />
            <circle cx="-2" cy="-1.5" r="2" fill="#FFFFFF" />
          </g>
          <g transform="translate(390, 195)">
            <ellipse cx="0" cy="0" rx="6" ry="4.5" fill="rgba(255,255,255,0.75)" />
            <circle cx="-1.5" cy="-1" r="1.8" fill="#FFFFFF" />
          </g>
          <g transform="translate(365, 235)">
            <ellipse cx="0" cy="0" rx="5" ry="3.5" fill="rgba(255,255,255,0.65)" />
            <circle cx="-1" cy="-1" r="1.5" fill="#FFFFFF" />
          </g>
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 07: The 30-Year Tax Slice
 * Matte-black cast-iron radial apple slicer with cleaved apple wedge physically separated.
 */
export const Scene07Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Severed wedge slides right at frame 108 (25.7s, "taxes")
  const sliceSlide = interpolate(frame, [108, 126], [0, 28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sliceTilt = interpolate(frame, [108, 126], [0, 8], {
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
          <linearGradient id="ironGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3C3C3C" />
            <stop offset="50%" stopColor="#1E1E1E" />
            <stop offset="100%" stopColor="#0F0F0F" />
          </linearGradient>

          <linearGradient id="appleFlesh" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFEE" />
            <stop offset="60%" stopColor="#FFF8DC" />
            <stop offset="100%" stopColor="#F5E6B5" />
          </linearGradient>
        </defs>

        {/* Cold Rim Spotlight grazing cast-iron */}
        <ellipse cx="370" cy="220" rx="240" ry="140" fill="rgba(255,255,255,0.04)" />

        {/* Cleaved Apple (Main Base on Left) */}
        <g transform="translate(190, 160)">
          {/* Main Body with missing 45deg wedge on right */}
          <path
            d="M 120 40 
               C 80 10, 20 25, 10 85 
               C 0 150, 40 210, 120 210 
               L 120 120 
               L 180 80 
               C 185 50, 150 20, 120 40 Z"
            fill="#D32F2F"
            stroke="#9A0007"
            strokeWidth="2"
          />
          {/* Exposed Ivory Cut Apple Flesh */}
          <path
            d="M 120 120 L 120 210 C 145 205, 165 190, 175 165 L 120 120 Z"
            fill="url(#appleFlesh)"
            stroke="#D7CCC8"
            strokeWidth="1.5"
          />
          {/* Apple Core & Pip silhouette */}
          <ellipse cx="120" cy="145" rx="14" ry="24" fill="#EFEBE9" />
          <ellipse cx="123" cy="148" rx="4" ry="7" fill="#3E2723" />
        </g>

        {/* Severed Apple Wedge (Amputated / Taxed) */}
        <g
          transform={`translate(${330 + sliceSlide}, 180) rotate(${sliceTilt}, 40, 60)`}
        >
          {/* Outer Red Apple Skin */}
          <path
            d="M 0 0 C 30 -5, 60 15, 65 50 C 70 85, 45 115, 15 125 L 0 60 Z"
            fill="#D32F2F"
            stroke="#9A0007"
            strokeWidth="2"
          />
          {/* Cut Flesh Face */}
          <path
            d="M 0 0 L 0 60 L 15 125 L 12 55 Z"
            fill="url(#appleFlesh)"
            stroke="#D7CCC8"
            strokeWidth="1"
          />
          {/* Red Tax Deduction Indicator */}
          <text
            x="35"
            y="65"
            fill="#FFFFFF"
            fontSize="18"
            fontWeight="900"
            fontFamily="sans-serif"
            textAnchor="middle"
          >
            -TAX
          </text>
        </g>

        {/* Cast-Iron Apple Corer-Slicer Blades (Overhead Silhouette) */}
        <g transform="translate(470, 110)">
          {/* Outer Heavy Grip Ring */}
          <circle cx="100" cy="100" r="85" fill="none" stroke="url(#ironGrad)" strokeWidth="16" />
          <circle cx="100" cy="100" r="85" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />

          {/* Central Corer Ring */}
          <circle cx="100" cy="100" r="26" fill="none" stroke="#E0E0E0" strokeWidth="4" />

          {/* Radial Slicer Steel Blades */}
          {Array.from({ length: 8 }).map((_, bi) => {
            const angle = bi * 45;
            return (
              <line
                key={bi}
                x1={100 + Math.cos((angle * Math.PI) / 180) * 26}
                y1={100 + Math.sin((angle * Math.PI) / 180) * 26}
                x2={100 + Math.cos((angle * Math.PI) / 180) * 78}
                y2={100 + Math.sin((angle * Math.PI) / 180) * 78}
                stroke="#E0E0E0"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            );
          })}

          {/* Left / Right Heavy Cast Handles */}
          <rect x="-15" y="88" width="34" height="24" rx="6" fill="url(#ironGrad)" stroke="#555" strokeWidth="1" />
          <rect x="181" y="88" width="34" height="24" rx="6" fill="url(#ironGrad)" stroke="#555" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
};

/**
 * SCENE 08: The Seed On The Scale
 * Miniature brushed-brass apothecary balance scale holding a single mahogany apple pip.
 */
export const Scene08Hero: React.FC = () => {
  const frame = useCurrentFrame();

  // Apple pip drops into left pan at frame 196 (33.0s, "seed")
  const pipDrop = interpolate(frame, [196, 210], [-50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pipOpacity = interpolate(frame, [196, 202], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Balance beam tilts to equilibrium
  const beamTilt = interpolate(frame, [196, 220], [5, 0], {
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
          <linearGradient id="brassGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D061" />
            <stop offset="45%" stopColor="#D4AF37" />
            <stop offset="85%" stopColor="#AA8518" />
            <stop offset="100%" stopColor="#7E600C" />
          </linearGradient>

          <radialGradient
            id="scaleShadow"
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <stop offset="0%" stopColor="#000000" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Floor Contact Shadows */}
        <ellipse cx="370" cy="360" rx="140" ry="20" fill="url(#scaleShadow)" />
        <ellipse cx="230" cy="320" rx="60" ry="14" fill="url(#scaleShadow)" />
        <ellipse cx="510" cy="320" rx="60" ry="14" fill="url(#scaleShadow)" />

        {/* Central Stand Column */}
        <g transform="translate(355, 110)">
          {/* Pedestal Base */}
          <rect x="-40" y="220" width="110" height="26" rx="6" fill="url(#brassGrad2)" stroke="#7E600C" strokeWidth="1.5" />
          <ellipse cx="15" cy="220" rx="45" ry="10" fill="url(#brassGrad2)" />
          {/* Vertical Pillar */}
          <rect x="6" y="20" width="18" height="205" rx="4" fill="url(#brassGrad2)" stroke="#7E600C" strokeWidth="1.5" />
          {/* Fulcrum Pivot Finial */}
          <circle cx="15" cy="15" r="14" fill="url(#brassGrad2)" stroke="#7E600C" strokeWidth="2" />
          <circle cx="15" cy="15" r="6" fill="#FFF9C4" />
        </g>

        {/* Tilting Balance Beam */}
        <g transform={`rotate(${beamTilt}, 370, 125)`}>
          {/* Horizontal Brass Beam */}
          <rect x="200" y="122" width="340" height="8" rx="4" fill="url(#brassGrad2)" stroke="#7E600C" strokeWidth="1" />

          {/* Left Pan Chains & Bowl (Seed Side) */}
          <g transform="translate(210, 128)">
            <line x1="0" y1="0" x2="-25" y2="120" stroke="#B89025" strokeWidth="1.5" />
            <line x1="0" y1="0" x2="25" y2="120" stroke="#B89025" strokeWidth="1.5" />
            {/* Left Pan Dish */}
            <ellipse cx="0" cy="120" rx="46" ry="14" fill="url(#brassGrad2)" stroke="#7E600C" strokeWidth="1.5" />

            {/* Mahogany Apple Seed (Pip) Dropping In */}
            <g transform={`translate(0, ${112 + pipDrop})`} opacity={pipOpacity}>
              <path
                d="M 0 -8 C 6 -2, 7 5, 0 8 C -7 5, -6 -2, 0 -8 Z"
                fill="#3E2723"
                stroke="#24140D"
                strokeWidth="1"
              />
              {/* Glossy specular pip dot */}
              <circle cx="-1.5" cy="-1.5" r="1.2" fill="#FFFFFF" opacity="0.8" />
            </g>
          </g>

          {/* Right Pan Chains & Bowl (Copper Penny Counterweight) */}
          <g transform="translate(530, 128)">
            <line x1="0" y1="0" x2="-25" y2="120" stroke="#B89025" strokeWidth="1.5" />
            <line x1="0" y1="0" x2="25" y2="120" stroke="#B89025" strokeWidth="1.5" />
            {/* Right Pan Dish */}
            <ellipse cx="0" cy="120" rx="46" ry="14" fill="url(#brassGrad2)" stroke="#7E600C" strokeWidth="1.5" />

            {/* Small Copper Penny Sitting on Pan */}
            <g transform="translate(0, 114)">
              <ellipse cx="0" cy="0" rx="14" ry="6" fill="#B87333" stroke="#8C4E1A" strokeWidth="1.2" />
              <ellipse cx="0" cy="-2" rx="13" ry="5.5" fill="#C98144" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
};
