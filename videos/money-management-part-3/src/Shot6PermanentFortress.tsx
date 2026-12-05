import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot6PermanentFortress: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 100 },
  });

  // Molten gold refill animation from 50% to 100% full (frames 20 to 110)
  const refillProgress = interpolate(frame, [20, 110], [0.5, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Stamped bronze medallion entrance at frame 130
  const sealEntrance = spring({
    frame: frame - 130,
    fps: 30,
    config: { damping: 14, stiffness: 120 },
  });

  // Next episode teaser appearance at frame 180
  const teaserEntrance = spring({
    frame: frame - 180,
    fps: 30,
    config: { damping: 15, stiffness: 100 },
  });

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
      {/* 1. Single Primary Editorial Headline (Strict 1-Headline Budget, Zero Micro-Labels) */}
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
        <h2
          style={{
            fontSize: 64,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.15,
            maxWidth: 960,
          }}
        >
          Funded in Under <span style={{ color: THEME.colors.accentEmerald }}>Eight Months</span>
        </h2>
      </div>

      {/* 2. Visual Centerpiece: Autonomous Refill Aqueduct & Fortified Bronze Reservoir (Hero 3D Prop) */}
      <div
        style={{
          position: 'relative',
          width: 840,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          marginTop: 60,
          opacity: entrance,
          zIndex: 5,
        }}
      >
        {/* Overhead Polished Brass Refill Conduit / Aqueduct (Clean metal channel, zero text) */}
        <div
          style={{
            width: 520,
            height: 24,
            background: 'linear-gradient(90deg, #997A15 0%, #F5D796 50%, #997A15 100%)',
            borderRadius: '12px 12px 4px 4px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
            position: 'relative',
            zIndex: 15,
          }}
        />

        {/* Shimmering Golden Pour Stream Down from Conduit */}
        {refillProgress < 0.99 && (
          <div
            style={{
              width: 14,
              height: 50,
              background: 'linear-gradient(180deg, #F5D796 0%, #C58A35 100%)',
              boxShadow: '0 0 15px rgba(245, 215, 150, 0.8)',
              zIndex: 14,
            }}
          />
        )}

        {/* The Fortified Tempered-Glass Buffer Reservoir */}
        <div
          style={{
            position: 'relative',
            width: 460,
            height: 300,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(240,245,250,0.3) 100%)',
            border: '3px solid rgba(255, 255, 255, 0.9)',
            borderRadius: '24px 24px 10px 10px',
            boxShadow: '0 30px 70px rgba(80, 68, 52, 0.22), inset 0 0 40px rgba(255, 255, 255, 0.8)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            overflow: 'hidden',
            padding: 20,
            marginTop: refillProgress < 0.99 ? 0 : 20,
            zIndex: 12,
          }}
        >
          {/* Molten Liquid Gold Rising from 50% to 100% */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              height: `${refillProgress * 100}%`,
              background: 'linear-gradient(180deg, #FCE8B3 0%, #C58A35 40%, #8F5E1B 100%)',
              boxShadow: '0 0 40px rgba(197, 138, 53, 0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: 48, fontFamily: THEME.typography.fontSerif, fontWeight: 900, color: '#251501' }}>
              ₹90,000
            </span>
          </div>
        </div>

        {/* Heavy Stone Foundation Plinth (Clean architecture, zero text) */}
        <div
          style={{
            width: 580,
            height: 44,
            background: 'linear-gradient(180deg, #EDE5D7 0%, #C9BDAA 100%)',
            border: `2px solid ${THEME.colors.plinthBorder}`,
            borderRadius: '12px 12px 6px 6px',
            boxShadow: '0 25px 50px rgba(80, 68, 52, 0.2)',
            marginTop: 4,
            zIndex: 10,
          }}
        />

        {/* 3D Embossed Bronze Medallion Seal (Stamping down at frame 130) */}
        {frame >= 130 && (
          <div
            style={{
              position: 'absolute',
              top: 80,
              width: 150,
              height: 150,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #F5D796 0%, #C58A35 45%, #7A5F0B 100%)',
              border: '4px solid #FFFFFF',
              boxShadow: '0 20px 50px rgba(122, 95, 11, 0.6), inset 0 2px 6px rgba(255, 255, 255, 0.6)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${sealEntrance}) rotate(${refillProgress * 15}deg)`,
              zIndex: 30,
              padding: 10,
            }}
          >
            <span style={{ fontSize: 13, fontFamily: THEME.typography.fontMono, color: '#2C1B03', fontWeight: 900, letterSpacing: '0.14em' }}>
              ANYMYN
            </span>
            <span style={{ fontSize: 20, fontFamily: THEME.typography.fontSerif, color: '#1B1001', fontWeight: 900, textAlign: 'center', lineHeight: 1.15 }}>
              FORTRESS
            </span>
          </div>
        )}
      </div>

      {/* 3. Next Episode Teaser (Clean editorial typography, frames 180+) */}
      {frame >= 180 && (
        <div
          style={{
            marginTop: 40,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            opacity: teaserEntrance,
            transform: `translateY(${(1 - teaserEntrance) * 20}px)`,
            zIndex: 20,
          }}
        >
          <span
            style={{
              fontSize: 34,
              fontFamily: THEME.typography.fontSerif,
              fontWeight: 800,
              color: THEME.colors.textPrimary,
              textAlign: 'center',
            }}
          >
            Part 4: <span style={{ color: THEME.colors.accentGold }}>Lifestyle Creep</span>
          </span>

          <span
            style={{
              fontSize: 20,
              fontFamily: THEME.typography.fontSans,
              color: THEME.colors.textSecondary,
              fontWeight: 600,
            }}
          >
            Follow to master your money.
          </span>
        </div>
      )}
    </div>
  );
};
