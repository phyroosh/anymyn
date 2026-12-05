import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot1GoldenTrap: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Falling brass raise medallion drops from 3D space between frame 25 and 60
  // Drops from -160px to 0px while scaling from 1.6 to 1.0 to stay completely below the headline
  const coinDropY = interpolate(
    frame,
    [25, 60],
    [-160, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const coinScale = interpolate(
    frame,
    [25, 60],
    [1.5, 1.0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const coinOpacity = interpolate(
    frame,
    [25, 42],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isLanded = frame >= 60;
  const impactAge = frame - 60;

  // Kinetic impact recoil upon landing
  const impactRecoil = isLanded
    ? Math.sin(impactAge * 1.6) * Math.max(0, 16 - impactAge * 0.6)
    : 0;

  // Ratchet teeth ring emerges and clicks upward after landing (frames 65-120)
  const ratchetRotate = interpolate(
    frame,
    [65, 90, 115],
    [0, 18, 36],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const ratchetElevate = interpolate(
    frame,
    [65, 115],
    [0, 24],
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
      {/* 1. Single Primary Editorial Headline (Strict Text Budget: <=1 Headline, Zero Micro-Labels) */}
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
          {isLanded ? (
            <>
              The <span style={{ color: THEME.colors.accentCrimson }}>Raise Trap</span>
            </>
          ) : (
            <>
              You Got The <span style={{ color: THEME.colors.brassGold }}>Promotion</span>
            </>
          )}
        </h1>
      </div>

      {/* 2. Visual Centerpiece: Monumental Stone Pedestal + Falling Brass +₹20,000 Medallion */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translateY(${impactRecoil}px)`,
          marginTop: 100,
          zIndex: 5,
        }}
      >
        {/* Falling Heavy Brass Medallion */}
        <div
          style={{
            transform: `translateY(${coinDropY}px) scale(${coinScale})`,
            opacity: coinOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 12,
          }}
        >
          <div
            style={{
              width: 320,
              height: 320,
              borderRadius: '50%',
              background: `radial-gradient(circle at 35% 30%, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 55%, ${THEME.colors.brassGoldDark} 100%)`,
              boxShadow: isLanded
                ? '0 24px 60px rgba(80, 60, 20, 0.35), inset 0 2px 6px rgba(255,255,255,0.8), inset 0 -4px 12px rgba(0,0,0,0.4)'
                : '0 40px 90px rgba(80, 60, 20, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              border: `6px solid ${THEME.colors.brassGoldDark}`,
              position: 'relative',
            }}
          >
            {/* Medallion Relief Ring */}
            <div
              style={{
                position: 'absolute',
                inset: 16,
                borderRadius: '50%',
                border: '2px dashed rgba(255, 255, 255, 0.45)',
              }}
            />
            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 68,
                fontWeight: 700,
                color: '#2A1C08',
                letterSpacing: '-0.02em',
                textShadow: '0 1px 2px rgba(255,255,255,0.7)',
              }}
            >
              +₹20,000
            </div>
          </div>
        </div>

        {/* Tactile Plinth Base with Ratchet Ring */}
        <div
          style={{
            marginTop: -40,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          {/* Mechanical Ratchet Teeth Gear */}
          <svg
            width="520"
            height="180"
            viewBox="0 0 520 180"
            style={{
              transform: `rotate(${ratchetRotate}deg) translateY(${-ratchetElevate}px)`,
              opacity: isLanded ? 1 : 0.4,
              transition: 'opacity 0.2s',
            }}
          >
            <defs>
              <linearGradient id="ratchetGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8A7A68" />
                <stop offset="50%" stopColor="#5E5346" />
                <stop offset="100%" stopColor="#3D362E" />
              </linearGradient>
            </defs>
            {/* Elliptical Ratchet Ring with Angular Teeth */}
            <ellipse
              cx="260"
              cy="90"
              rx="230"
              ry="65"
              fill="none"
              stroke="url(#ratchetGrad)"
              strokeWidth="16"
              strokeDasharray="18, 14"
            />
          </svg>

          {/* Carved Stone Pedestal */}
          <div
            style={{
              marginTop: -90,
              width: 580,
              height: 220,
              background: `linear-gradient(180deg, ${THEME.colors.plinthStone} 0%, ${THEME.colors.plinthStoneDark} 100%)`,
              borderRadius: '24px 24px 8px 8px',
              border: `2px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 30px 70px rgba(50, 42, 30, 0.22)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Architectural Bevel Highlight */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                background: 'rgba(255, 255, 255, 0.7)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
