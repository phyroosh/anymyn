import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot5EightLakhPayoff: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Pedestal heights rising between frame 20 and 90
  const leftPedestalHeight = interpolate(
    frame,
    [20, 80],
    [50, 320],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const rightPedestalHeight = interpolate(
    frame,
    [20, 110],
    [50, 580],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isPeak = frame >= 100;
  const crownGlow = isPeak
    ? 0.8 + 0.2 * Math.sin((frame - 100) * 0.2)
    : 0.8;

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
      {/* 1. Single Primary Headline */}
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
            maxWidth: 960,
            letterSpacing: '-0.01em',
          }}
        >
          <span style={{ color: THEME.colors.accentGold }}>+₹8,00,000</span> Extra Wealth
        </h1>
      </div>

      {/* 2. Visual Centerpiece: Dual Monumental Stone Pedestals */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          gap: 60,
          marginTop: 80,
          height: 640,
          width: 720,
          zIndex: 5,
        }}
      >
        {/* Left Pedestal: Trapped by Lifestyle Creep (Stops at 9.6 Lakhs) */}
        <div
          style={{
            width: 280,
            height: leftPedestalHeight,
            background: `linear-gradient(180deg, ${THEME.colors.plinthStone} 0%, ${THEME.colors.plinthStoneDark} 100%)`,
            borderRadius: '24px 24px 8px 8px',
            border: `2px solid ${THEME.colors.plinthBorder}`,
            boxShadow: '0 20px 50px rgba(50, 42, 30, 0.15)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingTop: 24,
            position: 'relative',
          }}
        >
          <span
            style={{
              fontFamily: THEME.typography.fontSerif,
              fontSize: 34,
              fontWeight: 700,
              color: THEME.colors.textSecondary,
            }}
          >
            ₹9.6 Lakhs
          </span>
        </div>

        {/* Right Pedestal: The 50% Raise Rule (Surges to 17.6 Lakhs with Golden Crown) */}
        <div
          style={{
            width: 280,
            height: rightPedestalHeight,
            background: `linear-gradient(180deg, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 30%, ${THEME.colors.plinthStone} 100%)`,
            borderRadius: '24px 24px 8px 8px',
            border: `3px solid ${THEME.colors.brassGoldDark}`,
            boxShadow: `0 30px 80px rgba(197, 138, 53, ${crownGlow * 0.4})`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'center',
            paddingTop: 24,
            position: 'relative',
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
            ₹17.6 Lakhs
          </span>
        </div>
      </div>
    </div>
  );
};
