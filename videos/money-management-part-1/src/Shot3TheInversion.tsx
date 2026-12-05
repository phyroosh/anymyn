import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot3TheInversion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrances synced to Roger audio (25.000s - 34.800s | 294 frames)
  const enterSpring = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 85 } });
  const flipProgress = interpolate(frame, [62, 108], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const spendFirstFade = spring({ frame: frame - 130, fps, config: { damping: 14, stiffness: 85 } });
  const spendAfterFade = spring({ frame: frame - 210, fps, config: { damping: 12, stiffness: 95 } });

  // 3D rotation angle for the mechanical slate inversion
  const rotateY = interpolate(flipProgress, [0, 1], [0, 180]);
  const isFlipped = rotateY >= 90;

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
      {/* 1. Category Badge */}
      <div
        style={{
          opacity: enterSpring,
          padding: '8px 26px',
          borderRadius: 24,
          backgroundColor: 'rgba(22, 132, 95, 0.12)',
          border: '1.5px solid rgba(22, 132, 95, 0.35)',
          color: THEME.colors.accentEmerald,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 3,
          textTransform: 'uppercase',
          marginBottom: 20,
        }}
      >
        Skill #1 · Reverse The Order
      </div>

      {/* 2. Serif Headline Sequence */}
      <h1
        style={{
          opacity: enterSpring,
          transform: `translateY(${(1 - enterSpring) * 20}px)`,
          fontFamily: THEME.typography.fontSerif,
          fontSize: 60,
          fontWeight: 800,
          color: THEME.colors.textPrimary,
          textAlign: 'center',
          maxWidth: 940,
          lineHeight: 1.18,
          margin: '0 0 12px 0',
        }}
      >
        <span style={{ opacity: interpolate(spendFirstFade, [0, 1], [0.4, 1]) }}>
          Don’t save after spending.
        </span>
      </h1>

      <div
        style={{
          opacity: spendAfterFade,
          transform: `translateY(${(1 - spendAfterFade) * 20}px)`,
          fontFamily: THEME.typography.fontSerif,
          fontSize: 64,
          fontWeight: 900,
          color: THEME.colors.accentEmerald,
          textAlign: 'center',
          marginBottom: 56,
        }}
      >
        Spend after saving.
      </div>

      {/* 3. Rotating Mechanical Stone Slate Plinth */}
      <div
        style={{
          width: 920,
          perspective: 1400,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            height: 520,
            borderRadius: 32,
            background: isFlipped
              ? 'linear-gradient(180deg, #FAFDFB 0%, #EDF7F2 100%)'
              : 'linear-gradient(180deg, #FAF7F0 0%, #EFEAE0 100%)',
            border: `3px solid ${isFlipped ? THEME.colors.accentEmerald : THEME.colors.plinthBorder}`,
            boxShadow: isFlipped
              ? '0 30px 70px rgba(22, 132, 95, 0.2), inset 0 2px 14px rgba(255, 255, 255, 0.9)'
              : '0 24px 60px rgba(80, 68, 52, 0.14)',
            transform: `rotateY(${isFlipped ? rotateY - 180 : rotateY}deg)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 36px',
          }}
        >
          {!isFlipped ? (
            /* FRONT FACE: Old Broken Formula before inversion */
            <>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: 3,
                  color: THEME.colors.accentCrimson,
                  textTransform: 'uppercase',
                  marginBottom: 32,
                }}
              >
                OLD HABIT (BROKEN ORDER)
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 16,
                  fontSize: 34,
                  fontWeight: 800,
                }}
              >
                <span style={{ backgroundColor: THEME.colors.bgFloor, padding: '16px 26px', borderRadius: 14 }}>
                  INCOME
                </span>
                <span style={{ color: THEME.colors.textMuted, fontSize: 42 }}>−</span>
                <span
                  style={{
                    backgroundColor: THEME.colors.accentCrimsonLight,
                    color: THEME.colors.accentCrimson,
                    padding: '16px 26px',
                    borderRadius: 14,
                  }}
                >
                  SPENDING
                </span>
                <span style={{ color: THEME.colors.textMuted, fontSize: 42 }}>=</span>
                <span
                  style={{
                    backgroundColor: '#FFFFFF',
                    color: THEME.colors.textSecondary,
                    padding: '16px 26px',
                    borderRadius: 14,
                    border: `2px dashed ${THEME.colors.accentCrimson}`,
                  }}
                >
                  SAVINGS
                </span>
              </div>
            </>
          ) : (
            /* BACK FACE: Inverted Golden Wealth Formula */
            <>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: 3,
                  color: THEME.colors.accentEmerald,
                  textTransform: 'uppercase',
                  marginBottom: 36,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12L10 17L19 7"
                    stroke={THEME.colors.accentEmerald}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>THE GOLDEN WEALTH EQUATION</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 14,
                  fontSize: 28,
                  fontWeight: 900,
                }}
              >
                <span
                  style={{
                    backgroundColor: '#FFFFFF',
                    color: THEME.colors.textPrimary,
                    padding: '20px 26px',
                    borderRadius: 16,
                    border: `2px solid ${THEME.colors.plinthBorder}`,
                    textAlign: 'center',
                  }}
                >
                  INCOME
                </span>
                <span style={{ color: THEME.colors.textMuted, fontSize: 40 }}>−</span>
                <span
                  style={{
                    backgroundColor: THEME.colors.accentEmerald,
                    color: '#FFFFFF',
                    padding: '16px 26px',
                    borderRadius: 16,
                    boxShadow: '0 10px 24px rgba(22, 132, 95, 0.3)',
                    textAlign: 'center',
                    lineHeight: 1.25,
                  }}
                >
                  SAVINGS<br />FIRST
                </span>
                <span style={{ color: THEME.colors.textMuted, fontSize: 40 }}>=</span>
                <span
                  style={{
                    backgroundColor: '#FAF5EA',
                    color: THEME.colors.accentGoldDark,
                    padding: '16px 26px',
                    borderRadius: 16,
                    border: `2.5px solid ${THEME.colors.accentGold}`,
                    boxShadow: '0 8px 20px rgba(197, 138, 53, 0.18)',
                    textAlign: 'center',
                    lineHeight: 1.25,
                  }}
                >
                  GUILT-FREE<br />SPENDING
                </span>
              </div>

              {/* Psychological Axiom */}
              <div
                style={{
                  marginTop: 48,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 18,
                  padding: '24px 32px',
                  border: `1.5px solid ${THEME.colors.plinthBorder}`,
                  maxWidth: 780,
                  textAlign: 'center',
                  fontSize: 24,
                  fontWeight: 600,
                  color: THEME.colors.textPrimary,
                  lineHeight: 1.4,
                }}
              >
                Changing the sequence removes willpower from the equation.
              </div>
            </>
          )}
        </div>

        {/* Architectural Stone Pedestal Column grounding tablet to studio floor */}
        <div
          style={{
            width: 340,
            height: 150,
            background: 'linear-gradient(180deg, #E8DFCE 0%, #D9CEB8 100%)',
            borderLeft: `2.5px solid ${THEME.colors.plinthBorder}`,
            borderRight: `2.5px solid ${THEME.colors.plinthBorder}`,
            borderBottom: `2.5px solid ${THEME.colors.plinthBorder}`,
            borderRadius: '0 0 20px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 3.5,
            color: THEME.colors.textSecondary,
          }}
        >
          ORDER OF OPERATIONS
        </div>

        {/* Ground Contact Shadow */}
        <div
          style={{
            width: 440,
            height: 30,
            borderRadius: '50%',
            backgroundColor: THEME.colors.shadowContact,
            filter: 'blur(12px)',
            marginTop: -10,
          }}
        />
      </div>
    </div>
  );
};
