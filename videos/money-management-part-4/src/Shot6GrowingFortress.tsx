import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot6GrowingFortress: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Two interlocking wings slide together between frame 20 and 65
  const leftWingSlide = interpolate(
    frame,
    [20, 65],
    [-180, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const rightWingSlide = interpolate(
    frame,
    [20, 65],
    [180, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isSealed = frame >= 65;
  const sealPulse = isSealed
    ? 0.9 + 0.1 * Math.sin((frame - 65) * 0.12)
    : 0.9;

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
            fontSize: 64,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.15,
            maxWidth: 960,
            letterSpacing: '-0.01em',
          }}
        >
          Split Every Raise <span style={{ color: THEME.colors.brassGold }}>In Half</span>
        </h1>
      </div>

      {/* 2. Visual Centerpiece: Interlocking Cashflow Fortress Seal */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 110,
          width: 600,
          height: 480,
          zIndex: 5,
        }}
      >
        {/* Left Wing: Present Lifestyle Comfort (Sapphire Teal) */}
        <div
          style={{
            width: 260,
            height: 380,
            background: `linear-gradient(135deg, ${THEME.colors.wantsTealBright} 0%, ${THEME.colors.wantsTeal} 100%)`,
            borderRadius: '32px 0 0 32px',
            boxShadow: '0 24px 60px rgba(27, 107, 130, 0.3)',
            transform: `translateX(${leftWingSlide}px)`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            border: '2px solid rgba(255, 255, 255, 0.3)',
          }}
        >
          <span
            style={{
              fontFamily: THEME.typography.fontSerif,
              fontSize: 32,
              fontWeight: 700,
              color: '#FFFFFF',
            }}
          >
            Lifestyle
          </span>
        </div>

        {/* Right Wing: Compounding Wealth Engine (Gold / Emerald) */}
        <div
          style={{
            width: 260,
            height: 380,
            background: `linear-gradient(135deg, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 50%, ${THEME.colors.accentEmerald} 100%)`,
            borderRadius: '0 32px 32px 0',
            boxShadow: '0 24px 60px rgba(197, 138, 53, 0.3)',
            transform: `translateX(${rightWingSlide}px)`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            border: '2px solid rgba(255, 255, 255, 0.4)',
          }}
        >
          <span
            style={{
              fontFamily: THEME.typography.fontSerif,
              fontSize: 32,
              fontWeight: 700,
              color: '#2A1C08',
            }}
          >
            Future You
          </span>
        </div>

        {/* Central Locking Medallion */}
        <div
          style={{
            position: 'absolute',
            width: 140,
            height: 140,
            borderRadius: '50%',
            background: `radial-gradient(circle at 35% 30%, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 60%, ${THEME.colors.brassGoldDark} 100%)`,
            boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
            border: '4px solid #FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${sealPulse})`,
            zIndex: 10,
          }}
        >
          <span
            style={{
              fontFamily: THEME.typography.fontSerif,
              fontSize: 38,
              fontWeight: 700,
              color: '#2A1C08',
            }}
          >
            50/50
          </span>
        </div>
      </div>
    </div>
  );
};
