import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot4SeventeenYearTrap: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Rapid calendar/year dial roll-up from 1 to 17
  const yearCount = Math.round(
    interpolate(
      frame,
      [15, 120],
      [1, 17],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    )
  );

  // Winding chain rotation around pedestal
  const chainCoil = interpolate(
    frame,
    [15, 120],
    [0, 720],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Big stat reveal: $12,000+ TOTAL COST
  const costReveal = spring({
    frame: frame - 110,
    fps: 30,
    config: { damping: 14, stiffness: 100 },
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
      {/* 1. Primary Editorial Headline */}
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
            fontSize: 62,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.15,
            letterSpacing: '0.02em',
          }}
        >
          THE MINIMUM PAYMENT TRAP
        </h1>
      </div>

      {/* 2. Coiling Chain & Analog Year Dial Metaphor */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {/* Central Cylindrical Pedestal with Rotating Year Display */}
        <div
          style={{
            width: 380,
            height: 380,
            borderRadius: '50%',
            background: 'radial-gradient(circle, #FAF7F0 0%, #EFEAE0 70%, #E3D9C9 100%)',
            border: '12px solid #D4AF37',
            boxShadow: '0 24px 60px rgba(0,0,0,0.15)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          {/* Rotating Iron Chain Ring around border */}
          <div
            style={{
              position: 'absolute',
              inset: -20,
              borderRadius: '50%',
              border: '6px dashed #1F2937',
              transform: `rotate(${chainCoil}deg)`,
            }}
          />

          <span
            style={{
              fontFamily: THEME.typography.fontSans,
              fontSize: 104,
              fontWeight: 900,
              color: THEME.colors.textPrimary,
              lineHeight: 1.0,
            }}
          >
            {yearCount}
          </span>
          <span
            style={{
              fontFamily: THEME.typography.fontSerif,
              fontSize: 32,
              fontWeight: 700,
              color: THEME.colors.textSecondary,
              letterSpacing: '0.1em',
              marginTop: 8,
            }}
          >
            YEARS
          </span>
        </div>

        {/* 3. Stat Reveal: $12,000+ Total Cost */}
        {costReveal > 0 && (
          <div
            style={{
              position: 'absolute',
              bottom: 110,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: costReveal,
              transform: `scale(${costReveal})`,
              background: '#FFFFFF',
              padding: '18px 54px',
              borderRadius: 24,
              boxShadow: '0 20px 50px rgba(220,38,38,0.18)',
              border: '2px solid rgba(220,38,38,0.25)',
            }}
          >
            <span
              style={{
                fontFamily: THEME.typography.fontSans,
                fontSize: 54,
                fontWeight: 900,
                color: THEME.colors.accentCrimson,
                letterSpacing: '-0.02em',
              }}
            >
              $12,000+ PAID ON $5,000
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
