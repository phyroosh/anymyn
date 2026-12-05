import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot3HydraulicBufferVault: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 18, stiffness: 110 },
  });

  const pistonRise = spring({
    frame: frame - 15,
    fps: 30,
    config: { damping: 16, stiffness: 90 },
  });

  // Glowing liquid gold breathing inside the cylinder
  const liquidGlow = interpolate(
    frame,
    [0, 50, 100, 150, 203],
    [0.75, 0.95, 0.8, 1.0, 0.85],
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
          Never Invest <span style={{ color: THEME.colors.accentGold }}>Every Last Rupee</span>
        </h2>
      </div>

      {/* 2. Visual Centerpiece: Brushed-Brass & Titanium Hydraulic Buffer Vault (Hero 3D Prop) */}
      <div
        style={{
          position: 'relative',
          width: 800,
          height: 620,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          marginTop: 50,
          opacity: entrance,
          zIndex: 5,
        }}
      >
        {/* Top Heavy Titanium Pressure Blast Plate (Clean industrial finish, zero text) */}
        <div
          style={{
            width: 480,
            height: 48,
            background: 'linear-gradient(180deg, #6B7280 0%, #374151 50%, #1F2937 100%)',
            borderRadius: 14,
            border: '2px solid rgba(255, 255, 255, 0.4)',
            boxShadow: '0 20px 45px rgba(0, 0, 0, 0.35)',
            transform: `translateY(${(1 - pistonRise) * -50}px)`,
            zIndex: 15,
          }}
        />

        {/* Dual Polished Chrome Hydraulic Piston Shafts */}
        <div
          style={{
            width: 400,
            display: 'flex',
            justifyContent: 'space-between',
            height: 120,
            zIndex: 10,
          }}
        >
          {/* Left Piston Shaft */}
          <div
            style={{
              width: 32,
              height: '100%',
              background: 'linear-gradient(90deg, #9CA3AF 0%, #F9FAFB 45%, #E5E7EB 70%, #6B7280 100%)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              borderRadius: 4,
            }}
          />
          {/* Right Piston Shaft */}
          <div
            style={{
              width: 32,
              height: '100%',
              background: 'linear-gradient(90deg, #9CA3AF 0%, #F9FAFB 45%, #E5E7EB 70%, #6B7280 100%)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
              borderRadius: 4,
            }}
          />
        </div>

        {/* Central Cylindrical Tempered-Glass Buffer Reservoir */}
        <div
          style={{
            position: 'relative',
            width: 360,
            height: 380,
            background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(240,245,250,0.3) 50%, rgba(255,255,255,0.5) 100%)',
            border: '3px solid rgba(255, 255, 255, 0.9)',
            borderRadius: 24,
            boxShadow: '0 30px 70px rgba(80, 68, 52, 0.22), inset 0 0 45px rgba(255, 255, 255, 0.8)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            padding: 20,
            overflow: 'hidden',
            marginTop: -60,
            zIndex: 12,
          }}
        >
          {/* Liquid Gold Dampener Fluid Filling 75% of Chamber (Pure luminous liquid, zero text) */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              width: '100%',
              height: '75%',
              background: 'linear-gradient(180deg, rgba(245, 215, 150, 0.95) 0%, rgba(197, 138, 53, 0.98) 50%, rgba(143, 94, 27, 1) 100%)',
              boxShadow: `0 0 50px rgba(197, 138, 53, ${liquidGlow})`,
            }}
          >
            {/* Shimmer Wave on Liquid Surface */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                width: '100%',
                height: 14,
                background: 'linear-gradient(90deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.9) 50%, rgba(255,255,255,0.4) 100%)',
              }}
            />
          </div>

          {/* Calibrated Vertical Pressure Scale Marks on Glass */}
          <div
            style={{
              position: 'absolute',
              left: 20,
              top: 30,
              bottom: 30,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              zIndex: 15,
            }}
          >
            {[100, 75, 50, 25].map((pct) => (
              <div key={pct} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 14, height: 2, backgroundColor: 'rgba(60, 45, 25, 0.5)' }} />
                <span style={{ fontSize: 11, fontFamily: THEME.typography.fontMono, color: THEME.colors.textSecondary, fontWeight: 700 }}>
                  {pct}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Heavy Industrial Bronze Mount Base (Clean architectural plinth, zero text) */}
        <div
          style={{
            width: 580,
            height: 52,
            background: 'linear-gradient(180deg, #D4AF37 0%, #997A15 50%, #6B5208 100%)',
            border: '2px solid rgba(255, 255, 255, 0.5)',
            borderRadius: '16px 16px 6px 6px',
            boxShadow: '0 25px 50px rgba(80, 68, 52, 0.25)',
            zIndex: 14,
            marginTop: -6,
          }}
        />
      </div>
    </div>
  );
};
