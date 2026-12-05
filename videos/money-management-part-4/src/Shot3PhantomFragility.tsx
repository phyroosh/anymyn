import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot3PhantomFragility: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Gauge needle drops from 3.0 months to 2.1 months between frame 40 and 120
  const needleAngle = interpolate(
    frame,
    [40, 120],
    [0, 65], // 0 deg = 3.0 Months, 65 deg = 2.1 Months
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const displayedMonths = interpolate(
    frame,
    [40, 120],
    [3.0, 2.1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  ).toFixed(1);

  // Downward compression force representing higher monthly bills
  const billPressDown = interpolate(
    frame,
    [30, 90],
    [0, 28],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isEroded = frame >= 100;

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
          {isEroded ? (
            <>
              Safety Runway <span style={{ color: THEME.colors.accentAmber }}>Erodes</span>
            </>
          ) : (
            <>
              The Emergency Buffer <span style={{ color: THEME.colors.accentEmerald }}>From Part 3</span>
            </>
          )}
        </h1>
      </div>

      {/* 2. Visual Centerpiece: The Part 3 Buffer Vault with Declining Circular Gauge */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: 100,
          transform: `translateY(${billPressDown}px)`,
          zIndex: 5,
        }}
      >
        {/* Stone Vault Body */}
        <div
          style={{
            width: 480,
            height: 440,
            background: `linear-gradient(180deg, ${THEME.colors.plinthStone} 0%, ${THEME.colors.plinthStoneDark} 100%)`,
            borderRadius: 36,
            border: `3px solid ${THEME.colors.plinthBorder}`,
            boxShadow: '0 30px 80px rgba(50, 42, 30, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            padding: 30,
          }}
        >
          {/* Luminous Circular Gauge */}
          <div
            style={{
              width: 280,
              height: 280,
              borderRadius: '50%',
              background: '#FFFFFF',
              boxShadow: 'inset 0 4px 16px rgba(0,0,0,0.12), 0 8px 24px rgba(0,0,0,0.06)',
              border: `6px solid ${isEroded ? THEME.colors.accentAmber : THEME.colors.accentEmerald}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              transition: 'border-color 0.3s',
            }}
          >
            {/* Gauge Needle */}
            <div
              style={{
                position: 'absolute',
                width: 6,
                height: 110,
                background: isEroded ? THEME.colors.accentAmber : THEME.colors.accentEmerald,
                borderRadius: 4,
                top: 35,
                transformOrigin: 'bottom center',
                transform: `rotate(${needleAngle}deg)`,
                transition: 'transform 0.05s linear',
              }}
            />

            {/* Pivot Cap */}
            <div
              style={{
                position: 'absolute',
                width: 28,
                height: 28,
                borderRadius: '50%',
                background: THEME.colors.ironDark,
                border: '3px solid #FFFFFF',
                boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
              }}
            />

            {/* Readout Display */}
            <div
              style={{
                marginTop: 140,
                fontFamily: THEME.typography.fontSerif,
                fontSize: 44,
                fontWeight: 700,
                color: isEroded ? THEME.colors.accentAmber : THEME.colors.accentEmerald,
                letterSpacing: '-0.02em',
              }}
            >
              {displayedMonths} Mo
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
