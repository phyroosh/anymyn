import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot4FiftyPercentRaiseRule: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Brass splitter valve descends between frame 20 and 55
  const valveDrop = interpolate(
    frame,
    [20, 55],
    [-300, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isLocked = frame >= 55;

  // Split streams flow out after lock (frames 60 to 140)
  const streamProgress = interpolate(
    frame,
    [60, 140],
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
            maxWidth: 960,
            letterSpacing: '-0.01em',
          }}
        >
          The <span style={{ color: THEME.colors.brassGold }}>50% Raise Rule</span>
        </h1>
      </div>

      {/* 2. Visual Centerpiece: Brass Splitter Valve Bisecting the Cashflow Stream */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: 100,
          zIndex: 5,
        }}
      >
        {/* Precision Brass Valve Body */}
        <div
          style={{
            transform: `translateY(${valveDrop}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 12,
          }}
        >
          <div
            style={{
              width: 380,
              height: 160,
              background: `linear-gradient(180deg, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 60%, ${THEME.colors.brassGoldDark} 100%)`,
              borderRadius: 28,
              border: `3px solid ${THEME.colors.brassGoldDark}`,
              boxShadow: '0 24px 60px rgba(80, 60, 20, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              padding: '0 20px',
            }}
          >
            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 48,
                fontWeight: 700,
                color: '#2A1C08',
              }}
            >
              50%
            </div>
            <div
              style={{
                width: 3,
                height: 80,
                background: 'rgba(0,0,0,0.2)',
              }}
            />
            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 48,
                fontWeight: 700,
                color: '#2A1C08',
              }}
            >
              50%
            </div>
          </div>
        </div>

        {/* Bifurcated Streams (Left: Future You / Right: Lifestyle Upgrade) */}
        <div
          style={{
            position: 'relative',
            width: 680,
            height: 380,
            marginTop: -30,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
        >
          {/* Left Channel: Future You (Gold Emerald Channel) */}
          <div
            style={{
              width: 290,
              height: 360 * streamProgress,
              background: `linear-gradient(180deg, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.accentEmerald} 100%)`,
              borderRadius: '0 0 24px 24px',
              border: `2px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 16px 40px rgba(22, 132, 95, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: isLocked ? 1 : 0,
              transition: 'opacity 0.2s',
            }}
          >
            {streamProgress > 0.5 && (
              <span
                style={{
                  fontFamily: THEME.typography.fontSerif,
                  fontSize: 34,
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                Future You
              </span>
            )}
          </div>

          {/* Right Channel: Lifestyle Upgrade (Warm Sandstone Channel) */}
          <div
            style={{
              width: 290,
              height: 360 * streamProgress,
              background: `linear-gradient(180deg, ${THEME.colors.wantsTealBright} 0%, ${THEME.colors.wantsTeal} 100%)`,
              borderRadius: '0 0 24px 24px',
              border: `2px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 16px 40px rgba(27, 107, 130, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: isLocked ? 1 : 0,
              transition: 'opacity 0.2s',
            }}
          >
            {streamProgress > 0.5 && (
              <span
                style={{
                  fontFamily: THEME.typography.fontSerif,
                  fontSize: 34,
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                Lifestyle
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
