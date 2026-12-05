import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot5NeedsWarningGauge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Synced to Buster audio (43.667s - 50.400s | 202 frames)
  const enterSpring = spring({ frame: frame - 3, fps, config: { damping: 14, stiffness: 90 } });

  // "if essential bills ever creep past fifty percent" -> 44.98s-47.44s = local frames 39-113
  // Rises from 50% -> 70%, holds warning through "spot the warning light" (48.30s = frame 139), then settles back safely
  const needsPct = Math.round(
    interpolate(frame, [28, 108, 152, 188], [50, 70, 70, 50], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const isOverLimit = needsPct > 50;
  // "you spot the warning light before debt can start" -> 47.72s = local frame 122
  const alarmSpring = spring({ frame: frame - 102, fps, config: { damping: 11, stiffness: 115 } });
  const alarmPulse = isOverLimit ? 0.85 + Math.sin(frame * 0.35) * 0.15 : 0;

  const currentNeedsRupees = Math.round((needsPct / 100) * 60000);
  const currentLeftRupees = 60000 - currentNeedsRupees;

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
      {/* 1. Pill */}
      <div
        style={{
          opacity: enterSpring,
          padding: '8px 28px',
          borderRadius: 24,
          backgroundColor: isOverLimit ? THEME.colors.accentAmberLight : 'rgba(197, 138, 53, 0.14)',
          border: `1.5px solid ${isOverLimit ? THEME.colors.accentAmber : THEME.colors.accentGold}`,
          color: isOverLimit ? '#B45309' : THEME.colors.accentGoldDark,
          fontSize: 21,
          fontWeight: 900,
          letterSpacing: 3,
          textTransform: 'uppercase',
          marginBottom: 18,
        }}
      >
        Built-In Early Warning Gauge
      </div>

      {/* 2. Serif Headline */}
      <h1
        style={{
          opacity: enterSpring,
          transform: `translateY(${(1 - enterSpring) * 18}px)`,
          fontFamily: THEME.typography.fontSerif,
          fontSize: 60,
          fontWeight: 800,
          color: THEME.colors.textPrimary,
          textAlign: 'center',
          maxWidth: 920,
          lineHeight: 1.16,
          margin: '0 0 38px 0',
        }}
      >
        Spot Trouble Before Debt Starts
      </h1>

      {/* 3. Architectural Warning Beacon & Needs Pressure Vessel */}
      <div
        style={{
          width: 860,
          background: 'linear-gradient(180deg, #FAF7F0 0%, #EFEAE0 100%)',
          borderRadius: 32,
          border: `3px solid ${isOverLimit ? THEME.colors.accentCrimson : THEME.colors.plinthBorder}`,
          boxShadow: isOverLimit
            ? '0 28px 65px rgba(158, 42, 43, 0.22)'
            : '0 24px 55px rgba(80, 68, 52, 0.16)',
          padding: '38px 46px 46px 46px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Top Architectural Warning Light Dial */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            padding: '14px 32px',
            borderRadius: 40,
            backgroundColor: isOverLimit ? THEME.colors.accentCrimsonLight : THEME.colors.accentEmeraldLight,
            border: `2.5px solid ${isOverLimit ? THEME.colors.accentCrimson : THEME.colors.accentEmerald}`,
            marginBottom: 34,
            opacity: enterSpring,
            transform: `scale(${isOverLimit ? 1 + alarmSpring * 0.04 : 1})`,
          }}
        >
          {/* SVG Signal Beacon */}
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <circle
              cx="12"
              cy="12"
              r="9"
              fill={isOverLimit ? THEME.colors.accentCrimson : THEME.colors.accentEmerald}
              opacity={isOverLimit ? alarmPulse : 1}
            />
            <path
              d={isOverLimit ? 'M12 7.5V13M12 16.5H12.01' : 'M8.5 12.5L11 15L16 9.5'}
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{
              fontSize: 23,
              fontWeight: 900,
              letterSpacing: 2,
              color: isOverLimit ? THEME.colors.accentCrimson : THEME.colors.accentEmerald,
            }}
          >
            {isOverLimit ? `WARNING: NEEDS AT ${needsPct}% (> 50% CAP)` : 'SAFE ZONE: NEEDS AT 50%'}
          </span>
        </div>

        {/* Vertical Calibrated Vessel with Brass 50% Ceiling Collar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          {/* Left Vessel: Essential Bills */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div
              style={{
                position: 'relative',
                width: 300,
                height: 480,
                borderRadius: '20px 20px 30px 30px',
                border: `4px solid ${isOverLimit ? THEME.colors.accentCrimson : 'rgba(117, 106, 91, 0.45)'}`,
                backgroundColor: 'rgba(255, 255, 255, 0.72)',
                padding: 10,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                overflow: 'visible',
              }}
            >
              {/* Liquid Column */}
              <div
                style={{
                  width: '100%',
                  height: `${needsPct}%`,
                  borderRadius: '12px 12px 20px 20px',
                  background: isOverLimit
                    ? 'linear-gradient(180deg, rgba(217, 119, 6, 0.72) 0%, rgba(158, 42, 43, 0.85) 100%)'
                    : 'linear-gradient(180deg, rgba(124, 112, 97, 0.55) 0%, rgba(61, 54, 46, 0.82) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingTop: isOverLimit ? 24 : 0,
                }}
              >
                <div style={{ fontFamily: THEME.typography.fontSerif, fontSize: 64, fontWeight: 900, color: '#FFFFFF' }}>
                  {needsPct}%
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: 'rgba(255,255,255,0.92)' }}>
                  ₹{currentNeedsRupees.toLocaleString('en-US')}
                </div>
              </div>

              {/* 50% Brass Ceiling Collar Line across vessel + Clean Outer Tag */}
              <div
                style={{
                  position: 'absolute',
                  left: -14,
                  right: -14,
                  bottom: '50%',
                  height: 6,
                  backgroundColor: THEME.colors.accentGold,
                  borderRadius: 4,
                  boxShadow: '0 2px 8px rgba(197, 138, 53, 0.45)',
                  zIndex: 8,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  right: -144,
                  bottom: 'calc(50% - 17px)',
                  padding: '6px 12px',
                  borderRadius: 10,
                  backgroundColor: THEME.colors.accentGold,
                  color: '#FFFFFF',
                  fontSize: 16,
                  fontWeight: 900,
                  letterSpacing: 1.2,
                  whiteSpace: 'nowrap',
                  boxShadow: '0 6px 16px rgba(197, 138, 53, 0.25)',
                  zIndex: 9,
                }}
              >
                ← 50% CAP
              </div>
            </div>

            <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 2, color: THEME.colors.textPrimary, marginTop: 18 }}>
              ESSENTIAL BILLS
            </div>
          </div>

          {/* Right Impact Box: Remaining Wants + Future */}
          <div
            style={{
              width: 310,
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              border: `2.5px solid ${isOverLimit ? 'rgba(158, 42, 43, 0.35)' : THEME.colors.plinthBorder}`,
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              boxShadow: '0 14px 32px rgba(80, 68, 52, 0.10)',
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: 2, color: THEME.colors.textSecondary }}>
              WANTS & FUTURE LEFT
            </div>
            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 56,
                fontWeight: 900,
                color: isOverLimit ? THEME.colors.accentCrimson : THEME.colors.accentEmerald,
                marginTop: 10,
                marginBottom: 16,
              }}
            >
              ₹{currentLeftRupees.toLocaleString('en-US')}
            </div>
            <div
              style={{
                padding: '10px 18px',
                borderRadius: 12,
                backgroundColor: isOverLimit ? THEME.colors.accentCrimsonLight : THEME.colors.accentEmeraldLight,
                color: isOverLimit ? THEME.colors.accentCrimson : THEME.colors.accentEmerald,
                fontSize: 18,
                fontWeight: 800,
              }}
            >
              {isOverLimit ? 'WANTS & SAVINGS SQUEEZED' : '50% HEALTHY BALANCE'}
            </div>
          </div>
        </div>
      </div>

      {/* Grounded Floor Diagnostic Plinth */}
      <div
        style={{
          marginTop: 32,
          padding: '18px 40px',
          borderRadius: 20,
          backgroundColor: THEME.colors.plinthStone,
          border: `2px solid ${THEME.colors.plinthBorder}`,
          boxShadow: '0 16px 36px rgba(80, 68, 52, 0.14)',
          fontSize: 21,
          fontWeight: 800,
          letterSpacing: 2.5,
          color: THEME.colors.textSecondary,
        }}
      >
        KEEP FIXED NEEDS AT OR BELOW 50%
      </div>
    </div>
  );
};
