import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot2LiquidationTrap: React.FC = () => {
  const frame = useCurrentFrame();

  const leftEntrance = spring({
    frame,
    fps: 30,
    config: { damping: 15, stiffness: 100 },
  });

  const rightEntrance = spring({
    frame: frame - 25,
    fps: 30,
    config: { damping: 15, stiffness: 100 },
  });

  // Credit card interest counter tick (frames 50 to 180) from 0 to 12715
  const interestCounter = Math.round(
    interpolate(frame, [50, 180], [0, 12715], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Market dip drop animation (frames 90 to 200) from 0 to -20%
  const dipProgress = interpolate(frame, [90, 170], [0, 1], {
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
      }}
    >
      {/* 1. Header Typography */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          marginBottom: 40,
        }}
      >
        <div
          style={{
            padding: '8px 26px',
            backgroundColor: 'rgba(158, 42, 43, 0.1)',
            border: '1.5px solid rgba(158, 42, 43, 0.35)',
            borderRadius: 999,
          }}
        >
          <span
            style={{
              fontSize: 20,
              fontFamily: THEME.typography.fontMono,
              color: THEME.colors.accentCrimson,
              letterSpacing: '0.14em',
              fontWeight: 800,
            }}
          >
            THE UNBUFFERED DILEMMA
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
          Two Costly Traps When Emergency Hits
        </h2>
      </div>

      {/* 2. Dual Side-by-Side Split Demonstration */}
      <div
        style={{
          width: 960,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          margin: '20px 0',
        }}
      >
        {/* Trap 1: Credit Card 36% APR Siphon */}
        <div
          style={{
            width: 460,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: leftEntrance,
            transform: `translateY(${(1 - leftEntrance) * 60}px)`,
          }}
        >
          {/* Card Terminal Machine Box */}
          <div
            style={{
              width: '100%',
              backgroundColor: '#FFFFFF',
              border: '2.5px solid rgba(158, 42, 43, 0.3)',
              borderRadius: 24,
              boxShadow: '0 24px 50px rgba(80, 68, 52, 0.15)',
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {/* Top Badge */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontSize: 18,
                  fontFamily: THEME.typography.fontMono,
                  fontWeight: 900,
                  color: THEME.colors.accentCrimson,
                }}
              >
                TRAP 1: PREDATORY DEBT
              </span>
              <span
                style={{
                  fontSize: 15,
                  fontFamily: THEME.typography.fontMono,
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  color: '#DC2626',
                  padding: '6px 12px',
                  borderRadius: 8,
                  fontWeight: 800,
                }}
              >
                36% APR
              </span>
            </div>

            {/* LED Screen */}
            <div
              style={{
                backgroundColor: '#1E1E24',
                borderRadius: 14,
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: '#9CA3AF',
                  fontSize: 15,
                  fontFamily: THEME.typography.fontMono,
                }}
              >
                <span>EMERGENCY CHARGE</span>
                <span style={{ color: '#F3F4F6', fontWeight: 700 }}>₹45,000</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: '#EF4444',
                  fontSize: 20,
                  fontFamily: THEME.typography.fontMono,
                  fontWeight: 800,
                  borderTop: '1px solid #374151',
                  paddingTop: 8,
                }}
              >
                <span>INTEREST PENALTY:</span>
                <span>+₹{interestCounter.toLocaleString()}</span>
              </div>
            </div>

            {/* Total Paid Penalty */}
            <div
              style={{
                backgroundColor: 'rgba(158, 42, 43, 0.08)',
                padding: '14px 16px',
                borderRadius: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontFamily: THEME.typography.fontMono,
                  color: THEME.colors.textSecondary,
                  fontWeight: 700,
                }}
              >
                TOTAL PAID OVER 17 MONTHS:
              </span>
              <span
                style={{
                  fontSize: 26,
                  fontFamily: THEME.typography.fontSans,
                  fontWeight: 900,
                  color: THEME.colors.accentCrimson,
                }}
              >
                ₹{(45000 + interestCounter).toLocaleString()}{' '}
                <span style={{ fontSize: 16, fontWeight: 600 }}>(+28.3% Loss)</span>
              </span>
            </div>
          </div>

          {/* Foundation Plinth */}
          <div
            style={{
              width: 400,
              height: 28,
              backgroundColor: THEME.colors.plinthStone,
              border: `1.5px solid ${THEME.colors.plinthBorder}`,
              borderRadius: '0 0 12px 12px',
              marginTop: -2,
            }}
          />
        </div>

        {/* Trap 2: Forced Distress Stock Liquidation */}
        <div
          style={{
            width: 460,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: rightEntrance,
            transform: `translateY(${(1 - rightEntrance) * 60}px)`,
          }}
        >
          {/* Market Crash Panel Box */}
          <div
            style={{
              width: '100%',
              backgroundColor: '#FFFFFF',
              border: '2.5px solid rgba(197, 138, 53, 0.35)',
              borderRadius: 24,
              boxShadow: '0 24px 50px rgba(80, 68, 52, 0.15)',
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {/* Top Badge */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  fontSize: 18,
                  fontFamily: THEME.typography.fontMono,
                  fontWeight: 900,
                  color: THEME.colors.accentGoldDark,
                }}
              >
                TRAP 2: DISTRESS SELLING
              </span>
              <span
                style={{
                  fontSize: 15,
                  fontFamily: THEME.typography.fontMono,
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  color: '#DC2626',
                  padding: '6px 12px',
                  borderRadius: 8,
                  fontWeight: 800,
                }}
              >
                -20% CRASH
              </span>
            </div>

            {/* Downward Trend Chart SVG */}
            <div
              style={{
                backgroundColor: '#FAF8F5',
                borderRadius: 14,
                padding: '16px 18px',
                border: '1px solid rgba(0,0,0,0.06)',
                position: 'relative',
              }}
            >
              <svg width="100%" height="90" viewBox="0 0 380 90">
                <path
                  d="M10,25 L90,30 L160,20 L240,55 L370,80"
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="4"
                  strokeDasharray="450"
                  strokeDashoffset={450 * (1 - dipProgress)}
                />
                <circle cx="370" cy="80" r="6" fill="#DC2626" />
              </svg>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 14,
                  fontFamily: THEME.typography.fontMono,
                  color: THEME.colors.textSecondary,
                  marginTop: 6,
                }}
              >
                <span>MARKET DIP</span>
                <span style={{ color: '#DC2626', fontWeight: 800 }}>
                  FORCED SELL-OFF
                </span>
              </div>
            </div>

            {/* Permanent Destruction Stats */}
            <div
              style={{
                backgroundColor: 'rgba(197, 138, 53, 0.08)',
                padding: '14px 16px',
                borderRadius: 12,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontFamily: THEME.typography.fontMono,
                  color: THEME.colors.textSecondary,
                  fontWeight: 700,
                }}
              >
                LOCKED-IN CAPITAL LOSS:
              </span>
              <span
                style={{
                  fontSize: 26,
                  fontFamily: THEME.typography.fontSans,
                  fontWeight: 900,
                  color: THEME.colors.accentCrimson,
                }}
              >
                -₹11,250{' '}
                <span style={{ fontSize: 16, fontWeight: 600, color: THEME.colors.textSecondary }}>
                  (Lost ₹139k 10-Yr Growth)
                </span>
              </span>
            </div>
          </div>

          {/* Foundation Plinth */}
          <div
            style={{
              width: 400,
              height: 28,
              backgroundColor: THEME.colors.plinthStone,
              border: `1.5px solid ${THEME.colors.plinthBorder}`,
              borderRadius: '0 0 12px 12px',
              marginTop: -2,
            }}
          />
        </div>
      </div>

      {/* 3. Bottom Takeaway Banner */}
      <div
        style={{
          marginTop: 'auto',
          padding: '16px 36px',
          backgroundColor: '#FFFFFF',
          border: '1.5px solid rgba(117, 106, 91, 0.25)',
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
          Zero Cash Means Paying a Penalty Every Time Life Happens
        </span>
      </div>
    </div>
  );
};
