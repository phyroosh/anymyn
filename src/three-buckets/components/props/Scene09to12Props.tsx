import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";

export const Scene09Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Shackle snaps down into padlock body at frame 54 (~43.55s) over 6 frames
  const shackleDrop = interpolate(frame, [50, 56], [0, 24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cyan specular bloom flash at lock
  const cyanFlash = interpolate(frame, [54, 58, 80], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {/* Background: Rotary combination vault dial (defocused) */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 440,
          height: 440,
          borderRadius: "50%",
          border: "4px dashed rgba(255,255,255,0.12)",
          opacity: 0.25,
          filter: "blur(14px)",
        }}
      />

      {/* Midground: Solid Machined-Brass Shrouded Padlock */}
      <div
        style={{
          position: "absolute",
          top: "68%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 340,
          height: 380,
          zIndex: 20,
        }}
      >
        {/* Ground Shadow */}
        <div
          style={{
            position: "absolute",
            bottom: -20,
            left: "15%",
            width: "70%",
            height: 30,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 70%)",
            filter: "blur(14px)",
          }}
        />

        <svg width="340" height="380" viewBox="0 0 340 380">
          <defs>
            <linearGradient id="brassBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F9E29D" />
              <stop offset="35%" stopColor="#CFA043" />
              <stop offset="70%" stopColor="#E5BE62" />
              <stop offset="100%" stopColor="#8A631E" />
            </linearGradient>
            <linearGradient id="boronSteel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#777777" />
              <stop offset="100%" stopColor="#CCCCCC" />
            </linearGradient>
          </defs>

          {/* Hardened Boron-Steel Shackle (slides down into body) */}
          <path
            d={`M105 ${120 + shackleDrop} L105 ${60 + shackleDrop} Q105 ${15 + shackleDrop} 170 ${15 + shackleDrop} Q235 ${15 + shackleDrop} 235 ${60 + shackleDrop} L235 ${120 + shackleDrop}`}
            fill="none"
            stroke="url(#boronSteel)"
            strokeWidth="28"
            strokeLinecap="round"
          />

          {/* Shrouded Heavy Brass Body */}
          <rect
            x="65"
            y="110"
            width="210"
            height="210"
            rx="24"
            fill="url(#brassBody)"
            stroke="#FFFFFF"
            strokeWidth="2"
          />

          {/* Keyhole shield */}
          <circle cx="170" cy="215" r="22" fill="#222222" />
          <polygon points="163,215 177,215 174,250 166,250" fill="#222222" />

          {/* Electric Cyan Specular Edge Rim Light */}
          <rect
            x="67"
            y="112"
            width="206"
            height="206"
            rx="22"
            fill="none"
            stroke={COLORS.electricCyan}
            strokeWidth="3.5"
            opacity={0.4 + cyanFlash * 0.6}
            filter={`drop-shadow(0 0 ${12 + cyanFlash * 25}px ${COLORS.electricCyan})`}
          />
        </svg>
      </div>
    </div>
  );
};

