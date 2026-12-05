import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot2UpwardRatchet: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Salary level surges from ₹60,000 to ₹80,000 between frame 15 and 75
  const salaryHeight = interpolate(
    frame,
    [15, 75],
    [320, 520],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const displayedSalary = Math.round(
    interpolate(frame, [15, 75], [60000, 80000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Unconscious expense creep fills the gap between frame 80 and 190
  const expenseCreepHeight = interpolate(
    frame,
    [80, 190],
    [220, 500],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Amber warning pulse as expenses reach peak
  const isCapped = frame >= 180;
  const amberPulse = isCapped
    ? 0.7 + 0.3 * Math.sin((frame - 180) * 0.15)
    : 0.7;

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
      {/* 1. Single Primary Headline */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          opacity: entrance,
          transform: `translateY(${(1 - entrance) * 25}px)`,
          zIndex: 10,
        }}
      >
        <h1
          style={{
            fontSize: 64,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.15,
            maxWidth: 960,
            letterSpacing: '-0.01em',
          }}
        >
          {isCapped ? (
            <>
              Expenses <span style={{ color: THEME.colors.accentAmber }}>Expand To Match</span>
            </>
          ) : (
            <>
              Income Jumps to <span style={{ color: THEME.colors.brassGold }}>₹{displayedSalary.toLocaleString()}</span>
            </>
          )}
        </h1>
      </div>

      {/* 2. Visual Centerpiece: Dual Glass Fluid Columns (Income Column vs Expanding Expense Column) */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          gap: 60,
          marginTop: 100,
          height: 600,
          width: 720,
          zIndex: 5,
        }}
      >
        {/* Column 1: Income Gauge (Glass Cylinder with Gold Level) */}
        <div
          style={{
            width: 280,
            height: 560,
            borderRadius: 24,
            background: 'rgba(255, 255, 255, 0.55)',
            border: `3px solid rgba(117, 106, 91, 0.3)`,
            boxShadow: '0 20px 50px rgba(50, 42, 30, 0.12), inset 0 2px 8px rgba(255,255,255,0.8)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          {/* Liquid Gold Income Fill */}
          <div
            style={{
              width: '100%',
              height: salaryHeight,
              background: `linear-gradient(180deg, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 60%, ${THEME.colors.brassGoldDark} 100%)`,
              boxShadow: 'inset 0 4px 10px rgba(255,255,255,0.7)',
              transition: 'height 0.05s linear',
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              paddingTop: 16,
            }}
          >
            <span
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 36,
                fontWeight: 700,
                color: '#2A1C08',
              }}
            >
              ₹{displayedSalary.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Column 2: Unconscious Lifestyle Creep (Rising Amber Wave swallowing the gain) */}
        <div
          style={{
            width: 280,
            height: 560,
            borderRadius: 24,
            background: 'rgba(255, 255, 255, 0.55)',
            border: `3px solid rgba(117, 106, 91, 0.3)`,
            boxShadow: '0 20px 50px rgba(50, 42, 30, 0.12), inset 0 2px 8px rgba(255,255,255,0.8)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
          {/* Swelling Amber Expense Fluid */}
          <div
            style={{
              width: '100%',
              height: expenseCreepHeight,
              background: `linear-gradient(180deg, ${THEME.colors.accentAmberLight} 0%, ${THEME.colors.accentAmber} 60%, #92400E 100%)`,
              opacity: amberPulse,
              boxShadow: 'inset 0 4px 10px rgba(255,255,255,0.6)',
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              paddingTop: 16,
            }}
          >
            <span
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 34,
                fontWeight: 700,
                color: '#451A03',
              }}
            >
              Lifestyle
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
