import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../../constants";

export const Scene01Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Slow continuous rotation of the 1-rupee coin (15°/sec -> 0.25°/frame)
  const coinAngle = (frame * 0.4) % 360;
  // Sinusoidal floating drift
  const floatY = Math.sin((frame / 60) * Math.PI * 0.8) * 4;

  // 3D perspective foreshortening calculation
  const cosVal = Math.cos((coinAngle * Math.PI) / 180);
  const scaleX = Math.abs(cosVal);
  const isFront = cosVal >= 0;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {/* Background: Vintage chrome mechanical tally counter (defocused) */}
      <div
        style={{
          position: "absolute",
          top: "22%",
          right: "12%",
          width: 240,
          height: 200,
          opacity: 0.22,
          filter: "blur(16px)",
          transform: "rotate(-12deg)",
        }}
      >
        <svg width="240" height="200" viewBox="0 0 240 200" fill="none">
          {/* Chrome body */}
          <rect
            x="40"
            y="40"
            width="160"
            height="130"
            rx="30"
            fill="url(#counterChrome)"
            stroke="#AAAAAA"
            strokeWidth="3"
          />
          {/* Thumb push lever on top */}
          <path
            d="M90 40 L90 15 C90 10 150 10 150 15 L150 40 Z"
            fill="#777777"
          />
          {/* Digit readout window */}
          <rect
            x="65"
            y="75"
            width="110"
            height="45"
            rx="6"
            fill="#111111"
            stroke="#555555"
            strokeWidth="2"
          />
          <text
            x="120"
            y="108"
            fill="#FFFFFF"
            fontSize="30"
            fontWeight="bold"
            fontFamily="monospace"
            textAnchor="middle"
            letterSpacing="8"
          >
            0300
          </text>
          <defs>
            <linearGradient id="counterChrome" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#888888" />
              <stop offset="50%" stopColor="#DDDDDD" />
              <stop offset="100%" stopColor="#555555" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Midground: Spinning Brushed Stainless-Steel 1-Rupee Coin */}
      <div
        style={{
          position: "absolute",
          top: "68%",
          left: "50%",
          transform: `translate(-50%, -50%) translateY(${floatY}px)`,
          width: 280,
          height: 280,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Ground shadow beneath coin */}
        <div
          style={{
            position: "absolute",
            bottom: -30,
            width: 180 * scaleX + 30,
            height: 18,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)",
            filter: "blur(8px)",
          }}
        />

        {/* 3D Coin Body */}
        <div
          style={{
            width: 260,
            height: 260,
            borderRadius: "50%",
            transform: `scaleX(${scaleX})`,
            boxShadow:
              "0 0 40px rgba(255,255,255,0.18), inset 0 0 25px rgba(255,255,255,0.4)",
            position: "relative",
          }}
        >
          <svg width="260" height="260" viewBox="0 0 260 260">
            <defs>
              <linearGradient id="coinFace" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="25%" stopColor="#D8D8D8" />
                <stop offset="50%" stopColor="#EEEEEE" />
                <stop offset="75%" stopColor="#B0B0B0" />
                <stop offset="100%" stopColor="#888888" />
              </linearGradient>
              <linearGradient id="rimGleam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="50%" stopColor="#999999" />
                <stop offset="100%" stopColor="#444444" />
              </linearGradient>
            </defs>

            {/* Reeded outer rim */}
            <circle
              cx="130"
              cy="130"
              r="126"
              fill="url(#rimGleam)"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            {/* Inner bevel circle */}
            <circle
              cx="130"
              cy="130"
              r="114"
              fill="url(#coinFace)"
              stroke="#AAAAAA"
              strokeWidth="1.5"
            />

            {/* Milled reeding dots around rim */}
            {Array.from({ length: 36 }).map((_, i) => {
              const rad = (i * 10 * Math.PI) / 180;
              const x = 130 + 120 * Math.cos(rad);
              const y = 130 + 120 * Math.sin(rad);
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="1.5"
                  fill="#444444"
                  opacity="0.6"
                />
              );
            })}

            {/* Front vs Back Coin Embossing */}
            {isFront ? (
              <g>
                <text
                  x="130"
                  y="115"
                  fill="#555555"
                  fontSize="70"
                  fontWeight="900"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  ₹
                </text>
                <text
                  x="130"
                  y="180"
                  fill="#444444"
                  fontSize="65"
                  fontWeight="900"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                >
                  1
                </text>
              </g>
            ) : (
              <g>
                {/* Back wheat stalks */}
                <path
                  d="M90 190 Q110 140 130 90 Q150 140 170 190"
                  stroke="#666666"
                  strokeWidth="4"
                  fill="none"
                />
                <text
                  x="130"
                  y="155"
                  fill="#555555"
                  fontSize="28"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                  textAnchor="middle"
                  letterSpacing="3"
                >
                  BHARAT
                </text>
              </g>
            )}

            {/* Specular lighting gleam slash */}
            <line
              x1="40"
              y1="40"
              x2="220"
              y2="220"
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeLinecap="round"
              opacity="0.35"
              filter="blur(3px)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export const Scene02Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Receipt unrolling downwards (+2.5px/frame)
  const rollY = interpolate(frame, [0, 314], [-60, 480]);

  // Snapping mechanical pencil dropping at frame 10
  const pencilDrop = interpolate(frame, [0, 10, 16], [-50, 0, -6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pencilRot = interpolate(frame, [0, 10, 16], [-28, -15, -16], {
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
      {/* Background: Defocused crumpled thermal paper receipts */}
      <div
        style={{
          position: "absolute",
          top: "14%",
          right: "10%",
          width: 140,
          height: 140,
          borderRadius: "50%",
          background: "radial-gradient(circle, #DFDFDF 0%, #C4C4C4 70%)",
          boxShadow: "0 15px 35px rgba(0,0,0,0.12)",
          filter: "blur(16px)",
          transform: "rotate(35deg)",
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "22%",
          right: "18%",
          width: 90,
          height: 90,
          borderRadius: "50%",
          background: "radial-gradient(circle, #E2E2E2 0%, #CACACA 70%)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          filter: "blur(14px)",
          transform: "rotate(-15deg)",
          opacity: 0.6,
        }}
      />

      {/* Midground: Spooling thermal paper receipt strip */}
      <div
        style={{
          position: "absolute",
          top: "8%",
          left: "22%",
          width: 290,
          height: 1100,
          transform: `translateY(${rollY * 0.3}px)`,
          zIndex: 10,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: "#FAF9F6",
            boxShadow:
              "0 20px 45px rgba(0,0,0,0.14), inset 0 0 15px rgba(0,0,0,0.03)",
            padding: "24px 20px",
            boxSizing: "border-box",
            fontFamily: "monospace",
            color: "#444444",
            fontSize: 14,
            lineHeight: 1.8,
            borderBottom: "6px dashed #CCCCCC",
            borderRadius: "4px 4px 0 0",
          }}
        >
          {/* Faint thermal printed receipt lines */}
          <div
            style={{
              textAlign: "center",
              fontWeight: "bold",
              fontSize: 16,
              marginBottom: 12,
              borderBottom: "1px dashed #AAAAAA",
              paddingBottom: 8,
            }}
          >
            DAILY EXPENSE LOG
          </div>
          {Array.from({ length: 28 }).map((_, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                opacity: 0.55 + ((i % 5) * 0.08),
                fontSize: 13,
              }}
            >
              <span>TX #{280 + i} Chai/Metro</span>
              <span>₹{15 + (i * 7) % 65}.00</span>
            </div>
          ))}
        </div>
      </div>

      {/* Matte-black knurled mechanical pencil with snapped lead */}
      <div
        style={{
          position: "absolute",
          bottom: "22%",
          right: "15%",
          width: 320,
          height: 40,
          transform: `translateY(${pencilDrop}px) rotate(${pencilRot}deg)`,
          filter: "drop-shadow(0 15px 25px rgba(0,0,0,0.22))",
          zIndex: 20,
        }}
      >
        <svg width="320" height="40" viewBox="0 0 320 40">
          {/* Pencil body */}
          <rect
            x="40"
            y="12"
            width="240"
            height="16"
            rx="2"
            fill="#1E1E1E"
            stroke="#111111"
            strokeWidth="1"
          />
          {/* Knurled grip section */}
          <rect x="70" y="12" width="60" height="16" fill="#333333" />
          {/* Silver cone tip */}
          <polygon points="40,12 15,20 40,28" fill="#B0B0B0" />
          {/* Guide pipe */}
          <rect x="5" y="19" width="10" height="2" fill="#888888" />
          {/* Snapped graphite fragment */}
          <polygon points="5,20 0,16 2,21" fill="#222222" />
          <circle cx="-6" cy="24" r="1.5" fill="#111111" />
          {/* Eraser cap with gold ring */}
          <rect x="280" y="11" width="8" height="18" fill="#D4AF37" />
          <rect
            x="288"
            y="12"
            width="25"
            height="16"
            rx="2"
            fill="#2A2A2A"
          />
        </svg>
      </div>

      {/* Foreground: Out-of-focus curled paper loop */}
      <div
        style={{
          position: "absolute",
          bottom: "6%",
          left: "8%",
          width: 180,
          height: 180,
          borderRadius: "50% 50% 10% 80%",
          background: "linear-gradient(135deg, #F8F8F8 0%, #D4D4D4 100%)",
          boxShadow: "0 25px 40px rgba(0,0,0,0.15)",
          filter: "blur(14px)",
          transform: "rotate(-40deg)",
          opacity: 0.85,
        }}
      />
    </div>
  );
};

