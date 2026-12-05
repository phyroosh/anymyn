import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot6CutAnchorFlywheel: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Rapid accelerating rotation of the liberated flywheel
  const flywheelRotation = (frame * frame * 0.15 + frame * 8) % 360;

  // Flywheel ascending into light
  const flywheelAscent = interpolate(
    frame,
    [30, 150],
    [0, -120],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const glowIntensity = interpolate(
    frame,
    [30, 120],
    [0.3, 0.8],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Closing CTA reveal
  const ctaReveal = spring({
    frame: frame - 60,
    fps: 30,
    config: { damping: 15, stiffness: 110 },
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
      {/* 1. Primary Editorial Headline */}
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
          }}
        >
          CUT THE ANCHOR
        </h1>
      </div>

      {/* 2. Unburdened Ascending Flywheel */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {/* Severed Cable Remnants on Floor */}
        <div
          style={{
            position: 'absolute',
            bottom: 240,
            width: 320,
            height: 12,
            background: 'linear-gradient(90deg, rgba(31,41,55,0.4) 0%, rgba(212,175,55,0.8) 50%, rgba(31,41,55,0.4) 100%)',
            borderRadius: 6,
            filter: 'blur(1px)',
          }}
        />

        {/* Liberated Flywheel */}
        <div
          style={{
            position: 'relative',
            transform: `translateY(${flywheelAscent}px)`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: 380,
              height: 380,
              borderRadius: '50%',
              border: '14px solid #D4AF37',
              background: 'radial-gradient(circle, #FAF7F0 0%, #FBE9B8 60%, #D4AF37 100%)',
              boxShadow: `0 24px 60px rgba(212,175,55,${glowIntensity}), 0 0 50px rgba(251,233,184,${glowIntensity})`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              transform: `rotate(${flywheelRotation}deg)`,
            }}
          >
            {/* Multiple Spoke Crosses */}
            <div style={{ position: 'absolute', width: 10, height: 340, background: '#8F5E1B', borderRadius: 5 }} />
            <div style={{ position: 'absolute', width: 340, height: 10, background: '#8F5E1B', borderRadius: 5 }} />
            <div style={{ position: 'absolute', width: 10, height: 340, background: '#8F5E1B', borderRadius: 5, transform: 'rotate(45deg)' }} />
            <div style={{ position: 'absolute', width: 340, height: 10, background: '#8F5E1B', borderRadius: 5, transform: 'rotate(45deg)' }} />

            {/* Central Precision Hub */}
            <div
              style={{
                width: 90,
                height: 90,
                borderRadius: '50%',
                background: '#1F2937',
                border: '6px solid #FAF7F0',
                zIndex: 2,
              }}
            />
          </div>
        </div>

        {/* 3. Final Closing Callout */}
        {ctaReveal > 0 && (
          <div
            style={{
              position: 'absolute',
              bottom: 120,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: ctaReveal,
              transform: `scale(${ctaReveal})`,
              background: '#FFFFFF',
              padding: '18px 52px',
              borderRadius: 24,
              boxShadow: '0 20px 48px rgba(0,0,0,0.12)',
              border: '2px solid rgba(212,175,55,0.4)',
            }}
          >
            <span
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 44,
                fontWeight: 800,
                color: THEME.colors.textPrimary,
                letterSpacing: '0.04em',
              }}
            >
              UNLEASH YOUR FLYWHEEL
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
