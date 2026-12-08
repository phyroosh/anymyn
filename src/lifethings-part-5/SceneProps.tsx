import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Midground / Fallback: Crimson Grumpy Alert Ring Over Late-Night Phone Card.
 */
export const Scene01NightAlertOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.72 + 0.28 * Math.sin(frame * 0.14);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <circle
        cx="450"
        cy="230"
        r="182"
        fill="none"
        stroke={COLORS.darkCrimson}
        strokeWidth="3.5"
        strokeDasharray="12 10"
        opacity={0.45 + 0.4 * pulse}
        transform={`rotate(${frame * 0.45} 450 230)`}
      />
      {/* Bottom-left Mint 10 Wins Pill + Bottom-right Crimson 1 Grumpy Alert Pill */}
      <g transform="translate(155, 115)">
        <rect x="-78" y="-30" width="156" height="60" rx="14" fill="#102920" stroke={COLORS.darkMint} strokeWidth="3" />
        <text x="0" y="9" textAnchor="middle" fill={COLORS.darkMint} fontFamily="sans-serif" fontWeight="900" fontSize="22">
          10 NICE ✓
        </text>
      </g>
      <g transform={`translate(730, 115) scale(${0.95 + 0.05 * pulse})`}>
        <rect x="-86" y="-32" width="172" height="64" rx="14" fill={COLORS.darkCrimson} stroke="#FFFFFF" strokeWidth="3" />
        <text x="0" y="10" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="22">
          1 GRUMPY !
        </text>
      </g>
    </svg>
  );
};

/**
 * S02 Pure SVG: 10 Fading Mint Wins vs. 1 Giant Crimson Sting Badge.
 */
const TenWinsOneStingProp: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.85 + 0.15 * Math.sin(frame * 0.2);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left: 10 fading green wins */}
      {Array.from({ length: 10 }).map((_, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 145 + col * 116;
        const y = 72 + row * 64;
        return (
          <g key={idx} opacity="0.58">
            <rect x={x} y={y} width="98" height="46" rx="12" fill="#E6F4EE" stroke={COLORS.lightMint} strokeWidth="2.5" />
            <text x={x + 49} y={y + 30} textAnchor="middle" fill={COLORS.lightMint} fontSize="20" fontWeight="900" fontFamily="sans-serif">
              WIN ✓
            </text>
          </g>
        );
      })}

      {/* Right: 1 giant crimson sting spotlight */}
      <g transform={`translate(625, 232) scale(${0.96 + 0.04 * pulse})`}>
        <rect x="-126" y="-118" width="252" height="236" rx="28" fill={COLORS.lightCrimson} stroke="#FFFFFF" strokeWidth="5" />
        <text x="0" y="-10" textAnchor="middle" fill="#FFFFFF" fontSize="76" fontWeight="900" fontFamily="sans-serif">
          1 !
        </text>
        <text x="0" y="48" textAnchor="middle" fill="#FEE2E2" fontSize="26" fontWeight="800" fontFamily="sans-serif">
          TINY STING
        </text>
      </g>
    </svg>
  );
};

/**
 * S03 Pure SVG: Steep Cyan Ice Slide Sending Good Wins Zooming Off-Screen.
 */
const SlipperyIceSlideProp: React.FC = () => {
  const frame = useCurrentFrame();
  const slidePhase = (frame % 140) / 140;
  const star1X = interpolate(slidePhase, [0, 1], [190, 740]);
  const star1Y = interpolate(slidePhase, [0, 1], [115, 345]);
  const star2X = interpolate((frame + 70) % 140, [0, 140], [190, 740]);
  const star2Y = interpolate((frame + 70) % 140, [0, 140], [115, 345]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Ice Slide Chute */}
      <path d="M 145 155 Q 410 230 755 375" fill="none" stroke={COLORS.darkCyan} strokeWidth="26" strokeLinecap="round" opacity="0.28" />
      <path d="M 145 145 Q 410 220 755 365" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />

      {/* Sliding Win Stars */}
      {[
        { x: star1X, y: star1Y, rot: frame * 4 },
        { x: star2X, y: star2Y, rot: frame * 4 + 45 },
      ].map((st, idx) => (
        <g key={idx} transform={`translate(${st.x}, ${st.y}) rotate(${st.rot})`}>
          <circle cx="0" cy="0" r="34" fill={COLORS.darkMonitorGlow} stroke="#085B3A" strokeWidth="3.5" />
          <text x="0" y="9" textAnchor="middle" fill="#085B3A" fontFamily="sans-serif" fontWeight="900" fontSize="20">
            WIN
          </text>
        </g>
      ))}

      <rect x="135" y="325" width="215" height="54" rx="14" fill="rgba(0, 229, 255, 0.16)" stroke={COLORS.darkCyan} strokeWidth="3" />
      <text x="242" y="360" textAnchor="middle" fill={COLORS.darkCyan} fontFamily="sans-serif" fontWeight="900" fontSize="22">
        ICE SLIDE → GONE
      </text>
    </svg>
  );
};

