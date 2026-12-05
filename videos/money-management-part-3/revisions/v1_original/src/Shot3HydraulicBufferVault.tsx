import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot3HydraulicBufferVault: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 18, stiffness: 110 },
  });

  const blastShieldRise = spring({
    frame: frame - 20,
    fps: 30,
    config: { damping: 16, stiffness: 90 },
  });

  const fluidGlow = interpolate(
    frame,
    [40, 80, 120, 160, 200],
    [0.75, 0.98, 0.75, 0.98, 0.82],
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
      }}
    >
      {/* 1. Header Typography */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          marginBottom: 30,
        }}
      >
        <div
          style={{
            padding: '8px 26px',
            backgroundColor: 'rgba(197, 138, 53, 0.12)',
            border: '1.5px solid rgba(197, 138, 53, 0.35)',
            borderRadius: 999,
          }}
        >
          <span
            style={{
              fontSize: 20,
              fontFamily: THEME.typography.fontMono,
              color: THEME.colors.accentGoldDark,
              letterSpacing: '0.14em',
              fontWeight: 800,
            }}
          >
            THE FIRST MISSION
          </span>
        </div>

        <h2
          style={{
            fontSize: 52,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.15,
            maxWidth: 920,
          }}
        >
          Not Making You Rich — Protecting You
        </h2>
      </div>

      {/* 2. Visual Centerpiece: Brushed-Brass Hydraulic Dampener & Steel Blast Shield */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          margin: '15px 0',
        }}
      >
        {/* Steel Blast Shield in Background protecting Compounding Tower */}
        <div
          style={{
            position: 'absolute',
            bottom: 30,
            width: 620,
            height: 440,
            backgroundColor: '#CBD5E1',
            border: '3px solid #94A3B8',
            borderRadius: '28px 28px 0 0',
            boxShadow: '0 15px 40px rgba(0,0,0,0.12)',
            opacity: blastShieldRise,
            transform: `translateY(${(1 - blastShieldRise) * 100}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 18,
            zIndex: 5,
          }}
        >
          <div
            style={{
              padding: '6px 20px',
              backgroundColor: '#E2E8F0',
              borderRadius: 8,
              border: '1.5px solid #94A3B8',
            }}
          >
            <span
              style={{
                fontSize: 15,
                fontFamily: THEME.typography.fontMono,
                fontWeight: 800,
                color: '#334155',
                letterSpacing: '0.08em',
              }}
            >
              PROTECTED WEALTH CITADEL
            </span>
          </div>
        </div>

        {/* Foreground Heavy Brass Hydraulic Dampener */}
        <div
          style={{
            position: 'relative',
            width: 400,
            height: 520,
            opacity: entrance,
            transform: `translateY(${(1 - entrance) * 90}px)`,
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Top Chrome Strike Plate */}
          <div
            style={{
              width: 360,
              height: 44,
              background: 'linear-gradient(90deg, #94A3B8 0%, #F8FAFC 50%, #94A3B8 100%)',
              borderRadius: '14px 14px 6px 6px',
              border: '2.5px solid #64748B',
              boxShadow: '0 8px 20px rgba(0,0,0,0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontSize: 16,
                fontFamily: THEME.typography.fontMono,
                color: '#0F172A',
                fontWeight: 900,
                letterSpacing: '0.12em',
              }}
            >
              KINETIC STRIKE PLATE
            </span>
          </div>

          {/* Dual Polished Chrome Piston Shafts */}
          <div
            style={{
              width: 240,
              height: 75,
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0 32px',
            }}
          >
            <div
              style={{
                width: 44,
                height: '100%',
                background: 'linear-gradient(90deg, #CBD5E1 0%, #FFFFFF 50%, #94A3B8 100%)',
                borderLeft: '1.5px solid #64748B',
                borderRight: '1.5px solid #64748B',
              }}
            />
            <div
              style={{
                width: 44,
                height: '100%',
                background: 'linear-gradient(90deg, #CBD5E1 0%, #FFFFFF 50%, #94A3B8 100%)',
                borderLeft: '1.5px solid #64748B',
                borderRight: '1.5px solid #64748B',
              }}
            />
          </div>

          {/* Heavy Brass Main Cylinder Body with Illuminated Fluid Reservoir */}
          <div
            style={{
              width: 400,
              height: 400,
              background: 'linear-gradient(180deg, #D4AF37 0%, #B28B1C 100%)',
              borderRadius: 24,
              border: '3.5px solid #F3D28B',
              boxShadow: '0 30px 70px rgba(178, 139, 28, 0.4)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '20px 24px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Center Tempered Glass Window */}
            <div
              style={{
                width: '100%',
                height: 270,
                backgroundColor: 'rgba(255, 255, 255, 0.28)',
                border: '2.5px solid rgba(255, 255, 255, 0.8)',
                borderRadius: 18,
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                boxShadow: 'inset 0 0 25px rgba(0,0,0,0.2)',
              }}
            >
              {/* Glowing Liquid Buffer Inside */}
              <div
                style={{
                  width: '100%',
                  height: '75%',
                  background: 'linear-gradient(180deg, #FDE68A 0%, #F59E0B 100%)',
                  opacity: fluidGlow,
                  boxShadow: '0 -6px 20px rgba(245, 158, 11, 0.6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    fontSize: 24,
                    fontFamily: THEME.typography.fontMono,
                    fontWeight: 900,
                    color: '#78350F',
                    letterSpacing: '0.08em',
                  }}
                >
                  3-MONTH LIQUID BUFFER
                </span>
              </div>
            </div>

            {/* Bottom Label Tag on Brass */}
            <div
              style={{
                marginTop: 16,
                backgroundColor: '#78350F',
                padding: '8px 24px',
                borderRadius: 10,
              }}
            >
              <span
                style={{
                  fontSize: 17,
                  fontFamily: THEME.typography.fontMono,
                  color: '#FEF3C7',
                  fontWeight: 900,
                  letterSpacing: '0.1em',
                }}
              >
                THE SHOCK ABSORBER
              </span>
            </div>
          </div>
        </div>

        {/* Heavy Monumental Stone Plinth */}
        <div
          style={{
            width: 720,
            height: 54,
            backgroundColor: THEME.colors.plinthStone,
            border: `2px solid ${THEME.colors.plinthBorder}`,
            borderRadius: '16px 16px 8px 8px',
            boxShadow: '0 24px 45px rgba(80, 68, 52, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 15,
            marginTop: -6,
          }}
        >
          <span
            style={{
              fontSize: 16,
              fontFamily: THEME.typography.fontMono,
              color: THEME.colors.textSecondary,
              letterSpacing: '0.14em',
              fontWeight: 800,
            }}
          >
            SHOCK-ISOLATED ARCHITECTURAL MOAT
          </span>
        </div>
      </div>

      {/* 3. Bottom Takeaway Banner */}
      <div
        style={{
          marginTop: 'auto',
          padding: '16px 36px',
          backgroundColor: '#FFFFFF',
          border: '1.5px solid rgba(197, 138, 53, 0.35)',
          borderRadius: 16,
          boxShadow: '0 8px 24px rgba(80, 68, 52, 0.08)',
        }}
      >
        <span
          style={{
            fontSize: 22,
            fontFamily: THEME.typography.fontSans,
            fontWeight: 800,
            color: THEME.colors.textPrimary,
          }}
        >
          Your First Savings Mission: A 3-Month Shock Absorber
        </span>
      </div>
    </div>
  );
};
