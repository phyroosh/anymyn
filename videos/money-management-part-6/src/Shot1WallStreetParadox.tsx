import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot1WallStreetParadox: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Anchor descent physics (drops heavily from frame 0 to 45)
  const anchorY = interpolate(
    frame,
    [0, 35, 45],
    [-250, 15, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const shadowScale = interpolate(
    frame,
    [0, 35, 45],
    [0.3, 1.1, 1.0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Golden medallion hovering and shimmering (reveals around frame 40)
  const medallionGlow = interpolate(
    frame,
    [35, 75],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '160px 60px 140px 60px',
        pointerEvents: 'none',
      }}
    >
      {/* 1. Single Primary Editorial Headline */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: entrance,
          transform: `translateY(${(1 - entrance) * 25}px)`,
          zIndex: 10,
        }}
      >
        <h1
          style={{
            fontSize: 66,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.15,
            letterSpacing: '0.02em',
            maxWidth: 920,
          }}
        >
          THE 24% GUARANTEE
        </h1>
      </div>

      {/* 2. Physical Anchor & Golden Medallion Metaphor */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          marginTop: 40,
        }}
      >
        {/* Contact Shadow on Floor Grid */}
        <div
          style={{
            position: 'absolute',
            bottom: 240,
            width: 540,
            height: 90,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(31,41,55,0.45) 0%, rgba(31,41,55,0) 70%)',
            transform: `scale(${shadowScale})`,
            filter: 'blur(10px)',
          }}
        />

        {/* Sculptural Cast-Iron Anchor SVG */}
        <div
          style={{
            position: 'relative',
            transform: `translateY(${anchorY}px)`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <svg width="480" height="580" viewBox="0 0 400 480" fill="none">
            <defs>
              <linearGradient id="ironGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4B5563" />
                <stop offset="40%" stopColor="#1F2937" />
                <stop offset="100%" stopColor="#111827" />
              </linearGradient>
              <linearGradient id="goldMedal" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FBE9B8" />
                <stop offset="45%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#8F5E1B" />
              </linearGradient>
              <filter id="anchorShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#0F172A" floodOpacity="0.35" />
              </filter>
            </defs>

            {/* Top Anchor Ring */}
            <circle cx="200" cy="80" r="38" stroke="url(#ironGrad)" strokeWidth="22" filter="url(#anchorShadow)" />

            {/* Central Shaft */}
            <rect x="186" y="110" width="28" height="260" rx="8" fill="url(#ironGrad)" filter="url(#anchorShadow)" />

            {/* Crossbar (Stock) */}
            <rect x="110" y="150" width="180" height="20" rx="6" fill="url(#ironGrad)" />
            <circle cx="110" cy="160" r="14" fill="#374151" />
            <circle cx="290" cy="160" r="14" fill="#374151" />

            {/* Curved Flukes / Arms */}
            <path
              d="M 80 320 C 120 440, 280 440, 320 320"
              stroke="url(#ironGrad)"
              strokeWidth="32"
              strokeLinecap="round"
              fill="none"
              filter="url(#anchorShadow)"
            />

            {/* Triangular Fluke Tips */}
            <polygon points="60,320 100,320 80,260" fill="url(#ironGrad)" />
            <polygon points="300,320 340,320 320,260" fill="url(#ironGrad)" />

            {/* Bottom Crown Point */}
            <polygon points="186,390 214,390 200,430" fill="url(#ironGrad)" />
          </svg>

          {/* Golden Medallion hovering at the core */}
          <div
            style={{
              position: 'absolute',
              top: '38%',
              width: 140,
              height: 140,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #FBE9B8 0%, #D4AF37 50%, #8F5E1B 100%)',
              boxShadow: `0 12px 36px rgba(197, 138, 53, ${0.4 * medallionGlow}), 0 0 24px rgba(251, 233, 184, ${0.6 * medallionGlow})`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              opacity: medallionGlow,
              transform: `scale(${medallionGlow})`,
              border: '4px solid #FAF7F0',
            }}
          >
            <span
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 64,
                fontWeight: 700,
                color: '#241F19',
              }}
            >
              %
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