export const Scene10Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Needle creeps clockwise from 35% (~126 deg) to 54% (~195 deg)
  const needleRot = interpolate(frame, [80, 160], [125, 196], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Ruby warning lamp ignites when needle passes 50% (~frame 150)
  const isPast50 = frame >= 148;
  const lampPulse = isPast50 ? Math.sin((frame / 6) * Math.PI) * 0.3 + 0.7 : 0;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {/* Midground: Circular 120mm Brushed-Steel Analog Dial Gauge */}
      <div
        style={{
          position: "absolute",
          top: "68%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 360,
          height: 400,
          zIndex: 20,
        }}
      >
        {/* Ruby Warning Lamp on Top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 50,
            height: 45,
            zIndex: 25,
          }}
        >
          <svg width="50" height="45" viewBox="0 0 50 45">
            {/* Lamp base */}
            <rect x="15" y="30" width="20" height="15" fill="#444444" />
            {/* Faceted ruby bulb */}
            <circle
              cx="25"
              cy="20"
              r="18"
              fill={isPast50 ? COLORS.crimsonRed : "#661111"}
              stroke="#FFFFFF"
              strokeWidth="1.5"
              filter={
                isPast50
                  ? `drop-shadow(0 0 ${20 * lampPulse}px ${COLORS.crimsonRed})`
                  : "none"
              }
            />
          </svg>
        </div>

        {/* Gauge Body */}
        <div
          style={{
            position: "absolute",
            top: 40,
            left: "50%",
            transform: "translateX(-50%)",
            width: 340,
            height: 340,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #DDDDDD 0%, #777777 100%)",
            boxShadow:
              "0 25px 50px rgba(0,0,0,0.22), inset 0 2px 4px rgba(255,255,255,0.8)",
            padding: 16,
            boxSizing: "border-box",
          }}
        >
          {/* Dial Face */}
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              backgroundColor: "#FDFDFD",
              position: "relative",
              boxShadow: "inset 0 0 20px rgba(0,0,0,0.15)",
            }}
          >
            <svg
              width="308"
              height="308"
              viewBox="0 0 308 308"
              style={{ position: "absolute", inset: 0 }}
            >
              {/* Dial Arc & Ticks */}
              {Array.from({ length: 21 }).map((_, i) => {
                const angle = 120 + i * 15;
                const rad = (angle * Math.PI) / 180;
                const x1 = 154 + 120 * Math.cos(rad);
                const y1 = 154 + 120 * Math.sin(rad);
                const x2 = 154 + (i % 5 === 0 ? 104 : 112) * Math.cos(rad);
                const y2 = 154 + (i % 5 === 0 ? 104 : 112) * Math.sin(rad);
                const isRed = angle >= 180;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isRed ? COLORS.crimsonRed : "#444444"}
                    strokeWidth={i % 5 === 0 ? 3.5 : 2}
                  />
                );
              })}

              {/* Bold 50% Threshold Mark at 12 o'clock */}
              <line
                x1="154"
                y1="34"
                x2="154"
                y2="58"
                stroke={COLORS.crimsonRed}
                strokeWidth="5"
              />
              <text
                x="154"
                y="85"
                fill={COLORS.crimsonRed}
                fontSize="22"
                fontWeight="900"
                fontFamily="sans-serif"
                textAnchor="middle"
              >
                50%
              </text>

              {/* Center Hub */}
              <circle cx="154" cy="154" r="16" fill="#222222" />
              <circle cx="154" cy="154" r="6" fill="#AAAAAA" />

              {/* Gauge Needle */}
              <g transform={`rotate(${needleRot} 154 154)`}>
                <polygon
                  points="151,154 157,154 154,42"
                  fill={isPast50 ? COLORS.crimsonRed : "#222222"}
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Scene11Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Three vertical fluted tempered glass walls rise sequentially:
  // Wall 1: frame 110 ("Build")
  const wall1Rise = interpolate(frame, [105, 125], [180, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Wall 2: frame 130 ("three")
  const wall2Rise = interpolate(frame, [125, 145], [180, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Wall 3: frame 150 ("clear")
  const wall3Rise = interpolate(frame, [145, 165], [180, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Fluttering paper receipt sliced away
  const receiptFly = interpolate(frame, [0, 80, 130], [0, 20, 280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const receiptRot = interpolate(frame, [0, 130], [-10, 75], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const receiptOpacity = interpolate(frame, [90, 130], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {/* Fluttering Receipt being sliced away */}
      <div
        style={{
          position: "absolute",
          top: "35%",
          left: "48%",
          transform: `translateY(${receiptFly}px) rotate(${receiptRot}deg)`,
          width: 140,
          height: 180,
          backgroundColor: "#FAF9F6",
          opacity: receiptOpacity,
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
          padding: 10,
          fontSize: 8,
          fontFamily: "monospace",
          zIndex: 15,
        }}
      >
        RECEIPT SLICED
      </div>

      {/* Three Architectural Fluted-Glass Partitions */}
      <div
        style={{
          position: "absolute",
          top: "65%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 820,
          height: 480,
          display: "flex",
          justifyContent: "space-around",
          alignItems: "flex-end",
          zIndex: 20,
        }}
      >
        {/* Glass Wall 1 */}
        <div
          style={{
            transform: `translateY(${wall1Rise}px)`,
            width: 220,
            height: 440,
            borderRadius: 14,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.12) 100%)",
            border: "2px solid rgba(255,255,255,0.75)",
            backdropFilter: "blur(16px)",
            boxShadow:
              "0 25px 50px rgba(4,44,27,0.4), inset 0 0 20px rgba(255,255,255,0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 18,
            boxSizing: "border-box",
          }}
        >
          {/* Vertical fluted glass ribbed lines */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "repeating-linear-gradient(90deg, transparent, transparent 12px, rgba(255,255,255,0.2) 12px, rgba(255,255,255,0.2) 16px)",
              borderRadius: 12,
            }}
          />
          <span
            style={{
              fontFamily: "sans-serif",
              fontWeight: 900,
              color: "#FFFFFF",
              fontSize: 22,
              letterSpacing: 2,
              zIndex: 2,
            }}
          >
            WALL 1
          </span>
          <span
            style={{
              fontFamily: "sans-serif",
              fontWeight: "bold",
              color: "#FFFFFF",
              fontSize: 16,
              opacity: 0.85,
              zIndex: 2,
            }}
          >
            NEEDS 50%
          </span>
        </div>

        {/* Glass Wall 2 */}
        <div
          style={{
            transform: `translateY(${wall2Rise}px)`,
            width: 220,
            height: 440,
            borderRadius: 14,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.12) 100%)",
            border: "2px solid rgba(255,255,255,0.75)",
            backdropFilter: "blur(16px)",
            boxShadow:
              "0 25px 50px rgba(4,44,27,0.4), inset 0 0 20px rgba(255,255,255,0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 18,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "repeating-linear-gradient(90deg, transparent, transparent 12px, rgba(255,255,255,0.2) 12px, rgba(255,255,255,0.2) 16px)",
              borderRadius: 12,
            }}
          />
          <span
            style={{
              fontFamily: "sans-serif",
              fontWeight: 900,
              color: "#FFFFFF",
              fontSize: 22,
              letterSpacing: 2,
              zIndex: 2,
            }}
          >
            WALL 2
          </span>
          <span
            style={{
              fontFamily: "sans-serif",
              fontWeight: "bold",
              color: "#FFFFFF",
              fontSize: 16,
              opacity: 0.85,
              zIndex: 2,
            }}
          >
            WANTS 30%
          </span>
        </div>

        {/* Glass Wall 3 */}
        <div
          style={{
            transform: `translateY(${wall3Rise}px)`,
            width: 220,
            height: 440,
            borderRadius: 14,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.12) 100%)",
            border: "2px solid rgba(255,255,255,0.75)",
            backdropFilter: "blur(16px)",
            boxShadow:
              "0 25px 50px rgba(4,44,27,0.4), inset 0 0 20px rgba(255,255,255,0.3)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 18,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "repeating-linear-gradient(90deg, transparent, transparent 12px, rgba(255,255,255,0.2) 12px, rgba(255,255,255,0.2) 16px)",
              borderRadius: 12,
            }}
          />
          <span
            style={{
              fontFamily: "sans-serif",
              fontWeight: 900,
              color: "#FFFFFF",
              fontSize: 22,
              letterSpacing: 2,
              zIndex: 2,
            }}
          >
            WALL 3
          </span>
          <span
            style={{
              fontFamily: "sans-serif",
              fontWeight: "bold",
              color: "#FFFFFF",
              fontSize: 16,
              opacity: 0.85,
              zIndex: 2,
            }}
          >
            FUTURE 20%
          </span>
        </div>
      </div>
    </div>
  );
};

export const Scene12Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle sinusoidal float
  const floatY = Math.sin((frame / 60) * Math.PI) * 3;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {/* Three Cylindrical Silhouettes with Glowing Electric Cyan Top Circular Rims */}
      <div
        style={{
          position: "absolute",
          top: "70%",
          left: "50%",
          transform: `translate(-50%, -50%) translateY(${floatY}px)`,
          width: 820,
          height: 320,
          display: "flex",
          justifyContent: "space-around",
          alignItems: "flex-end",
          zIndex: 20,
        }}
      >
        {/* Silhouette 1: 50% */}
        <div style={{ textAlign: "center" }}>
          <svg width="200" height="240" viewBox="0 0 200 240">
            {/* Cylinder shadow body */}
            <rect
              x="25"
              y="30"
              width="150"
              height="190"
              rx="10"
              fill="#0F0F0F"
              stroke="#1C1C1C"
              strokeWidth="1.5"
            />
            {/* Luminous Electric Cyan & Warm Gold Top Rim */}
            <ellipse
              cx="100"
              cy="30"
              rx="75"
              ry="16"
              fill="#111111"
              stroke={COLORS.cyanAccent}
              strokeWidth="3.5"
              filter={`drop-shadow(0 0 16px ${COLORS.cyanAccent})`}
            />
          </svg>
        </div>

        {/* Silhouette 2: 30% */}
        <div style={{ textAlign: "center" }}>
          <svg width="200" height="180" viewBox="0 0 200 180">
            <rect
              x="25"
              y="30"
              width="150"
              height="135"
              rx="10"
              fill="#0F0F0F"
              stroke="#1C1C1C"
              strokeWidth="1.5"
            />
            <ellipse
              cx="100"
              cy="30"
              rx="75"
              ry="16"
              fill="#111111"
              stroke={COLORS.cyanAccent}
              strokeWidth="3.5"
              filter={`drop-shadow(0 0 16px ${COLORS.cyanAccent})`}
            />
          </svg>
        </div>

        {/* Silhouette 3: 20% */}
        <div style={{ textAlign: "center" }}>
          <svg width="200" height="140" viewBox="0 0 200 140">
            <rect
              x="25"
              y="30"
              width="150"
              height="95"
              rx="10"
              fill="#0F0F0F"
              stroke="#1C1C1C"
              strokeWidth="1.5"
            />
            <ellipse
              cx="100"
              cy="30"
              rx="75"
              ry="16"
              fill="#111111"
              stroke={COLORS.cyanAccent}
              strokeWidth="3.5"
              filter={`drop-shadow(0 0 16px ${COLORS.cyanAccent})`}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
