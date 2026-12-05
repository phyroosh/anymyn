import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot1ReceiptFracture: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Synced to Buster audio (0.000s - 4.400s | Frames 0 - 132)
  const badgeSpring = spring({ frame: frame - 2, fps, config: { damping: 14, stiffness: 100 } });
  const headlineSpring = spring({ frame: frame - 6, fps, config: { damping: 15, stiffness: 95 } });
  const plinthSpring = spring({ frame: frame - 14, fps, config: { damping: 14, stiffness: 85 } });
  // "track every single rupee" hits at 2.02s -> frame 61
  const sublineSpring = spring({ frame: frame - 56, fps, config: { damping: 13, stiffness: 100 } });
  const fractureProgress = interpolate(frame, [58, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stampSpring = spring({ frame: frame - 74, fps, config: { damping: 11, stiffness: 115 } });

  const cameraScale = interpolate(frame, [0, 132], [0.99, 1.022], { extrapolateRight: 'clamp' });
  const cameraY = interpolate(frame, [0, 132], [0, -8], { extrapolateRight: 'clamp' });

  const receipts = [
    { item: 'MORNING COFFEE', price: '₹180', time: '09:14 AM' },
    { item: 'AUTO RICKSHAW', price: '₹90', time: '10:30 AM' },
    { item: 'OFFICE LUNCH', price: '₹260', time: '01:22 PM' },
    { item: 'EVENING SNACK', price: '₹75', time: '05:10 PM' },
    { item: 'GROCERY TOP-UP', price: '₹340', time: '08:05 PM' },
  ];

  const topHalfShiftX = -fractureProgress * 10;
  const topHalfRotate = -fractureProgress * 2.8;
  const bottomHalfShiftX = fractureProgress * 10;
  const bottomHalfRotate = fractureProgress * 2.2;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `scale(${cameraScale}) translateY(${cameraY}px)`,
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
      {/* 1. Series Part Pill */}
      <div
        style={{
          opacity: badgeSpring,
          transform: `translateY(${(1 - badgeSpring) * -14}px)`,
          padding: '8px 26px',
          borderRadius: 24,
          backgroundColor: 'rgba(197, 138, 53, 0.12)',
          border: '1.5px solid rgba(197, 138, 53, 0.35)',
          color: THEME.colors.accentGoldDark,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 3,
          textTransform: 'uppercase',
          marginBottom: 22,
        }}
      >
        Money Management · Part 02
      </div>

      {/* 2. Monumental Hook Typography */}
      <h1
        style={{
          opacity: headlineSpring,
          transform: `translateY(${(1 - headlineSpring) * 20}px)`,
          fontFamily: THEME.typography.fontSerif,
          fontSize: 64,
          fontWeight: 800,
          color: THEME.colors.textPrimary,
          textAlign: 'center',
          maxWidth: 920,
          lineHeight: 1.15,
          margin: '0 0 12px 0',
          letterSpacing: -0.6,
        }}
      >
        The Worst Thing For Your Budget?
      </h1>

      <div
        style={{
          opacity: sublineSpring,
          transform: `translateY(${(1 - sublineSpring) * 18}px)`,
          fontFamily: THEME.typography.fontSerif,
          fontSize: 56,
          fontWeight: 800,
          color: THEME.colors.accentCrimson,
          textAlign: 'center',
          marginBottom: 52,
        }}
      >
        Tracking Every Single Rupee.
      </div>

      {/* 3. Monolithic Receipt & Micro-Ledger Stack that Fractures */}
      <div
        style={{
          width: 820,
          opacity: plinthSpring,
          transform: `translateY(${(1 - plinthSpring) * 60}px)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {/* Top half of receipt ledger */}
        <div
          style={{
            width: '100%',
            background: 'linear-gradient(180deg, #FAF7F0 0%, #EFEAE0 100%)',
            borderRadius: '26px 26px 8px 8px',
            border: `2.5px solid ${fractureProgress > 0.2 ? 'rgba(158, 42, 43, 0.45)' : THEME.colors.plinthBorder}`,
            borderBottom: 'none',
            boxShadow: '0 18px 40px rgba(80, 68, 52, 0.14)',
            padding: '32px 42px 24px 42px',
            transform: `translateX(${topHalfShiftX}px) rotate(${topHalfRotate}deg)`,
            transformOrigin: 'bottom center',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 22,
              paddingBottom: 16,
              borderBottom: `2px dashed ${THEME.colors.plinthBorder}`,
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: 2.5, color: THEME.colors.textSecondary }}>
              DAILY EXPENSE LOG
            </span>
            <span
              style={{
                fontFamily: THEME.typography.fontMono,
                fontSize: 20,
                fontWeight: 700,
                color: THEME.colors.accentCrimson,
              }}
            >
              ENTRY #284
            </span>
          </div>

          {receipts.slice(0, 3).map((row, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 18px',
                marginBottom: 12,
                borderRadius: 12,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(117, 106, 91, 0.14)',
              }}
            >
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: THEME.colors.textPrimary }}>{row.item}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: THEME.colors.textMuted }}>{row.time}</div>
              </div>
              <div style={{ fontFamily: THEME.typography.fontMono, fontSize: 28, fontWeight: 800, color: THEME.colors.textPrimary }}>
                {row.price}
              </div>
            </div>
          ))}
        </div>

        {/* Hairline Structural Fracture Seam */}
        <svg width="820" height="36" viewBox="0 0 820 36" style={{ overflow: 'visible', zIndex: 12 }}>
          <path
            d="M 10 18 L 160 12 L 260 25 L 410 10 L 540 26 L 680 13 L 810 18"
            fill="none"
            stroke={THEME.colors.accentCrimson}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="860"
            strokeDashoffset={860 * (1 - fractureProgress)}
            opacity={fractureProgress > 0.05 ? 1 : 0}
          />
        </svg>

        {/* Bottom half of receipt ledger */}
        <div
          style={{
            width: '100%',
            background: 'linear-gradient(180deg, #EFEAE0 0%, #E5DDD0 100%)',
            borderRadius: '8px 8px 26px 26px',
            border: `2.5px solid ${fractureProgress > 0.2 ? 'rgba(158, 42, 43, 0.45)' : THEME.colors.plinthBorder}`,
            borderTop: 'none',
            boxShadow: '0 28px 65px rgba(80, 68, 52, 0.20)',
            padding: '22px 42px 36px 42px',
            transform: `translateX(${bottomHalfShiftX}px) rotate(${bottomHalfRotate}deg)`,
            transformOrigin: 'top center',
          }}
        >
          {receipts.slice(3).map((row, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 18px',
                marginBottom: 12,
                borderRadius: 12,
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                border: '1px solid rgba(117, 106, 91, 0.14)',
              }}
            >
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: THEME.colors.textPrimary }}>{row.item}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: THEME.colors.textMuted }}>{row.time}</div>
              </div>
              <div style={{ fontFamily: THEME.typography.fontMono, fontSize: 28, fontWeight: 800, color: THEME.colors.textPrimary }}>
                {row.price}
              </div>
            </div>
          ))}

          {/* Stamped Failure Verdict */}
          <div
            style={{
              marginTop: 28,
              display: 'flex',
              justifyContent: 'center',
              opacity: stampSpring,
              transform: `scale(${interpolate(stampSpring, [0, 1], [1.28, 1])})`,
            }}
          >
            <div
              style={{
                padding: '16px 44px',
                borderRadius: 16,
                backgroundColor: THEME.colors.accentCrimsonLight,
                border: `3px solid ${THEME.colors.accentCrimson}`,
                color: THEME.colors.accentCrimson,
                fontSize: 30,
                fontWeight: 900,
                letterSpacing: 3,
                textTransform: 'uppercase',
              }}
            >
              MICRO-TRACKING FAILS
            </div>
          </div>
        </div>

        {/* Grounded Stone Floor Plinth */}
        <div
          style={{
            marginTop: 34,
            width: 720,
            padding: '18px 34px',
            borderRadius: 18,
            backgroundColor: THEME.colors.plinthStone,
            border: `2px solid ${THEME.colors.plinthBorder}`,
            boxShadow: '0 16px 36px rgba(80, 68, 52, 0.14)',
            textAlign: 'center',
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: 2.5,
            color: THEME.colors.textSecondary,
          }}
        >
          WHY TRADITIONAL EXPENSE TRACKERS COLLAPSE
        </div>
      </div>
    </div>
  );
};
