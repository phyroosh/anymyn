import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot1SafeDecay: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Vault unlatches (frames 15-45) and door swings open (frames 45-120)
  const latchRotate = interpolate(
    frame,
    [15, 45],
    [0, 90],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const doorSwing = interpolate(
    frame,
    [45, 120],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Ice block reveals with crystalline glow inside the vault chamber
  const iceGlow = interpolate(
    frame,
    [60, 110],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const plinthRise = interpolate(
    frame,
    [50, 100],
    [40, 0],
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
          THE ILLUSION OF SAFETY
        </h1>
      </div>

      {/* 2. Physical Vault & Ice Block Metaphor */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          marginTop: 40,
        }}
      >
        {/* Contact Shadow on Floor Grid */}
        <div
          style={{
            position: 'absolute',
            bottom: 220,
            width: 580,
            height: 90,
            borderRadius: '50%',
            background: `radial-gradient(ellipse at center, ${THEME.colors.shadowContact} 0%, rgba(80, 68, 52, 0) 70%)`,
            transform: `scale(${1 + doorSwing * 0.15})`,
            opacity: 0.85,
          }}
        />

        {/* Vault Frame Architecture */}
        <div
          style={{
            position: 'relative',
            width: 520,
            height: 600,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {/* Heavy Outer Steel Vault Frame */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 32,
              background: `linear-gradient(145deg, ${THEME.colors.steelVaultLight} 0%, ${THEME.colors.steelVault} 50%, ${THEME.colors.steelVaultDark} 100%)`,
              boxShadow: '0 24px 60px rgba(45, 55, 72, 0.35), inset 0 2px 4px rgba(255, 255, 255, 0.4)',
              border: `6px solid ${THEME.colors.steelVaultDark}`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              overflow: 'hidden',
            }}
          >
            {/* Vault Interior Chamber */}
            <div
              style={{
                width: 440,
                height: 520,
                borderRadius: 20,
                background: 'linear-gradient(180deg, #1A202C 0%, #11141A 100%)',
                boxShadow: 'inset 0 12px 30px rgba(0, 0, 0, 0.8)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
              }}
            >
              {/* Pedestal with Ice Block */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  transform: `translateY(${plinthRise}px)`,
                  opacity: iceGlow,
                }}
              >
                {/* Luminous Ice Block of Currency */}
                <div
                  style={{
                    width: 170,
                    height: 170,
                    borderRadius: 16,
                    background: `linear-gradient(135deg, rgba(232, 244, 248, 0.85) 0%, rgba(169, 214, 229, 0.65) 50%, rgba(70, 143, 175, 0.45) 100%)`,
                    border: '2px solid rgba(255, 255, 255, 0.85)',
                    boxShadow: '0 0 35px rgba(169, 214, 229, 0.5), inset 0 0 20px rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative',
                  }}
                >
                  {/* Subtle Currency Watermark inside Ice */}
                  <span
                    style={{
                      fontFamily: THEME.typography.fontSerif,
                      fontSize: 68,
                      fontWeight: 700,
                      color: 'rgba(255, 255, 255, 0.75)',
                      textShadow: '0 2px 10px rgba(70, 143, 175, 0.6)',
                    }}
                  >
                    $
                  </span>
                </div>

                {/* Brass Pedestal */}
                <div
                  style={{
                    width: 220,
                    height: 28,
                    borderRadius: '8px 8px 4px 4px',
                    background: `linear-gradient(180deg, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 60%, ${THEME.colors.brassGoldDark} 100%)`,
                    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.5), inset 0 1px 2px rgba(255, 255, 255, 0.6)',
                    marginTop: 12,
                  }}
                />
              </div>
            </div>

            {/* Swinging Heavy Vault Door (Masked on Left Hinge) */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: 0,
                width: '100%',
                background: `linear-gradient(135deg, #718096 0%, #4A5568 45%, #2D3748 100%)`,
                transformOrigin: 'left center',
                transform: `perspective(1200px) rotateY(${-doorSwing * 85}deg)`,
                boxShadow: '-10px 0 30px rgba(0, 0, 0, 0.6)',
                borderRight: '4px solid #1A202C',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                backfaceVisibility: 'hidden',
                zIndex: 5,
              }}
            >
              {/* Central Latch Mechanism */}
              <div
                style={{
                  width: 140,
                  height: 140,
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${THEME.colors.brassGoldLight} 0%, ${THEME.colors.brassGold} 70%, ${THEME.colors.brassGoldDark} 100%)`,
                  boxShadow: '0 12px 24px rgba(0, 0, 0, 0.45), inset 0 2px 4px rgba(255, 255, 255, 0.8)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  transform: `rotate(${latchRotate}deg)`,
                }}
              >
                {/* 3 Heavy Brass Spokes */}
                <div style={{ width: 120, height: 16, background: THEME.colors.brassGoldDark, borderRadius: 8, position: 'absolute' }} />
                <div style={{ width: 120, height: 16, background: THEME.colors.brassGoldDark, borderRadius: 8, position: 'absolute', transform: 'rotate(60deg)' }} />
                <div style={{ width: 120, height: 16, background: THEME.colors.brassGoldDark, borderRadius: 8, position: 'absolute', transform: 'rotate(120deg)' }} />
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: THEME.colors.brassGoldLight, position: 'absolute', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
