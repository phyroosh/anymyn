import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';
import { THEME } from './theme';

export const Shot2SprintWithAnchor: React.FC = () => {
  const frame = useCurrentFrame();

  const entrance = spring({
    frame,
    fps: 30,
    config: { damping: 16, stiffness: 120 },
  });

  // Flywheel rotation trying to spin forward
  const flywheelRotation = (frame * 12) % 360;

  // Chain vibration / tension elasticity
  const chainVibration = Math.sin(frame * 0.8) * 4;

  // Stat reveal for 24% APR (around frame 120)
  const statReveal = spring({
    frame: frame - 110,
    fps: 30,
    config: { damping: 14, stiffness: 100 },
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
            fontSize: 64,
            fontFamily: THEME.typography.fontSerif,
            color: THEME.colors.textPrimary,
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.15,
            letterSpacing: '0.02em',
          }}
        >
          THE WEALTH ANCHOR
        </h1>
      </div>

      {/* 2. Visual Propulsion vs Heavy Drag */}
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {/* Floor Friction Skid Mark */}
        <div
          style={{
            position: 'absolute',
            bottom: 250,
            left: 200,
            right: 200,
            height: 16,
            background: 'linear-gradient(90deg, rgba(31,41,55,0.02) 0%, rgba(220,38,38,0.2) 60%, rgba(31,41,55,0.4) 100%)',
            borderRadius: 8,
            filter: 'blur(3px)',
          }}
        />

        {/* Dynamic Composite Layout: Left Flywheel, Center Taut Chain, Right Anchor */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '90%',
            maxWidth: 860,
          }}
        >
          {/* Left: Emerald Compounding Flywheel */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: '50%',
                border: '10px solid #059669',
                background: 'radial-gradient(circle, #D1FAE5 0%, #FAF7F0 80%)',
                boxShadow: '0 16px 40px rgba(5,150,105,0.25)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                transform: `rotate(${flywheelRotation}deg)`,
              }}
            >
              {/* Internal Brass Spokes */}
              <div style={{ position: 'absolute', width: 8, height: 190, background: '#D4AF37', borderRadius: 4 }} />
              <div style={{ position: 'absolute', width: 190, height: 8, background: '#D4AF37', borderRadius: 4 }} />
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#1F2937', zIndex: 2 }} />
            </div>
          </div>

          {/* Center: Taut Iron Linked Chain under tension */}
          <div
            style={{
              flex: 1,
              height: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 20px',
              transform: `translateY(${chainVibration}px)`,
            }}
          >
            <svg width="100%" height="40" viewBox="0 0 300 40" fill="none">
              <line x1="0" y1="20" x2="300" y2="20" stroke="#1F2937" strokeWidth="8" strokeDasharray="16 8" />
              {/* Chain Links */}
              {[30, 90, 150, 210, 270].map((cx, i) => (
                <rect
                  key={i}
                  x={cx - 18}
                  y="10"
                  width="36"
                  height="20"
                  rx="10"
                  stroke="#374151"
                  strokeWidth="5"
                  fill="#111827"
                />
              ))}
            </svg>
          </div>

          {/* Right: Immovable Cast-Iron Anchor */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            <svg width="220" height="260" viewBox="0 0 300 360" fill="none">
              <circle cx="150" cy="50" r="30" stroke="#1F2937" strokeWidth="16" />
              <rect x="140" y="70" width="20" height="190" rx="6" fill="#1F2937" />
              <rect x="80" y="100" width="140" height="16" rx="4" fill="#374151" />
              <path d="M 60 220 C 90 320, 210 320, 240 220" stroke="#1F2937" strokeWidth="24" strokeLinecap="round" fill="none" />
              <polygon points="45,220 75,220 60,180" fill="#1F2937" />
              <polygon points="225,220 255,220 240,180" fill="#1F2937" />
            </svg>
          </div>
        </div>

        {/* 3. Stat Reveal: 24% APR (Strict Text Budget: Exactly One Primary Number) */}
        {statReveal > 0 && (
          <div
            style={{
              position: 'absolute',
              bottom: 120,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              opacity: statReveal,
              transform: `scale(${statReveal})`,
              background: '#FFFFFF',
              padding: '16px 48px',
              borderRadius: 24,
              boxShadow: '0 20px 48px rgba(220,38,38,0.18)',
              border: '2px solid rgba(220,38,38,0.25)',
            }}
          >
            <span
              style={{
                fontFamily: THEME.typography.fontSans,
                fontSize: 54,
                fontWeight: 800,
                color: THEME.colors.accentCrimson,
                letterSpacing: '-0.02em',
              }}
            >
              24% APR DRAG
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
