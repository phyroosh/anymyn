import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot2MeltingIceBlock: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Ice block shrinks from frame 30 to 220 as heat builds
  const meltProgress = interpolate(
    frame,
    [30, 220],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const iceHeight = interpolate(meltProgress, [0, 1], [220, 120]);
  const iceWidth = interpolate(meltProgress, [0, 1], [220, 150]);
  const puddleSpread = interpolate(meltProgress, [0, 1], [0.3, 1.0]);

  // Numerical reveal of the real loss (appears frames 120-160)
  const numberEntrance = spring({
    frame: frame - 120,
    fps: 30,
    config: { damping: 15, stiffness: 100 },
  });

  // Drip cycle animation
  const dripCycle = (frame % 28) / 28;
  const dripY = interpolate(dripCycle, [0, 1], [0, 160]);
  const dripOpacity = interpolate(dripCycle, [0, 0.2, 0.85, 1], [0, 0.9, 0.9, 0]);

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
          INFLATION MELTS CASH
        </h1>
      </div>

      {/* 2. Melting Ice Block & Drip Metaphor */}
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
        {/* Overhead Solar Spotlight Cone */}
        <div
          style={{
            position: 'absolute',
            top: 20,
            width: 320,
            height: 480,
            background: `radial-gradient(ellipse at 50% 0%, rgba(254, 243, 199, 0.45) 0%, rgba(243, 210, 139, 0.15) 55%, transparent 75%)`,
            pointerEvents: 'none',
          }}
        />

        {/* Ice & Brass Tray Assembly */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          {/* Melting Ice Cube */}
          <div
            style={{
              width: iceWidth,
              height: iceHeight,
              borderRadius: 20,
              background: `linear-gradient(145deg, rgba(232, 244, 248, 0.9) 0%, rgba(169, 214, 229, 0.7) 45%, rgba(70, 143, 175, 0.5) 100%)`,
              border: '2px solid rgba(255, 255, 255, 0.9)',
              boxShadow: '0 16px 40px rgba(70, 143, 175, 0.35), inset 0 2px 10px rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              transition: 'all 0.1s ease-out',
              position: 'relative',
            }}
          >
            <span
              style={{
                fontFamily: THEME.typography.fontSerif,
                fontSize: 64,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.8)',
                textShadow: '0 2px 12px rgba(70, 143, 175, 0.6)',
              }}
            >
              $
            </span>
          </div>

          {/* Dripping Water Droplet */}
          {meltProgress > 0.1 && (
            <div
              style={{
                position: 'absolute',
                top: iceHeight + 8,
                width: 10,
                height: 18,
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                background: 'rgba(169, 214, 229, 0.9)',
                boxShadow: '0 2px 6px rgba(70, 143, 175, 0.4)',
                transform: `translateY(${dripY}px)`,
                opacity: dripOpacity,
              }}
            />
          )}

          {/* Brass Catch Basin Tray */}
          <div
            style={{
              width: 380,
              height: 32,
              borderRadius: 16,
              background: `linear-gradient(180deg, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 60%, ${THEME.colors.brassGoldDark} 100%)`,
              boxShadow: '0 12px 28px rgba(80, 68, 52, 0.3), inset 0 2px 4px rgba(255, 255, 255, 0.6)',
              marginTop: 18,
              position: 'relative',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Water puddle spreading inside tray */}
            <div
              style={{
                width: 320 * puddleSpread,
                height: 12,
                borderRadius: 6,
                background: 'rgba(70, 143, 175, 0.65)',
                boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.3)',
              }}
            />
          </div>

          {/* Stone Base Plinth */}
          <div
            style={{
              width: 440,
              height: 48,
              borderRadius: '8px 8px 16px 16px',
              background: `linear-gradient(180deg, ${THEME.colors.plinthStone} 0%, ${THEME.colors.plinthStoneDark} 100%)`,
              border: `1px solid ${THEME.colors.plinthBorder}`,
              boxShadow: '0 20px 45px rgba(80, 68, 52, 0.22)',
            }}
          />
        </div>

        {/* 3. Single Important Numerical Reveal (Strict Text Budget: <=1 Number) */}
        {frame >= 120 && (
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
                color: THEME.colors.accentCrimson,
                letterSpacing: '0.04em',
                background: THEME.colors.accentCrimsonLight,
                padding: '10px 28px',
                borderRadius: 14,
                border: '1.5px solid rgba(158, 42, 43, 0.25)',
                boxShadow: '0 8px 24px rgba(158, 42, 43, 0.15)',
              }}
            >
              -$14,200 REAL LOSS
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
