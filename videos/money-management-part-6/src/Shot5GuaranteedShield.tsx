import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot5GuaranteedShield: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Shield scale & ascent
  const shieldScale = spring({
    frame: frame - 15,
    fps: 30,
    config: { damping: 14, stiffness: 130 },
  });

  // Chain shatter expansion
  const shatterSpread = interpolate(
    frame,
    [10, 50],
    [0, 220],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const shatterOpacity = interpolate(
    frame,
    [10, 45],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Radiant glow pulse on the shield
  const glowPulse = Math.sin(frame * 0.1) * 0.15 + 0.85;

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
      {/* 1. Primary Editorial Badge */}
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
            fontSize: 64,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.15,
            letterSpacing: '0.02em',
          }}
        >
          AN INSTANT 24% RETURN
        </h1>
      </div>

      {/* 2. Golden Shield & Shattering Chains Metaphor */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {/* Shattering Iron Particles flying outward */}
        {shatterOpacity > 0 && (
          <div
            style={{
              position: 'absolute',
              width: 400,
              height: 400,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              opacity: shatterOpacity,
            }}
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const x = Math.cos(rad) * shatterSpread;
              const y = Math.sin(rad) * shatterSpread;
              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    transform: `translate(${x}px, ${y}px) rotate(${angle * 2}deg)`,
                    width: 24,
                    height: 12,
                    background: '#1F2937',
                    borderRadius: 4,
                    boxShadow: '0 0 12px rgba(212,175,55,0.8)',
                  }}
                />
              );
            })}
          </div>
        )}

        {/* Golden Deflection Shield */}
        <div
          style={{
            position: 'relative',
            opacity: shieldScale,
            transform: `scale(${shieldScale * glowPulse})`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <svg width="440" height="520" viewBox="0 0 400 480" fill="none">
            <defs>
              <linearGradient id="shieldGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FBE9B8" />
                <stop offset="35%" stopColor="#D4AF37" />
                <stop offset="75%" stopColor="#C58A35" />
                <stop offset="100%" stopColor="#8F5E1B" />
              </linearGradient>
              <filter id="shieldGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="16" stdDeviation="20" floodColor="#C58A35" floodOpacity="0.45" />
              </filter>
            </defs>

            {/* Classical Shield Contour */}
            <path
              d="M 200 40 L 340 90 C 340 280, 200 420, 200 440 C 200 420, 60 280, 60 90 Z"
              fill="url(#shieldGold)"
              stroke="#FAF7F0"
              strokeWidth="8"
              filter="url(#shieldGlow)"
            />

            {/* Inner Crest Line */}
            <path
              d="M 200 70 L 310 110 C 310 260, 200 380, 200 400 C 200 380, 90 260, 90 110 Z"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="4"
            />
          </svg>

          {/* Central 24% Typography on Shield */}
          <div
            style={{
              position: 'absolute',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginTop: -20,
            }}
          >
            <span
              style={{
                fontFamily: THEME.typography.fontSans,
                fontSize: 104,
                fontWeight: 900,
                color: '#1F2937',
                lineHeight: 0.95,
              }}
            >
              24%
            </span>
            <span
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 26,
                fontWeight: 800,
                color: '#756A5B',
                letterSpacing: '0.12em',
                marginTop: 8,
              }}
            >
              RISK-FREE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
