import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { THEME } from './theme';

export const Shot2LeftoverTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrances synced to Roger audio (7.333s - 25.000s | 530 frames)
  const enterSpring = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 85 } });
  const axiomSpring = spring({ frame: frame - 418, fps, config: { damping: 13, stiffness: 85 } });

  // Calendar day marches 01 -> 28 timed cleanly to "by day 28" (~local frame 305)
  const calendarDay = Math.floor(
    interpolate(frame, [25, 85, 130, 170, 305], [1, 3, 12, 18, 28], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Account balance draining cleanly with each spoken expense
  const balance = Math.floor(
    interpolate(
      frame,
      [15, 40, 88, 118, 126, 152, 165, 345],
      [0, 50000, 50000, 25000, 25000, 13000, 13000, 1500],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }
    )
  );

  // Liquid column height (max 420px at 50k -> 28px at 1.5k)
  const liquidHeight = interpolate(
    frame,
    [15, 40, 88, 118, 126, 152, 165, 345],
    [0, 420, 420, 210, 210, 112, 112, 28],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Outgoing stream animations synced to speech cues
  const rentSpring = spring({ frame: frame - 88, fps, config: { damping: 13, stiffness: 90 } });
  const foodSpring = spring({ frame: frame - 124, fps, config: { damping: 13, stiffness: 90 } });
  const leakSpring = spring({ frame: frame - 160, fps, config: { damping: 13, stiffness: 90 } });

  const isCriticalLow = frame >= 345 && balance <= 1500;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: THEME.layout.safeArea.top - 10,
        paddingLeft: THEME.layout.safeArea.horizontal,
        paddingRight: THEME.layout.safeArea.horizontal,
        fontFamily: THEME.typography.fontSans,
      }}
    >
      {/* 1. Architectural Calendar Pill */}
      <div
        style={{
          opacity: enterSpring,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          backgroundColor: isCriticalLow ? THEME.colors.accentCrimsonLight : '#FAF7F0',
          padding: '10px 28px',
          borderRadius: 40,
          border: `2px solid ${isCriticalLow ? THEME.colors.accentCrimson : THEME.colors.plinthBorder}`,
          boxShadow: '0 8px 20px rgba(80, 68, 52, 0.08)',
          marginBottom: 18,
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect
            x="3"
            y="4"
            width="18"
            height="17"
            rx="3"
            stroke={isCriticalLow ? THEME.colors.accentCrimson : THEME.colors.accentGold}
            strokeWidth="2.2"
          />
          <line
            x1="3"
            y1="9.5"
            x2="21"
            y2="9.5"
            stroke={isCriticalLow ? THEME.colors.accentCrimson : THEME.colors.accentGold}
            strokeWidth="2.2"
          />
          <line x1="8" y1="2" x2="8" y2="5.5" stroke={isCriticalLow ? THEME.colors.accentCrimson : THEME.colors.accentGold} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="16" y1="2" x2="16" y2="5.5" stroke={isCriticalLow ? THEME.colors.accentCrimson : THEME.colors.accentGold} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <span
          style={{
            fontSize: 22,
            fontWeight: 800,
            color: isCriticalLow ? THEME.colors.accentCrimson : THEME.colors.textPrimary,
            letterSpacing: 2.5,
          }}
        >
          DAY {calendarDay.toString().padStart(2, '0')} OF 30
        </span>
      </div>

      {/* 2. Serif Hero Title */}
      <h1
        style={{
          opacity: enterSpring,
          transform: `translateY(${(1 - enterSpring) * 24}px)`,
          fontFamily: THEME.typography.fontSerif,
          fontSize: 60,
          fontWeight: 800,
          color: THEME.colors.textPrimary,
          textAlign: 'center',
          maxWidth: 940,
          lineHeight: 1.15,
          margin: '0 0 42px 0',
        }}
      >
        The Checking Account Drain
      </h1>

      {/* 3. Main Stage: Glass Cylinder + Outgoing Expense Plinths */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 36,
          width: 940,
          height: 760,
        }}
      >
        {/* Left: Machined Glass Checking Vessel on Stone Base */}
        <div
          style={{
            width: 380,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: enterSpring,
          }}
        >
          {/* Vessel Body */}
          <div
            style={{
              width: 340,
              height: 580,
              borderRadius: 28,
              backgroundColor: 'rgba(255, 255, 255, 0.72)',
              border: `2.5px solid ${isCriticalLow ? 'rgba(158, 42, 43, 0.45)' : 'rgba(197, 138, 53, 0.45)'}`,
              boxShadow: '0 24px 55px rgba(80, 68, 52, 0.14), inset 0 2px 14px rgba(255, 255, 255, 0.9)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              paddingTop: 32,
              backdropFilter: 'blur(10px)',
            }}
          >
            <div style={{ fontSize: 17, fontWeight: 800, color: THEME.colors.textSecondary, letterSpacing: 2 }}>
              CHECKING BALANCE
            </div>
            <div
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 54,
                fontWeight: 900,
                color: isCriticalLow ? THEME.colors.accentCrimson : THEME.colors.textPrimary,
                marginTop: 8,
                zIndex: 5,
              }}
            >
              ₹{balance.toLocaleString('en-IN')}
            </div>

            {/* Scale graduation ticks on left wall */}
            <svg
              width="340"
              height="440"
              style={{ position: 'absolute', bottom: 0, left: 0, pointerEvents: 'none', zIndex: 4 }}
            >
              {[100, 200, 300, 400].map((yPos, idx) => (
                <g key={idx}>
                  <line x1="0" y1={440 - yPos} x2="22" y2={440 - yPos} stroke="rgba(117,106,91,0.35)" strokeWidth="2" />
                  <text x="28" y={445 - yPos} fill="rgba(117,106,91,0.55)" fontSize="13" fontWeight="700">
                    ₹{(idx + 1) * 10}k
                  </text>
                </g>
              ))}
            </svg>

            {/* Dynamic Golden -> Crimson Fluid Column */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: liquidHeight,
                background: isCriticalLow
                  ? 'linear-gradient(180deg, rgba(158, 42, 43, 0.25) 0%, rgba(158, 42, 43, 0.4) 100%)'
                  : 'linear-gradient(180deg, rgba(223, 177, 91, 0.55) 0%, rgba(197, 138, 53, 0.85) 100%)',
                borderTop: `3.5px solid ${isCriticalLow ? THEME.colors.accentCrimson : THEME.colors.accentGold}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />

            {/* Lonely Remaining Coin at bottom on Day 28 */}
            {isCriticalLow && (
              <div
                style={{
                  position: 'absolute',
                  bottom: 34,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  zIndex: 6,
                }}
              >
                <svg width="34" height="34" viewBox="0 0 34 34">
                  <circle cx="17" cy="17" r="15" fill="#DFB15B" stroke="#8F5E1B" strokeWidth="2.5" />
                  <text x="17" y="22" textAnchor="middle" fill="#5C3E0E" fontSize="16" fontWeight="900">₹</text>
                </svg>
                <span style={{ fontSize: 22, fontWeight: 900, color: THEME.colors.accentCrimson }}>
                  ONLY ₹1,500 LEFT
                </span>
              </div>
            )}
          </div>

          {/* Stone Plinth Base */}
          <div
            style={{
              width: 370,
              height: 54,
              borderRadius: 14,
              background: 'linear-gradient(180deg, #F0EAE1 0%, #E3D9C9 100%)',
              border: `2px solid ${THEME.colors.plinthBorder}`,
              marginTop: 10,
            }}
          />
          <div
            style={{
              width: 350,
              height: 26,
              borderRadius: '50%',
              backgroundColor: THEME.colors.shadowContact,
              filter: 'blur(10px)',
              marginTop: -10,
            }}
          />
        </div>

        {/* Right: Siphoning Expense Blocks */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 26,
            paddingBottom: 60,
          }}
        >
          {/* Block 1: Rent & Bills */}
          <div
            style={{
              opacity: rentSpring,
              transform: `translateX(${(1 - rentSpring) * 45}px)`,
              backgroundColor: '#FAF7F0',
              borderRadius: 20,
              padding: '26px 28px',
              border: `2px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 14px 32px rgba(80, 68, 52, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: THEME.colors.textPrimary }}>Rent & Fixed Bills</div>
              <div style={{ fontSize: 17, fontWeight: 600, color: THEME.colors.textSecondary, marginTop: 4 }}>
                Day 03 · Housing & Utilities
              </div>
            </div>
            <div style={{ fontFamily: THEME.typography.fontSerif, fontSize: 34, fontWeight: 900, color: THEME.colors.accentCrimson }}>
              −₹25,000
            </div>
          </div>

          {/* Block 2: Groceries */}
          <div
            style={{
              opacity: foodSpring,
              transform: `translateX(${(1 - foodSpring) * 45}px)`,
              backgroundColor: '#FAF7F0',
              borderRadius: 20,
              padding: '26px 28px',
              border: `2px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 14px 32px rgba(80, 68, 52, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: THEME.colors.textPrimary }}>Food & Groceries</div>
              <div style={{ fontSize: 17, fontWeight: 600, color: THEME.colors.textSecondary, marginTop: 4 }}>
                Day 12 · Household Essentials
              </div>
            </div>
            <div style={{ fontFamily: THEME.typography.fontSerif, fontSize: 34, fontWeight: 900, color: THEME.colors.accentCrimson }}>
              −₹12,000
            </div>
          </div>

          {/* Block 3: Everyday Life */}
          <div
            style={{
              opacity: leakSpring,
              transform: `translateX(${(1 - leakSpring) * 45}px)`,
              backgroundColor: '#FAF7F0',
              borderRadius: 20,
              padding: '26px 28px',
              border: `2px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 14px 32px rgba(80, 68, 52, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: THEME.colors.textPrimary }}>Everyday Life Friction</div>
              <div style={{ fontSize: 17, fontWeight: 600, color: THEME.colors.textSecondary, marginTop: 4 }}>
                Days 14–27 · Dining & Impulse
              </div>
            </div>
            <div style={{ fontFamily: THEME.typography.fontSerif, fontSize: 34, fontWeight: 900, color: THEME.colors.accentCrimson, whiteSpace: 'nowrap' }}>
              −₹11,500
            </div>
          </div>
        </div>
      </div>

      {/* 4. Bottom Axiom Callout synced to "Money always expands..." (frame 418+) */}
      <div
        style={{
          opacity: axiomSpring,
          transform: `translateY(${(1 - axiomSpring) * 30}px)`,
          marginTop: 56,
          width: 900,
          backgroundColor: '#241F19',
          borderRadius: 22,
          padding: '26px 38px',
          boxShadow: '0 22px 50px rgba(36, 31, 25, 0.25)',
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 800, color: THEME.colors.accentGoldLight, letterSpacing: 3, marginBottom: 8 }}>
          PARKINSON’S LAW OF MONEY
        </div>
        <div style={{ fontFamily: THEME.typography.fontSerif, fontSize: 34, fontWeight: 700, color: '#FAF7F0' }}>
          Spending always expands to consume what is visible.
        </div>
      </div>
    </div>
  );
};