export const Scene03Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Three objects drop into jar sequentially:
  // Key at frame 50 (~11.54s)
  const keyDrop = interpolate(frame, [45, 60], [-180, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Apple at frame 80 (~11.96s)
  const appleDrop = interpolate(frame, [75, 90], [-200, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Die at frame 130 (~12.72s)
  const dieDrop = interpolate(frame, [125, 140], [-220, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Glass hairline stress fracture snaps at frame 280 (~15.26s)
  const crackProgress = interpolate(frame, [280, 292], [0, 1], {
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
      {/* Central Apothecary Jar */}
      <div
        style={{
          position: "absolute",
          top: "65%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 380,
          height: 480,
          zIndex: 20,
        }}
      >
        {/* Jar Ground Shadow */}
        <div
          style={{
            position: "absolute",
            bottom: -20,
            left: "10%",
            width: "80%",
            height: 35,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 70%)",
            filter: "blur(14px)",
          }}
        />

        {/* Interior objects wedged inside jar */}
        <div
          style={{
            position: "absolute",
            inset: 30,
            overflow: "hidden",
            borderRadius: "20px 20px 40px 40px",
          }}
        >
          {/* Tarnished brass mortise key ("rent") */}
          <div
            style={{
              position: "absolute",
              bottom: 40,
              left: 40,
              width: 140,
              height: 70,
              transform: `translateY(${keyDrop}px) rotate(-35deg)`,
            }}
          >
            <svg width="140" height="70" viewBox="0 0 140 70">
              <circle
                cx="30"
                cy="35"
                r="22"
                fill="none"
                stroke="#C5A059"
                strokeWidth="8"
              />
              <rect x="45" y="31" width="80" height="8" rx="2" fill="#B38B42" />
              <rect x="95" y="39" width="8" height="15" fill="#B38B42" />
              <rect x="110" y="39" width="8" height="20" fill="#B38B42" />
            </svg>
          </div>

          {/* Glossy green Granny Smith apple ("groceries") */}
          <div
            style={{
              position: "absolute",
              bottom: 25,
              right: 35,
              width: 130,
              height: 130,
              transform: `translateY(${appleDrop}px)`,
            }}
          >
            <svg width="130" height="130" viewBox="0 0 130 130">
              <defs>
                <radialGradient id="appleSkin" cx="40%" cy="35%" r="65%">
                  <stop offset="0%" stopColor="#A8E063" />
                  <stop offset="60%" stopColor="#56AB2F" />
                  <stop offset="100%" stopColor="#2E6B15" />
                </radialGradient>
              </defs>
              <circle cx="65" cy="70" r="50" fill="url(#appleSkin)" />
              {/* Apple stem */}
              <path
                d="M65 24 Q60 12 75 8"
                stroke="#4A2E12"
                strokeWidth="4"
                fill="none"
              />
              {/* Highlight */}
              <ellipse
                cx="50"
                cy="50"
                rx="14"
                ry="8"
                fill="#FFFFFF"
                opacity="0.45"
                transform="rotate(-25 50 50)"
              />
            </svg>
          </div>

          {/* Translucent magenta acrylic casino die ("fun") */}
          <div
            style={{
              position: "absolute",
              top: 150,
              left: 120,
              width: 90,
              height: 90,
              transform: `translateY(${dieDrop}px) rotate(18deg)`,
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: 14,
                backgroundColor: "rgba(224, 30, 90, 0.75)",
                border: "2px solid rgba(255, 255, 255, 0.45)",
                boxShadow: "0 0 25px rgba(224, 30, 90, 0.6)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                position: "relative",
              }}
            >
              {/* White pips */}
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  backgroundColor: "#FFFFFF",
                  boxShadow: "0 0 4px #FFFFFF",
                }}
              />
            </div>
          </div>
        </div>

        {/* Clear Glass Apothecary Jar Outer Shell */}
        <svg
          width="380"
          height="480"
          viewBox="0 0 380 480"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <linearGradient id="glassReflect" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.5" />
              <stop offset="15%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="85%" stopColor="#FFFFFF" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.4" />
            </linearGradient>
          </defs>

          {/* Jar Rim & Neck */}
          <ellipse
            cx="190"
            cy="35"
            rx="90"
            ry="18"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            opacity="0.6"
          />
          <path
            d="M100 35 L120 70 L50 110 L50 420 Q50 460 190 460 Q330 460 330 420 L330 110 L260 70 L280 35"
            fill="url(#glassReflect)"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="3.5"
          />

          {/* Sharp hairline stress crack snapping across jar */}
          {crackProgress > 0 && (
            <path
              d="M110 180 L160 230 L150 270 L210 320 L230 380 L280 410"
              stroke={COLORS.crimsonRed}
              strokeWidth="3.5"
              fill="none"
              strokeDasharray="400"
              strokeDashoffset={400 * (1 - crackProgress)}
              filter="drop-shadow(0 0 8px rgba(211,47,47,0.8))"
            />
          )}
        </svg>
      </div>
    </div>
  );
};

export const Scene04Props: React.FC = () => {
  const frame = useCurrentFrame();

  // Stoneware plate slides smoothly left to right (+2.5px/frame)
  const plateX = interpolate(frame, [0, 217], [-120, 240]);

  // Brass cartridge fuse nudged over edge
  // At frame 105 (~18.16s), plate impacts fuse and pushes it to tip off ledge
  const fuseX = interpolate(frame, [0, 105, 175], [260, 260, 390], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fuseY = interpolate(frame, [155, 185], [0, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fuseRot = interpolate(frame, [155, 185], [0, 65], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fuseOpacity = interpolate(frame, [170, 190], [1, 0], {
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
      {/* Studio tabletop ledge on the right */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 80,
          height: "100%",
          background: "linear-gradient(90deg, #E0E0E0 0%, #B8B8B8 100%)",
          boxShadow: "-10px 0 25px rgba(0,0,0,0.15)",
        }}
      />

      {/* Foreground: Oatmeal linen napkin corner */}
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "6%",
          width: 170,
          height: 170,
          backgroundColor: "#DED6C9",
          transform: "rotate(25deg)",
          boxShadow: "0 15px 30px rgba(0,0,0,0.12)",
          filter: "blur(12px)",
          opacity: 0.8,
        }}
      />

      {/* Midground: Sliding Matte-Charcoal Stoneware Plate & Fork */}
      <div
        style={{
          position: "absolute",
          top: "66%",
          left: "50%",
          transform: `translate(-50%, -50%) translateX(${plateX}px)`,
          width: 360,
          height: 360,
          zIndex: 15,
        }}
      >
        {/* Plate cast shadow */}
        <div
          style={{
            position: "absolute",
            bottom: -25,
            left: "5%",
            width: "90%",
            height: 35,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 70%)",
            filter: "blur(12px)",
          }}
        />

        <svg width="360" height="360" viewBox="0 0 360 360">
          <defs>
            <radialGradient id="plateShade" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#3A3A3A" />
              <stop offset="70%" stopColor="#242424" />
              <stop offset="100%" stopColor="#141414" />
            </radialGradient>
          </defs>
          {/* Ceramic plate body */}
          <circle
            cx="180"
            cy="180"
            r="165"
            fill="url(#plateShade)"
            stroke="#555555"
            strokeWidth="3"
          />
          <circle
            cx="180"
            cy="180"
            r="120"
            fill="#1E1E1E"
            stroke="#333333"
            strokeWidth="1.5"
          />

          {/* Stainless steel fork across rim */}
          <g transform="rotate(-30 180 180) translate(90, 165)">
            <rect x="0" y="5" width="160" height="6" rx="2" fill="#D0D0D0" />
            <polygon points="160,2 195,0 195,16 160,14" fill="#E8E8E8" />
            {/* Tines */}
            <line
              x1="195"
              y1="3"
              x2="225"
              y2="3"
              stroke="#E8E8E8"
              strokeWidth="2"
            />
            <line
              x1="195"
              y1="7"
              x2="225"
              y2="7"
              stroke="#E8E8E8"
              strokeWidth="2"
            />
            <line
              x1="195"
              y1="11"
              x2="225"
              y2="11"
              stroke="#E8E8E8"
              strokeWidth="2"
            />
          </g>
        </svg>
      </div>

      {/* Brass Cartridge Fuse ("BILLS") being pushed off ledge */}
      <div
        style={{
          position: "absolute",
          top: "66%",
          left: "50%",
          transform: `translate(-50%, -50%) translateX(${fuseX}px) translateY(${fuseY}px) rotate(${fuseRot}deg)`,
          width: 140,
          height: 50,
          opacity: fuseOpacity,
          zIndex: 20,
        }}
      >
        <svg width="140" height="50" viewBox="0 0 140 50">
          {/* Fuse cylinder body */}
          <rect
            x="30"
            y="12"
            width="80"
            height="26"
            rx="4"
            fill="#EFEFEF"
            stroke="#CCCCCC"
            strokeWidth="1"
          />
          {/* Brass end caps */}
          <rect x="10" y="10" width="22" height="30" rx="3" fill="#D4AF37" />
          <rect x="108" y="10" width="22" height="30" rx="3" fill="#D4AF37" />
          <text
            x="70"
            y="29"
            fill="#777777"
            fontSize="12"
            fontWeight="bold"
            fontFamily="sans-serif"
            textAnchor="middle"
          >
            BILLS 240V
          </text>
        </svg>
      </div>
    </div>
  );
};
