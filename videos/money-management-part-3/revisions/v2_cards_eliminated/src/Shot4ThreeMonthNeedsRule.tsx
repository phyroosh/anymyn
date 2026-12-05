import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot4ThreeMonthNeedsRule: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 100 },
  });

  // 3-Stage Liquid Filling corresponding to Buster's spoken pacing
  // Tier 1: Frames 30 - 80 (Rent, shelter, utilities)
  const tier1Fill = interpolate(frame, [30, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Tier 2: Frames 95 - 145 (Groceries, healthcare)
  const tier2Fill = interpolate(frame, [95, 145], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Tier 3: Frames 160 - 210 (Minimum debt, baseline survival)
  const tier3Fill = interpolate(frame, [160, 210], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Dynamic counter matching Buster's: "if baseline is 30,000, your buffer is 90,000"
  const bufferTotal = Math.round(
    interpolate(frame, [30, 215], [0, 90000], {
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
            color: THEME.colors.accentGoldDark,
            letterSpacing: '0.22em',
            fontWeight: 800,
            textTransform: 'uppercase',
          }}
        >
          THE 3-MONTH GOLDEN RATIO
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
          Multiply Essential Needs by <span style={{ color: THEME.colors.accentGold }}>Three</span>
        </h2>
      </div>

      {/* Floating Mathematical Formula (No cards, pure editorial serif floating over ivory space) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 20,
          marginTop: 24,
          opacity: entrance,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: 36, fontFamily: THEME.typography.fontSerif, fontWeight: 800, color: THEME.colors.textPrimary }}>
            ₹30,000
          </span>
          <span style={{ fontSize: 13, fontFamily: THEME.typography.fontMono, color: THEME.colors.textSecondary, letterSpacing: '0.12em' }}>
            MONTHLY NEEDS
          </span>
        </div>

        <span style={{ fontSize: 36, fontFamily: THEME.typography.fontSans, fontWeight: 300, color: THEME.colors.textMuted }}>
          ×
        </span>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: 36, fontFamily: THEME.typography.fontSerif, fontWeight: 800, color: THEME.colors.accentGold }}>
            3
          </span>
          <span style={{ fontSize: 13, fontFamily: THEME.typography.fontMono, color: THEME.colors.accentGoldDark, letterSpacing: '0.12em' }}>
            MONTHS MOAT
          </span>
        </div>

        <span style={{ fontSize: 36, fontFamily: THEME.typography.fontSans, fontWeight: 300, color: THEME.colors.textMuted }}>
          =
        </span>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span style={{ fontSize: 44, fontFamily: THEME.typography.fontSerif, fontWeight: 900, color: THEME.colors.accentEmerald }}>
            ₹{bufferTotal.toLocaleString()}
          </span>
          <span style={{ fontSize: 13, fontFamily: THEME.typography.fontMono, color: THEME.colors.accentEmerald, letterSpacing: '0.12em' }}>
            LOCKED BUFFER
          </span>
        </div>
      </div>

      {/* 2. Visual Centerpiece: 3-Tier Cylindrical Calibrated Liquid Chamber (Cardless 3D Prop) */}
      <div
        style={{
          position: 'relative',
          width: 720,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: 40,
          opacity: entrance,
          zIndex: 5,
        }}
      >
        {/* Tier 3: Month 3 Chamber */}
        <div
          style={{
            width: 440,
            height: 110,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(240,245,250,0.3) 100%)',
            border: '2.5px solid rgba(255, 255, 255, 0.85)',
            borderRadius: '20px 20px 4px 4px',
            boxShadow: '0 10px 30px rgba(80, 68, 52, 0.12)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 32px',
          }}
        >
          {/* Molten Liquid Fill Tier 3 */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              height: '100%',
              width: `${tier3Fill * 100}%`,
              background: 'linear-gradient(90deg, #B27B2B 0%, #F5D796 50%, #C58A35 100%)',
              boxShadow: '0 0 25px rgba(197, 138, 53, 0.5)',
              transition: 'width 0.1s linear',
            }}
          />

          <span
            style={{
              position: 'relative',
              zIndex: 10,
              fontSize: 20,
              fontFamily: THEME.typography.fontMono,
              fontWeight: 800,
              color: tier3Fill > 0.4 ? '#422804' : THEME.colors.textPrimary,
              letterSpacing: '0.08em',
            }}
          >
            MONTH 3 · MINIMUM DEBT & BASELINE
          </span>
          <span
            style={{
              position: 'relative',
              zIndex: 10,
              fontSize: 24,
              fontFamily: THEME.typography.fontMono,
              fontWeight: 900,
              color: tier3Fill > 0.4 ? '#422804' : THEME.colors.textMuted,
            }}
          >
            ₹30,000
          </span>
        </div>

        {/* Polished Brass Separator Ring 1 */}
        <div
          style={{
            width: 480,
            height: 12,
            background: 'linear-gradient(90deg, #997A15 0%, #F5D796 50%, #997A15 100%)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            zIndex: 15,
          }}
        />

        {/* Tier 2: Month 2 Chamber */}
        <div
          style={{
            width: 440,
            height: 110,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(240,245,250,0.3) 100%)',
            borderLeft: '2.5px solid rgba(255, 255, 255, 0.85)',
            borderRight: '2.5px solid rgba(255, 255, 255, 0.85)',
            boxShadow: '0 10px 30px rgba(80, 68, 52, 0.12)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 32px',
          }}
        >
          {/* Molten Liquid Fill Tier 2 */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              height: '100%',
              width: `${tier2Fill * 100}%`,
              background: 'linear-gradient(90deg, #B27B2B 0%, #F5D796 50%, #C58A35 100%)',
              boxShadow: '0 0 25px rgba(197, 138, 53, 0.5)',
              transition: 'width 0.1s linear',
            }}
          />

          <span
            style={{
              position: 'relative',
              zIndex: 10,
              fontSize: 20,
              fontFamily: THEME.typography.fontMono,
              fontWeight: 800,
              color: tier2Fill > 0.4 ? '#422804' : THEME.colors.textPrimary,
              letterSpacing: '0.08em',
            }}
          >
            MONTH 2 · FOOD & HEALTHCARE
          </span>
          <span
            style={{
              position: 'relative',
              zIndex: 10,
              fontSize: 24,
              fontFamily: THEME.typography.fontMono,
              fontWeight: 900,
              color: tier2Fill > 0.4 ? '#422804' : THEME.colors.textMuted,
            }}
          >
            ₹30,000
          </span>
        </div>

        {/* Polished Brass Separator Ring 2 */}
        <div
          style={{
            width: 480,
            height: 12,
            background: 'linear-gradient(90deg, #997A15 0%, #F5D796 50%, #997A15 100%)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            zIndex: 15,
          }}
        />

        {/* Tier 1: Month 1 Base Chamber */}
        <div
          style={{
            width: 440,
            height: 110,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(240,245,250,0.3) 100%)',
            border: '2.5px solid rgba(255, 255, 255, 0.85)',
            borderRadius: '4px 4px 18px 18px',
            boxShadow: '0 10px 30px rgba(80, 68, 52, 0.12)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 32px',
          }}
        >
          {/* Molten Liquid Fill Tier 1 */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              bottom: 0,
              height: '100%',
              width: `${tier1Fill * 100}%`,
              background: 'linear-gradient(90deg, #B27B2B 0%, #F5D796 50%, #C58A35 100%)',
              boxShadow: '0 0 25px rgba(197, 138, 53, 0.5)',
              transition: 'width 0.1s linear',
            }}
          />

          <span
            style={{
              position: 'relative',
              zIndex: 10,
              fontSize: 20,
              fontFamily: THEME.typography.fontMono,
              fontWeight: 800,
              color: tier1Fill > 0.4 ? '#422804' : THEME.colors.textPrimary,
              letterSpacing: '0.08em',
            }}
          >
            MONTH 1 · SHELTER & ESSENTIAL BILLS
          </span>
          <span
            style={{
              position: 'relative',
              zIndex: 10,
              fontSize: 24,
              fontFamily: THEME.typography.fontMono,
              fontWeight: 900,
              color: tier1Fill > 0.4 ? '#422804' : THEME.colors.textMuted,
            }}
          >
            ₹30,000
          </span>
        </div>

        {/* Heavy Stone Foundation Plinth */}
        <div
          style={{
            width: 560,
            height: 44,
            background: 'linear-gradient(180deg, #EDE5D7 0%, #C9BDAA 100%)',
            border: `2px solid ${THEME.colors.plinthBorder}`,
            borderRadius: '12px 12px 6px 6px',
            boxShadow: '0 25px 50px rgba(80, 68, 52, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 6,
          }}
        >
          <span
            style={{
              fontSize: 15,
              fontFamily: THEME.typography.fontMono,
              color: THEME.colors.textSecondary,
              letterSpacing: '0.16em',
              fontWeight: 800,
            }}
          >
            3 MONTHS OF STRICT NON-NEGOTIABLES
          </span>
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
          "Calculate exactly what you need to survive. Then multiply by three."
        </span>
      </div>
    </div>
  );
};
