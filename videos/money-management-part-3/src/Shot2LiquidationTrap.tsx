import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot2LiquidationTrap: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 100 },
  });

  // Iron crisis weight drops onto fulcrum between frame 20 and 50
  const weightDrop = interpolate(frame, [20, 50], [-250, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Beam tilt angle in degrees:
  // Starts level (0 deg).
  // At frame 70-130 (narration: "sell your investments at the absolute worst time"), tilts left by -12 deg.
  // At frame 170-240 (narration: "forces you to borrow at thirty-six percent interest"), swings right to +14 deg.
  const beamAngle = interpolate(
    frame,
    [0, 65, 115, 160, 220, 321],
    [0, 0, -12, -10, 14, 12],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Coins tumbling off the left pan starting at frame 110
  const coinsTumble = interpolate(frame, [110, 150], [0, 90], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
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
      {/* 1. Single Primary Editorial Headline (Strict 1-Headline Budget, Zero Micro-Labels) */}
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
        <h2
          style={{
            fontSize: 64,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.15,
            maxWidth: 960,
          }}
        >
          {frame < 160 ? (
            <>
              Forced to Sell at the <span style={{ color: THEME.colors.accentCrimson }}>Bottom</span>
            </>
          ) : (
            <>
              Or Bleeding to <span style={{ color: THEME.colors.accentCrimson }}>36% APR Debt</span>
            </>
          )}
        </h2>
      </div>

      {/* 2. Visual Centerpiece: Mechanical Brass Balance Scale (Dominant Hero Visual, Cardless 3D Prop) */}
      <div
        style={{
          position: 'relative',
          width: 960,
          height: 640,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 60,
          opacity: entrance,
          zIndex: 5,
        }}
      >
        {/* Central Fulcrum Stand & Carved Stone Base */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 10,
          }}
        >
          {/* Central Brass Fulcrum Needle & Pivot Ring */}
          <div
            style={{
              width: 28,
              height: 400,
              background: 'linear-gradient(90deg, #997A15 0%, #F5D796 50%, #7A5F0B 100%)',
              borderRadius: '14px 14px 4px 4px',
              boxShadow: '0 10px 30px rgba(80, 68, 52, 0.25)',
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            {/* Top Fulcrum Ball Pivot */}
            <div
              style={{
                position: 'absolute',
                top: -16,
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: 'radial-gradient(circle at 35% 35%, #FFF0C2 0%, #D4AF37 55%, #7A5F0B 100%)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              }}
            />
          </div>

          {/* Stepped Neoclassical Stone Pedestal (Zero text, pure architecture) */}
          <div
            style={{
              width: 320,
              height: 20,
              background: 'linear-gradient(180deg, #F5F1E9 0%, #DDD2C0 100%)',
              border: `1.5px solid ${THEME.colors.plinthBorder}`,
              borderRadius: '6px 6px 0 0',
            }}
          />
          <div
            style={{
              width: 440,
              height: 44,
              background: 'linear-gradient(180deg, #EDE5D7 0%, #C9BDAA 100%)',
              border: `2px solid ${THEME.colors.plinthBorder}`,
              borderRadius: '10px 10px 4px 4px',
              boxShadow: '0 20px 40px rgba(80, 68, 52, 0.18)',
            }}
          />
        </div>

        {/* Central Crisis Weight (Tactile Forged Iron Monolith with ₹45,000 Value) */}
        {frame >= 20 && (
          <div
            style={{
              position: 'absolute',
              top: 90 + weightDrop,
              zIndex: 35,
              width: 170,
              height: 76,
              background: 'linear-gradient(180deg, #374151 0%, #111827 100%)',
              borderRadius: 14,
              border: '2px solid rgba(255, 255, 255, 0.35)',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontSize: 26,
                fontFamily: THEME.typography.fontSans,
                color: '#FFFFFF',
                fontWeight: 900,
                letterSpacing: '-0.02em',
              }}
            >
              ₹45,000
            </span>
          </div>
        )}

        {/* Pivoting Brass Crossbeam with Chains & Pans */}
        <div
          style={{
            position: 'absolute',
            top: 220,
            width: 880,
            height: 14,
            transformOrigin: 'center center',
            transform: `rotate(${beamAngle}deg)`,
            transition: 'transform 0.1s ease-out',
            zIndex: 15,
          }}
        >
          {/* Main Brass Crossbeam */}
          <div
            style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(180deg, #F5D796 0%, #D4AF37 50%, #7A5F0B 100%)',
              borderRadius: 7,
              boxShadow: '0 6px 16px rgba(0, 0, 0, 0.22)',
            }}
          />

          {/* LEFT SUSPENSION: Forced Stock Liquidation */}
          <div
            style={{
              position: 'absolute',
              left: -10,
              top: 14,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transformOrigin: 'top center',
              transform: `rotate(${-beamAngle}deg)`, // Counter-rotate so pan stays level
            }}
          >
            {/* SVG Brass Suspension Chains */}
            <svg width="220" height="150" viewBox="0 0 220 150">
              <line x1="110" y1="0" x2="30" y2="140" stroke="#B27B2B" strokeWidth="2.5" strokeDasharray="5 3" />
              <line x1="110" y1="0" x2="190" y2="140" stroke="#B27B2B" strokeWidth="2.5" strokeDasharray="5 3" />
            </svg>

            {/* Left Brass Pan (Clean, zero text stamped on metal) */}
            <div
              style={{
                width: 280,
                height: 52,
                background: 'linear-gradient(180deg, #F3D28B 0%, #B27B2B 70%, #6E4909 100%)',
                borderRadius: '0 0 140px 140px',
                border: '2px solid rgba(255, 255, 255, 0.6)',
                boxShadow: '0 16px 35px rgba(80, 68, 52, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {/* Tumbling Luminous Gold Spheres (Physical motion communicates liquidation) */}
              <div
                style={{
                  position: 'absolute',
                  top: -48,
                  display: 'flex',
                  gap: 8,
                }}
              >
                {[1, 2, 3].map((c) => (
                  <div
                    key={c}
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 35% 35%, #FFF0C2 0%, #D4AF37 60%, #8F5E1B 100%)',
                      border: '1.5px solid #FFFFFF',
                      boxShadow: '0 6px 14px rgba(0,0,0,0.3)',
                      transform: c === 3 && frame >= 110
                        ? `translate(${coinsTumble * 1.6}px, ${coinsTumble * 2.4}px) rotate(${coinsTumble * 4}deg)`
                        : 'none',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SUSPENSION: 36% Credit Card Debt Trap */}
          <div
            style={{
              position: 'absolute',
              right: -10,
              top: 14,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              transformOrigin: 'top center',
              transform: `rotate(${-beamAngle}deg)`, // Counter-rotate so pan stays level
            }}
          >
            {/* SVG Brass Suspension Chains */}
            <svg width="220" height="150" viewBox="0 0 220 150">
              <line x1="110" y1="0" x2="30" y2="140" stroke="#B27B2B" strokeWidth="2.5" strokeDasharray="5 3" />
              <line x1="110" y1="0" x2="190" y2="140" stroke="#B27B2B" strokeWidth="2.5" strokeDasharray="5 3" />
            </svg>

            {/* Right Brass Pan (Clean, zero text stamped on metal) */}
            <div
              style={{
                width: 280,
                height: 52,
                background: 'linear-gradient(180deg, #F3D28B 0%, #B27B2B 70%, #6E4909 100%)',
                borderRadius: '0 0 140px 140px',
                border: '2px solid rgba(255, 255, 255, 0.6)',
                boxShadow: '0 16px 35px rgba(80, 68, 52, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {/* Crimson Credit Card Resting on Pan (Minimal, iconic prop) */}
              <div
                style={{
                  position: 'absolute',
                  top: -55,
                  width: 140,
                  height: 80,
                  background: 'linear-gradient(135deg, #9E2A2B 0%, #541113 100%)',
                  borderRadius: 10,
                  border: '1.5px solid rgba(255, 255, 255, 0.45)',
                  boxShadow: '0 10px 24px rgba(158, 42, 43, 0.45)',
                  padding: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ width: 20, height: 16, backgroundColor: '#D4AF37', borderRadius: 4 }} />
                  <span style={{ fontSize: 13, fontFamily: THEME.typography.fontMono, color: '#FFFFFF', fontWeight: 900 }}>
                    36% APR
                  </span>
                </div>
                <div style={{ height: 4, width: '40%', backgroundColor: 'rgba(255, 255, 255, 0.25)', borderRadius: 2 }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
