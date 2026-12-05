import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";

export const Scene05Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Envelope enters (frame 0-40) and splits at frame 130 into 3 steel cylinders
  const splitProgress = interpolate(frame, [125, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const envelopeOpacity = 1 - splitProgress;
  const cylinderSettle = interpolate(frame, [140, 160], [40, 0], {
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
      {/* Wax-sealed paycheck envelope before split */}
      {envelopeOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            top: "68%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 380,
            height: 230,
            opacity: envelopeOpacity,
            zIndex: 10,
          }}
        >
          <svg width="380" height="230" viewBox="0 0 380 230">
            {/* Envelope body */}
            <rect
              x="10"
              y="10"
              width="360"
              height="210"
              rx="12"
              fill="#FBFBFA"
              stroke="#E2E2DF"
              strokeWidth="2"
            />
            {/* Envelope fold flap */}
            <polygon
              points="10,10 190,135 370,10"
              fill="#F5F5F0"
              stroke="#D5D5CE"
              strokeWidth="1.5"
            />
            <polygon points="10,220 190,105 370,220" fill="#EFEFEA" opacity="0.4" />

            {/* Red Wax Seal */}
            <circle cx="190" cy="135" r="28" fill="#B71C1C" />
            <circle
              cx="190"
              cy="135"
              r="24"
              fill="#D32F2F"
              stroke="#880E4F"
              strokeWidth="2"
            />
            <text
              x="190"
              y="142"
              fill="#FFFFFF"
              fontSize="20"
              fontWeight="bold"
              fontFamily="sans-serif"
              textAnchor="middle"
            >
              ₹
            </text>
          </svg>
        </div>
      )}

      {/* Three Brushed Stainless Steel Cylinders after split */}
      {splitProgress > 0 && (
        <div
          style={{
            position: "absolute",
            top: "70%",
            left: "50%",
            transform: `translate(-50%, -50%) translateY(${cylinderSettle}px)`,
            width: 820,
            height: 320,
            display: "flex",
            justifyContent: "space-around",
            alignItems: "flex-end",
            opacity: splitProgress,
            zIndex: 20,
          }}
        >
          {/* Cylinder 1: Needs 50% */}
          <div style={{ textAlign: "center" }}>
            <svg width="180" height="220" viewBox="0 0 180 220">
              <defs>
                <linearGradient id="steel50" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="30%" stopColor="#CCCCCC" />
                  <stop offset="70%" stopColor="#EEEEEE" />
                  <stop offset="100%" stopColor="#999999" />
                </linearGradient>
              </defs>
              <ellipse cx="90" cy="200" rx="75" ry="16" fill="#042C1B" opacity="0.6" />
              <rect x="15" y="40" width="150" height="155" fill="url(#steel50)" rx="4" />
              <ellipse cx="90" cy="40" rx="75" ry="16" fill="#EAEAEA" stroke="#FFFFFF" strokeWidth="2" />
              <ellipse cx="90" cy="40" rx="60" ry="12" fill="#555555" />
              {/* Laser etched ring */}
              <line x1="20" y1="75" x2="160" y2="75" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
              <text x="90" y="130" fill="#222222" fontSize="22" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">50%</text>
            </svg>
          </div>

          {/* Cylinder 2: Wants 30% */}
          <div style={{ textAlign: "center" }}>
            <svg width="180" height="170" viewBox="0 0 180 170">
              <ellipse cx="90" cy="150" rx="75" ry="16" fill="#042C1B" opacity="0.6" />
              <rect x="15" y="35" width="150" height="115" fill="url(#steel50)" rx="4" />
              <ellipse cx="90" cy="35" rx="75" ry="16" fill="#EAEAEA" stroke="#FFFFFF" strokeWidth="2" />
              <ellipse cx="90" cy="35" rx="60" ry="12" fill="#555555" />
              <line x1="20" y1="65" x2="160" y2="65" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
              <text x="90" y="105" fill="#222222" fontSize="22" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">30%</text>
            </svg>
          </div>

          {/* Cylinder 3: Future 20% */}
          <div style={{ textAlign: "center" }}>
            <svg width="180" height="135" viewBox="0 0 180 135">
              <ellipse cx="90" cy="115" rx="75" ry="16" fill="#042C1B" opacity="0.6" />
              <rect x="15" y="30" width="150" height="85" fill="url(#steel50)" rx="4" />
              <ellipse cx="90" cy="30" rx="75" ry="16" fill="#EAEAEA" stroke="#FFFFFF" strokeWidth="2" />
              <ellipse cx="90" cy="30" rx="60" ry="12" fill="#555555" />
              <line x1="20" y1="55" x2="160" y2="55" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
              <text x="90" y="80" fill="#222222" fontSize="22" fontWeight="bold" fontFamily="sans-serif" textAnchor="middle">20%</text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export const Scene06Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Internal cores rise in sync with spoken percentages:
  // Core 1 (50%): frame 12 (~26.25s)
  const core1Rise = interpolate(frame, [12, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Core 2 (30%): frame 105 (~27.86s)
  const core2Rise = interpolate(frame, [105, 125], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Core 3 (20%): frame 205 (~29.50s)
  const core3Rise = interpolate(frame, [205, 225], [0, 1], {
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
      {/* Light Oak Architectural Plinth */}
      <div
        style={{
          position: "absolute",
          top: "84%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 860,
          height: 38,
          borderRadius: 8,
          background: "linear-gradient(180deg, #E6D7C3 0%, #C8B69F 100%)",
          boxShadow:
            "0 20px 40px rgba(0,0,0,0.18), inset 0 2px 4px rgba(255,255,255,0.6)",
          zIndex: 10,
        }}
      />

      {/* Three Proportioned Ceramic Vessels (5:3:2) */}
      <div
        style={{
          position: "absolute",
          bottom: "16%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 820,
          height: 320,
          display: "flex",
          justifyContent: "space-around",
          alignItems: "flex-end",
          zIndex: 20,
        }}
      >
        {/* Vessel 1: 50% Height (220px) with Mint Green Core */}
        <div style={{ textAlign: "center" }}>
          <svg width="200" height="260" viewBox="0 0 200 260">
            {/* Ceramic outer body */}
            <rect
              x="25"
              y="40"
              width="150"
              height="215"
              rx="12"
              fill="#222222"
              stroke="#444444"
              strokeWidth="2"
            />
            {/* Rising Mint Green Anodized Aluminum Core */}
            <rect
              x="35"
              y={255 - 195 * core1Rise}
              width="130"
              height={195 * core1Rise}
              rx="8"
              fill={COLORS.mintGreen}
              stroke="#34D399"
              strokeWidth="2"
              opacity="0.9"
            />
            <text
              x="100"
              y={250 - 90 * core1Rise}
              fill="#FFFFFF"
              fontSize="24"
              fontWeight="900"
              fontFamily="sans-serif"
              textAnchor="middle"
              opacity={core1Rise}
            >
              50%
            </text>
          </svg>
        </div>

        {/* Vessel 2: 30% Height (140px) with Brushed Steel Core */}
        <div style={{ textAlign: "center" }}>
          <svg width="200" height="190" viewBox="0 0 200 190">
            <rect
              x="25"
              y="45"
              width="150"
              height="140"
              rx="12"
              fill="#222222"
              stroke="#444444"
              strokeWidth="2"
            />
            <rect
              x="35"
              y={185 - 120 * core2Rise}
              width="130"
              height={120 * core2Rise}
              rx="8"
              fill="#CCCCCC"
              stroke="#EEEEEE"
              strokeWidth="2"
            />
            <text
              x="100"
              y={180 - 55 * core2Rise}
              fill="#222222"
              fontSize="24"
              fontWeight="900"
              fontFamily="sans-serif"
              textAnchor="middle"
              opacity={core2Rise}
            >
              30%
            </text>
          </svg>
        </div>

        {/* Vessel 3: 20% Height (100px) with Polished Chrome Core */}
        <div style={{ textAlign: "center" }}>
          <svg width="200" height="150" viewBox="0 0 200 150">
            <rect
              x="25"
              y="50"
              width="150"
              height="95"
              rx="12"
              fill="#222222"
              stroke="#444444"
              strokeWidth="2"
            />
            <rect
              x="35"
              y={145 - 80 * core3Rise}
              width="130"
              height={80 * core3Rise}
              rx="8"
              fill="#FFFFFF"
              stroke="#999999"
              strokeWidth="2"
            />
            <text
              x="100"
              y={140 - 35 * core3Rise}
              fill="#111111"
              fontSize="22"
              fontWeight="900"
              fontFamily="sans-serif"
              textAnchor="middle"
              opacity={core3Rise}
            >
              20%
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

export const Scene07Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Key enters at frame 130 ("rent")
  const keySettle = interpolate(frame, [125, 140], [40, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Rice bowl enters at frame 150 ("food.")
  const bowlSettle = interpolate(frame, [145, 160], [40, 0], {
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
      {/* Background: Silhouetted 50% Cylinder with Mint Glow */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 320,
          height: 380,
          borderRadius: 24,
          backgroundColor: "rgba(34,160,107,0.06)",
          border: "1px solid rgba(34,160,107,0.18)",
          filter: "blur(8px)",
          zIndex: 5,
        }}
      />

      {/* Midground: Cast-iron mortise key ("rent") + ceramic rice bowl ("food") */}
      <div
        style={{
          position: "absolute",
          top: "70%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 700,
          height: 280,
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          zIndex: 20,
        }}
      >
        {/* Left: Cast-Iron House Key */}
        <div
          style={{
            transform: `translateY(${keySettle}px) rotate(-15deg)`,
            filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.8))",
          }}
        >
          <svg width="220" height="100" viewBox="0 0 220 100">
            <circle
              cx="45"
              cy="50"
              r="35"
              fill="none"
              stroke="#2A2A2A"
              strokeWidth="12"
            />
            <rect x="70" y="44" width="130" height="12" rx="3" fill="#1C1C1C" />
            <rect x="150" y="56" width="12" height="24" fill="#1C1C1C" />
            <rect x="175" y="56" width="12" height="30" fill="#1C1C1C" />
            {/* Specular silver rim highlights */}
            <path
              d="M45 15 A35 35 0 0 1 80 50"
              stroke="#AAAAAA"
              strokeWidth="2"
              fill="none"
            />
            <line
              x1="70"
              y1="44"
              x2="200"
              y2="44"
              stroke="#AAAAAA"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Right: Ceramic bowl with raw rice grains */}
        <div
          style={{
            transform: `translateY(${bowlSettle}px)`,
            filter: "drop-shadow(0 20px 35px rgba(0,0,0,0.7))",
          }}
        >
          <svg width="240" height="180" viewBox="0 0 240 180">
            {/* White Stoneware Bowl */}
            <path
              d="M20 70 Q120 190 220 70 Z"
              fill="#F2F2EE"
              stroke="#E0E0DA"
              strokeWidth="3"
            />
            {/* Rice grains mound */}
            <ellipse cx="120" cy="70" rx="95" ry="25" fill="#EAE7DF" />
            {/* Individual rice grain details */}
            {Array.from({ length: 18 }).map((_, i) => (
              <ellipse
                key={i}
                cx={70 + (i * 12) % 100}
                cy={62 + (i * 7) % 16}
                rx="6"
                ry="2.5"
                fill="#FFFFFF"
                transform={`rotate(${(i * 25) % 60} ${70 + (i * 12) % 100} ${62 + (i * 7) % 16})`}
              />
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
};

export const Scene08Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Steam rising continuously (+1.5px/frame)
  const steamOffset = (frame * 1.5) % 80;

  // Defocused crumpled receipt rolls further away at frame 150 ("without logging")
  const receiptRoll = interpolate(frame, [145, 185], [0, 45], {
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
      {/* Background: Discarded crumpled receipt ball rolling away */}
      <div
        style={{
          position: "absolute",
          top: "22%",
          left: "14%",
          transform: `translateX(${receiptRoll}px) rotate(${receiptRoll * 1.5}deg)`,
          width: 110,
          height: 110,
          borderRadius: "50%",
          background: "radial-gradient(circle, #DFDFDF 0%, #C8C8C8 70%)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          filter: "blur(14px)",
          opacity: 0.65,
        }}
      />

      {/* Midground: Double-Walled Fluted Borosilicate Espresso Cup & Travertine Coaster */}
      <div
        style={{
          position: "absolute",
          top: "68%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 320,
          height: 340,
          zIndex: 20,
        }}
      >
        {/* Coaster Ground Shadow */}
        <div
          style={{
            position: "absolute",
            bottom: 10,
            left: "10%",
            width: "80%",
            height: 25,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 70%)",
            filter: "blur(10px)",
          }}
        />

        {/* Travertine Stone Coaster */}
        <div
          style={{
            position: "absolute",
            bottom: 30,
            left: "50%",
            transform: "translateX(-50%)",
            width: 250,
            height: 25,
            borderRadius: 6,
            background: "linear-gradient(180deg, #E8DFD3 0%, #D8CBB9 100%)",
            boxShadow:
              "0 12px 25px rgba(0,0,0,0.14), inset 0 1px 2px rgba(255,255,255,0.7)",
          }}
        />

        {/* Rising Steam Wisps */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: "50%",
            transform: `translateX(-50%) translateY(${-steamOffset}px)`,
            opacity: 0.35,
          }}
        >
          <svg width="100" height="100" viewBox="0 0 100 100">
            <path
              d="M35 80 Q25 50 40 30 T50 10"
              stroke="#CCCCCC"
              strokeWidth="4"
              fill="none"
              filter="blur(3px)"
            />
            <path
              d="M65 80 Q75 50 60 30 T55 10"
              stroke="#CCCCCC"
              strokeWidth="3.5"
              fill="none"
              filter="blur(3px)"
            />
          </svg>
        </div>

        {/* Borosilicate Glass Espresso Cup */}
        <div
          style={{
            position: "absolute",
            bottom: 50,
            left: "50%",
            transform: "translateX(-50%)",
            width: 200,
            height: 190,
          }}
        >
          <svg width="200" height="190" viewBox="0 0 200 190">
            <defs>
              <linearGradient id="crema" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C48E48" />
                <stop offset="25%" stopColor="#8A511C" />
                <stop offset="100%" stopColor="#2E1705" />
              </linearGradient>
            </defs>

            {/* Outer glass wall */}
            <path
              d="M30 20 L45 155 Q50 175 100 175 Q150 175 155 155 L170 20 Z"
              fill="rgba(255,255,255,0.25)"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="3"
            />
            {/* Inner suspended cup with espresso liquid */}
            <path
              d="M48 35 L58 135 Q60 150 100 150 Q140 150 142 135 L152 35 Z"
              fill="url(#crema)"
            />
            {/* Golden hazelnut crema layer */}
            <ellipse cx="100" cy="38" rx="52" ry="14" fill="#C99452" />
            {/* Glass reflection highlight */}
            <path
              d="M40 25 L52 145"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.6"
              filter="blur(2px)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
