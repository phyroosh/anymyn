import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot5HundredThousandPayoff: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Pedestals rise on the grid (frames 15 to 90)
  const rise = spring({
    frame: frame - 15,
    fps: 30,
    config: { damping: 18, stiffness: 90 },
  });

  // Left Bank Cash pedestal rises to 280px; Right Index Fund pedestal surges to 520px
  const bankHeight = interpolate(rise, [0, 1], [0, 240]);
  const indexHeight = interpolate(rise, [0, 1], [0, 480]);

  // Numerical roll-up and golden crown illumination (frames 85 to 140)
  const crownGlow = spring({
    frame: frame - 85,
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
          THE 10-YEAR COMPOUND PAYOFF
        </h1>
      </div>

      {/* 2. Dual Monumental Wealth Pedestals */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          position: 'relative',
          paddingBottom: 80,
        }}
      >
        {/* Contact Shadow for Both Pedestals */}
        <div
          style={{
            position: 'absolute',
            bottom: 70,
            width: 740,
            height: 80,
            borderRadius: '50%',
            background: `radial-gradient(ellipse at center, ${THEME.colors.shadowContact} 0%, rgba(80, 68, 52, 0) 70%)`,
            opacity: 0.85,
          }}
        />

        {/* Dual Pedestal Container */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: 70,
            zIndex: 5,
          }}
        >
          {/* LEFT: Bank Savings Account Pedestal (Melted Ice/Stone, Stalls at $61.5K) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Top Ice Crown */}
            <div
              style={{
                width: 220,
                height: 48,
                borderRadius: '16px 16px 4px 4px',
                background: `linear-gradient(180deg, ${THEME.colors.iceBlueLight} 0%, ${THEME.colors.iceBlue} 100%)`,
                border: '2px solid rgba(255, 255, 255, 0.8)',
                boxShadow: '0 8px 20px rgba(70, 143, 175, 0.25)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontFamily: THEME.typography.fontSerif,
                fontSize: 22,
                fontWeight: 700,
                color: THEME.colors.textSecondary,
                whiteSpace: 'nowrap',
              }}
            >
              $61,500
            </div>

            {/* Pedestal Shaft */}
            <div
              style={{
                width: 200,
                height: bankHeight,
                background: `linear-gradient(180deg, ${THEME.colors.plinthStone} 0%, ${THEME.colors.plinthStoneDark} 100%)`,
                border: `1px solid ${THEME.colors.plinthBorder}`,
                boxShadow: 'inset 0 2px 4px rgba(255, 255, 255, 0.5), 0 12px 28px rgba(80, 68, 52, 0.2)',
                borderRadius: '4px 4px 0 0',
              }}
            />
          </div>

          {/* RIGHT: Index Fund Compound Engine Pedestal (Surges to $103,200 with Golden Radiance) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {/* Glowing Golden Crown at Summit */}
            <div
              style={{
                transform: `scale(${crownGlow}) translateY(${(1 - crownGlow) * 15}px)`,
                opacity: crownGlow,
                marginBottom: 12,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 60,
                  fontFamily: THEME.typography.fontSerif,
                  fontWeight: 800,
                  color: THEME.colors.brassGoldDark,
                  letterSpacing: '0.03em',
                  background: `linear-gradient(135deg, #FFF6D8 0%, ${THEME.colors.brassGoldLight} 50%, ${THEME.colors.brassGold} 100%)`,
                  padding: '12px 32px',
                  borderRadius: 20,
                  border: '2px solid #FFFFFF',
                  boxShadow: '0 16px 40px rgba(197, 138, 53, 0.4), 0 0 50px rgba(243, 210, 139, 0.5)',
                  whiteSpace: 'nowrap',
                }}
              >
                $103,200
              </div>
            </div>

            {/* Golden Pedestal Shaft */}
            <div
              style={{
                width: 240,
                height: indexHeight,
                background: `linear-gradient(180deg, #FAF7F0 0%, ${THEME.colors.brassGoldLight} 25%, ${THEME.colors.brassGold} 75%, ${THEME.colors.brassGoldDark} 100%)`,
                border: `2px solid ${THEME.colors.brassGoldLight}`,
                boxShadow: 'inset 0 2px 6px rgba(255, 255, 255, 0.8), 0 20px 50px rgba(197, 138, 53, 0.35)',
                borderRadius: '8px 8px 0 0',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Internal Radiant Light Sheen */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%)',
                  transform: `translateX(${((frame * 4) % 600) - 300}px)`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