/**
 * S04 Pure SVG: Sneaker Lifting Up with Stretchy Sticky Purple Bubblegum on Sole.
 */
export const Scene04BubblegumShoeOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const lift = Math.sin(frame * 0.08) * 14;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <circle cx="450" cy="220" r="185" fill="rgba(147, 51, 234, 0.10)" stroke="#C084FC" strokeWidth="3" strokeDasharray="10 8" />

      {/* Ground Line */}
      <line x1="160" y1="395" x2="740" y2="395" stroke="#3F3F46" strokeWidth="4" strokeLinecap="round" />

      {/* Purple Gum Puddle on Pavement */}
      <ellipse cx="470" cy="392" rx="130" ry="20" fill="#9333EA" stroke="#E9D5FF" strokeWidth="3" />

      {/* Stretchy Gooey Purple Strands */}
      <path
        d={`M 390 ${282 + lift} Q 430 ${335 + lift * 0.4} 400 390 L 535 390 Q 515 ${335 + lift * 0.4} 545 ${282 + lift} Z`}
        fill="#A855F7"
        stroke="#E9D5FF"
        strokeWidth="3"
      />

      {/* Stylized Sneaker Tilted Up */}
      <g transform={`translate(455, ${200 + lift}) rotate(-14)`}>
        {/* Sneaker Upper */}
        <path
          d="M -145 35 L -130 -65 L -55 -65 L 20 -18 L 135 5 Q 165 18 155 52 L -145 52 Z"
          fill="#F8FAFC"
          stroke="#1E293B"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Accent Stripe */}
        <path d="M -85 -18 L 35 16" stroke="#38E1E5" strokeWidth="14" strokeLinecap="round" />
        {/* White Rubber Sole */}
        <rect x="-150" y="48" width="312" height="30" rx="10" fill="#E2E8F0" stroke="#1E293B" strokeWidth="4" />
      </g>

      {/* Callout Badge */}
      <g transform="translate(690, 145)">
        <rect x="-92" y="-32" width="184" height="64" rx="14" fill="#581C87" stroke="#E9D5FF" strokeWidth="3" />
        <text x="0" y="9" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="21">
          STUCK TIGHT!
        </text>
      </g>
    </svg>
  );
};

/**
 * S05 Pure SVG: Pretty Green Flower (Fine) vs. Hidden Snake Danger Triangle (Alert!).
 */
const FlowerVsSnakeProp: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.78 + 0.22 * Math.sin(frame * 0.18);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left: Calm Flower */}
      <g transform="translate(245, 225)">
        <rect x="-125" y="-120" width="250" height="240" rx="26" fill="#FFFFFF" stroke={COLORS.lightMint} strokeWidth="4" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-38"
            rx="22"
            ry="32"
            fill="#A7F3D0"
            stroke={COLORS.lightMint}
            strokeWidth="3"
            transform={`rotate(${deg} 0 -10)`}
          />
        ))}
        <circle cx="0" cy="-10" r="22" fill="#FDE047" stroke="#CA8A04" strokeWidth="3" />
        <text x="0" y="88" textAnchor="middle" fill={COLORS.lightMint} fontFamily="sans-serif" fontWeight="900" fontSize="22">
          FLOWER · FINE
        </text>
      </g>

      {/* Right: Hidden Snake Alert */}
      <g transform={`translate(655, 225) scale(${0.96 + 0.04 * pulse})`}>
        <rect x="-125" y="-120" width="250" height="240" rx="26" fill="#FEF2F2" stroke={COLORS.lightCrimson} strokeWidth="5" />
        <polygon points="0,-82 -74,40 74,40" fill="none" stroke={COLORS.lightCrimson} strokeWidth="8" strokeLinejoin="round" />
        <path
          d="M -32 20 Q -12 -18 10 8 T 42 -6"
          fill="none"
          stroke="#191919"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <text x="0" y="88" textAnchor="middle" fill={COLORS.lightCrimson} fontFamily="sans-serif" fontWeight="900" fontSize="22">
          SNAKE · DANGER!
        </text>
      </g>
    </svg>
  );
};

