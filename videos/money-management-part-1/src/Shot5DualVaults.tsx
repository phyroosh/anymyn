import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot5DualVaults: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrances synced to Roger audio (47.000s - 60.100s | 393 frames)
  const enterSpring = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 85 } });
  const leftSpring = spring({ frame: frame - 160, fps, config: { damping: 14, stiffness: 80 } });
  const rightSpring = spring({ frame: frame - 285, fps, config: { damping: 13, stiffness: 75 } });
  const multiplierSpring = spring({ frame: frame - 335, fps, config: { damping: 11, stiffness: 95 } });

  // Tallies timed exactly to spoken numbers
  const tallyA = Math.floor(
    interpolate(frame, [165, 250], [0, 18000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const tallyB = Math.floor(
    interpolate(frame, [288, 368], [0, 120000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Physical pillar heights (18k vs 120k proportional scale)
  const towerHeightA = interpolate(frame, [165, 250], [16, 68], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const towerHeightB = interpolate(frame, [288, 368], [16, 440], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 12 discrete monthly cartridges inside the towering vault
  const visibleCartridges = Math.floor(
    interpolate(frame, [288, 368], [0, 12], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: THEME.layout.safeArea.top - 10,
        paddingLeft: THEME.layout.safeArea.horizontal,
        paddingRight: THEME.layout.safeArea.horizontal,
        fontFamily: THEME.typography.fontSans,
      }}
    >
      {/* 1. Guilt-Free Living Pill */}
      <div
        style={{
          opacity: enterSpring,
          padding: '8px 26px',
          borderRadius: 24,
          backgroundColor: 'rgba(197, 138, 53, 0.14)',
          border: '1.5px solid rgba(197, 138, 53, 0.38)',
          color: THEME.colors.accentGoldDark,
          fontSize: 21,
          fontWeight: 800,
          letterSpacing: 2.5,
          textTransform: 'uppercase',
          marginBottom: 18,
        }}
      >
        Live On ₹40,000 Guilt-Free · 12 Months Later
      </div>

      {/* 2. Serif Hero Title */}
      <h1
        style={{
          opacity: enterSpring,
          transform: `translateY(${(1 - enterSpring) * 20}px)`,
          fontFamily: THEME.typography.fontSerif,
          fontSize: 58,
          fontWeight: 800,
          color: THEME.colors.textPrimary,
          textAlign: 'center',
          maxWidth: 940,
          lineHeight: 1.18,
          margin: '0 0 26px 0',
        }}
      >
        Exact Same Salary.
        <div style={{ color: THEME.colors.accentGold, marginTop: 6 }}>Two Completely Different Futures.</div>
      </h1>

      {/* 3. Multiplier Callout Bridge */}
      <div
        style={{
          opacity: multiplierSpring,
          transform: `scale(${interpolate(multiplierSpring, [0, 1], [0.8, 1])})`,
          backgroundColor: THEME.colors.accentGold,
          color: '#FFFFFF',
          borderRadius: 40,
          padding: '12px 36px',
          boxShadow: '0 14px 36px rgba(197, 138, 53, 0.35)',
          fontSize: 24,
          fontWeight: 900,
          letterSpacing: 2,
          marginBottom: 24,
          zIndex: 20,
        }}
      >
        6.67× MORE WEALTH IN ONE YEAR
      </div>

      {/* 4. Grounded Dual Plinth Comparison Stage */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 44,
          width: 920,
          height: 760,
          paddingBottom: 20,
        }}
      >
        {/* Left Plinth: The Old Way (₹18,000) */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: leftSpring,
            transform: `translateY(${(1 - leftSpring) * 60}px)`,
          }}
        >
          {/* Small Modest Tower */}
          <div
            style={{
              width: 190,
              height: towerHeightA,
              backgroundColor: '#E8E1D3',
              border: `2px dashed ${THEME.colors.taupeExpense}`,
              borderRadius: 14,
              marginBottom: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="34" height="34" viewBox="0 0 34 34">
              <circle cx="17" cy="17" r="14" fill="#D5CBB8" stroke="#8C7E6C" strokeWidth="2.5" />
              <text x="17" y="22" textAnchor="middle" fill="#6E6150" fontSize="16" fontWeight="900">₹</text>
            </svg>
          </div>

          {/* Stone Plinth Base */}
          <div
            style={{
              width: '100%',
              background: 'linear-gradient(180deg, #FAF7F0 0%, #EFEAE0 100%)',
              borderRadius: 24,
              border: `2px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 22px 48px rgba(80, 68, 52, 0.14)',
              padding: '32px 24px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 17, fontWeight: 800, color: THEME.colors.textSecondary, letterSpacing: 1.5 }}>
              THE OLD WAY (LEFTOVERS)
            </div>
            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 54,
                fontWeight: 900,
                color: THEME.colors.textSecondary,
                margin: '10px 0',
              }}
            >
              ₹{tallyA.toLocaleString('en-IN')}
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: THEME.colors.accentCrimson }}>
              ONLY 3.0% ANNUAL SAVINGS
            </div>
          </div>

          <div
            style={{
              width: '85%',
              height: 26,
              borderRadius: '50%',
              backgroundColor: THEME.colors.shadowContact,
              filter: 'blur(10px)',
              marginTop: 12,
            }}
          />
        </div>

        {/* Right Plinth: Pay Yourself First (₹120,000) */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: rightSpring,
            transform: `translateY(${(1 - rightSpring) * 60}px)`,
          }}
        >
          {/* Towering 12-Tier Gold Vault Pillar */}
          <div
            style={{
              width: 210,
              height: towerHeightB,
              background: 'linear-gradient(180deg, #F5D77F 0%, #DFB15B 55%, #C58A35 100%)',
              border: '3px solid #FFFFFF',
              borderRadius: 18,
              boxShadow: '0 24px 55px rgba(197, 138, 53, 0.35), inset 0 2px 12px rgba(255, 255, 255, 0.8)',
              marginBottom: 16,
              padding: '12px 14px',
              display: 'flex',
              flexDirection: 'column-reverse',
              justifyContent: 'flex-start',
              gap: 6,
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {Array.from({ length: visibleCartridges }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  width: '100%',
                  height: 26,
                  borderRadius: 6,
                  background: 'linear-gradient(90deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.18) 100%)',
                  border: '1px solid rgba(143, 94, 27, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 900,
                  color: '#5C3E0E',
                  letterSpacing: 1,
                }}
              >
                MO {(idx + 1).toString().padStart(2, '0')} · +₹10,000
              </div>
            ))}
          </div>

          {/* Illuminated Gold Monolith Base */}
          <div
            style={{
              width: '100%',
              background: 'linear-gradient(180deg, #FAF7EE 0%, #F4EBD3 100%)',
              borderRadius: 24,
              border: `3px solid ${THEME.colors.accentGold}`,
              boxShadow: '0 26px 55px rgba(197, 138, 53, 0.24)',
              padding: '32px 24px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 17, fontWeight: 800, color: THEME.colors.accentGoldDark, letterSpacing: 1.5 }}>
              PAY YOURSELF FIRST (20%)
            </div>
            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 54,
                fontWeight: 900,
                color: THEME.colors.accentGoldDark,
                margin: '12px 0',
              }}
            >
              ₹{tallyB.toLocaleString('en-IN')}
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, color: THEME.colors.accentEmerald, marginTop: 4 }}>
              +₹1,02,000 EXTRA WEALTH SECURED
            </div>
          </div>

          <div
            style={{
              width: '85%',
              height: 26,
              borderRadius: '50%',
              backgroundColor: THEME.colors.shadowContact,
              filter: 'blur(10px)',
              marginTop: 12,
            }}
          />
        </div>
      </div>
    </div>
  );
};
