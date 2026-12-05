import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot4CompoundEngine: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Massive brass flywheel descends from top (frames 10 to 60)
  const engineDescend = interpolate(
    frame,
    [10, 60],
    [-80, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Smooth perpetual flywheel rotation
  const flywheelRotation = (frame * 1.8) % 360;
  const satelliteRotation = (-frame * 3.6) % 360;

  // Numerical reveal: TOP 500 COMPANIES (appears frame 100)
  const numberEntrance = spring({
    frame: frame - 100,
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
          BUY THE ENTIRE ECONOMY
        </h1>
      </div>

      {/* 2. Monumental Precision Brass Flywheel & Interlocking Gears */}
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
            bottom: 160,
            width: 560,
            height: 90,
            borderRadius: '50%',
            background: `radial-gradient(ellipse at center, ${THEME.colors.shadowContact} 0%, rgba(80, 68, 52, 0) 70%)`,
            opacity: 0.85,
          }}
        />

        {/* Flywheel Assembly */}
        <div
          style={{
            position: 'relative',
            width: 460,
            height: 460,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            transform: `translateY(${engineDescend}px)`,
          }}
        >
          {/* Main Outer Brass Flywheel Rim */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: `radial-gradient(circle, #F3D28B 0%, ${THEME.colors.brassGold} 60%, ${THEME.colors.brassGoldDark} 100%)`,
              boxShadow: '0 24px 50px rgba(80, 68, 52, 0.35), inset 0 2px 6px rgba(255, 255, 255, 0.8)',
              border: `10px solid ${THEME.colors.brassGoldLight}`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              transform: `rotate(${flywheelRotation}deg)`,
            }}
          >
            {/* 8 Interlocking Spokes */}
            {[...Array(8)].map((_, i) => (
              <div
                key={`spoke-${i}`}
                style={{
                  position: 'absolute',
                  width: 400,
                  height: 12,
                  background: THEME.colors.brassGoldDark,
                  borderRadius: 6,
                  transform: `rotate(${i * 22.5}deg)`,
                }}
              />
            ))}

            {/* Inner Ring */}
            <div
              style={{
                width: 280,
                height: 280,
                borderRadius: '50%',
                background: '#FAF7F0',
                border: `6px solid ${THEME.colors.brassGold}`,
                boxShadow: 'inset 0 4px 12px rgba(80, 68, 52, 0.25)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            />
          </div>

          {/* 4 Satellite Planetary Gears (representing diversified sectors) */}
          {[0, 90, 180, 270].map((deg, idx) => {
            const rad = deg * (Math.PI / 180);
            const r = 140;
            const sx = Math.cos(rad) * r;
            const sy = Math.sin(rad) * r;

            return (
              <div
                key={`satellite-${idx}`}
                style={{
                  position: 'absolute',
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${THEME.colors.accentGoldLight} 0%, ${THEME.colors.accentGold} 100%)`,
                  border: `3px solid ${THEME.colors.brassGoldLight}`,
                  boxShadow: '0 6px 16px rgba(80, 68, 52, 0.3)',
                  transform: `translate(${sx}px, ${sy}px) rotate(${satelliteRotation}deg)`,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: THEME.colors.brassGoldDark }} />
              </div>
            );
          })}

          {/* Central Golden Core / Engine Hub */}
          <div
            style={{
              position: 'relative',
              width: 120,
              height: 120,
              borderRadius: '50%',
              background: `radial-gradient(circle, #FFF4D2 0%, ${THEME.colors.brassGoldLight} 50%, ${THEME.colors.brassGold} 100%)`,
              boxShadow: '0 10px 24px rgba(80, 68, 52, 0.4), 0 0 40px rgba(243, 210, 139, 0.6)',
              border: `4px solid #FFFFFF`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              zIndex: 10,
            }}
          >
            <span
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 48,
                fontWeight: 800,
                color: THEME.colors.textPrimary,
              }}
            >
              500
            </span>
          </div>
        </div>

        {/* 3. Single Important Numerical Reveal (Strict Text Budget: <=1 Number) */}
        {frame >= 100 && (
          <div
            style={{
              marginTop: 48,
              opacity: numberEntrance,
              transform: `scale(${numberEntrance}) translateY(${(1 - numberEntrance) * 20}px)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                fontSize: 54,
                fontFamily: THEME.typography.fontSerif,
                fontWeight: 700,
                color: THEME.colors.accentGoldDark,
                letterSpacing: '0.04em',
                background: THEME.colors.accentGoldLight,
                padding: '10px 28px',
                borderRadius: 14,
                border: '1.5px solid rgba(197, 138, 53, 0.35)',
                boxShadow: '0 8px 24px rgba(197, 138, 53, 0.2)',
              }}
            >
              TOP 500 COMPANIES
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
