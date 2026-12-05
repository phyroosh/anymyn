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

  const tier1Fill = interpolate(frame, [25, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tier2Fill = interpolate(frame, [90, 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tier3Fill = interpolate(frame, [160, 210], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const totalAmount = Math.round(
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
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            border: '1.5px solid rgba(37, 99, 235, 0.35)',
            borderRadius: 999,
          }}
        >
          <span
            style={{
              fontSize: 20,
              fontFamily: THEME.typography.fontMono,
              color: '#1D4ED8',
              letterSpacing: '0.14em',
              fontWeight: 800,
            }}
          >
            PART 2 CONTINUITY · EXACT FORMULA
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
          Multiply Monthly Needs by Three
        </h2>
      </div>

      {/* 2. Visual Centerpiece: Calibrated 3-Tier Liquid Chamber & Calculation Card */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
          opacity: entrance,
          transform: `translateY(${(1 - entrance) * 40}px)`,
          margin: '10px 0',
        }}
      >
        {/* Formula Anchor Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            backgroundColor: '#FFFFFF',
            padding: '16px 36px',
            borderRadius: 18,
            border: '2.5px solid rgba(197, 138, 53, 0.35)',
            boxShadow: '0 12px 30px rgba(80, 68, 52, 0.1)',
          }}
        >
          <span
            style={{
              fontSize: 24,
              fontFamily: THEME.typography.fontMono,
              color: THEME.colors.needsSlate,
              fontWeight: 700,
            }}
          >
            MONTHLY NEEDS: <strong style={{ color: THEME.colors.textPrimary }}>₹30,000</strong>
          </span>
          <span
            style={{
              fontSize: 28,
              fontFamily: THEME.typography.fontSans,
              color: THEME.colors.accentGold,
              fontWeight: 900,
            }}
          >
            × 3
          </span>
          <span
            style={{
              fontSize: 30,
              fontFamily: THEME.typography.fontSans,
              color: THEME.colors.accentEmerald,
              fontWeight: 900,
            }}
          >
            = ₹{totalAmount.toLocaleString()}
          </span>
        </div>

        {/* 3 Staggered Calibrated Reservoir Tiers */}
        <div
          style={{
            width: 740,
            backgroundColor: '#FFFFFF',
            border: '2.5px solid rgba(117, 106, 91, 0.25)',
            borderRadius: 24,
            boxShadow: '0 25px 60px rgba(80, 68, 52, 0.14)',
            padding: '28px 34px',
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          {/* Tier 3: Month 3 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '18px 24px',
              backgroundColor: tier3Fill > 0 ? 'rgba(197, 138, 53, 0.12)' : '#F9F8F6',
              border: tier3Fill > 0 ? '2.5px solid #C58A35' : '1.5px solid #E5E7EB',
              borderRadius: 16,
              transition: 'all 0.3s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: tier3Fill > 0 ? '#C58A35' : '#D1D5DB',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: 18,
                  fontFamily: THEME.typography.fontMono,
                }}
              >
                3
              </div>
              <span
                style={{
                  fontSize: 22,
                  fontFamily: THEME.typography.fontSans,
                  fontWeight: 800,
                  color: THEME.colors.textPrimary,
                }}
              >
                Month Three Needs Buffer
              </span>
            </div>
            <span
              style={{
                fontSize: 26,
                fontFamily: THEME.typography.fontMono,
                fontWeight: 900,
                color: tier3Fill > 0 ? '#8F5E1B' : '#9CA3AF',
              }}
            >
              ₹30,000
            </span>
          </div>

          {/* Tier 2: Month 2 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '18px 24px',
              backgroundColor: tier2Fill > 0 ? 'rgba(197, 138, 53, 0.12)' : '#F9F8F6',
              border: tier2Fill > 0 ? '2.5px solid #C58A35' : '1.5px solid #E5E7EB',
              borderRadius: 16,
              transition: 'all 0.3s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: tier2Fill > 0 ? '#C58A35' : '#D1D5DB',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: 18,
                  fontFamily: THEME.typography.fontMono,
                }}
              >
                2
              </div>
              <span
                style={{
                  fontSize: 22,
                  fontFamily: THEME.typography.fontSans,
                  fontWeight: 800,
                  color: THEME.colors.textPrimary,
                }}
              >
                Month Two Needs Buffer
              </span>
            </div>
            <span
              style={{
                fontSize: 26,
                fontFamily: THEME.typography.fontMono,
                fontWeight: 900,
                color: tier2Fill > 0 ? '#8F5E1B' : '#9CA3AF',
              }}
            >
              ₹30,000
            </span>
          </div>

          {/* Tier 1: Month 1 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '18px 24px',
              backgroundColor: tier1Fill > 0 ? 'rgba(197, 138, 53, 0.12)' : '#F9F8F6',
              border: tier1Fill > 0 ? '2.5px solid #C58A35' : '1.5px solid #E5E7EB',
              borderRadius: 16,
              transition: 'all 0.3s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  backgroundColor: tier1Fill > 0 ? '#C58A35' : '#D1D5DB',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: 18,
                  fontFamily: THEME.typography.fontMono,
                }}
              >
                1
              </div>
              <span
                style={{
                  fontSize: 22,
                  fontFamily: THEME.typography.fontSans,
                  fontWeight: 800,
                  color: THEME.colors.textPrimary,
                }}
              >
                Month One Needs Buffer
              </span>
            </div>
            <span
              style={{
                fontSize: 26,
                fontFamily: THEME.typography.fontMono,
                fontWeight: 900,
                color: tier1Fill > 0 ? '#8F5E1B' : '#9CA3AF',
              }}
            >
              ₹30,000
            </span>
          </div>

          {/* Properties Pill Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-around',
              paddingTop: 12,
              borderTop: '1px solid #E5E7EB',
            }}
          >
            <span style={{ fontSize: 15, fontFamily: THEME.typography.fontMono, color: '#16A34A', fontWeight: 800 }}>
              ✓ INSTANT ACCESS
            </span>
            <span style={{ fontSize: 15, fontFamily: THEME.typography.fontMono, color: '#16A34A', fontWeight: 800 }}>
              ✓ ZERO MARKET RISK
            </span>
            <span style={{ fontSize: 15, fontFamily: THEME.typography.fontMono, color: '#16A34A', fontWeight: 800 }}>
              ✓ 100% CAPITAL PRESERVATION
            </span>
          </div>
        </div>

        {/* Foundation Plinth */}
        <div
          style={{
            width: 820,
            height: 42,
            backgroundColor: THEME.colors.plinthStone,
            border: `2px solid ${THEME.colors.plinthBorder}`,
            borderRadius: '12px 12px 6px 6px',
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
            BASE RATE: ₹30,000 / MONTH × 3 = ₹90,000 SAFE CASH
          </span>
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
          Ninety Thousand Rupees Set Aside in a Safe, Liquid Account
        </span>
      </div>
    </div>
  );
};
