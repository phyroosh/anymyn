import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot1BrokenFormula: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance springs timed to Roger narration (0.000s - 7.333s | 220f)
  const badgeSpring = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 90 } });
  const headlineSpring = spring({ frame: frame - 10, fps, config: { damping: 15, stiffness: 85 } });
  const sublineSpring = spring({ frame: frame - 115, fps, config: { damping: 13, stiffness: 90 } });
  const plinthSpring = spring({ frame: frame - 20, fps, config: { damping: 14, stiffness: 75 } });
  const dishSpring = spring({ frame: frame - 130, fps, config: { damping: 11, stiffness: 95 } });

  // Brass scale tips heavily to SPENDING right at "isn't overspending" (frames 65-110)
  const scaleTilt = interpolate(frame, [65, 110], [0, 18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle camera drift
  const scale = interpolate(frame, [0, 220], [0.985, 1.02], { extrapolateRight: 'clamp' });
  const cameraY = interpolate(frame, [0, 220], [0, -8], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `scale(${scale}) translateY(${cameraY}px)`,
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
      {/* 1. Header Pill */}
      <div
        style={{
          opacity: badgeSpring,
          transform: `translateY(${(1 - badgeSpring) * -15}px)`,
          padding: '8px 26px',
          borderRadius: 24,
          backgroundColor: 'rgba(197, 138, 53, 0.12)',
          border: '1.5px solid rgba(197, 138, 53, 0.35)',
          color: THEME.colors.accentGold,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: 3,
          textTransform: 'uppercase',
          marginBottom: 20,
        }}
      >
        Money Management · Part 01
      </div>

      {/* 2. Monumental Serif Headline */}
      <h1
        style={{
          opacity: headlineSpring,
          transform: `translateY(${(1 - headlineSpring) * 24}px)`,
          fontFamily: THEME.typography.fontSerif,
          fontSize: 66,
          fontWeight: 800,
          color: THEME.colors.textPrimary,
          textAlign: 'center',
          maxWidth: 940,
          lineHeight: 1.16,
          margin: '0 0 14px 0',
          letterSpacing: -0.8,
        }}
      >
        The biggest mistake isn’t overspending.
      </h1>

      <div
        style={{
          opacity: sublineSpring,
          transform: `translateY(${(1 - sublineSpring) * 20}px)`,
          fontFamily: THEME.typography.fontSerif,
          fontSize: 58,
          fontWeight: 800,
          color: THEME.colors.accentCrimson,
          textAlign: 'center',
          marginBottom: 54,
        }}
      >
        It’s saving whatever is left.
      </div>

      {/* 3. Grounded Monolithic Ivory Plinth & Physical Scale */}
      <div
        style={{
          width: 900,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: plinthSpring,
          transform: `translateY(${(1 - plinthSpring) * 70}px)`,
        }}
      >
        <div
          style={{
            width: '100%',
            background: 'linear-gradient(180deg, #FAF7F0 0%, #EFEAE0 100%)',
            borderRadius: 28,
            border: `2.5px solid ${THEME.colors.plinthBorder}`,
            boxShadow: '0 28px 65px rgba(80, 68, 52, 0.18), inset 0 2px 12px rgba(255, 255, 255, 0.9)',
            padding: '44px 40px 48px 40px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: 3,
              color: THEME.colors.textSecondary,
              textTransform: 'uppercase',
              marginBottom: 28,
            }}
          >
            The Broken Default Equation
          </div>

          {/* Engraved Equation Slate */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              fontSize: 34,
              fontWeight: 800,
              color: THEME.colors.textPrimary,
              marginBottom: 34,
            }}
          >
            <span style={{ backgroundColor: THEME.colors.bgFloor, padding: '14px 24px', borderRadius: 12 }}>
              INCOME
            </span>
            <span style={{ color: THEME.colors.textMuted, fontSize: 40 }}>−</span>
            <span
              style={{
                backgroundColor: THEME.colors.accentCrimsonLight,
                color: THEME.colors.accentCrimson,
                padding: '14px 24px',
                borderRadius: 12,
                border: `1.5px solid rgba(158, 42, 43, 0.35)`,
              }}
            >
              SPENDING
            </span>
            <span style={{ color: THEME.colors.textMuted, fontSize: 40 }}>=</span>
            <span
              style={{
                backgroundColor: '#FFFFFF',
                color: THEME.colors.textSecondary,
                padding: '14px 24px',
                borderRadius: 12,
                border: `2px dashed ${THEME.colors.accentCrimson}`,
              }}
            >
              SAVINGS?
            </span>
          </div>

          {/* Custom Brass Balance Scale SVG */}
          <svg width="760" height="400" viewBox="0 0 760 400">
            <defs>
              <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#DFB15B" />
                <stop offset="50%" stopColor="#C58A35" />
                <stop offset="100%" stopColor="#8F5E1B" />
              </linearGradient>
              <linearGradient id="crimsonBlock" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B83B3D" />
                <stop offset="100%" stopColor="#821F21" />
              </linearGradient>
            </defs>

            {/* Base Pedestal */}
            <rect x="290" y="345" width="180" height="22" rx="8" fill="url(#brassGrad)" />
            <rect x="366" y="110" width="28" height="238" rx="4" fill="url(#brassGrad)" />
            <circle cx="380" cy="110" r="16" fill="#241F19" stroke="#DFB15B" strokeWidth="4" />

            {/* Pivoting Scale Beam */}
            <g transform={`rotate(${-scaleTilt}, 380, 110)`}>
              {/* Beam */}
              <rect x="130" y="102" width="500" height="14" rx="7" fill="url(#brassGrad)" />
              <circle cx="155" cy="109" r="7" fill="#241F19" />
              <circle cx="605" cy="109" r="7" fill="#241F19" />

              {/* Left Pan (Spending - Drops Heavy) */}
              <g transform={`translate(155, 109) rotate(${scaleTilt})`}>
                <line x1="0" y1="0" x2="-68" y2="128" stroke="#8C7E6C" strokeWidth="3" />
                <line x1="0" y1="0" x2="68" y2="128" stroke="#8C7E6C" strokeWidth="3" />
                <path d="M -82 128 Q 0 154 82 128 Z" fill="url(#brassGrad)" />
                {/* Heavy Expense Weight Block with generous padding */}
                <rect x="-58" y="68" width="116" height="60" rx="10" fill="url(#crimsonBlock)" />
                <text x="0" y="104" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800" fontFamily="sans-serif">
                  97% SPENT
                </text>
              </g>

              {/* Right Pan (Savings - Lifted Empty) */}
              <g transform={`translate(605, 109) rotate(${scaleTilt})`}>
                <line x1="0" y1="0" x2="-68" y2="128" stroke="#8C7E6C" strokeWidth="3" />
                <line x1="0" y1="0" x2="68" y2="128" stroke="#8C7E6C" strokeWidth="3" />
                <path d="M -82 128 Q 0 154 82 128 Z" fill="url(#brassGrad)" />
                {/* Hollow Dashed Ghost Outline centered clear of wires */}
                <rect
                  x="-48"
                  y="90"
                  width="96"
                  height="34"
                  rx="7"
                  fill="#FAF7F0"
                  fillOpacity="0.8"
                  stroke={THEME.colors.textMuted}
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                <text x="0" y="112" textAnchor="middle" fill={THEME.colors.textSecondary} fontSize="13" fontWeight="800" fontFamily="sans-serif">
                  LEFTOVERS
                </text>
              </g>
            </g>
          </svg>

          {/* Clattering Warning Result Pill */}
          <div
            style={{
              opacity: dishSpring,
              transform: `scale(${interpolate(dishSpring, [0, 1], [0.85, 1])})`,
              marginTop: 28,
              backgroundColor: THEME.colors.accentCrimsonLight,
              border: `2px solid ${THEME.colors.accentCrimson}`,
              borderRadius: 50,
              padding: '16px 38px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke={THEME.colors.accentCrimson} strokeWidth="2.5" />
              <line x1="12" y1="7" x2="12" y2="13" stroke={THEME.colors.accentCrimson} strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="12" cy="16.8" r="1.5" fill={THEME.colors.accentCrimson} />
            </svg>
            <span
              style={{
                fontSize: 23,
                fontWeight: 800,
                color: THEME.colors.accentCrimson,
                letterSpacing: 1.5,
              }}
            >
              END OF MONTH RESULT: ALMOST ₹0 SAVED
            </span>
          </div>
        </div>

        {/* Stone Architectural Base Pedestal grounding plinth to perspective floor */}
        <div
          style={{
            width: 800,
            height: 92,
            borderRadius: '0 0 24px 24px',
            background: 'linear-gradient(180deg, #E7DEC9 0%, #DDD1B8 100%)',
            borderLeft: `2px solid ${THEME.colors.plinthBorder}`,
            borderRight: `2px solid ${THEME.colors.plinthBorder}`,
            borderBottom: `2px solid ${THEME.colors.plinthBorder}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 4,
            color: THEME.colors.textSecondary,
          }}
        >
          CASHFLOW PRIORITY AUDIT
        </div>

        {/* Ground Contact Shadow */}
        <div
          style={{
            width: 840,
            height: 32,
            borderRadius: '50%',
            backgroundColor: THEME.colors.shadowContact,
            filter: 'blur(12px)',
            marginTop: -12,
          }}
        />
      </div>
    </div>
  );
};
