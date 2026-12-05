import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot3StockPickingCasino: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Roulette wheel spins fast then wobbles (frames 0 to 140)
  const wheelSpin = interpolate(
    frame,
    [0, 60, 140],
    [0, 720, 1080],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const wheelWobble = frame > 80
    ? Math.sin((frame - 80) * 0.45) * Math.max(0, 12 - (frame - 80) * 0.1)
    : 0;

  // 9 of 10 coins tumble off after frame 90
  const coinTumble = interpolate(
    frame,
    [90, 160],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Numerical reveal: 90% UNDERPERFORM (appears frame 110)
  const numberEntrance = spring({
    frame: frame - 110,
    fps: 30,
    config: { damping: 15, stiffness: 100 },
  });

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
            letterSpacing: '0.02em',
            maxWidth: 920,
          }}
        >
          STOCK PICKING IS A CASINO
        </h1>
      </div>

      {/* 2. Candlestick Roulette Wheel & Falling Coins */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          marginTop: 20,
        }}
      >
        {/* Contact Shadow on Studio Grid */}
        <div
          style={{
            position: 'absolute',
            bottom: 180,
            width: 520,
            height: 90,
            borderRadius: '50%',
            background: `radial-gradient(ellipse at center, ${THEME.colors.shadowContact} 0%, rgba(80, 68, 52, 0) 70%)`,
            opacity: 0.8,
          }}
        />

        {/* The Volatile Stock Wheel Assembly */}
        <div
          style={{
            position: 'relative',
            width: 440,
            height: 440,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            transform: `perspective(900px) rotateX(25deg) rotate(${wheelWobble}deg)`,
          }}
        >
          {/* Outer Brass Wheel Rim */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: `conic-gradient(from ${wheelSpin}deg, #2D3748 0deg, #9E2A2B 45deg, #1A202C 90deg, #D97706 135deg, #2D3748 180deg, #9E2A2B 225deg, #1A202C 270deg, #D97706 315deg, #2D3748 360deg)`,
              boxShadow: '0 24px 50px rgba(0, 0, 0, 0.4), inset 0 2px 8px rgba(255, 255, 255, 0.4)',
              border: `8px solid ${THEME.colors.brassGold}`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Center Hub */}
            <div
              style={{
                width: 140,
                height: 140,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 65%, ${THEME.colors.brassGoldDark} 100%)`,
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.7)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: '#1A202C',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.8)',
                }}
              />
            </div>
          </div>

          {/* 10 Coins along the Perimeter: 9 Tumble Off, 1 Remains */}
          {[...Array(10)].map((_, i) => {
            const angle = (i * 36) * (Math.PI / 180);
            const radius = 175;
            const cx = Math.cos(angle) * radius;
            const cy = Math.sin(angle) * radius;
            const isSurvivor = i === 0;

            const dropDistance = isSurvivor ? 0 : coinTumble * 320;
            const coinOpacity = isSurvivor ? 1.0 : Math.max(0, 1.0 - coinTumble * 1.4);
            const coinRotation = isSurvivor ? 0 : coinTumble * 180;

            return (
              <div
                key={`coin-${i}`}
                style={{
                  position: 'absolute',
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  background: isSurvivor
                    ? `linear-gradient(135deg, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 100%)`
                    : 'linear-gradient(135deg, #E2E8F0 0%, #A0AEC0 100%)',
                  boxShadow: '0 6px 12px rgba(0, 0, 0, 0.35)',
                  border: isSurvivor ? `2px solid ${THEME.colors.brassGoldLight}` : '1.5px solid #CBD5E0',
                  transform: `translate(${cx}px, ${cy + dropDistance}px) rotate(${coinRotation}deg)`,
                  opacity: coinOpacity,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <div style={{ width: 10, height: 10, borderRadius: '50%', border: '1px solid rgba(0,0,0,0.2)' }} />
              </div>
            );
          })}
        </div>

        {/* 3. Single Important Numerical Reveal (Strict Text Budget: <=1 Number) */}
        {frame >= 110 && (
          <div
            style={{
              marginTop: 48,
              opacity: numberEntrance,
              transform: `scale(${numberEntrance}) translateY(${(1 - numberEntrance) * 20}px)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                fontSize: 54,
                fontFamily: THEME.typography.fontSerif,
                fontWeight: 700,
                color: THEME.colors.accentAmber,
                letterSpacing: '0.04em',
                background: THEME.colors.accentAmberLight,
                padding: '10px 28px',
                borderRadius: 14,
                border: '1.5px solid rgba(217, 119, 6, 0.25)',
                boxShadow: '0 8px 24px rgba(217, 119, 6, 0.15)',
              }}
            >
              90% UNDERPERFORM
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
