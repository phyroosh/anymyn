import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot1GlassTower: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Falling meteorite iron monolith ("UNEXPECTED EXPENSE") drops between frame 60 and 95
  const ironDrop = interpolate(
    frame,
    [60, 95],
    [-400, 320],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Micro camera shake and pillar recoil upon impact at frame 95
  const isImpacted = frame >= 95;
  const impactAge = frame - 95;
  const impactRecoil = isImpacted
    ? Math.sin(impactAge * 1.8) * Math.max(0, 22 - impactAge * 0.7)
    : 0;
  const verticalCompress = isImpacted
    ? Math.max(0, Math.sin(impactAge * 1.5) * Math.max(0, 10 - impactAge * 0.4))
    : 0;

  // Glass fracture progress spreading downward through the obelisk
  const fractureProgress = interpolate(frame, [95, 125], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Warning pulse upon fracture
  const warningPulse = isImpacted
    ? 0.4 + 0.35 * Math.sin(impactAge * 0.4)
    : 0;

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
      {/* 1. Pure Editorial Typography (No pill badges, no card containers) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          opacity: entrance,
          transform: `translateY(${(1 - entrance) * 25}px)`,
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontSize: 22,
            fontFamily: THEME.typography.fontMono,
            color: isImpacted ? THEME.colors.accentCrimson : THEME.colors.accentGoldDark,
            letterSpacing: '0.22em',
            fontWeight: 800,
            textTransform: 'uppercase',
          }}
        >
          {isImpacted ? 'CRITICAL VULNERABILITY' : '100% IN THE MARKET'}
        </span>

        <h1
          style={{
            fontSize: 60,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.12,
            maxWidth: 960,
            letterSpacing: '-0.01em',
          }}
        >
          {isImpacted ? (
            <>
              Walking on <span style={{ color: THEME.colors.accentCrimson }}>Thin Ice</span>
            </>
          ) : (
            <>
              You Feel <span style={{ color: THEME.colors.accentGold }}>Unstoppable</span>
            </>
          )}
        </h1>
      </div>

      {/* 2. Visual Centerpiece: 3D Faceted Glass Wealth Obelisk on Carved Stone Pedestal */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translateX(${impactRecoil}px) translateY(${verticalCompress}px)`,
          marginTop: 60,
          zIndex: 5,
        }}
      >
        {/* Falling Heavy Forged Iron Monolith ("SURPRISE EXPENSE") */}
        {frame >= 60 && (
          <div
            style={{
              position: 'absolute',
              top: ironDrop - 380,
              width: 340,
              height: 120,
              background: 'linear-gradient(180deg, #3A3F4A 0%, #1E2127 100%)',
              borderRadius: 16,
              border: '2px solid rgba(255, 255, 255, 0.25)',
              boxShadow: '0 30px 60px rgba(0, 0, 0, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 30,
            }}
          >
            <span
              style={{
                fontSize: 16,
                fontFamily: THEME.typography.fontMono,
                color: '#F87171',
                fontWeight: 800,
                letterSpacing: '0.16em',
                marginBottom: 4,
              }}
            >
              ⚠ SUDDEN HIT
            </span>
            <span
              style={{
                fontSize: 34,
                fontFamily: THEME.typography.fontSans,
                color: '#FFFFFF',
                fontWeight: 900,
                letterSpacing: '-0.02em',
              }}
            >
              ₹45,000 EXPENSE
            </span>
          </div>
        )}

        {/* The Faceted Crystalline Glass Obelisk */}
        <div
          style={{
            position: 'relative',
            width: 290,
            height: 560,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(240,245,250,0.3) 50%, rgba(255,255,255,0.55) 100%)',
            border: isImpacted ? '3px solid rgba(220, 38, 38, 0.7)' : '2.5px solid rgba(255, 255, 255, 0.95)',
            borderRadius: '20px 20px 6px 6px',
            boxShadow: isImpacted
              ? `0 35px 80px rgba(220, 38, 38, ${warningPulse}), inset 0 0 50px rgba(220, 38, 38, 0.25)`
              : '0 35px 80px rgba(80, 68, 52, 0.18), inset 0 0 40px rgba(255, 255, 255, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            padding: '24px 18px',
            overflow: 'hidden',
          }}
        >
          {/* Top Polished Brass Cap Bezel */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              width: '100%',
              height: 22,
              background: 'linear-gradient(90deg, #997A15 0%, #F5D796 50%, #997A15 100%)',
              boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
            }}
          />

          {/* Stash of Luminous Gold Coins inside Glass */}
          <div
            style={{
              width: '94%',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              zIndex: 5,
              marginBottom: 12,
            }}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((coinIdx) => {
              const scatterX = isImpacted && coinIdx > 3
                ? (coinIdx % 2 === 0 ? 1 : -1) * impactAge * 1.4
                : 0;
              const scatterRot = isImpacted && coinIdx > 3
                ? (coinIdx % 2 === 0 ? 1 : -1) * Math.min(18, impactAge * 0.8)
                : 0;

              return (
                <div
                  key={coinIdx}
                  style={{
                    height: 48,
                    background: 'linear-gradient(90deg, #B27B2B 0%, #FCE8B3 45%, #DFB056 70%, #B27B2B 100%)',
                    borderRadius: 14,
                    border: '1.5px solid rgba(255, 255, 255, 0.85)',
                    boxShadow: '0 6px 14px rgba(60, 45, 25, 0.22)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: `translateX(${scatterX}px) rotate(${scatterRot}deg)`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 16,
                      fontFamily: THEME.typography.fontMono,
                      fontWeight: 900,
                      color: '#422804',
                      letterSpacing: '0.1em',
                    }}
                  >
                    INVESTMENT GAINS
                  </span>
                </div>
              );
            })}
          </div>

          {/* Spiderweb Fractures SVG Overlay upon Impact */}
          {isImpacted && (
            <svg
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                zIndex: 20,
                pointerEvents: 'none',
              }}
              viewBox="0 0 290 560"
            >
              <path
                d="M145,22 L145,160 L60,240 L25,360 M145,160 L220,230 L265,340 L195,460 M145,95 L40,150 M145,200 L115,280 L145,400 L95,520 M200,280 L255,320"
                stroke="#DC2626"
                strokeWidth={4}
                fill="none"
                strokeDasharray="600"
                strokeDashoffset={600 * (1 - fractureProgress)}
                style={{ filter: 'drop-shadow(0 0 10px rgba(220, 38, 38, 0.95))' }}
              />
            </svg>
          )}

          {/* Red Warning Ambient Flash inside Glass */}
          {isImpacted && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(239, 68, 68, 0.22)',
                opacity: warningPulse,
                zIndex: 15,
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        {/* Heavy Tiered Neoclassical Stone Pedestal */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginTop: -4,
            zIndex: 4,
          }}
        >
          {/* Top Plinth Tier */}
          <div
            style={{
              width: 440,
              height: 24,
              background: 'linear-gradient(180deg, #F5F1E9 0%, #E3D9C9 100%)',
              border: `1.5px solid ${THEME.colors.plinthBorder}`,
              borderRadius: '8px 8px 0 0',
              boxShadow: '0 8px 20px rgba(80, 68, 52, 0.12)',
            }}
          />
          {/* Base Plinth Tier */}
          <div
            style={{
              width: 580,
              height: 48,
              background: 'linear-gradient(180deg, #EDE5D7 0%, #DDD2C0 100%)',
              border: `2px solid ${THEME.colors.plinthBorder}`,
              borderRadius: '12px 12px 6px 6px',
              boxShadow: '0 25px 50px rgba(80, 68, 52, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                fontSize: 16,
                fontFamily: THEME.typography.fontMono,
                color: THEME.colors.textSecondary,
                letterSpacing: '0.18em',
                fontWeight: 800,
              }}
            >
              ZERO LIQUID CASH RESERVES
            </span>
          </div>
        </div>
      </div>

      {/* 3. Bottom Minimal Subtitle Anchor */}
      <div
        style={{
          marginTop: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
          opacity: entrance,
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontSize: 26,
            fontFamily: THEME.typography.fontSerif,
            fontWeight: 700,
            color: isImpacted ? THEME.colors.accentCrimson : THEME.colors.textSecondary,
            textAlign: 'center',
            letterSpacing: '0.02em',
          }}
        >
          {isImpacted
            ? 'One unexpected bill forces you to break your own wealth.'
            : 'Every rupee locked in assets creates hidden fragility.'}
        </span>
      </div>
    </div>
  );
};
