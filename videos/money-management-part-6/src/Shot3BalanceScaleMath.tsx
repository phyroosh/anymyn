import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot3BalanceScaleMath: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Scale tilt: Left rises (+10 deg), then right slams down (-18 deg)
  const tiltDeg = interpolate(
    frame,
    [0, 50, 110, 150],
    [0, 10, -18, -16],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Left pan emerald gain reveal (+$500)
  const leftGainOpacity = interpolate(frame, [15, 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Right pan heavy weight slam (-$1,200)
  const rightWeightSlam = spring({
    frame: frame - 90,
    fps: 30,
    config: { damping: 12, stiffness: 180 },
  });

  // Center Net Loss reveal (-$700 / YEAR)
  const netLossReveal = spring({
    frame: frame - 220,
    fps: 30,
    config: { damping: 15, stiffness: 110 },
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
      {/* 1. Primary Mathematical Balance Scale */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          opacity: entrance,
          transform: `translateY(${(1 - entrance) * 30}px)`,
        }}
      >
        {/* Central Machined Brass Pillar */}
        <div
          style={{
            position: 'absolute',
            bottom: 240,
            width: 32,
            height: 480,
            background: 'linear-gradient(180deg, #FBE9B8 0%, #D4AF37 40%, #8F5E1B 100%)',
            borderRadius: 16,
            boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          {/* Base Plinth */}
          <div
            style={{
              position: 'absolute',
              bottom: -20,
              width: 240,
              height: 36,
              background: '#D4AF37',
              borderRadius: 18,
              boxShadow: '0 12px 28px rgba(0,0,0,0.2)',
            }}
          />
        </div>

        {/* Tilting Balance Beam */}
        <div
          style={{
            position: 'absolute',
            top: '32%',
            width: 760,
            height: 18,
            background: 'linear-gradient(90deg, #8F5E1B 0%, #FBE9B8 50%, #8F5E1B 100%)',
            borderRadius: 9,
            transform: `rotate(${tiltDeg}deg)`,
            transformOrigin: 'center center',
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Left Pan: Stock Market Return (+ $500) */}
          <div
            style={{
              position: 'relative',
              width: 260,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `rotate(${-tiltDeg}deg)`,
              transformOrigin: 'top center',
            }}
          >
            {/* Suspension Cords */}
            <div style={{ width: 2, height: 120, background: '#997A15' }} />
            {/* Pan Plate */}
            <div
              style={{
                width: 260,
                height: 24,
                background: 'linear-gradient(180deg, #D4AF37 0%, #8F5E1B 100%)',
                borderRadius: '0 0 130px 130px',
                boxShadow: '0 10px 24px rgba(0,0,0,0.2)',
              }}
            />
            {/* Emerald Notes Stack with +$500 badge */}
            <div
              style={{
                position: 'absolute',
                top: 40,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                opacity: leftGainOpacity,
              }}
            >
              <div
                style={{
                  background: '#059669',
                  color: '#FFFFFF',
                  padding: '10px 28px',
                  borderRadius: 20,
                  fontSize: 38,
                  fontWeight: 800,
                  fontFamily: THEME.typography.fontSans,
                  boxShadow: '0 8px 20px rgba(5,150,105,0.4)',
                }}
              >
                +$500 / YR
              </div>
            </div>
          </div>

          {/* Right Pan: Credit Card Interest (- $1,200) */}
          <div
            style={{
              position: 'relative',
              width: 260,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transform: `rotate(${-tiltDeg}deg)`,
              transformOrigin: 'top center',
            }}
          >
            {/* Suspension Cords */}
            <div style={{ width: 2, height: 120, background: '#997A15' }} />
            {/* Pan Plate */}
            <div
              style={{
                width: 260,
                height: 24,
                background: 'linear-gradient(180deg, #D4AF37 0%, #8F5E1B 100%)',
                borderRadius: '0 0 130px 130px',
                boxShadow: '0 10px 24px rgba(0,0,0,0.2)',
              }}
            />
            {/* Heavy Cast-Iron Weight with -$1,200 badge */}
            <div
              style={{
                position: 'absolute',
                top: 30,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                opacity: rightWeightSlam,
                transform: `scale(${rightWeightSlam})`,
              }}
            >
              <div
                style={{
                  background: '#DC2626',
                  color: '#FFFFFF',
                  padding: '10px 28px',
                  borderRadius: 20,
                  fontSize: 38,
                  fontWeight: 800,
                  fontFamily: THEME.typography.fontSans,
                  boxShadow: '0 8px 24px rgba(220,38,38,0.4)',
                }}
              >
                -$1,200 / YR
              </div>
            </div>
          </div>
        </div>

        {/* 2. Bottom Dynamic Net Loss Indicator (-$700 / YEAR) */}
        {netLossReveal > 0 && (
          <div
            style={{
              position: 'absolute',
              bottom: 110,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: netLossReveal,
              transform: `scale(${netLossReveal})`,
              background: '#FFFFFF',
              padding: '20px 60px',
              borderRadius: 28,
              boxShadow: '0 24px 60px rgba(0,0,0,0.12)',
              border: '2px solid rgba(220,38,38,0.3)',
            }}
          >
            <span
              style={{
                fontFamily: THEME.typography.fontSans,
                fontSize: 60,
                fontWeight: 900,
                color: THEME.colors.textPrimary,
                letterSpacing: '-0.02em',
              }}
            >
              NET LOSS: <span style={{ color: THEME.colors.accentCrimson }}>-$700 / YR</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
