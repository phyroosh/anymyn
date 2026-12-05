import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot6PermanentFortress: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 100 },
  });

  // Refill animation from 50% back to 100% full (frames 30 to 110)
  const refillProgress = interpolate(frame, [30, 110], [0.5, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Seal medallion entrance (frame 140)
  const sealEntrance = spring({
    frame: frame - 140,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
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
          opacity: entrance,
          transform: `translateY(${(1 - entrance) * 20}px)`,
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
            THE 7.5 MONTH ROADMAP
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
          Funded in Under Eight Months
        </h2>
      </div>

      {/* 2. Visual Centerpiece: Interconnected Fortress & Auto-Refill Pipe */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          opacity: entrance,
          margin: '10px 0',
        }}
      >
        {/* Auto-Refill Inflow Header Tag */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '14px 34px',
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            border: '2.5px solid rgba(22, 132, 95, 0.35)',
            boxShadow: '0 10px 25px rgba(80, 68, 52, 0.1)',
          }}
        >
          <span
            style={{
              fontSize: 20,
              fontFamily: THEME.typography.fontMono,
              color: THEME.colors.accentEmerald,
              fontWeight: 700,
            }}
          >
            AUTOMATIC REFILL: <strong>₹12,000 / MONTH (20% BUCKET)</strong>
          </span>
        </div>

        {/* Multi-Channel Cashflow Fortress Display Box */}
        <div
          style={{
            width: 860,
            backgroundColor: '#FFFFFF',
            border: '2.5px solid rgba(117, 106, 91, 0.25)',
            borderRadius: 26,
            boxShadow: '0 25px 60px rgba(80, 68, 52, 0.15)',
            padding: '28px 34px',
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          }}
        >
          {/* Progress Bar: 0 to 7.5 Months */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 16,
                fontFamily: THEME.typography.fontMono,
                color: THEME.colors.textSecondary,
                fontWeight: 700,
              }}
            >
              <span>TIMELINE VELOCITY</span>
              <span style={{ color: THEME.colors.accentEmerald, fontWeight: 800 }}>
                7.5 MONTHS TO FULL SHOCK ABSORPTION
              </span>
            </div>
            <div
              style={{
                width: '100%',
                height: 20,
                backgroundColor: '#F3EFE5',
                borderRadius: 999,
                overflow: 'hidden',
                border: '1.5px solid #E5E7EB',
              }}
            >
              <div
                style={{
                  width: `${refillProgress * 100}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #10B981 0%, #059669 100%)',
                  borderRadius: 999,
                  transition: 'width 0.1s linear',
                }}
              />
            </div>
          </div>

          {/* 3 Pillar Summary Columns */}
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16 }}>
            {/* Pillar 1: Needs */}
            <div
              style={{
                flex: 1,
                padding: '16px 18px',
                backgroundColor: '#F7F5F0',
                borderRadius: 14,
                border: '1.5px solid #E5E0D5',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <span style={{ fontSize: 14, fontFamily: THEME.typography.fontMono, color: THEME.colors.textSecondary, fontWeight: 700 }}>
                PILLAR 1: NEEDS
              </span>
              <span style={{ fontSize: 24, fontFamily: THEME.typography.fontSans, fontWeight: 900, color: THEME.colors.textPrimary }}>
                50% · ₹30,000
              </span>
              <span style={{ fontSize: 13, fontFamily: THEME.typography.fontSans, color: THEME.colors.textMuted, fontWeight: 600 }}>
                Protected Bills
              </span>
            </div>

            {/* Pillar 2: Wants */}
            <div
              style={{
                flex: 1,
                padding: '16px 18px',
                backgroundColor: '#F0F9FB',
                borderRadius: 14,
                border: '1.5px solid #CFEBF1',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <span style={{ fontSize: 14, fontFamily: THEME.typography.fontMono, color: THEME.colors.wantsTeal, fontWeight: 700 }}>
                PILLAR 2: WANTS
              </span>
              <span style={{ fontSize: 24, fontFamily: THEME.typography.fontSans, fontWeight: 900, color: THEME.colors.wantsTeal }}>
                30% · ₹18,000
              </span>
              <span style={{ fontSize: 13, fontFamily: THEME.typography.fontSans, color: THEME.colors.textMuted, fontWeight: 600 }}>
                Guilt-Free Life
              </span>
            </div>

            {/* Pillar 3: Buffer Vault & Investments */}
            <div
              style={{
                flex: 1.25,
                padding: '16px 18px',
                backgroundColor: '#FEF9EC',
                borderRadius: 14,
                border: '2.5px solid #F3D28B',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <span style={{ fontSize: 14, fontFamily: THEME.typography.fontMono, color: THEME.colors.accentGoldDark, fontWeight: 800 }}>
                PILLAR 3: BUFFER VAULT
              </span>
              <span style={{ fontSize: 24, fontFamily: THEME.typography.fontSans, fontWeight: 900, color: '#B27B2B' }}>
                ₹90,000 MOAT
              </span>
              <span style={{ fontSize: 13, fontFamily: THEME.typography.fontSans, color: THEME.colors.accentEmerald, fontWeight: 800 }}>
                Permanently Shields Wealth
              </span>
            </div>
          </div>
        </div>

        {/* Foundation Plinth */}
        <div
          style={{
            width: 920,
            height: 42,
            backgroundColor: THEME.colors.plinthStone,
            border: `2px solid ${THEME.colors.plinthBorder}`,
            borderRadius: '14px 14px 6px 6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontSize: 15,
              fontFamily: THEME.typography.fontMono,
              color: THEME.colors.textSecondary,
              letterSpacing: '0.14em',
              fontWeight: 800,
            }}
          >
            PERMANENT ARCHITECTURAL DEFENSE FORTRESS
          </span>
        </div>
      </div>

      {/* 3. Monumental Closing Seal Medallion */}
      {frame >= 140 && (
        <div
          style={{
            marginTop: 'auto',
            padding: '18px 48px',
            background: 'linear-gradient(90deg, #B27B2B 0%, #D4AF37 50%, #B27B2B 100%)',
            borderRadius: 18,
            boxShadow: '0 15px 35px rgba(178, 123, 43, 0.4)',
            border: '2.5px solid #FDE68A',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            opacity: sealEntrance,
            transform: `scale(${0.9 + sealEntrance * 0.1})`,
          }}
        >
          <span
            style={{
              fontSize: 30,
              fontFamily: THEME.typography.fontSerif,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              textShadow: '0 2px 5px rgba(0,0,0,0.25)',
            }}
          >
            BUILD YOUR SHOCK ABSORBER FIRST
          </span>
          <span
            style={{
              fontSize: 17,
              fontFamily: THEME.typography.fontSans,
              color: '#FEF3C7',
              fontWeight: 700,
            }}
          >
            Turn Every Future Crisis into a Minor Inconvenience
          </span>
        </div>
      )}

      {/* 4. Regulatory & Educational Mobile Disclaimer */}
      <div
        style={{
          position: 'absolute',
          bottom: 25,
          fontSize: 13,
          fontFamily: THEME.typography.fontSans,
          color: THEME.colors.textMuted,
          opacity: 0.75,
        }}
      >
        Educational series · Not individual financial advice
      </div>
    </div>
  );
};
