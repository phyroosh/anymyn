import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot6UnstoppableFlywheel: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Architectural system locking sequence (frames 10 to 60)
  const systemLock = spring({
    frame: frame - 10,
    fps: 30,
    config: { damping: 16, stiffness: 100 },
  });

  // Flywheel smooth perpetual spin
  const engineSpin = (frame * 1.5) % 360;

  // Golden radiant pulse at completion
  const haloPulse = interpolate(
    frame,
    [50, 100, 150, 200],
    [0.4, 0.85, 0.4, 0.85],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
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
        pointerEvents: 'none',
      }}
    >
      {/* 1. Single Primary Editorial Headline (Strict Text Budget: <=1 Headline, Zero Micro-Labels) */}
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
            fontSize: 66,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.15,
            letterSpacing: '0.02em',
            maxWidth: 920,
          }}
        >
          LET COMPOUNDING WORK FOR YOU
        </h1>
      </div>

      {/* 2. Unified Master Cashflow Fortress Architecture */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          marginTop: 20,
        }}
      >
        {/* Contact Shadow on Studio Grid */}
        <div
          style={{
            position: 'absolute',
            bottom: 120,
            width: 680,
            height: 90,
            borderRadius: '50%',
            background: `radial-gradient(ellipse at center, ${THEME.colors.shadowContact} 0%, rgba(80, 68, 52, 0) 70%)`,
            opacity: 0.85,
          }}
        />

        {/* Master Fortress Assembly */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `scale(${systemLock}) translateY(${(1 - systemLock) * 40}px)`,
          }}
        >
          {/* TOP: The Compound Engine (Gold & Brass Spinning Flywheel) */}
          <div
            style={{
              width: 220,
              height: 220,
              borderRadius: '50%',
              background: `radial-gradient(circle, #FFF6D8 0%, ${THEME.colors.brassGoldLight} 45%, ${THEME.colors.brassGold} 100%)`,
              border: `6px solid #FFFFFF`,
              boxShadow: `0 16px 36px rgba(197, 138, 53, 0.4), 0 0 ${60 * haloPulse}px rgba(243, 210, 139, 0.6)`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              transform: `rotate(${engineSpin}deg)`,
              zIndex: 3,
            }}
          >
            {/* 6 Spokes */}
            {[...Array(6)].map((_, i) => (
              <div
                key={`spoke-${i}`}
                style={{
                  position: 'absolute',
                  width: 190,
                  height: 8,
                  background: THEME.colors.brassGoldDark,
                  borderRadius: 4,
                  transform: `rotate(${i * 30}deg)`,
                }}
              />
            ))}
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                background: '#FAF7F0',
                border: `3px solid ${THEME.colors.brassGold}`,
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2)',
              }}
            />
          </div>

          {/* MIDDLE: The Precision 50% Splitter Valve (Burnished Brass Pedestal) */}
          <div
            style={{
              width: 340,
              height: 48,
              borderRadius: 12,
              background: `linear-gradient(180deg, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 60%, ${THEME.colors.brassGoldDark} 100%)`,
              border: `1.5px solid rgba(255, 255, 255, 0.7)`,
              boxShadow: '0 8px 20px rgba(80, 68, 52, 0.35)',
              marginTop: -16,
              zIndex: 2,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <div style={{ width: 180, height: 8, borderRadius: 4, background: THEME.colors.brassGoldDark }} />
          </div>

          {/* BASE: The Granite Emergency Buffer Vault Foundation (from Part 3) */}
          <div
            style={{
              width: 480,
              height: 140,
              borderRadius: '16px 16px 8px 8px',
              background: `linear-gradient(180deg, ${THEME.colors.plinthStone} 0%, ${THEME.colors.plinthStoneDark} 100%)`,
              border: `2px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 24px 55px rgba(80, 68, 52, 0.28), inset 0 2px 4px rgba(255, 255, 255, 0.6)',
              marginTop: -6,
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Emerald Vault Seal Emblem */}
            <div
              style={{
                width: 54,
                height: 54,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${THEME.colors.accentEmeraldLight} 0%, ${THEME.colors.accentEmerald} 100%)`,
                boxShadow: '0 4px 12px rgba(22, 132, 95, 0.35), inset 0 1px 2px rgba(255, 255, 255, 0.6)',
                border: '2px solid #FFFFFF',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
