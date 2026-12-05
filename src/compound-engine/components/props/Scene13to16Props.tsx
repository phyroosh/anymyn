import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 13: Exponential Bar Chart: Shrinking Red Cash Bar vs 10 Soaring Bars + $100K+
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene13Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame / 18) * Math.PI) * 4;

  // Shrinking cash bar on left (decays over time)
  const cashHeight = interpolate(frame, [0, 120], [60, 24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Staggered growth of the 10 compound bars
  // Heights follow exponential curve
  const barHeights = [20, 28, 38, 52, 70, 94, 125, 162, 208, 260];

  return (
    <div
      style={{
        position: "absolute",
        top: 25,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY + floatY}px) scale(${scale})`,
        width: 480,
        height: 440,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <svg
        width="460"
        height="420"
        viewBox="0 0 460 420"
        fill="none"
        style={{
          filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.12))",
        }}
      >
        <defs>
          <linearGradient id="s13MintGold" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="70%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#FBBF24" />
          </linearGradient>
          <linearGradient id="s13RedCash" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#991B1B" />
            <stop offset="100%" stopColor="#DC2626" />
          </linearGradient>
        </defs>

        {/* Baseline Floor Axis */}
        <line x1="20" y1="340" x2="440" y2="340" stroke="#0F172A" strokeWidth="4" />

        {/* ━━━━━━━━━━━ LEFT: SHRINKING CASH BAR ━━━━━━━━━━━ */}
        <g transform="translate(45, 340)">
          {/* Decaying Cash Bar */}
          <rect
            x="-16"
            y={-cashHeight}
            width="32"
            height={cashHeight}
            rx="4"
            fill="url(#s13RedCash)"
          />
          {/* Label below */}
          <text
            x="0"
            y="26"
            fill="#DC2626"
            fontSize="14"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            CASH
          </text>
          <text
            x="0"
            y={-cashHeight - 10}
            fill="#DC2626"
            fontSize="13"
            fontWeight="800"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            -28%
          </text>
        </g>

        {/* Divider Dotted Line */}
        <line
          x1="90"
          y1="100"
          x2="90"
          y2="340"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* ━━━━━━━━━━━ RIGHT: 10 EXPONENTIAL BARS ━━━━━━━━━━━ */}
        {barHeights.map((maxH, idx) => {
          // Staggered rise
          const barStart = 5 + idx * 4;
          const barSpring = spring({
            frame: Math.max(0, frame - barStart),
            fps,
            config: { damping: 16, stiffness: 220, mass: 0.7 },
          });
          const currentH = interpolate(barSpring, [0, 1], [0, maxH], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const posX = 120 + idx * 31;

          return (
            <g key={idx} transform={`translate(${posX}, 340)`}>
              <rect
                x="-12"
                y={-currentH}
                width="24"
                height={currentH}
                rx="4"
                fill="url(#s13MintGold)"
                stroke={idx === 9 ? "#F59E0B" : "none"}
                strokeWidth={idx === 9 ? 2 : 0}
              />
              <text
                x="0"
                y="22"
                fill="#64748B"
                fontSize="11"
                fontWeight="700"
                fontFamily="Arial, sans-serif"
                textAnchor="middle"
              >
                Y{idx + 1}
              </text>
            </g>
          );
        })}

        {/* Golden Exponential Curve Line */}
        <path
          d="M 120 320 Q 260 280 399 80"
          stroke="#F59E0B"
          strokeWidth="4"
          fill="none"
          strokeDasharray="6 4"
        />

        {/* Crown Badge at Peak ($100,000+) */}
        {(() => {
          const crownSpring = spring({
            frame: Math.max(0, frame - 45),
            fps,
            config: { damping: 14, stiffness: 240, mass: 0.6 },
          });
          const crownScale = interpolate(crownSpring, [0, 1], [0.2, 1.0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const crownOpacity = interpolate(crownSpring, [0, 1], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <g
              transform="translate(370, 50)"
              style={{ transform: `scale(${crownScale})`, transformOrigin: "0 0" }}
              opacity={crownOpacity}
            >
              <rect
                x="-80"
                y="-25"
                width="160"
                height="50"
                rx="25"
                fill="#059669"
                stroke="#FBBF24"
                strokeWidth="4"
                filter="drop-shadow(0 8px 16px rgba(0,0,0,0.2))"
              />
              <text
                x="0"
                y="9"
                fill="#FFFFFF"
                fontSize="22"
                fontWeight="900"
                fontFamily="Arial, sans-serif"
                textAnchor="middle"
                letterSpacing="0.5"
              >
                $100,000+
              </text>
              {/* Star on top */}
              <polygon
                points="0,-38 5,-28 16,-28 7,-22 10,-11 0,-18 -10,-11 -7,-22 -16,-28 -5,-28"
                fill="#FBBF24"
              />
            </g>
          );
        })()}
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 14: Red First-Aid Lifebuoy Ring + Glass Case Holding Green $ Banknote
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene14Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame / 18) * Math.PI) * 4;

  // Pulse alert ring
  const alertPulse = 1.0 + Math.sin(frame / 10) * 0.05;

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY + floatY}px) scale(${scale})`,
        width: 440,
        height: 440,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <svg
        width="420"
        height="420"
        viewBox="0 0 420 420"
        fill="none"
        style={{
          filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))",
        }}
      >
        <defs>
          <linearGradient id="s14RedGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#B91C1C" />
          </linearGradient>
        </defs>

        {/* Emergency First-Aid Lifebuoy Ring */}
        <g
          transform="translate(210, 210)"
          style={{ transform: `scale(${alertPulse})`, transformOrigin: "210px 210px" }}
        >
          {/* Outer Ring */}
          <circle cx="0" cy="0" r="140" fill="none" stroke="url(#s14RedGrad)" strokeWidth="48" />

          {/* White Segments (Quarter bands on lifebuoy) */}
          <path
            d="M 0 -140 A 140 140 0 0 1 70 -121"
            stroke="#FFFFFF"
            strokeWidth="49"
            fill="none"
          />
          <path
            d="M 121 70 A 140 140 0 0 1 70 121"
            stroke="#FFFFFF"
            strokeWidth="49"
            fill="none"
          />
          <path
            d="M -70 121 A 140 140 0 0 1 -121 70"
            stroke="#FFFFFF"
            strokeWidth="49"
            fill="none"
          />
          <path
            d="M -121 -70 A 140 140 0 0 1 -70 -121"
            stroke="#FFFFFF"
            strokeWidth="49"
            fill="none"
          />

          {/* Perimeter Safety Ropes */}
          <circle
            cx="0"
            cy="0"
            r="170"
            stroke="#FEF08A"
            strokeWidth="5"
            strokeDasharray="40 25"
            fill="none"
          />
        </g>

        {/* Central Glass Emergency Box */}
        <g transform="translate(140, 150)">
          {/* Glass Pane */}
          <rect
            x="0"
            y="0"
            width="140"
            height="120"
            rx="12"
            fill="#0F172A"
            fillOpacity="0.85"
            stroke="#E2E8F0"
            strokeWidth="4"
          />
          {/* Glass Glare */}
          <line
            x1="10"
            y1="10"
            x2="50"
            y2="110"
            stroke="#FFFFFF"
            strokeWidth="4"
            opacity="0.4"
            strokeLinecap="round"
          />

          {/* Green Cash Banknote Protected Inside */}
          <g transform="translate(20, 30)">
            <rect
              x="0"
              y="0"
              width="100"
              height="60"
              rx="6"
              fill="#10B981"
              stroke="#047857"
              strokeWidth="3"
            />
            {/* Inner Banknote Border */}
            <rect
              x="6"
              y="6"
              width="88"
              height="48"
              rx="4"
              fill="none"
              stroke="#6EE7B7"
              strokeWidth="1.5"
            />
            {/* Center Seal */}
            <circle cx="50" cy="30" r="16" fill="#047857" />
            <text
              x="50"
              y="40"
              fill="#FFFFFF"
              fontSize="28"
              fontWeight="900"
              fontFamily="Arial, sans-serif"
              textAnchor="middle"
            >
              $
            </text>
          </g>
        </g>

        {/* "IN CASE OF EMERGENCY" Label Strip */}
        <g transform="translate(210, 355)">
          <rect
            x="-110"
            y="-16"
            width="220"
            height="32"
            rx="8"
            fill="#EF4444"
            stroke="#FCA5A5"
            strokeWidth="2"
          />
          <text
            x="0"
            y="6"
            fill="#FFFFFF"
            fontSize="14"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
            letterSpacing="1.5"
          >
            EMERGENCY FUND
          </text>
        </g>
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 15: Three Interlocking Precision Vector Gears Rotating + Center $ Sun-Gear
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene15Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame / 18) * Math.PI) * 4;

  // Interlocking gear rotation
  // Main Sun gear turns clockwise
  const sunRot = (frame * 1.5) % 360;
  // Planet gear 1 turns counter-clockwise
  const planet1Rot = (-frame * 2.2) % 360;
  // Planet gear 2 turns counter-clockwise
  const planet2Rot = (-frame * 2.0) % 360;

  // Upward floating green energy arrows
  const arrowFloat1 = (frame * 2) % 60;
  const arrowFloat2 = ((frame + 30) * 2) % 60;

  // Helper to draw clean cog teeth
  const renderGear = (teeth: number, radius: number, rimColor: string, fillColor: string) => {
    const angleStep = 360 / teeth;
    return (
      <g>
        {/* Core circle */}
        <circle cx="0" cy="0" r={radius} fill={fillColor} stroke={rimColor} strokeWidth="5" />
        {/* Teeth */}
        {Array.from({ length: teeth }).map((_, i) => (
          <rect
            key={i}
            x="-7"
            y={-radius - 10}
            width="14"
            height="14"
            rx="3"
            fill={rimColor}
            transform={`rotate(${i * angleStep})`}
          />
        ))}
      </g>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY + floatY}px) scale(${scale})`,
        width: 440,
        height: 440,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <svg
        width="420"
        height="420"
        viewBox="0 0 420 420"
        fill="none"
        style={{
          filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.12))",
        }}
      >
        {/* Upward Floating Green Arrow Pulses */}
        <g transform={`translate(210, ${100 - arrowFloat1})`} opacity={(60 - arrowFloat1) / 60}>
          <path
            d="M -12 10 L 0 -8 L 12 10"
            stroke="#059669"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <g transform={`translate(210, ${100 - arrowFloat2})`} opacity={(60 - arrowFloat2) / 60}>
          <path
            d="M -12 10 L 0 -8 L 12 10"
            stroke="#10B981"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* ━━━━━━━━━━━ GEAR 1: TOP LEFT PLANET (Steel Blue) ━━━━━━━━━━━ */}
        <g transform={`translate(130, 140) rotate(${planet1Rot})`}>
          {renderGear(8, 48, "#1E293B", "#CBD5E1")}
          <circle cx="0" cy="0" r="16" fill="#0F172A" />
        </g>

        {/* ━━━━━━━━━━━ GEAR 2: TOP RIGHT PLANET (Slate) ━━━━━━━━━━━ */}
        <g transform={`translate(290, 150) rotate(${planet2Rot})`}>
          {renderGear(8, 52, "#334155", "#E2E8F0")}
          <circle cx="0" cy="0" r="18" fill="#0F172A" />
        </g>

        {/* ━━━━━━━━━━━ GEAR 3: CENTER LARGE SUN GEAR (Mint Green & Gold) ━━━━━━━━━━━ */}
        <g transform={`translate(210, 260) rotate(${sunRot})`}>
          {renderGear(12, 75, "#059669", "#A7F3D0")}
          {/* Inner Golden Hub */}
          <circle cx="0" cy="0" r="42" fill="#047857" stroke="#FBBF24" strokeWidth="4" />
        </g>

        {/* Un-rotating Center $ Emblem on the Sun Gear */}
        <g transform="translate(210, 260)">
          <text
            x="0"
            y="14"
            fill="#FFFFFF"
            fontSize="44"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
          >
            $
          </text>
        </g>
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SCENE 16: Glowing Power Switch / Engine Ignition Toggle OFF -> ON (Electric Cyan)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export const Scene16Hero: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(enterSpring, [0, 1], [0.92, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enterSpring, [0, 1], [25, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame / 18) * Math.PI) * 4;

  // Toggle switch flips from OFF to ON at frame 15
  const toggleSpring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.6 },
  });
  // Switch knob moves from left (-45px) to right (+45px)
  const knobX = interpolate(toggleSpring, [0, 1], [-45, 45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const isOn = toggleSpring > 0.5;

  // Radiant cyan pulse ring when ON
  const pulseRing = 1.0 + Math.sin(frame / 8) * 0.12;

  // Smooth fade to black over final 45 frames (Scene 16 total frames = 300, 255 to 300)
  const fadeToBlack = interpolate(frame, [255, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: "50%",
        transform: `translateX(-50%) translateY(${translateY + floatY}px) scale(${scale})`,
        width: 440,
        height: 440,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <svg
        width="420"
        height="420"
        viewBox="0 0 420 420"
        fill="none"
        style={{
          filter: "drop-shadow(0 20px 50px rgba(6,182,212,0.4))",
        }}
      >
        <defs>
          <linearGradient id="s16CyanGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#0891B2" />
          </linearGradient>
          <filter id="s16Glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Pulsing Cyan Ring when active */}
        {isOn && (
          <circle
            cx="210"
            cy="190"
            r="150"
            stroke="#06B6D4"
            strokeWidth="3"
            opacity="0.5"
            transform={`scale(${pulseRing})`}
            style={{ transformOrigin: "210px 190px" }}
          />
        )}

        {/* Heavy Industrial Toggle Housing */}
        <rect
          x="75"
          y="100"
          width="270"
          height="180"
          rx="36"
          fill="#0F172A"
          stroke={isOn ? "#06B6D4" : "#334155"}
          strokeWidth="6"
        />

        {/* Bolt Rivets in Housing Corners */}
        <circle cx="95" cy="120" r="5" fill="#475569" />
        <circle cx="325" cy="120" r="5" fill="#475569" />
        <circle cx="95" cy="260" r="5" fill="#475569" />
        <circle cx="325" cy="260" r="5" fill="#475569" />

        {/* Switch Pill Track */}
        <rect
          x="115"
          y="150"
          width="190"
          height="80"
          rx="40"
          fill={isOn ? "#083344" : "#1E293B"}
          stroke={isOn ? "#06B6D4" : "#475569"}
          strokeWidth="4"
        />

        {/* ON / OFF Indicator Labels */}
        <text
          x="155"
          y="200"
          fill={isOn ? "#38BDF8" : "#94A3B8"}
          fontSize="22"
          fontWeight="900"
          fontFamily="Arial, sans-serif"
          textAnchor="middle"
          opacity={isOn ? 0.3 : 0.8}
        >
          OFF
        </text>
        <text
          x="265"
          y="200"
          fill={isOn ? "#22D3EE" : "#475569"}
          fontSize="22"
          fontWeight="900"
          fontFamily="Arial, sans-serif"
          textAnchor="middle"
          opacity={isOn ? 1 : 0.3}
        >
          ON
        </text>

        {/* Sliding Heavy Switch Knob */}
        <g transform={`translate(${210 + knobX}, 190)`}>
          {/* Knob Outer Circle with Glow */}
          <circle
            cx="0"
            cy="0"
            r="38"
            fill={isOn ? "url(#s16CyanGrad)" : "#64748B"}
            stroke="#FFFFFF"
            strokeWidth="5"
            filter={isOn ? "url(#s16Glow)" : "none"}
          />
          {/* Center Power Icon Symbol (Line + Arc) */}
          <path
            d="M 0 -18 L 0 -2 M -12 -8 A 15 15 0 1 0 12 -8"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Bottom Engine Status Label */}
        <g transform="translate(210, 320)">
          <rect
            x="-110"
            y="-18"
            width="220"
            height="36"
            rx="18"
            fill={isOn ? "#06B6D4" : "#1E293B"}
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <text
            x="0"
            y="6"
            fill="#FFFFFF"
            fontSize="15"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
            letterSpacing="2"
          >
            {isOn ? "ENGINE: ONLINE" : "ENGINE: STANDBY"}
          </text>
        </g>
      </svg>

      {/* Final Fade to Black Overlay (Last 45 frames) */}
      {fadeToBlack > 0 && (
        <div
          style={{
            position: "fixed",
            inset: -500,
            backgroundColor: "#000000",
            opacity: fadeToBlack,
            zIndex: 9999,
          }}
        />
      )}
    </div>
  );
};

// Backwards compatibility aliases
export const Monolith100kProp = Scene13Hero;
export const EmergencyBreakGlassProp = Scene14Hero;
export const PlanetaryGearProp = Scene15Hero;
export const AviationToggleProp = Scene16Hero;