/**
 * S06 Pure SVG: Brain Survival Guard Holding Bad Sticky Badge While Nice Wins Slide Off.
 */
const SurvivalGuardGlueProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lock = spring({ frame: Math.max(0, frame - 180), fps, config: { damping: 12, stiffness: 130 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Center Shield */}
      <g transform={`translate(450, 230) scale(${0.92 + 0.08 * lock})`}>
        <path
          d="M 0 -145 L 135 -95 L 135 25 Q 135 125 0 165 Q -135 125 -135 25 L -135 -95 Z"
          fill="#0F2D4A"
          stroke={COLORS.darkMonitorGlow}
          strokeWidth="6"
        />
        <text x="0" y="-12" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="34">
          GLUE
        </text>
        <text x="0" y="28" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="800" fontSize="20">
          GRABS BAD
        </text>
      </g>

      {/* Slipping Stars on Sides */}
      <g transform={`translate(175, ${155 + (frame % 75) * 1.4})`} opacity="0.72">
        <circle cx="0" cy="0" r="32" fill={COLORS.darkMint} />
        <text x="0" y="8" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="18">
          WIN
        </text>
      </g>
      <g transform={`translate(725, ${175 + (frame % 75) * 1.4})`} opacity="0.72">
        <circle cx="0" cy="0" r="32" fill={COLORS.darkMint} />
        <text x="0" y="8" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="18">
          WIN
        </text>
      </g>
    </svg>
  );
};

/**
 * S07 Pure SVG: 5-to-1 Balance Scale (5 Mint Good Stars Leveling 1 Heavy Crimson Block).
 */
const FiveToOneScaleProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const balance = spring({ frame: Math.max(0, frame - 68), fps, config: { damping: 14, stiffness: 100 } });
  const tilt = interpolate(balance, [0, 1], [11, 0]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Fulcrum */}
      <polygon points="450,245 415,380 485,380" fill="#2A323D" stroke="#64748B" strokeWidth="3" />
      <rect x="355" y="380" width="190" height="18" rx="8" fill="#334155" />

      {/* Beam */}
      <g transform={`translate(450, 245) rotate(${tilt})`}>
        <rect x="-265" y="-10" width="530" height="20" rx="8" fill="#94A3B8" />

        {/* Left Pan: 5 GOOD STARS */}
        <g transform="translate(-210, -18)">
          {[-68, -34, 0, 34, 68].map((dx, i) => (
            <circle key={i} cx={dx} cy={i % 2 === 0 ? -24 : -56} r="22" fill={COLORS.darkMint} stroke="#FFFFFF" strokeWidth="2.5" />
          ))}
          <text x="0" y="-92" textAnchor="middle" fill={COLORS.darkMint} fontFamily="sans-serif" fontWeight="900" fontSize="24">
            5 GOOD
          </text>
        </g>

        {/* Right Pan: 1 HEAVY BAD BLOCK */}
        <g transform="translate(210, -18)">
          <rect x="-66" y="-98" width="132" height="92" rx="16" fill={COLORS.darkCrimson} stroke="#FFFFFF" strokeWidth="3.5" />
          <text x="0" y="-42" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="34">
            1 BAD
          </text>
        </g>
      </g>
    </svg>
  );
};

/**
 * S08 Pure SVG: Camera Body + 10s Pause Ring + Viewfinder Corners.
 */
