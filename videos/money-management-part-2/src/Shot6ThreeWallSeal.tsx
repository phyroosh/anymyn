import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot6ThreeWallSeal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Synced to Buster audio (50.400s - 57.900s | 225 frames)
  const enterSpring = spring({ frame: frame - 3, fps, config: { damping: 14, stiffness: 90 } });
  // "Build three clear walls for your money" -> 52.96s = local frame 77
  const wallsSpring = spring({ frame: frame - 74, fps, config: { damping: 12, stiffness: 105 } });
  // "and let the buckets do the budgeting" -> 55.50s = local frame 153
  const stampSpring = spring({ frame: frame - 140, fps, config: { damping: 11, mass: 1.05, stiffness: 110 } });
  const footerSpring = spring({ frame: frame - 165, fps, config: { damping: 14, stiffness: 85 } });

  const haloScale = Math.sin(frame * 0.08) * 0.04 + 1.0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        paddingLeft: THEME.layout.safeArea.horizontal,
        paddingRight: THEME.layout.safeArea.horizontal,
        fontFamily: THEME.typography.fontSans,
      }}
    >
      {/* 1. Volumetric Golden Studio Halo */}
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(197, 138, 53, 0.22) 0%, rgba(243, 239, 229, 0) 68%)',
          transform: `scale(${haloScale})`,
          pointerEvents: 'none',
        }}
      />

      {/* 2. Opening Action Statement */}
      <div
        style={{
          opacity: enterSpring,
          transform: `translateY(${(1 - enterSpring) * 20}px)`,
          textAlign: 'center',
          maxWidth: 880,
          marginBottom: 38,
          zIndex: 5,
        }}
      >
        <div
          style={{
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: 3.5,
            color: THEME.colors.textSecondary,
            textTransform: 'uppercase',
            marginBottom: 12,
          }}
        >
          STOP CHASING EVERY RECEIPT
        </div>
        <div
          style={{
            fontFamily: THEME.typography.fontSerif,
            fontSize: 48,
            fontWeight: 800,
            color: THEME.colors.textPrimary,
            lineHeight: 1.22,
          }}
        >
          Build three clear walls for your money.
        </div>
      </div>

      {/* 3. Three Architectural Pillar Bars Locking In Above Crest */}
      <div
        style={{
          opacity: wallsSpring,
          transform: `translateY(${(1 - wallsSpring) * 26}px)`,
          width: 860,
          display: 'flex',
          gap: 20,
          marginBottom: 32,
          zIndex: 8,
        }}
      >
        {[
          { label: '50% NEEDS', bg: THEME.colors.needsBg, border: THEME.colors.needsSlate, text: THEME.colors.needsSlate },
          { label: '30% WANTS', bg: THEME.colors.wantsBg, border: THEME.colors.wantsTeal, text: THEME.colors.wantsTeal },
          { label: '20% FUTURE', bg: '#FAF3DF', border: THEME.colors.accentGold, text: THEME.colors.accentGoldDark },
        ].map((pill, idx) => (
          <div
            key={idx}
            style={{
              flex: 1,
              padding: '18px 14px',
              borderRadius: 20,
              backgroundColor: pill.bg,
              border: `3px solid ${pill.border}`,
              textAlign: 'center',
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: 1.5,
              color: pill.text,
              boxShadow: '0 12px 28px rgba(80, 68, 52, 0.12)',
            }}
          >
            {pill.label}
          </div>
        ))}
      </div>

      {/* 4. Monumental Gold Medallion Stamp (RULE #2) */}
      <div
        style={{
          opacity: stampSpring,
          transform: `scale(${interpolate(stampSpring, [0, 1], [1.20, 1])})`,
          width: 880,
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF7EE 100%)',
          borderRadius: 34,
          border: `4px solid ${THEME.colors.accentGold}`,
          boxShadow: '0 32px 80px rgba(197, 138, 53, 0.28), 0 12px 30px rgba(80, 68, 52, 0.10)',
          padding: '50px 46px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 10,
        }}
      >
        <svg width="84" height="84" viewBox="0 0 84 84" fill="none" style={{ marginBottom: 18 }}>
          <circle cx="42" cy="42" r="38" fill="#FAF5EA" stroke={THEME.colors.accentGold} strokeWidth="3.5" />
          <circle cx="42" cy="42" r="30" stroke={THEME.colors.accentGold} strokeWidth="1.5" strokeDasharray="4 4" />
          <text
            x="42"
            y="51"
            textAnchor="middle"
            fill={THEME.colors.accentGoldDark}
            fontSize="30"
            fontWeight="900"
            fontFamily="serif"
          >
            #2
          </text>
        </svg>

        <div
          style={{
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 4,
            color: THEME.colors.accentGoldDark,
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          RULE NUMBER TWO
        </div>

        <div
          style={{
            fontFamily: THEME.typography.fontSerif,
            fontSize: 70,
            fontWeight: 900,
            lineHeight: 1.08,
            color: THEME.colors.textPrimary,
            letterSpacing: -1,
            marginBottom: 24,
          }}
        >
          LET THE BUCKETS
          <div style={{ color: THEME.colors.accentGold }}>DO THE BUDGETING.</div>
        </div>

        <div
          style={{
            width: 140,
            height: 4,
            backgroundColor: THEME.colors.accentGold,
            borderRadius: 2,
            marginBottom: 24,
          }}
        />

        <div
          style={{
            opacity: footerSpring,
            transform: `translateY(${(1 - footerSpring) * 14}px)`,
            fontFamily: THEME.typography.fontSerif,
            fontSize: 32,
            fontWeight: 700,
            color: THEME.colors.textPrimary,
            lineHeight: 1.35,
            maxWidth: 740,
          }}
        >
          No daily spreadsheets. Zero guilt. Total control.
        </div>
      </div>

      {/* 5. Series Footer & Compliant Educational Disclaimer */}
      <div
        style={{
          marginTop: 34,
          opacity: footerSpring,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          zIndex: 5,
        }}
      >
        <div
          style={{
            padding: '10px 30px',
            borderRadius: 30,
            backgroundColor: 'rgba(197, 138, 53, 0.14)',
            border: '1.5px solid rgba(197, 138, 53, 0.40)',
            color: THEME.colors.accentGoldDark,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 3,
            textTransform: 'uppercase',
          }}
        >
          ANYMYN · MONEY MANAGEMENT SKILLS · PART 2
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 600,
            color: THEME.colors.textMuted,
            textAlign: 'center',
            maxWidth: 780,
          }}
        >
          Educational illustration only; not individualized financial or tax advice.
        </div>
      </div>
    </div>
  );
};
