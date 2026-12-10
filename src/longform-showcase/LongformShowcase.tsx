import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame } from "remotion";
import { LongformSceneRenderer } from "../kit/longform";
import { COLORS } from "../kit/scene/types";
import { SCENES } from "./constants";

const EASE_OUT_EXPO = Easing.bezier(0.16, 1, 0.3, 1);

const Scene01VaultProp: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = interpolate(frame, [0, 18], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const floatY = Math.sin((frame / 42) * Math.PI) * 6;
  const barProgress = interpolate(frame, [6, 48], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <div
      style={{
        transform: `translateY(${floatY}px) scale(${settle})`,
        filter: "drop-shadow(0 28px 42px rgba(0,0,0,0.65))",
      }}
    >
      <svg width={680} height={480} viewBox="0 0 680 480" fill="none">
        <rect x={40} y={40} width={600} height={400} rx={28} fill="#14161A" stroke="rgba(0,229,255,0.28)" strokeWidth={2.5} />
        <rect x={84} y={92} width={512} height={296} rx={18} fill="#0D0F12" stroke="rgba(255,255,255,0.08)" strokeWidth={1.5} />
        {[0.24, 0.38, 0.54, 0.75, 1.0].map((val, idx) => {
          const x = 132 + idx * 88;
          const fullH = Math.round(val * 196);
          const h = Math.round(fullH * barProgress);
          const y = 338 - h;
          const isLast = idx === 4;
          return (
            <rect
              key={idx}
              x={x}
              y={y}
              width={56}
              height={h}
              rx={10}
              fill={isLast ? COLORS.darkCyan : "rgba(255,255,255,0.16)"}
            />
          );
        })}
        <text
          x={132}
          y={148}
          fill="#FFFFFF"
          fontFamily="Inter, sans-serif"
          fontWeight="800"
          fontSize="44"
          letterSpacing="-1"
        >
          10-YEAR VAULT
        </text>
      </svg>
    </div>
  );
};

const Scene02SplitBucketsProp: React.FC = () => {
  const frame = useCurrentFrame();
  const settle = interpolate(frame, [0, 16], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const fillP = interpolate(frame, [4, 42], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });

  return (
    <div style={{ transform: `scale(${settle})`, filter: "drop-shadow(0 24px 36px rgba(0,0,0,0.16))" }}>
      <svg width={700} height={460} viewBox="0 0 700 460" fill="none">
        {/* Left: Spend Later */}
        <rect x={36} y={72} width={280} height={330} rx={24} fill="#FFFFFF" stroke="rgba(25,25,25,0.12)" strokeWidth={2} />
        <rect x={68} y={346 - Math.round(90 * fillP)} width={216} height={Math.round(90 * fillP)} rx={12} fill="#D1D5DB" />
        <text x={176} y={132} textAnchor="middle" fill="#525252" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="28">
          LEFTOVERS
        </text>

        {/* Right: Pay First */}
        <rect x={384} y={50} width={280} height={352} rx={24} fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth={3} />
        <rect x={416} y={356 - Math.round(186 * fillP)} width={216} height={Math.round(186 * fillP)} rx={14} fill={COLORS.lightMint} />
        <text x={524} y={114} textAnchor="middle" fill={COLORS.lightText} fontFamily="Inter, sans-serif" fontWeight="800" fontSize="28">
          DAY 1 FIRST
        </text>
      </svg>
    </div>
  );
};

const Scene03SnowballCurveProp: React.FC = () => {
  const frame = useCurrentFrame();
  const drawP = interpolate(frame, [0, 44], [0.22, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT_EXPO,
  });
  const pathLen = 960;

  return (
    <div style={{ filter: "drop-shadow(0 20px 36px rgba(0,0,0,0.4))" }}>
      <svg width={980} height={380} viewBox="0 0 980 380" fill="none">
        <rect x={20} y={20} width={940} height={340} rx={28} fill="rgba(4,40,26,0.68)" stroke="rgba(56,225,229,0.28)" strokeWidth={2} />
        <line x1={76} y1={300} x2={904} y2={300} stroke="rgba(255,255,255,0.2)" strokeWidth={2} />
        <path
          d="M 84 288 C 320 282, 600 220, 890 66"
          stroke={COLORS.darkResolutionCyan}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={pathLen}
          strokeDashoffset={pathLen * (1 - drawP)}
        />
        <circle cx={890} cy={66} r={14} fill={COLORS.darkMonitorGlow} opacity={drawP} />
      </svg>
    </div>
  );
};

export const LongformShowcase: React.FC = () => {
  const renderHero = (sceneId: number) => {
    switch (sceneId) {
      case 1:
        return <Scene01VaultProp />;
      case 2:
        return <Scene02SplitBucketsProp />;
      case 3:
      default:
        return <Scene03SnowballCurveProp />;
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.darkBg }}>
      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame}
          durationInFrames={scene.durationFrames}
          name={`Scene_${String(scene.id).padStart(2, "0")}_${scene.slug}`}
        >
          <LongformSceneRenderer
            scene={scene}
            fallbackHero={renderHero(scene.id)}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
