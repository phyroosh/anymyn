import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot5ShockAbsorbed: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 100 },
  });

  // Iron block drops from top between frame 15 and frame 45
  const ironDrop = interpolate(frame, [15, 45], [-250, 160], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Hydraulic piston smoothly compresses upon impact (frame 45 to 70), then holds firm
  const isImpacted = frame >= 45;
  const pistonCompression = interpolate(frame, [45, 68], [0, 50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Three heavy bronze certification seals stamped onto the scene in cadence with Buster's words:
  // "You don't sell stock" -> Stamp 1 at frame 70
  // "You don't take on debt" -> Stamp 2 at frame 115
  // "investments keep compounding in peace" -> Stamp 3 at frame 160
  const stamp1 = spring({ frame: frame - 70, fps: 30, config: { damping: 14, stiffness: 140 } });
  const stamp2 = spring({ frame: frame - 115, fps: 30, config: { damping: 14, stiffness: 140 } });
  const stamp3 = spring({ frame: frame - 160, fps: 30, config: { damping: 14, stiffness: 140 } });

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
      {/* 1. Pure Editorial Typography (Cardless) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          opacity: entrance,
          transform: `translateY(${(1 - entrance) * 25}px)`,
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontSize: 22,
            fontFamily: THEME.typography.fontMono,
            color: THEME.colors.accentEmerald,
            letterSpacing: '0.22em',
            fontWeight: 800,
            textTransform: 'uppercase',
          }}
        >
          KINETIC IMPACT ABSORBED
        </span>

        <h2
          style={{
            fontSize: 58,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.12,
            maxWidth: 960,
          }}
        >
          The Buffer Absorbs <span style={{ color: THEME.colors.accentEmerald }}>the Blow</span>
        </h2>
      </div>

      {/* 2. Visual Centerpiece: Compressed Hydraulic Piston & Protected Glass Obelisk */}
      <div
        style={{
          position: 'relative',
          width: 900,
          height: 600,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginTop: 30,
          opacity: entrance,
          zIndex: 5,
        }}
      >
        {/* Left Side: Hydraulic Dampener Absorbing the Shock */}
        <div
          style={{
            position: 'relative',
            width: 440,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Falling and Resting Crisis Weight */}
          <div
            style={{
              position: 'absolute',
              top: ironDrop + pistonCompression - 210,
              width: 320,
              height: 90,
              background: 'linear-gradient(180deg, #374151 0%, #111827 100%)',
              borderRadius: 14,
              border: '2px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 25,
            }}
          >
            <span style={{ fontSize: 13, fontFamily: THEME.typography.fontMono, color: '#EF4444', fontWeight: 900, letterSpacing: '0.12em' }}>
              CRISIS ARRESTED
            </span>
            <span style={{ fontSize: 24, fontFamily: THEME.typography.fontSans, color: '#FFFFFF', fontWeight: 900 }}>
              ₹45,000 SURPRISE HIT
            </span>
          </div>

          {/* Compressed Titanium Blast Head */}
          <div
            style={{
              width: 360,
              height: 38,
              background: 'linear-gradient(180deg, #6B7280 0%, #374151 100%)',
              borderRadius: 10,
              border: '2px solid rgba(255,255,255,0.4)',
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
              transform: `translateY(${pistonCompression}px)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 20,
            }}
          >
            <span style={{ fontSize: 13, fontFamily: THEME.typography.fontMono, color: '#F3F4F6', fontWeight: 800, letterSpacing: '0.14em' }}>
              HYDRAULIC ABSORBER
            </span>
          </div>

          {/* Chrome Piston Rods (Compressing) */}
          <div
            style={{
              width: 260,
              height: Math.max(20, 80 - pistonCompression),
              display: 'flex',
              justifyContent: 'space-between',
              zIndex: 15,
            }}
          >
            <div style={{ width: 24, height: '100%', background: 'linear-gradient(90deg, #9CA3AF 0%, #F9FAFB 50%, #6B7280 100%)', borderRadius: 4 }} />
            <div style={{ width: 24, height: '100%', background: 'linear-gradient(90deg, #9CA3AF 0%, #F9FAFB 50%, #6B7280 100%)', borderRadius: 4 }} />
          </div>

          {/* Lower Brass Buffer Base */}
          <div
            style={{
              width: 380,
              height: 240,
              background: 'linear-gradient(180deg, rgba(245, 215, 150, 0.95) 0%, rgba(197, 138, 53, 0.98) 60%, rgba(143, 94, 27, 1) 100%)',
              borderRadius: '16px 16px 6px 6px',
              border: '2.5px solid rgba(255, 255, 255, 0.7)',
              boxShadow: '0 25px 60px rgba(197, 138, 53, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              padding: 16,
            }}
          >
            <span style={{ fontSize: 18, fontFamily: THEME.typography.fontMono, fontWeight: 900, color: '#3B2303', letterSpacing: '0.12em' }}>
              BUFFER ABSORPTION
            </span>
            <span style={{ fontSize: 32, fontFamily: THEME.typography.fontSerif, fontWeight: 900, color: '#251501' }}>
              ₹45,000 DEFRAYED
            </span>
            <span style={{ fontSize: 14, fontFamily: THEME.typography.fontMono, fontWeight: 700, color: '#523407', marginTop: 4 }}>
              ₹45,000 STILL REMAINING
            </span>
          </div>
        </div>

        {/* Right Side: Unshaken Glass Wealth Obelisk in Emerald Halo */}
        <div
          style={{
            position: 'relative',
            width: 380,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Luminous Emerald Protective Aura */}
          <div
            style={{
              position: 'relative',
              width: 260,
              height: 440,
              background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(209,250,229,0.3) 50%, rgba(255,255,255,0.6) 100%)',
              border: '2.5px solid rgba(16, 185, 129, 0.6)',
              borderRadius: '18px 18px 6px 6px',
              boxShadow: '0 30px 70px rgba(16, 185, 129, 0.25), inset 0 0 40px rgba(16, 185, 129, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
              padding: '20px 14px',
              overflow: 'hidden',
            }}
          >
            {/* Pristine Gold Coins Continuing to Compound Unbroken */}
            <div style={{ width: '90%', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 10 }}>
              {[1, 2, 3, 4, 5].map((coinIdx) => (
                <div
                  key={coinIdx}
                  style={{
                    height: 42,
                    background: 'linear-gradient(90deg, #10B981 0%, #A7F3D0 40%, #059669 100%)',
                    borderRadius: 10,
                    border: '1.5px solid rgba(255, 255, 255, 0.8)',
                    boxShadow: '0 4px 10px rgba(16, 185, 129, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: 14, fontFamily: THEME.typography.fontMono, fontWeight: 900, color: '#064E3B' }}>
                    COMPOUNDING IN PEACE
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Stepped Pedestal */}
          <div
            style={{
              width: 320,
              height: 40,
              background: 'linear-gradient(180deg, #EDE5D7 0%, #C9BDAA 100%)',
              border: `2px solid ${THEME.colors.plinthBorder}`,
              borderRadius: '8px 8px 4px 4px',
              boxShadow: '0 15px 35px rgba(80, 68, 52, 0.18)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: -4,
            }}
          >
            <span style={{ fontSize: 13, fontFamily: THEME.typography.fontMono, color: THEME.colors.textSecondary, fontWeight: 800 }}>
              INVESTMENT PORTFOLIO · UNTOUCHED
            </span>
          </div>
        </div>

        {/* 3 Heavy Stamped Bronze Certification Medallions (Floating Over the Center) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 16,
            pointerEvents: 'none',
            zIndex: 35,
          }}
        >
          {frame >= 70 && (
            <div
              style={{
                padding: '12px 32px',
                background: 'linear-gradient(135deg, #065F46 0%, #047857 100%)',
                borderRadius: 14,
                border: '2px solid rgba(255, 255, 255, 0.8)',
                boxShadow: '0 15px 35px rgba(4, 120, 87, 0.4)',
                transform: `scale(${stamp1}) rotate(-2deg)`,
              }}
            >
              <span style={{ fontSize: 22, fontFamily: THEME.typography.fontMono, fontWeight: 900, color: '#FFFFFF', letterSpacing: '0.12em' }}>
                ✓ ZERO STOCKS SOLD
              </span>
            </div>
          )}

          {frame >= 115 && (
            <div
              style={{
                padding: '12px 32px',
                background: 'linear-gradient(135deg, #065F46 0%, #047857 100%)',
                borderRadius: 14,
                border: '2px solid rgba(255, 255, 255, 0.8)',
                boxShadow: '0 15px 35px rgba(4, 120, 87, 0.4)',
                transform: `scale(${stamp2}) rotate(2deg)`,
              }}
            >
              <span style={{ fontSize: 22, fontFamily: THEME.typography.fontMono, fontWeight: 900, color: '#FFFFFF', letterSpacing: '0.12em' }}>
                ✓ ZERO DEBT TAKEN
              </span>
            </div>
          )}

          {frame >= 160 && (
            <div
              style={{
                padding: '14px 36px',
                background: 'linear-gradient(135deg, #B27B2B 0%, #D4AF37 50%, #8F5E1B 100%)',
                borderRadius: 16,
                border: '2px solid #FFFFFF',
                boxShadow: '0 20px 45px rgba(180, 120, 40, 0.5)',
                transform: `scale(${stamp3}) rotate(0deg)`,
              }}
            >
              <span style={{ fontSize: 24, fontFamily: THEME.typography.fontMono, fontWeight: 900, color: '#2C1B03', letterSpacing: '0.14em' }}>
                ★ COMPOUNDING UNBROKEN
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 3. Bottom Minimal Subtitle Anchor */}
      <div
        style={{
          marginTop: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          opacity: entrance,
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontSize: 26,
            fontFamily: THEME.typography.fontSerif,
            fontWeight: 700,
            color: THEME.colors.textSecondary,
            textAlign: 'center',
            letterSpacing: '0.02em',
          }}
        >
          "The buffer absorbs the shock, while your wealth compounds uninterrupted."
        </span>
      </div>
    </div>
  );
};
