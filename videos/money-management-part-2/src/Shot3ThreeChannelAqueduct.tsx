import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot3ThreeChannelAqueduct: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Synced to Buster audio (18.500s - 30.667s | 365 frames)
  const enterSpring = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 90 } });
  const intakeSpring = spring({ frame: frame - 35, fps, config: { damping: 13, stiffness: 90 } });
  // "split your paycheck into three simple buckets" at local frame 76
  const pipeDraw = interpolate(frame, [74, 155], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Exact spoken percentage activations:
  // "Fifty percent for your needs" -> 24.90s = local frame 192
  const needsSpring = spring({ frame: frame - 188, fps, config: { damping: 12, stiffness: 95 } });
  // "Thirty percent for your wants" -> 26.76s = local frame 248
  const wantsSpring = spring({ frame: frame - 244, fps, config: { damping: 12, stiffness: 95 } });
  // "And twenty percent for future you" -> 28.54s = local frame 301
  const futureSpring = spring({ frame: frame - 297, fps, config: { damping: 12, stiffness: 95 } });

  const vesselsBaseSpring = spring({ frame: frame - 105, fps, config: { damping: 14, stiffness: 80 } });

  const buckets = [
    {
      title: 'NEEDS',
      pct: '50%',
      subtitle: 'Essentials',
      color: THEME.colors.needsSlate,
      bg: THEME.colors.needsBg,
      fillColor: 'linear-gradient(180deg, rgba(124, 112, 97, 0.45) 0%, rgba(61, 54, 46, 0.72) 100%)',
      fillRatio: 0.78,
      activeSpring: needsSpring,
      icon: (
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
          <path d="M3 10.5L12 3L21 10.5V20C21 20.55 20.55 21 20 21H4C3.45 21 3 20.55 3 20V10.5Z" stroke="#3D362E" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M9 21V13H15V21" stroke="#3D362E" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: 'WANTS',
      pct: '30%',
      subtitle: 'Lifestyle',
      color: THEME.colors.wantsTeal,
      bg: THEME.colors.wantsBg,
      fillColor: 'linear-gradient(180deg, rgba(42, 140, 168, 0.38) 0%, rgba(27, 107, 130, 0.68) 100%)',
      fillRatio: 0.52,
      activeSpring: wantsSpring,
      icon: (
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L14.8 8.2L21.5 9L16.5 13.6L17.9 20.2L12 16.9L6.1 20.2L7.5 13.6L2.5 9L9.2 8.2L12 2Z" stroke="#1B6B82" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: 'FUTURE',
      pct: '20%',
      subtitle: 'Wealth',
      color: THEME.colors.accentGoldDark,
      bg: '#FAF3DF',
      fillColor: 'linear-gradient(180deg, rgba(223, 177, 91, 0.50) 0%, rgba(197, 138, 53, 0.80) 100%)',
      fillRatio: 0.36,
      activeSpring: futureSpring,
      icon: (
        <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="10" width="16" height="11" rx="2.5" stroke="#8F5E1B" strokeWidth="2.2" />
          <path d="M8 10V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V10" stroke="#8F5E1B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="12" cy="15.5" r="1.5" fill="#8F5E1B" />
        </svg>
      ),
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: THEME.layout.safeArea.top + 28,
        paddingLeft: THEME.layout.safeArea.horizontal,
        paddingRight: THEME.layout.safeArea.horizontal,
        fontFamily: THEME.typography.fontSans,
      }}
    >
      {/* 1. Header Pill */}
      <div
        style={{
          opacity: enterSpring,
          padding: '8px 28px',
          borderRadius: 24,
          backgroundColor: THEME.colors.accentEmeraldLight,
          border: `1.5px solid ${THEME.colors.accentEmerald}`,
          color: THEME.colors.accentEmerald,
          fontSize: 21,
          fontWeight: 800,
          letterSpacing: 3,
          textTransform: 'uppercase',
          marginBottom: 18,
        }}
      >
        Skill #2 · The 3-Bucket Split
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
          margin: '0 0 36px 0',
        }}
      >
        Split Payday Into Three Buckets
      </h1>

      {/* 3. Upper Payday Intake Hub */}
      <div
        style={{
          opacity: intakeSpring,
          transform: `scale(${interpolate(intakeSpring, [0, 1], [0.92, 1])})`,
          width: 460,
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF5E6 100%)',
          borderRadius: 24,
          border: `3px solid ${THEME.colors.accentGold}`,
          boxShadow: '0 18px 42px rgba(197, 138, 53, 0.16)',
          padding: '22px 32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: 2.5, color: THEME.colors.textSecondary }}>
          THE MOMENT PAYCHECK ARRIVES
        </div>
        <div style={{ fontFamily: THEME.typography.fontSerif, fontSize: 44, fontWeight: 900, color: THEME.colors.textPrimary, marginTop: 4 }}>
          100% PAYCHECK
        </div>
      </div>

      {/* 4. Precision 3-Channel Brass Aqueduct SVG (dead-center aligned at x=140, x=470, x=800 over 940px) */}
      <svg width="940" height="165" viewBox="0 0 940 165" style={{ overflow: 'visible', zIndex: 5 }}>
        {/* Left Pipe -> Needs (x = 140) */}
        <path
          d="M 470 0 L 470 50 Q 470 82 438 82 L 172 82 Q 140 82 140 114 L 140 165"
          fill="none"
          stroke={needsSpring > 0.15 ? THEME.colors.needsSlate : THEME.colors.accentGold}
          strokeWidth={needsSpring > 0.15 ? 8 : 6}
          strokeDasharray="620"
          strokeDashoffset={620 * (1 - pipeDraw)}
          strokeLinecap="round"
        />
        {/* Center Pipe -> Wants (x = 470) */}
        <path
          d="M 470 0 L 470 165"
          fill="none"
          stroke={wantsSpring > 0.15 ? THEME.colors.wantsTeal : THEME.colors.accentGold}
          strokeWidth={wantsSpring > 0.15 ? 8 : 6}
          strokeDasharray="200"
          strokeDashoffset={200 * (1 - pipeDraw)}
          strokeLinecap="round"
        />
        {/* Right Pipe -> Future You (x = 800) */}
        <path
          d="M 470 0 L 470 50 Q 470 82 502 82 L 768 82 Q 800 82 800 114 L 800 165"
          fill="none"
          stroke={futureSpring > 0.15 ? THEME.colors.accentGoldDark : THEME.colors.accentGold}
          strokeWidth={futureSpring > 0.15 ? 8 : 6}
          strokeDasharray="620"
          strokeDashoffset={620 * (1 - pipeDraw)}
          strokeLinecap="round"
        />
        {/* Center Diverter Valve Hub */}
        <circle cx="470" cy="52" r="18" fill={THEME.colors.accentGold} stroke="#FAF7F0" strokeWidth="4.5" />
      </svg>

      {/* 5. Three Calibrated Vessels Side-by-Side (width: 940px -> 3 x 280px + 2 x 50px gap) */}
      <div
        style={{
          width: 940,
          display: 'flex',
          justifyContent: 'space-between',
          gap: 50,
          opacity: vesselsBaseSpring,
          transform: `translateY(${(1 - vesselsBaseSpring) * 40}px)`,
        }}
      >
        {buckets.map((b, idx) => {
          const fillPct = b.activeSpring * b.fillRatio * 100;
          const cardScale = 0.96 + b.activeSpring * 0.05;
          return (
            <div
              key={idx}
              style={{
                width: 280,
                transform: `scale(${cardScale})`,
                background: 'linear-gradient(180deg, #FAF7F0 0%, #EFEAE0 100%)',
                borderRadius: 28,
                border: `3px solid ${b.activeSpring > 0.2 ? b.color : THEME.colors.plinthBorder}`,
                boxShadow:
                  b.activeSpring > 0.2
                    ? '0 24px 54px rgba(80, 68, 52, 0.22)'
                    : '0 14px 30px rgba(80, 68, 52, 0.10)',
                padding: '28px 20px 32px 20px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              {/* Icon Badge */}
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: '50%',
                  backgroundColor: b.bg,
                  border: `2px solid ${b.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 18,
                }}
              >
                {b.icon}
              </div>

              {/* Monumental Percentage */}
              <div
                style={{
                  fontFamily: THEME.typography.fontSerif,
                  fontSize: 66,
                  fontWeight: 900,
                  color: b.color,
                  lineHeight: 1.0,
                }}
              >
                {b.pct}
              </div>

              <div
                style={{
                  fontSize: 25,
                  fontWeight: 900,
                  letterSpacing: 2.5,
                  color: THEME.colors.textPrimary,
                  marginTop: 10,
                }}
              >
                {b.title}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: THEME.colors.textSecondary,
                  marginBottom: 22,
                }}
              >
                {b.subtitle}
              </div>

              {/* Glass Fill Gauge Inside Vessel */}
              <div
                style={{
                  width: '100%',
                  height: 330,
                  borderRadius: '14px 14px 22px 22px',
                  border: `2.5px solid rgba(117, 106, 91, 0.30)`,
                  backgroundColor: 'rgba(255, 255, 255, 0.65)',
                  padding: 6,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: `${fillPct}%`,
                    background: b.fillColor,
                    borderRadius: '8px 8px 16px 16px',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Shared Floor Stone Plinth */}
      <div
        style={{
          marginTop: 34,
          width: 900,
          padding: '18px 36px',
          borderRadius: 20,
          backgroundColor: THEME.colors.plinthStone,
          border: `2px solid ${THEME.colors.plinthBorder}`,
          boxShadow: '0 16px 38px rgba(80, 68, 52, 0.14)',
          textAlign: 'center',
          fontSize: 21,
          fontWeight: 800,
          letterSpacing: 2.5,
          color: THEME.colors.textSecondary,
        }}
      >
        THREE ISOLATED CHANNELS · ZERO MANUAL TRACKING
      </div>
    </div>
  );
};
