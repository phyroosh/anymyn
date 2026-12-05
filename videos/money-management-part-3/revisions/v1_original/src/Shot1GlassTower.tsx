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

  // Falling meteorite iron block ("SURPRISE EXPENSE") drops starting at frame 65
  const ironDrop = interpolate(
    frame,
    [65, 105, 110],
    [-200, 480, 500],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Impact recoil on the glass pillar after frame 110
  const impactShake = frame >= 110 ? Math.sin((frame - 110) * 1.5) * Math.max(0, 16 - (frame - 110) * 0.4) : 0;

  // Glass fracture opacity and spread starting at frame 110
  const fractureProgress = interpolate(frame, [110, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const warningGlow = interpolate(
    frame,
    [110, 125, 145, 156],
    [0, 0.85, 0.3, 0.7],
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
      }}
    >
      {/* 1. Header Typography */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          opacity: entrance,
          transform: `translateY(${(1 - entrance) * 20}px)`,
          marginBottom: 40,
        }}
      >
        <div
          style={{
            padding: '8px 26px',
            backgroundColor: 'rgba(197, 138, 53, 0.12)',
            border: '1.5px solid rgba(197, 138, 53, 0.35)',
            borderRadius: 999,
          }}
        >
          <span
            style={{
              fontSize: 20,
              fontFamily: THEME.typography.fontMono,
              color: THEME.colors.accentGoldDark,
              letterSpacing: '0.14em',
              fontWeight: 800,
              textTransform: 'uppercase',
            }}
          >
            PART 3 · THE CONTRADICTION
          </span>
        </div>

        <h1
          style={{
            fontSize: 54,
            fontFamily: THEME.typography.fontSerif,
            color: frame >= 110 ? THEME.colors.accentCrimson : THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.15,
            maxWidth: 920,
          }}
        >
          {frame < 110
            ? 'The Fastest Way to Lose Your Gains?'
            : 'The Hidden Fragility of Zero Cash'}
        </h1>
      </div>

      {/* 2. Visual Centerpiece: Glass Fluted Investment Tower & Stone Plinth */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `translateX(${impactShake}px) translateY(${(1 - entrance) * 60}px)`,
          opacity: entrance,
          margin: '20px 0',
        }}
      >
        {/* Falling Heavy Iron Block ("SURPRISE EXPENSE") */}
        {frame >= 65 && (
          <div
            style={{
              position: 'absolute',
              top: ironDrop - 500,
              width: 320,
              height: 110,
              backgroundColor: THEME.colors.ironDark,
              borderRadius: 14,
              border: '2px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 24px 50px rgba(0, 0, 0, 0.45)',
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
                color: '#EF4444',
                fontWeight: 800,
                letterSpacing: '0.12em',
              }}
            >
              ⚠ SUDDEN CRISIS
            </span>
            <span
              style={{
                fontSize: 32,
                fontFamily: THEME.typography.fontSans,
                color: '#FFFFFF',
                fontWeight: 800,
              }}
            >
              ₹45,000 EXPENSE
            </span>
          </div>
        )}

        {/* Fluted Glass Cylinder Container */}
        <div
          style={{
            position: 'relative',
            width: 280,
            height: 520,
            background: 'linear-gradient(180deg, rgba(255,255,255,0.75) 0%, rgba(240,245,250,0.45) 100%)',
            border: frame >= 110 ? '3px solid rgba(239, 68, 68, 0.65)' : '3px solid rgba(255, 255, 255, 0.9)',
            borderRadius: '28px 28px 10px 10px',
            boxShadow: frame >= 110
              ? '0 25px 70px rgba(239, 68, 68, 0.28), inset 0 0 40px rgba(239, 68, 68, 0.18)'
              : '0 30px 70px rgba(80, 68, 52, 0.2), inset 0 0 35px rgba(255, 255, 255, 0.8)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            padding: '20px 16px',
            overflow: 'hidden',
          }}
        >
          {/* Top Brass Flange Cap */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              width: '100%',
              height: 28,
              backgroundColor: THEME.colors.accentGold,
              borderRadius: '24px 24px 0 0',
              boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
            }}
          />

          {/* Stash of Luminous Gold Coins inside Glass */}
          <div
            style={{
              width: '90%',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              zIndex: 5,
              marginBottom: 10,
            }}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((coinIdx) => (
              <div
                key={coinIdx}
                style={{
                  height: 44,
                  background: 'linear-gradient(90deg, #B27B2B 0%, #F5D796 50%, #B27B2B 100%)',
                  borderRadius: 12,
                  border: '1.5px solid rgba(255, 255, 255, 0.7)',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.18)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: frame >= 110 && coinIdx > 3
                    ? `translateX(${((coinIdx % 2 === 0 ? 1 : -1) * (frame - 110) * 1.6)}px) rotate(${((coinIdx % 2 === 0 ? 1 : -1) * 7)}deg)`
                    : 'none',
                }}
              >
                <span
                  style={{
                    fontSize: 15,
                    fontFamily: THEME.typography.fontMono,
                    fontWeight: 800,
                    color: '#452A05',
                  }}
                >
                  STOCKS · CRYPTO
                </span>
              </div>
            ))}
          </div>

          {/* Label Plaque on Glass */}
          <div
            style={{
              position: 'absolute',
              top: 60,
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              padding: '8px 20px',
              borderRadius: 10,
              boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
              border: '1px solid rgba(0,0,0,0.08)',
              zIndex: 10,
            }}
          >
            <span
              style={{
                fontSize: 16,
                fontFamily: THEME.typography.fontMono,
                color: THEME.colors.textPrimary,
                fontWeight: 900,
                letterSpacing: '0.1em',
              }}
            >
              100% INVESTED
            </span>
          </div>

          {/* Spiderweb Fractures SVG Overlay upon Impact */}
          {frame >= 110 && (
            <svg
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                zIndex: 20,
                pointerEvents: 'none',
              }}
              viewBox="0 0 280 520"
            >
              <path
                d="M140,28 L140,150 L70,220 L35,330 M140,150 L200,210 L240,310 L180,410 M140,90 L50,140 M140,190 L110,260 L140,370 L100,490 M180,250 L230,290"
                stroke="#DC2626"
                strokeWidth={3.5}
                fill="none"
                strokeDasharray="500"
                strokeDashoffset={500 * (1 - fractureProgress)}
                style={{ filter: 'drop-shadow(0 0 8px rgba(220, 38, 38, 0.9))' }}
              />
            </svg>
          )}

          {/* Red Warning Flash Overlay */}
          {frame >= 110 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                opacity: warningGlow,
                zIndex: 15,
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        {/* Heavy Stone Foundation Plinth */}
        <div
          style={{
            width: 560,
            height: 54,
            backgroundColor: THEME.colors.plinthStone,
            border: `2px solid ${THEME.colors.plinthBorder}`,
            borderRadius: '14px 14px 6px 6px',
            boxShadow: '0 24px 45px rgba(80, 68, 52, 0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: -6,
            zIndex: 4,
          }}
        >
          <span
            style={{
              fontSize: 16,
              fontFamily: THEME.typography.fontMono,
              color: THEME.colors.textSecondary,
              letterSpacing: '0.14em',
              fontWeight: 800,
            }}
          >
            UNSHIELDED WEALTH FOUNDATION
          </span>
        </div>
      </div>

      {/* 3. Bottom Explanatory Banner */}
      <div
        style={{
          marginTop: 'auto',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '16px 36px',
          backgroundColor: frame >= 110 ? 'rgba(239, 68, 68, 0.12)' : 'rgba(255, 255, 255, 0.92)',
          border: frame >= 110 ? '1.5px solid rgba(239, 68, 68, 0.4)' : '1.5px solid rgba(117, 106, 91, 0.25)',
          borderRadius: 16,
          boxShadow: '0 8px 24px rgba(80, 68, 52, 0.08)',
          opacity: entrance,
        }}
      >
        <span
          style={{
            fontSize: 22,
            fontFamily: THEME.typography.fontSans,
            fontWeight: 800,
            color: frame >= 110 ? THEME.colors.accentCrimson : THEME.colors.textPrimary,
          }}
        >
          {frame < 110
            ? 'Putting 100% of savings in volatile assets'
            : 'Zero Cash Cushion = Immediate Structural Collapse'}
        </span>
      </div>
    </div>
  );
};
