import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot4AutomatedSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrances synced to Roger audio (34.800s - 47.000s | 366 frames)
  const enterSpring = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 85 } });
  const intakeSpring = spring({ frame: frame - 20, fps, config: { damping: 13, stiffness: 90 } });
  const splitSpring = spring({ frame: frame - 122, fps, config: { damping: 12, stiffness: 85 } });
  const lockProgress = interpolate(frame, [240, 275], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const veilSpring = spring({ frame: frame - 312, fps, config: { damping: 13, stiffness: 90 } });

  // Flow animation along SVG chutes
  const chuteDraw = interpolate(frame, [120, 215], [0, 1], {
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
        justifyContent: 'flex-start',
        paddingTop: THEME.layout.safeArea.top - 10,
        paddingLeft: THEME.layout.safeArea.horizontal,
        paddingRight: THEME.layout.safeArea.horizontal,
        fontFamily: THEME.typography.fontSans,
      }}
    >
      {/* 1. Automated Timestamp Pill */}
      <div
        style={{
          opacity: enterSpring,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 28px',
          borderRadius: 40,
          backgroundColor: THEME.colors.accentEmeraldLight,
          border: `2px solid ${THEME.colors.accentEmerald}`,
          color: THEME.colors.accentEmerald,
          fontSize: 21,
          fontWeight: 800,
          letterSpacing: 2.5,
          textTransform: 'uppercase',
          marginBottom: 18,
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={THEME.colors.accentEmerald} strokeWidth="2.4" />
          <path d="M12 7V12L15.5 14" stroke={THEME.colors.accentEmerald} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span>Day 01 · 09:00 AM Standing Order</span>
      </div>

      {/* 2. Serif Headline */}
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
          margin: '0 0 38px 0',
        }}
      >
        Move 20% Before You See It
      </h1>

      {/* 3. Upper Intake Platform: Paycheck Arrives */}
      <div
        style={{
          opacity: intakeSpring,
          transform: `scale(${interpolate(intakeSpring, [0, 1], [0.92, 1])})`,
          width: 480,
          backgroundColor: '#FAF7F0',
          borderRadius: 24,
          border: `2.5px solid ${THEME.colors.accentGold}`,
          boxShadow: '0 18px 42px rgba(197, 138, 53, 0.16)',
          padding: '24px 36px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: 2.5, color: THEME.colors.textSecondary }}>
          SALARY DEPOSIT (DAY 01)
        </div>
        <div style={{ fontFamily: THEME.typography.fontSerif, fontSize: 56, fontWeight: 900, color: THEME.colors.textPrimary, marginTop: 4 }}>
          ₹50,000
        </div>
      </div>

      {/* 4. Precision Diverter Piping SVG aligned dead-center over both vaults (offset ±239px) */}
      <svg width="760" height="150" viewBox="0 0 760 150" style={{ overflow: 'visible', zIndex: 5 }}>
        {/* Left Pipe -> Wealth Vault */}
        <path
          d="M 380 0 L 380 48 Q 380 78 350 78 L 171 78 Q 141 78 141 108 L 141 150"
          fill="none"
          stroke={THEME.colors.accentGold}
          strokeWidth="6"
          strokeDasharray="520"
          strokeDashoffset={520 * (1 - chuteDraw)}
          strokeLinecap="round"
        />
        {/* Right Pipe -> Living Checking */}
        <path
          d="M 380 0 L 380 48 Q 380 78 410 78 L 589 78 Q 619 78 619 108 L 619 150"
          fill="none"
          stroke={THEME.colors.taupeExpense}
          strokeWidth="6"
          strokeDasharray="520"
          strokeDashoffset={520 * (1 - chuteDraw)}
          strokeLinecap="round"
        />
        {/* Center Brass Diverter Hub */}
        <circle cx="380" cy="48" r="16" fill="#C58A35" stroke="#FAF7F0" strokeWidth="4" />
      </svg>

      {/* 5. Dual Destination Vaults on Perspective Floor */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 36,
          width: 920,
        }}
      >
        {/* Left: Armored Glass Wealth Vault (20% = ₹10,000) */}
        <div
          style={{
            flex: 1,
            opacity: splitSpring,
            transform: `translateY(${(1 - splitSpring) * 40}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: '100%',
              background: 'linear-gradient(180deg, #FAF7EE 0%, #F4EBD3 100%)',
              borderRadius: 28,
              border: `3px solid ${THEME.colors.accentGold}`,
              boxShadow: '0 26px 58px rgba(197, 138, 53, 0.22), inset 0 2px 14px rgba(255, 255, 255, 0.9)',
              padding: '38px 28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            <div
              style={{
                backgroundColor: THEME.colors.accentGold,
                color: '#FFFFFF',
                padding: '6px 20px',
                borderRadius: 20,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: 2,
                marginBottom: 20,
              }}
            >
              SAVED FIRST · 20%
            </div>

            {/* Custom Vector Padlock Icon */}
            <svg width="68" height="68" viewBox="0 0 64 64" fill="none" style={{ marginBottom: 14 }}>
              <path
                d={lockProgress > 0.5 ? 'M20 28V19C20 12.37 25.37 7 32 7C38.63 7 44 12.37 44 19V28' : 'M20 28V15C20 8.37 25.37 3 32 3C38.63 3 44 8.37 44 15V22'}
                stroke={THEME.colors.accentGoldDark}
                strokeWidth="5"
                strokeLinecap="round"
              />
              <rect x="14" y="28" width="36" height="28" rx="6" fill={THEME.colors.accentGold} />
              <circle cx="32" cy="40" r="4" fill="#FAF7F0" />
              <line x1="32" y1="43" x2="32" y2="49" stroke="#FAF7F0" strokeWidth="3.5" strokeLinecap="round" />
            </svg>

            <div style={{ fontSize: 18, fontWeight: 800, color: THEME.colors.textSecondary, letterSpacing: 2 }}>
              SEPARATE WEALTH VAULT
            </div>
            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 60,
                fontWeight: 900,
                color: THEME.colors.accentGoldDark,
                margin: '10px 0 18px 0',
              }}
            >
              ₹10,000
            </div>

            {/* Lock Status Tag */}
            <div
              style={{
                backgroundColor: lockProgress > 0.5 ? THEME.colors.accentEmeraldLight : '#FFFFFF',
                border: `2px solid ${lockProgress > 0.5 ? THEME.colors.accentEmerald : THEME.colors.accentGold}`,
                borderRadius: 14,
                padding: '10px 22px',
                fontSize: 16,
                fontWeight: 800,
                color: lockProgress > 0.5 ? THEME.colors.accentEmerald : THEME.colors.accentGoldDark,
                letterSpacing: 1,
              }}
            >
              {lockProgress > 0.5 ? 'LOCKED & OUT OF SIGHT' : 'AUTO-TRANSFERRING...'}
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

        {/* Right: Daily Checking Account (80% = ₹40,000) */}
        <div
          style={{
            flex: 1,
            opacity: splitSpring,
            transform: `translateY(${(1 - splitSpring) * 40}px)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: '100%',
              background: 'linear-gradient(180deg, #FAF7F0 0%, #EFEAE0 100%)',
              borderRadius: 28,
              border: `2.5px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 22px 48px rgba(80, 68, 52, 0.14)',
              padding: '38px 28px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                backgroundColor: THEME.colors.taupeExpense,
                color: '#FFFFFF',
                padding: '6px 20px',
                borderRadius: 20,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: 2,
                marginBottom: 20,
              }}
            >
              LIVING BUDGET · 80%
            </div>

            {/* Custom Vector Card/Account Icon */}
            <svg width="68" height="68" viewBox="0 0 64 64" fill="none" style={{ marginBottom: 14 }}>
              <rect x="8" y="16" width="48" height="34" rx="6" stroke={THEME.colors.taupeExpenseDark} strokeWidth="4" fill="#FFFFFF" />
              <line x1="8" y1="27" x2="56" y2="27" stroke={THEME.colors.taupeExpenseDark} strokeWidth="4" />
              <rect x="16" y="36" width="14" height="6" rx="2" fill={THEME.colors.accentGold} />
            </svg>

            <div style={{ fontSize: 18, fontWeight: 800, color: THEME.colors.textSecondary, letterSpacing: 2 }}>
              CHECKING ACCOUNT
            </div>
            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 60,
                fontWeight: 900,
                color: THEME.colors.textPrimary,
                margin: '10px 0 18px 0',
              }}
            >
              ₹40,000
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${THEME.colors.plinthBorder}`,
                borderRadius: 14,
                padding: '10px 22px',
                fontSize: 16,
                fontWeight: 700,
                color: THEME.colors.textSecondary,
              }}
            >
              YOUR VISIBLE SPENDING LIMIT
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

      {/* 6. Invisible Veil Badge synced to "You never even see it" (frame 312+) */}
      <div
        style={{
          opacity: veilSpring,
          transform: `translateY(${(1 - veilSpring) * 20}px)`,
          marginTop: 34,
          backgroundColor: '#241F19',
          color: '#FAF7F0',
          borderRadius: 40,
          padding: '14px 36px',
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 1.5,
          boxShadow: '0 14px 32px rgba(36, 31, 25, 0.22)',
        }}
      >
        YOU NEVER EVEN SEE IT — SO YOU NEVER MISS IT
      </div>
    </div>
  );
};
