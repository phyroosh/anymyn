import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot6TheResolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrances synced to Roger audio (60.100s - 69.500s | 282 frames)
  const enterSpring = spring({ frame: frame - 4, fps, config: { damping: 15, stiffness: 80 } });
  const stampSpring = spring({ frame: frame - 142, fps, config: { damping: 11, mass: 1.1, stiffness: 105 } });
  const footerSpring = spring({ frame: frame - 195, fps, config: { damping: 14, stiffness: 80 } });

  // Volumetric halo breathing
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
          background: 'radial-gradient(circle, rgba(197, 138, 53, 0.20) 0%, rgba(243, 239, 229, 0) 68%)',
          transform: `scale(${haloScale})`,
          pointerEvents: 'none',
        }}
      />

      {/* 2. Opening Contrast Statement (frames 0-135) */}
      <div
        style={{
          opacity: enterSpring,
          transform: `translateY(${(1 - enterSpring) * 24}px)`,
          textAlign: 'center',
          maxWidth: 880,
          marginBottom: 48,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 3.5,
            color: THEME.colors.textSecondary,
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          THE NON-NEGOTIABLE PRINCIPLE
        </div>
        <div
          style={{
            fontFamily: THEME.typography.fontSerif,
            fontSize: 48,
            fontWeight: 700,
            color: THEME.colors.textPrimary,
            lineHeight: 1.25,
          }}
        >
          Don’t let your bills get paid first while your future gets the leftovers.
        </div>
      </div>

      {/* 3. Monumental Gold Medallion Stamp (slams in at "Pay yourself first", frame 142) */}
      <div
        style={{
          opacity: stampSpring,
          transform: `scale(${interpolate(stampSpring, [0, 1], [1.22, 1])})`,
          width: 880,
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FAF7EE 100%)',
          borderRadius: 34,
          border: `4px solid ${THEME.colors.accentGold}`,
          boxShadow: '0 32px 80px rgba(197, 138, 53, 0.28), 0 12px 30px rgba(80, 68, 52, 0.10)',
          padding: '58px 48px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 10,
        }}
      >
        {/* Architectural Gold Crest SVG */}
        <svg width="84" height="84" viewBox="0 0 84 84" fill="none" style={{ marginBottom: 20 }}>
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
            #1
          </text>
        </svg>

        <div
          style={{
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 4,
            color: THEME.colors.accentGoldDark,
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          RULE NUMBER ONE
        </div>

        <div
          style={{
            fontFamily: THEME.typography.fontSerif,
            fontSize: 74,
            fontWeight: 900,
            lineHeight: 1.08,
            color: THEME.colors.textPrimary,
            letterSpacing: -1,
            marginBottom: 26,
          }}
        >
          PAY YOURSELF
          <div style={{ color: THEME.colors.accentGold }}>FIRST.</div>
        </div>

        <div
          style={{
            width: 140,
            height: 4,
            backgroundColor: THEME.colors.accentGold,
            borderRadius: 2,
            marginBottom: 26,
          }}
        />

        {/* 4. Final Resolution Line synced to "let the rest of your life adjust" */}
        <div
          style={{
            opacity: footerSpring,
            transform: `translateY(${(1 - footerSpring) * 14}px)`,
            fontFamily: THEME.typography.fontSerif,
            fontSize: 34,
            fontWeight: 700,
            color: THEME.colors.textPrimary,
            lineHeight: 1.35,
          }}
        >
          And let the rest of your life adjust.
        </div>
      </div>

      {/* Ground Contact Shadow */}
      <div
        style={{
          opacity: stampSpring,
          width: 780,
          height: 30,
          borderRadius: '50%',
          backgroundColor: THEME.colors.shadowContact,
          filter: 'blur(12px)',
          marginTop: 14,
        }}
      />

      {/* 5. Series Emblem Pill */}
      <div
        style={{
          opacity: footerSpring,
          marginTop: 40,
          backgroundColor: '#FAF7F0',
          border: `1.5px solid ${THEME.colors.plinthBorder}`,
          borderRadius: 40,
          padding: '12px 34px',
          fontSize: 20,
          fontWeight: 800,
          color: THEME.colors.textSecondary,
          letterSpacing: 2.5,
          textTransform: 'uppercase',
        }}
      >
        ANYMYN · MONEY MANAGEMENT SKILLS PART 1
      </div>
    </div>
  );
};
