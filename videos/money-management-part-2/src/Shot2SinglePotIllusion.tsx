import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot2SinglePotIllusion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Act A: Decision Fatigue (frames 0 - 154 | 4.400s - 9.533s)
  const actAOpacity = interpolate(frame, [0, 8, 146, 158], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const actASpring = spring({ frame: frame - 3, fps, config: { damping: 14, stiffness: 90 } });
  const logsCount = Math.round(
    interpolate(frame, [11, 82], [0, 300], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const willpowerPct = Math.round(
    interpolate(frame, [20, 126], [100, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const quitStampSpring = spring({ frame: frame - 126, fps, config: { damping: 11, stiffness: 120 } });

  // Act B: Single-Pot Illusion (frames 154 - 423 | 9.533s - 18.500s)
  const actBOpacity = interpolate(frame, [152, 166], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const jarSpring = spring({ frame: frame - 158, fps, config: { damping: 14, stiffness: 85 } });
  // "your balance lies to you" at frame 280
  const liesSpring = spring({ frame: frame - 278, fps, config: { damping: 12, stiffness: 105 } });
  // "One casual dinner quietly steals from your bills" at frame 331
  const dinnerDrop = spring({ frame: frame - 331, fps, config: { damping: 13, stiffness: 95 } });
  const siphonProgress = interpolate(frame, [345, 400], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Rent band shrinks visibly as dinner steals from it
  const rentHeight = interpolate(siphonProgress, [0, 1], [190, 122]);
  const funHeight = interpolate(siphonProgress, [0, 1], [115, 183]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: THEME.layout.safeArea.top,
        paddingLeft: THEME.layout.safeArea.horizontal,
        paddingRight: THEME.layout.safeArea.horizontal,
        fontFamily: THEME.typography.fontSans,
      }}
    >
      {/* ACT A: 300 TINY CHOICES DRAIN WILLPOWER */}
      {frame < 162 && (
        <div
          style={{
            position: 'absolute',
            top: THEME.layout.safeArea.top,
            left: THEME.layout.safeArea.horizontal,
            right: THEME.layout.safeArea.horizontal,
            opacity: actAOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* ACT A: top spacing balanced for mobile eye-line */}
          <div style={{ height: 32 }} />
          <div
            style={{
              padding: '8px 26px',
              borderRadius: 24,
              backgroundColor: 'rgba(158, 42, 43, 0.10)',
              border: '1.5px solid rgba(158, 42, 43, 0.30)',
              color: THEME.colors.accentCrimson,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: 3,
              textTransform: 'uppercase',
              marginBottom: 22,
            }}
          >
            Trap #1 · Decision Fatigue
          </div>

          <h1
            style={{
              transform: `translateY(${(1 - actASpring) * 20}px)`,
              fontFamily: THEME.typography.fontSerif,
              fontSize: 60,
              fontWeight: 800,
              color: THEME.colors.textPrimary,
              textAlign: 'center',
              maxWidth: 900,
              lineHeight: 1.18,
              margin: '0 0 56px 0',
            }}
          >
            300 Tiny Choices Every Month Drain Willpower
          </h1>

          {/* Precision Mechanical Tally & Willpower Meter */}
          <div
            style={{
              width: 860,
              background: 'linear-gradient(180deg, #FAF7F0 0%, #EFEAE0 100%)',
              borderRadius: 30,
              border: `2.5px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 28px 65px rgba(80, 68, 52, 0.16)',
              padding: '50px 54px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: 3, color: THEME.colors.textSecondary }}>
              EXPENSES MANUALLY LOGGED / MONTH
            </div>
            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 132,
                fontWeight: 900,
                color: THEME.colors.textPrimary,
                lineHeight: 1.05,
                marginTop: 12,
                marginBottom: 42,
              }}
            >
              {logsCount}
            </div>

            {/* Willpower Battery / Meter */}
            <div style={{ width: '100%', marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: 2, color: THEME.colors.textSecondary }}>
                DAILY WILLPOWER RESERVE
              </span>
              <span
                style={{
                  fontFamily: THEME.typography.fontMono,
                  fontSize: 28,
                  fontWeight: 900,
                  color: willpowerPct > 35 ? THEME.colors.accentEmerald : THEME.colors.accentCrimson,
                }}
              >
                {willpowerPct}%
              </span>
            </div>

            <div
              style={{
                width: '100%',
                height: 44,
                borderRadius: 22,
                backgroundColor: THEME.colors.bgFloor,
                border: `2px solid ${THEME.colors.plinthBorder}`,
                padding: 5,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${willpowerPct}%`,
                  height: '100%',
                  borderRadius: 16,
                  background:
                    willpowerPct > 45
                      ? 'linear-gradient(90deg, #16845F, #2CA57B)'
                      : 'linear-gradient(90deg, #9E2A2B, #D97706)',
                }}
              />
            </div>

            {/* Quit Stamp */}
            <div
              style={{
                marginTop: 48,
                opacity: quitStampSpring,
                transform: `scale(${interpolate(quitStampSpring, [0, 1], [1.24, 1])})`,
                padding: '18px 46px',
                borderRadius: 16,
                backgroundColor: THEME.colors.accentCrimsonLight,
                border: `3px solid ${THEME.colors.accentCrimson}`,
                color: THEME.colors.accentCrimson,
                fontSize: 30,
                fontWeight: 900,
                letterSpacing: 3,
              }}
            >
              RESULT: YOU QUIT THE BUDGET
            </div>
          </div>

          <div
            style={{
              marginTop: 32,
              padding: '16px 36px',
              borderRadius: 18,
              backgroundColor: THEME.colors.plinthStone,
              border: `2px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 14px 32px rgba(80, 68, 52, 0.12)',
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 2.5,
              color: THEME.colors.textSecondary,
            }}
          >
            WILLPOWER DEPLETED BY MICRO-DECISIONS
          </div>
        </div>
      )}

      {/* ACT B: SINGLE MIXED BANK ACCOUNT LIES TO YOU */}
      {frame >= 150 && (
        <div
          style={{
            position: 'absolute',
            top: THEME.layout.safeArea.top,
            left: THEME.layout.safeArea.horizontal,
            right: THEME.layout.safeArea.horizontal,
            opacity: actBOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Top spacing balanced for mobile eye-line */}
          <div style={{ height: 32 }} />
          <div
            style={{
              padding: '8px 26px',
              borderRadius: 24,
              backgroundColor: 'rgba(158, 42, 43, 0.10)',
              border: '1.5px solid rgba(158, 42, 43, 0.30)',
              color: THEME.colors.accentCrimson,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: 3,
              textTransform: 'uppercase',
              marginBottom: 20,
            }}
          >
            Trap #2 · The Single-Pot Illusion
          </div>

          <h1
            style={{
              fontFamily: THEME.typography.fontSerif,
              fontSize: 58,
              fontWeight: 800,
              color: THEME.colors.textPrimary,
              textAlign: 'center',
              maxWidth: 920,
              lineHeight: 1.16,
              margin: '0 0 18px 0',
            }}
          >
            One Mixed Account Lies To You
          </h1>

          {/* Lies Pill */}
          <div
            style={{
              opacity: liesSpring,
              transform: `scale(${interpolate(liesSpring, [0, 1], [0.9, 1])})`,
              padding: '10px 30px',
              borderRadius: 30,
              backgroundColor: THEME.colors.accentCrimsonLight,
              border: `2px solid ${THEME.colors.accentCrimson}`,
              color: THEME.colors.accentCrimson,
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: 2,
              marginBottom: 34,
            }}
          >
            NO WALLS BETWEEN RENT & FUN
          </div>

          {/* Single Frosted Mixed Glass Vessel */}
          <div
            style={{
              width: 820,
              transform: `translateY(${(1 - jarSpring) * 45}px)`,
              background: 'linear-gradient(180deg, #FAF7F0 0%, #EFEAE0 100%)',
              borderRadius: 32,
              border: `2.5px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 28px 65px rgba(80, 68, 52, 0.18)',
              padding: '34px 48px 42px 48px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            {/* Header Balance */}
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'baseline', marginBottom: 22 }}>
              <span style={{ fontSize: 21, fontWeight: 800, letterSpacing: 2, color: THEME.colors.textSecondary }}>
                1 SINGLE BANK ACCOUNT
              </span>
              <span style={{ fontFamily: THEME.typography.fontSerif, fontSize: 44, fontWeight: 900, color: THEME.colors.textPrimary }}>
                ₹60,000
              </span>
            </div>

            {/* Casual Dinner Coin Dropping In */}
            <div
              style={{
                height: 76,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 8,
                opacity: dinnerDrop,
                transform: `translateY(${(1 - dinnerDrop) * -32}px)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '12px 26px',
                  borderRadius: 40,
                  backgroundColor: THEME.colors.accentCrimson,
                  color: '#FFFFFF',
                  fontSize: 23,
                  fontWeight: 800,
                  boxShadow: '0 10px 24px rgba(158, 42, 43, 0.30)',
                }}
              >
                {/* Fork & Plate SVG */}
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="8.5" stroke="#FFFFFF" strokeWidth="2.2" />
                  <circle cx="12" cy="12" r="4.5" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.7" />
                </svg>
                <span>CASUAL DINNER (−₹3,500)</span>
              </div>
            </div>

            {/* Unpartitioned Stacked Glass Vessel */}
            <div
              style={{
                width: 620,
                height: 440,
                borderRadius: '18px 18px 34px 34px',
                border: '4px solid rgba(117, 106, 91, 0.45)',
                backgroundColor: 'rgba(255, 255, 255, 0.65)',
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: 'inset 0 8px 28px rgba(80, 68, 52, 0.08)',
              }}
            >
              {/* Top Zone: FUN (expands downward when dinner hits) */}
              <div
                style={{
                  width: '100%',
                  height: funHeight,
                  background: 'linear-gradient(180deg, rgba(42, 140, 168, 0.28) 0%, rgba(27, 107, 130, 0.36) 100%)',
                  borderRadius: '12px 12px 0 0',
                  borderBottom: '2px dashed rgba(158, 42, 43, 0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 28px',
                }}
              >
                <span style={{ fontSize: 24, fontWeight: 900, color: THEME.colors.wantsTeal, letterSpacing: 1.5 }}>
                  WEEKEND FUN
                </span>
                <span style={{ fontSize: 21, fontWeight: 700, color: THEME.colors.wantsTeal }}>
                  NO BOUNDARY
                </span>
              </div>

              {/* Middle Zone: GROCERIES */}
              <div
                style={{
                  width: '100%',
                  height: 112,
                  background: 'linear-gradient(180deg, rgba(197, 138, 53, 0.24) 0%, rgba(197, 138, 53, 0.34) 100%)',
                  borderBottom: '2px dashed rgba(117, 106, 91, 0.30)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 28px',
                }}
              >
                <span style={{ fontSize: 24, fontWeight: 900, color: THEME.colors.accentGoldDark, letterSpacing: 1.5 }}>
                  GROCERIES
                </span>
                <span style={{ fontSize: 21, fontWeight: 700, color: THEME.colors.accentGoldDark }}>
                  MIXED TOGETHER
                </span>
              </div>

              {/* Bottom Zone: RENT & BILLS (visibly shrinking!) */}
              <div
                style={{
                  width: '100%',
                  height: rentHeight,
                  background:
                    siphonProgress > 0.2
                      ? 'linear-gradient(180deg, rgba(158, 42, 43, 0.24) 0%, rgba(158, 42, 43, 0.36) 100%)'
                      : 'linear-gradient(180deg, rgba(124, 112, 97, 0.26) 0%, rgba(61, 54, 46, 0.34) 100%)',
                  borderRadius: '0 0 22px 22px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 28px',
                }}
              >
                <span
                  style={{
                    fontSize: 25,
                    fontWeight: 900,
                    color: siphonProgress > 0.2 ? THEME.colors.accentCrimson : THEME.colors.needsSlate,
                    letterSpacing: 1.5,
                  }}
                >
                  RENT & BILLS
                </span>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    color: siphonProgress > 0.2 ? THEME.colors.accentCrimson : THEME.colors.needsSlate,
                  }}
                >
                  {siphonProgress > 0.2 ? 'QUIETLY DRAINED!' : 'FIXED COSTS'}
                </span>
              </div>

              {/* Crimson Siphon Indicator Arrow Overlay */}
              {siphonProgress > 0.15 && (
                <svg
                  width="56"
                  height="160"
                  viewBox="0 0 56 160"
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: 65,
                    transform: 'translateX(-50%)',
                    opacity: Math.min(1, siphonProgress * 1.4),
                    pointerEvents: 'none',
                  }}
                >
                  <path
                    d="M28 145 L28 18"
                    stroke="#9E2A2B"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray="10 8"
                  />
                  <path
                    d="M14 34 L28 12 L42 34"
                    fill="none"
                    stroke="#9E2A2B"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>

            {/* Siphon Caption */}
            <div
              style={{
                marginTop: 28,
                fontSize: 24,
                fontWeight: 900,
                color: siphonProgress > 0.2 ? THEME.colors.accentCrimson : THEME.colors.textSecondary,
                letterSpacing: 1,
              }}
            >
              {siphonProgress > 0.2
                ? '▲ FUN QUIETLY STEALS FROM ESSENTIAL BILLS'
                : 'ALL CATEGORIES FLOATING IN ONE UNGUARDED POOL'}
            </div>
          </div>

          <div
            style={{
              marginTop: 28,
              padding: '16px 36px',
              borderRadius: 18,
              backgroundColor: THEME.colors.plinthStone,
              border: `2px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 14px 32px rgba(80, 68, 52, 0.12)',
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 2.5,
              color: THEME.colors.textSecondary,
            }}
          >
            SINGLE-ACCOUNT ILLUSION · ZERO BOUNDARIES
          </div>
        </div>
      )}
    </div>
  );
};
