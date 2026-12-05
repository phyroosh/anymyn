import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot5ShockAbsorbed: React.FC = () => {
  const frame = useCurrentFrame();

  // Iron block drops from top between frame 10 and frame 45
  const ironDrop = interpolate(frame, [10, 45], [-180, 260], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Smooth hydraulic piston compression: starts compressing at frame 45, reaches 50% compression at frame 70, holds
  const pistonCompression = interpolate(frame, [45, 70], [0, 65], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const stamp1 = spring({ frame: frame - 100, fps: 30, config: { damping: 14, stiffness: 140 } });
  const stamp2 = spring({ frame: frame - 140, fps: 30, config: { damping: 14, stiffness: 140 } });
  const stamp3 = spring({ frame: frame - 180, fps: 30, config: { damping: 14, stiffness: 140 } });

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
            backgroundColor: 'rgba(22, 132, 95, 0.12)',
            border: '1.5px solid rgba(22, 132, 95, 0.35)',
            borderRadius: 999,
          }}
        >
          <span
            style={{
              fontSize: 20,
              fontFamily: THEME.typography.fontMono,
              color: THEME.colors.accentEmerald,
              letterSpacing: '0.14em',
              fontWeight: 800,
            }}
          >
            KINETIC IMPACT ABSORPTION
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
          The Buffer Absorbs the Blow
        </h2>
      </div>

      {/* 2. Visual Centerpiece: Compressed Hydraulic Piston & Protected Tower */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          margin: '10px 0',
        }}
      >
        {/* Falling & Resting Emergency Iron Weight */}
        <div
          style={{
            position: 'absolute',
            top: ironDrop + pistonCompression - 360,
            width: 320,
            height: 100,
            backgroundColor: THEME.colors.ironDark,
            borderRadius: 16,
            border: '2.5px solid rgba(255,255,255,0.3)',
            boxShadow: '0 24px 50px rgba(0,0,0,0.45)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 30,
          }}
        >
          <span
            style={{
              fontSize: 15,
              fontFamily: THEME.typography.fontMono,
              color: '#F87171',
              fontWeight: 800,
            }}
          >
            UNEXPECTED SHOCK
          </span>
          <span
            style={{
              fontSize: 30,
              fontFamily: THEME.typography.fontSans,
              color: '#FFFFFF',
              fontWeight: 800,
            }}
          >
            ₹45,000 EXPENSE
          </span>
        </div>

        {/* Hydraulic Dampener with Compressing Piston */}
        <div
          style={{
            position: 'relative',
            width: 400,
            height: 500,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 10,
          }}
        >
          {/* Strike Plate (Moves down with compression) */}
          <div
            style={{
              width: 360,
              height: 42,
              background: 'linear-gradient(90deg, #94A3B8 0%, #F8FAFC 50%, #94A3B8 100%)',
              borderRadius: '14px 14px 6px 6px',
              border: '2.5px solid #64748B',
              boxShadow: '0 8px 20px rgba(0,0,0,0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `translateY(${pistonCompression}px)`,
              transition: 'transform 0.05s linear',
            }}
          >
            <span
              style={{
                fontSize: 16,
                fontFamily: THEME.typography.fontMono,
                color: '#0F172A',
                fontWeight: 900,
              }}
            >
              HYDRAULIC ABSORBER PLATE
            </span>
          </div>

          {/* Compressed Piston Shafts */}
          <div
            style={{
              width: 240,
              height: Math.max(10, 75 - pistonCompression),
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0 32px',
              transform: `translateY(${pistonCompression}px)`,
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

          {/* Solid Heavy Brass Base Cylinder */}
          <div
            style={{
              width: 400,
              height: 380,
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
            {/* Fluid Chamber Showing 50% Absorbed Cushion */}
            <div
              style={{
                width: '100%',
                height: 250,
                backgroundColor: 'rgba(255, 255, 255, 0.28)',
                border: '2.5px solid rgba(255, 255, 255, 0.8)',
                borderRadius: 18,
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              {/* Remaining Fluid Cushion after absorbing 45k */}
              <div
                style={{
                  width: '100%',
                  height: frame >= 45 ? '45%' : '80%',
                  background: 'linear-gradient(180deg, #34D399 0%, #059669 100%)',
                  boxShadow: '0 -6px 20px rgba(5, 150, 105, 0.6)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'height 0.8s ease',
                }}
              >
                <span
                  style={{
                    fontSize: 20,
                    fontFamily: THEME.typography.fontMono,
                    fontWeight: 900,
                    color: '#FFFFFF',
                  }}
                >
                  ₹45,000 RUNWAY REMAINING
                </span>
              </div>
            </div>

            <div
              style={{
                marginTop: 14,
                backgroundColor: '#065F46',
                padding: '8px 20px',
                borderRadius: 10,
              }}
            >
              <span
                style={{
                  fontSize: 16,
                  fontFamily: THEME.typography.fontMono,
                  color: '#D1FAE5',
                  fontWeight: 900,
                }}
              >
                100% SHOCK DAMPENED · 0 STOCKS SOLD
              </span>
            </div>
          </div>
        </div>

        {/* Solid Stone Plinth */}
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
            marginTop: -6,
            zIndex: 15,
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
            UNSHAKEABLE CASH BUFFER FOUNDATION
          </span>
        </div>
      </div>

      {/* 3. Three Monumental Rhythmic Status Pills */}
      <div
        style={{
          marginTop: 'auto',
          width: 960,
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        {/* Pill 1: Zero Debt */}
        <div
          style={{
            width: 300,
            padding: '18px 16px',
            backgroundColor: '#ECFDF5',
            border: '2.5px solid #10B981',
            borderRadius: 16,
            boxShadow: '0 10px 25px rgba(16, 185, 129, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: stamp1,
            transform: `scale(${0.8 + stamp1 * 0.2})`,
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontFamily: THEME.typography.fontMono,
              fontWeight: 900,
              color: '#065F46',
            }}
          >
            ✓ ZERO DEBT
          </span>
        </div>

        {/* Pill 2: Zero Panic */}
        <div
          style={{
            width: 300,
            padding: '18px 16px',
            backgroundColor: '#ECFDF5',
            border: '2.5px solid #10B981',
            borderRadius: 16,
            boxShadow: '0 10px 25px rgba(16, 185, 129, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: stamp2,
            transform: `scale(${0.8 + stamp2 * 0.2})`,
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontFamily: THEME.typography.fontMono,
              fontWeight: 900,
              color: '#065F46',
            }}
          >
            ✓ ZERO PANIC
          </span>
        </div>

        {/* Pill 3: Investments Untouched */}
        <div
          style={{
            width: 300,
            padding: '18px 16px',
            backgroundColor: '#ECFDF5',
            border: '2.5px solid #10B981',
            borderRadius: 16,
            boxShadow: '0 10px 25px rgba(16, 185, 129, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: stamp3,
            transform: `scale(${0.8 + stamp3 * 0.2})`,
          }}
        >
          <span
            style={{
              fontSize: 22,
              fontFamily: THEME.typography.fontMono,
              fontWeight: 900,
              color: '#065F46',
            }}
          >
            ✓ UNTOUCHED
          </span>
        </div>
      </div>
    </div>
  );
};