export const Scene08CameraPauseOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, frame / 200);
  const secsLeft = Math.max(0, 10 - Math.floor((frame / 180) * 10));
  const circumference = 2 * Math.PI * 182;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Progress Ring */}
      <circle cx="450" cy="235" r="182" fill="rgba(34, 160, 107, 0.08)" stroke="#D4D4D8" strokeWidth="8" />
      <circle
        cx="450"
        cy="235"
        r="182"
        fill="none"
        stroke={COLORS.lightMint}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        transform="rotate(-90 450 235)"
      />

      {/* Camera Viewfinder Corners */}
      <path d="M 110 78 V 42 H 158" fill="none" stroke={COLORS.lightMint} strokeWidth="6" strokeLinecap="round" />
      <path d="M 790 78 V 42 H 742" fill="none" stroke={COLORS.lightMint} strokeWidth="6" strokeLinecap="round" />
      <path d="M 110 382 V 418 H 158" fill="none" stroke={COLORS.lightMint} strokeWidth="6" strokeLinecap="round" />
      <path d="M 790 382 V 418 H 742" fill="none" stroke={COLORS.lightMint} strokeWidth="6" strokeLinecap="round" />

      {/* Center Stylized Camera */}
      <g transform="translate(450, 240)">
        {/* Top Shutter & Viewfinder Bump */}
        <rect x="-56" y="-108" width="112" height="32" rx="10" fill="#1E4E79" stroke="#191919" strokeWidth="4" />
        <rect x="86" y="-96" width="38" height="18" rx="6" fill={COLORS.lightMint} stroke="#191919" strokeWidth="3" />
        {/* Camera Body */}
        <rect x="-148" y="-76" width="296" height="196" rx="28" fill="#FFFFFF" stroke="#191919" strokeWidth="5" />
        {/* Lens Ring */}
        <circle cx="0" cy="22" r="68" fill="#1E4E79" stroke="#191919" strokeWidth="5" />
        <circle cx="0" cy="22" r="46" fill="#0F172A" stroke="#38E1E5" strokeWidth="4" />
        <circle cx="-16" cy="6" r="12" fill="rgba(255,255,255,0.45)" />
        {/* Win Badge Inside Lens */}
        <text x="0" y="30" textAnchor="middle" fill="#FFF0BD" fontFamily="sans-serif" fontWeight="900" fontSize="22">
          WIN
        </text>
      </g>

      {/* Top-Right PAUSE 10s Pill */}
      <g transform="translate(715, 92)">
        <rect x="-82" y="-32" width="164" height="64" rx="16" fill={COLORS.lightMint} stroke="#FFFFFF" strokeWidth="3.5" />
        <text x="0" y="-2" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="20">
          PAUSE 10s
        </text>
        <text x="0" y="20" textAnchor="middle" fill="#DCFCE7" fontFamily="sans-serif" fontWeight="800" fontSize="14">
          {progress > 0.7 ? "SAVED ✓" : `${secsLeft}s HOLD`}
        </text>
      </g>
    </svg>
  );
};

/**
 * S09 Pure SVG: Glowing Cyan "SAVED!" Shield Locking Good Wins Into Memory + Footer.
 */
const SavedShieldResolutionProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 14, stiffness: 120 } });
  const glow = 0.72 + 0.28 * Math.sin(frame * 0.08);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <circle cx="450" cy="210" r="195" fill="rgba(56, 225, 229, 0.09)" opacity={glow} />

      <g transform={`translate(450, 205) scale(${0.92 + 0.08 * pop})`}>
        <circle cx="0" cy="0" r="118" fill="#0B2226" stroke={COLORS.darkResolutionCyan} strokeWidth="6" />
        <path
          d="M -46 4 L -12 38 L 52 -32"
          fill="none"
          stroke={COLORS.darkResolutionCyan}
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="-118" y="88" width="236" height="48" rx="14" fill="#13333A" stroke={COLORS.darkResolutionCyan} strokeWidth="3" />
        <text x="0" y="120" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="22">
          GOOD WINS · SAVED
        </text>
      </g>

      {/* Compliant Educational Disclaimer Footer inside Golden Action Box */}
      <text
        x="450"
        y="442"
        textAnchor="middle"
        fill="rgba(255,255,255,0.52)"
        fontFamily="sans-serif"
        fontWeight="500"
        fontSize="16"
      >
        Educational psychology explainer · Sources: Baumeister (2001) &amp; Gottman (1994)
      </text>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <Scene01NightAlertOverlay />;
    case 2:
      return <TenWinsOneStingProp />;
    case 3:
      return <SlipperyIceSlideProp />;
    case 4:
      return <Scene04BubblegumShoeOverlay />;
    case 5:
      return <FlowerVsSnakeProp />;
    case 6:
      return <SurvivalGuardGlueProp />;
    case 7:
      return <FiveToOneScaleProp />;
    case 8:
      return <Scene08CameraPauseOverlay />;
    case 9:
      return <SavedShieldResolutionProp />;
    default:
      return null;
  }
};
