import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot4ConcreteSixtyK: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Synced to Buster audio (30.667s - 43.667s | 390 frames)
  const enterSpring = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 90 } });

  // "thirty thousand covers your rent and food" -> 32.88s = local frame 66
  const needsActive = spring({ frame: frame - 64, fps, config: { damping: 13, stiffness: 95 } });
  const needsAmount = Math.round(
    interpolate(frame, [64, 105], [0, 30000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );

  // "Eighteen thousand fills your wants bucket..." -> 35.30s = local frame 139
  const wantsActive = spring({ frame: frame - 137, fps, config: { damping: 13, stiffness: 95 } });
  const wantsAmount = Math.round(
    interpolate(frame, [137, 178], [0, 18000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  // "completely guilt-free, without logging a single coffee" -> 38.20s = local frame 226
  const coffeeSpring = spring({ frame: frame - 224, fps, config: { damping: 11, stiffness: 105 } });

  // "And twelve thousand locks away for your future" -> 41.42s = local frame 323
  const futureActive = spring({ frame: frame - 318, fps, config: { damping: 13, stiffness: 95 } });
  const futureAmount = Math.round(
    interpolate(frame, [318, 354], [0, 12000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  );
  const lockClamp = spring({ frame: frame - 344, fps, config: { damping: 12, stiffness: 110 } });

  const formatINR = (val: number) => `₹${val.toLocaleString('en-US')}`;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: THEME.layout.safeArea.top + 35,
        paddingLeft: THEME.layout.safeArea.horizontal,
        paddingRight: THEME.layout.safeArea.horizontal,
        fontFamily: THEME.typography.fontSans,
      }}
    >
      {/* 1. Paycheck Context Pill */}
      <div
        style={{
          opacity: enterSpring,
          padding: '10px 30px',
          borderRadius: 30,
          backgroundColor: 'rgba(197, 138, 53, 0.14)',
          border: `2px solid ${THEME.colors.accentGold}`,
          color: THEME.colors.accentGoldDark,
          fontSize: 22,
          fontWeight: 900,
          letterSpacing: 2.5,
          textTransform: 'uppercase',
          marginBottom: 18,
        }}
      >
        Example · ₹60,000 Monthly Paycheck
      </div>

      {/* 2. Serif Headline */}
      <h1
        style={{
          opacity: enterSpring,
          transform: `translateY(${(1 - enterSpring) * 18}px)`,
          fontFamily: THEME.typography.fontSerif,
          fontSize: 58,
          fontWeight: 800,
          color: THEME.colors.textPrimary,
          textAlign: 'center',
          maxWidth: 920,
          lineHeight: 1.16,
          margin: '0 0 38px 0',
        }}
      >
        Every Rupee Gets One Clear Home
      </h1>

      {/* 3. Three Horizontal-Barred Bucket Plinths (Clean vertical stack for maximum mobile readability) */}
      <div style={{ width: 900, display: 'flex', flexDirection: 'column', gap: 34 }}>
        {/* BUCKET 1: NEEDS (50% = ₹30,000) */}
        <div
          style={{
            opacity: enterSpring,
            transform: `scale(${0.98 + needsActive * 0.03})`,
            background: 'linear-gradient(180deg, #FAF7F0 0%, #EFEAE0 100%)',
            borderRadius: 26,
            border: `3px solid ${needsActive > 0.2 ? THEME.colors.needsSlate : THEME.colors.plinthBorder}`,
            boxShadow: '0 18px 40px rgba(80, 68, 52, 0.13)',
            padding: '28px 36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div
              style={{
                width: 78,
                height: 78,
                borderRadius: 20,
                backgroundColor: THEME.colors.needsBg,
                border: `2px solid ${THEME.colors.needsSlate}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <path d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H4C3.45 21 3 20.55 3 20V10.5Z" stroke="#3D362E" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M9 21V13H15V21" stroke="#3D362E" strokeWidth="2.2" />
              </svg>
            </div>
            <div>
              <div style={{ fontSize: 19, fontWeight: 900, letterSpacing: 2.5, color: THEME.colors.textSecondary }}>
                BUCKET 1 · 50% NEEDS
              </div>
              <div style={{ fontSize: 30, fontWeight: 900, color: THEME.colors.textPrimary, marginTop: 4 }}>
                Rent, Food & Essential Bills
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: THEME.typography.fontSerif,
              fontSize: 54,
              fontWeight: 900,
              color: THEME.colors.needsSlate,
            }}
          >
            {formatINR(needsAmount)}
          </div>
        </div>

        {/* BUCKET 2: WANTS (30% = ₹18,000) — Spotlight Guilt-Free & Coffee Icon */}
        <div
          style={{
            opacity: enterSpring,
            transform: `scale(${0.98 + wantsActive * 0.03})`,
            background: 'linear-gradient(180deg, #FFFFFF 0%, #E4F3F7 100%)',
            borderRadius: 28,
            border: `3.5px solid ${wantsActive > 0.2 ? THEME.colors.wantsTeal : THEME.colors.plinthBorder}`,
            boxShadow:
              wantsActive > 0.2
                ? '0 22px 52px rgba(27, 107, 130, 0.22)'
                : '0 16px 34px rgba(80, 68, 52, 0.12)',
            padding: '30px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 20,
                  backgroundColor: '#FFFFFF',
                  border: `2px solid ${THEME.colors.wantsTeal}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Porcelain Coffee Cup SVG */}
                <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
                  <path d="M4 9H16V15C16 17.76 13.76 20 11 20H9C6.24 20 4 17.76 4 15V9Z" stroke="#1B6B82" strokeWidth="2.2" />
                  <path d="M16 10.5H18.2C19.4 10.5 20.4 11.4 20.4 12.6C20.4 13.8 19.4 14.8 18.2 14.8H16" stroke="#1B6B82" strokeWidth="2.2" />
                  <path d="M7.5 4.5C7.5 5.5 8.5 6 8.5 7" stroke="#1B6B82" strokeWidth="2" strokeLinecap="round" />
                  <path d="M11.5 4.5C11.5 5.5 12.5 6 12.5 7" stroke="#1B6B82" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 19, fontWeight: 900, letterSpacing: 2.5, color: THEME.colors.wantsTeal }}>
                  BUCKET 2 · 30% WANTS
                </div>
                <div style={{ fontSize: 30, fontWeight: 900, color: THEME.colors.textPrimary, marginTop: 4 }}>
                  Guilt-Free Lifestyle Spending
                </div>
              </div>
            </div>

            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 54,
                fontWeight: 900,
                color: THEME.colors.wantsTeal,
              }}
            >
              {formatINR(wantsAmount)}
            </div>
          </div>

          {/* Guilt-Free Zero Logging Stamp */}
          <div
            style={{
              opacity: coffeeSpring,
              transform: `translateY(${(1 - coffeeSpring) * 12}px)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px 24px',
              borderRadius: 16,
              backgroundColor: 'rgba(255, 255, 255, 0.88)',
              border: `2px solid rgba(27, 107, 130, 0.35)`,
            }}
          >
            <span style={{ fontSize: 22, fontWeight: 900, color: THEME.colors.wantsTeal, letterSpacing: 1.5 }}>
              ✓ SPEND EVERY RUPEE GUILT-FREE
            </span>
            <span style={{ fontSize: 20, fontWeight: 800, color: THEME.colors.textSecondary }}>
              ZERO COFFEE LOGGING
            </span>
          </div>
        </div>

        {/* BUCKET 3: FUTURE YOU (20% = ₹12,000) — Gold Vault Locked */}
        <div
          style={{
            opacity: enterSpring,
            transform: `scale(${0.98 + futureActive * 0.03})`,
            background: 'linear-gradient(180deg, #FAF7EE 0%, #F4EBD3 100%)',
            borderRadius: 28,
            border: `3.5px solid ${futureActive > 0.2 ? THEME.colors.accentGold : THEME.colors.plinthBorder}`,
            boxShadow:
              futureActive > 0.2
                ? '0 22px 52px rgba(197, 138, 53, 0.24)'
                : '0 16px 34px rgba(80, 68, 52, 0.12)',
            padding: '30px 36px',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 20,
                  backgroundColor: '#FFFFFF',
                  border: `2px solid ${THEME.colors.accentGold}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Armored Vault Padlock SVG */}
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="10" width="16" height="11" rx="2.5" stroke="#8F5E1B" strokeWidth="2.3" />
                  <path
                    d="M8 10V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V10"
                    stroke="#8F5E1B"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    transform={`translate(0, ${(1 - lockClamp) * -3})`}
                  />
                  <circle cx="12" cy="15.5" r="1.7" fill="#16845F" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 19, fontWeight: 900, letterSpacing: 2.5, color: THEME.colors.accentGoldDark }}>
                  BUCKET 3 · 20% FUTURE YOU
                </div>
                <div style={{ fontSize: 30, fontWeight: 900, color: THEME.colors.textPrimary, marginTop: 4 }}>
                  Locked Wealth & Savings
                </div>
              </div>
            </div>

            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 54,
                fontWeight: 900,
                color: THEME.colors.accentGoldDark,
              }}
            >
              {formatINR(futureAmount)}
            </div>
          </div>

          <div
            style={{
              opacity: lockClamp,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 24px',
              borderRadius: 14,
              backgroundColor: THEME.colors.accentEmeraldLight,
              border: `2px solid ${THEME.colors.accentEmerald}`,
            }}
          >
            <span style={{ fontSize: 21, fontWeight: 900, color: THEME.colors.accentEmerald, letterSpacing: 1.5 }}>
              LOCKED AUTOMATICALLY
            </span>
            <span style={{ fontSize: 22, fontWeight: 900, color: THEME.colors.accentEmerald }}>
              ₹144,000 / YEAR
            </span>
          </div>
        </div>
      </div>

      {/* 4. Bottom Verification Sum Bar */}
      <div
        style={{
          marginTop: 42,
          padding: '20px 44px',
          borderRadius: 22,
          backgroundColor: THEME.colors.plinthStone,
          border: `2.5px solid ${THEME.colors.plinthBorder}`,
          boxShadow: '0 16px 36px rgba(80, 68, 52, 0.14)',
          fontSize: 24,
          fontWeight: 800,
          color: THEME.colors.textSecondary,
          letterSpacing: 1,
        }}
      >
        ₹30,000 + ₹18,000 + ₹12,000 = <span style={{ color: THEME.colors.textPrimary, fontWeight: 900 }}>₹60,000 (100% COVERED)</span>
      </div>
    </div>
  );
};
