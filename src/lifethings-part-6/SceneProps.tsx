import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../kit/scene/types";

interface ScenePropArgs {
  sceneId: number;
}

/**
 * S01 Overlay / Fallback: Crimson Magnetic Pulse Rings Over Face-Down Desk Phone.
 */
export const Scene01PhoneMagnetOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse1 = (frame % 48) / 48;
  const pulse2 = ((frame + 24) % 48) / 48;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Fallback Card Shape */}
      <rect x="240" y="65" width="420" height="310" rx="22" fill="rgba(16,22,28,0.45)" stroke="rgba(211,47,47,0.45)" strokeWidth="3" />
      <g transform="translate(450, 220)">
        <circle cx="0" cy="0" r={45 + pulse1 * 130} fill="none" stroke={COLORS.darkCrimson} strokeWidth="4" opacity={1 - pulse1} />
        <circle cx="0" cy="0" r={45 + pulse2 * 130} fill="none" stroke={COLORS.darkCrimson} strokeWidth="4" opacity={1 - pulse2} />
        <rect x="-86" y="-26" width="172" height="52" rx="14" fill="rgba(211,47,47,0.9)" stroke="#FFFFFF" strokeWidth="3" />
        <text x="0" y="9" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="22">
          SILENT MAGNET
        </text>
      </g>
    </svg>
  );
};

/**
 * S02 Pure SVG: Two Puzzle Challenge Boards (Group 1 vs Group 2).
 */
const TwoGroupPuzzleDareProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - 195), fps, config: { damping: 12, stiffness: 125 } });
  const rot = interpolate(frame, [0, 406], [0, 90]);

  const drawTile = (cx: number, label: string, sub: string, col: string) => (
    <g transform={`translate(${cx}, 230)`}>
      <rect x="-125" y="-135" width="250" height="270" rx="24" fill="#FFFFFF" stroke={col} strokeWidth="5" />
      <g transform={`translate(0, -28) rotate(${rot})`}>
        <rect x="-38" y="-38" width="76" height="76" rx="14" fill={col} opacity="0.16" stroke={col} strokeWidth="4" />
        <circle cx="0" cy="-38" r="14" fill={col} />
        <circle cx="38" cy="0" r="14" fill={col} />
      </g>
      <text x="0" y="64" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="900" fontSize="28">
        {label}
      </text>
      <text x="0" y="98" textAnchor="middle" fill={col} fontFamily="sans-serif" fontWeight="800" fontSize="21">
        {sub}
      </text>
    </g>
  );

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g opacity={0.85 + 0.15 * pop}>
        {drawTile(275, "GROUP 1", "PUZZLES", COLORS.lightCrimson)}
        {drawTile(625, "GROUP 2", "PUZZLES", COLORS.lightMint)}
      </g>
    </svg>
  );
};

/**
 * S03 Pure SVG: Desk Phone (Inches Away) vs Closed Door (Other Room).
 */
const DeskVsOtherRoomProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop2 = spring({ frame: Math.max(0, frame - 244), fps, config: { damping: 12, stiffness: 130 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Group 1: On Desk */}
      <g transform="translate(260, 230)">
        <rect x="-145" y="-140" width="290" height="280" rx="24" fill="rgba(12,28,46,0.75)" stroke={COLORS.darkCrimson} strokeWidth="4" />
        <line x1="-100" y1="68" x2="100" y2="68" stroke="#BFD7ED" strokeWidth="6" strokeLinecap="round" />
        <rect x="-52" y="28" width="104" height="32" rx="8" fill="#181818" stroke={COLORS.darkCrimson} strokeWidth="3" />
        <circle cx="0" cy="-35" r="32" fill="none" stroke={COLORS.darkCrimson} strokeWidth="4" strokeDasharray="8 6" />
        <text x="0" y="-26" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="22">
          DESK
        </text>
        <text x="0" y="112" textAnchor="middle" fill="#FFD2D2" fontFamily="sans-serif" fontWeight="800" fontSize="22">
          SILENT + NEAR
        </text>
      </g>

      {/* Group 2: Other Room */}
      <g transform={`translate(640, 230) scale(${0.86 + 0.14 * pop2})`} opacity={0.45 + 0.55 * pop2}>
        <rect x="-145" y="-140" width="290" height="280" rx="24" fill="rgba(12,28,46,0.75)" stroke={COLORS.darkMonitorGlow} strokeWidth="4" />
        {/* Closed Door */}
        <rect x="-46" y="-88" width="92" height="156" rx="8" fill="#0B2239" stroke={COLORS.darkMonitorGlow} strokeWidth="4" />
        <circle cx="28" cy="-8" r="7" fill={COLORS.darkMonitorGlow} />
        <text x="0" y="112" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="22">
          OTHER ROOM
        </text>
      </g>
    </svg>
  );
};

/**
 * S04 Pure SVG: Score Bars — No-Phone Room Crushes Desk Group.
 */
const NoPhoneCrushedProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const grow = spring({ frame: Math.max(0, frame - 155), fps, config: { damping: 13, stiffness: 85 } });

  const deskH = interpolate(grow, [0, 1], [80, 145]);
  const roomH = interpolate(grow, [0, 1], [80, 275]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <line x1="170" y1="365" x2="730" y2="365" stroke="#2D3338" strokeWidth="4" strokeLinecap="round" />

      {/* Desk Phone Bar */}
      <g transform="translate(310, 365)">
        <rect x="-70" y={-deskH} width="140" height={deskH} rx="16" fill="#2A1215" stroke={COLORS.darkCrimson} strokeWidth="4" />
        <text x="0" y={-deskH - 18} textAnchor="middle" fill={COLORS.darkCrimson} fontFamily="sans-serif" fontWeight="900" fontSize="24">
          ON DESK
        </text>
      </g>

      {/* No Phone Room Bar */}
      <g transform="translate(590, 365)">
        <rect x="-70" y={-roomH} width="140" height={roomH} rx="16" fill="#0A2B36" stroke={COLORS.darkCyan} strokeWidth="5" />
        <text x="0" y={-roomH - 18} textAnchor="middle" fill={COLORS.darkCyan} fontFamily="sans-serif" fontWeight="900" fontSize="26">
          NO PHONE
        </text>
      </g>
    </svg>
  );
};

/**
 * S05 Pure SVG: Minimal Silent Brick Draining Focus Gauge.
 */
const QuietBrickDrainProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drain = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 14, stiffness: 70 } });
  const barW = interpolate(drain, [0, 1], [320, 125]);

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Phone Slab */}
      <rect x="210" y="95" width="160" height="270" rx="26" fill="#191919" stroke="#525252" strokeWidth="5" />
      <circle cx="290" cy="230" r="14" fill="#333" />
      <text x="290" y="325" textAnchor="middle" fill="#B8B8B8" fontFamily="sans-serif" fontWeight="800" fontSize="18">
        SILENT
      </text>

      {/* Focus Drain Bar */}
      <g transform="translate(570, 230)">
        <rect x="-175" y="-75" width="350" height="150" rx="24" fill="#FFFFFF" stroke={COLORS.lightCrimson} strokeWidth="4" />
        <text x="0" y="-22" textAnchor="middle" fill={COLORS.lightText} fontFamily="sans-serif" fontWeight="900" fontSize="26">
          FOCUS POWER
        </text>
        <rect x="-145" y="10" width="290" height="32" rx="16" fill="#E5E5E5" />
        <rect x="-145" y="10" width={Math.min(290, barW * 0.9)} height="32" rx="16" fill={COLORS.lightCrimson} />
      </g>
    </svg>
  );
};

/**
 * S06 Foreground / Fallback: Toy Block Tower + Sandwich Snacks Above Puppy Cutout.
 */
export const Scene06PuppyTowerOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const towerPop = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 12, stiffness: 120 } });
  const snackBob = Math.sin(frame * 0.08) * 6;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left: Toy Block Tower */}
      <g transform={`translate(210, 270) scale(${0.88 + 0.12 * towerPop})`}>
        <rect x="-56" y="40" width="112" height="52" rx="10" fill={COLORS.darkMint} stroke="#FFFFFF" strokeWidth="3" />
        <rect x="-48" y="-18" width="96" height="52" rx="10" fill={COLORS.darkMonitorGlow} stroke="#08243E" strokeWidth="3" />
        <rect x="-38" y="-76" width="76" height="52" rx="10" fill={COLORS.darkCyan} stroke="#08243E" strokeWidth="3" />
        <text x="0" y="128" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="21">
          TOWER
        </text>
      </g>

      {/* Top Right: Snack Sandwich Badge */}
      <g transform={`translate(690, ${145 + snackBob})`}>
        <rect x="-96" y="-44" width="192" height="88" rx="20" fill="#0B2239" stroke={COLORS.darkMonitorGlow} strokeWidth="4" />
        <text x="0" y="-4" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="24">
          SNACKS!
        </text>
        <text x="0" y="24" textAnchor="middle" fill="#BFD7ED" fontFamily="sans-serif" fontWeight="800" fontSize="18">
          PUPPY WATCHING
        </text>
      </g>
    </svg>
  );
};

/**
 * S07 Pure SVG: Shiny Mystery Box -> "TEXT?" Radar Guarding Brain Battery.
 */
const MysteryBoxGuardProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const openPop = spring({ frame: Math.max(0, frame - 245), fps, config: { damping: 12, stiffness: 125 } });
  const ping = (frame % 42) / 42;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Mystery Box */}
      <g transform="translate(290, 230)">
        <rect x="-105" y="-105" width="210" height="210" rx="26" fill="#14181F" stroke={COLORS.darkMonitorGlow} strokeWidth="5" />
        <text x="0" y="26" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="86">
          ?
        </text>
      </g>

      {/* Text Radar Pulse + Guarded Brain Meter */}
      <g transform="translate(610, 230)" opacity={0.45 + 0.55 * openPop}>
        <circle cx="0" cy="-25" r={30 + ping * 85} fill="none" stroke={COLORS.darkCrimson} strokeWidth="4" opacity={1 - ping} />
        <rect x="-125" y="-75" width="250" height="100" rx="22" fill="#1B0E11" stroke={COLORS.darkCrimson} strokeWidth="4" />
        <text x="0" y="-18" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="28">
          COOL TEXT?
        </text>
        <rect x="-100" y="54" width="200" height="32" rx="16" fill="#181818" stroke={COLORS.darkCyan} strokeWidth="3" />
        <rect x="-94" y="60" width="96" height="20" rx="10" fill={COLORS.darkCrimson} />
      </g>
    </svg>
  );
};

/**
 * S08 Pure SVG: Flipped Phone with Crimson X Strike & Still-Leaking Waves.
 */
const UpsideDownFailProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flipDeg = interpolate(spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 13, stiffness: 110 } }), [0, 1], [0, 180]);
  const xPop = spring({ frame: Math.max(0, frame - 115), fps, config: { damping: 11, stiffness: 150 } });

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      <g transform={`translate(450, 230) rotate(${flipDeg})`}>
        <rect x="-82" y="-145" width="164" height="290" rx="26" fill="#191919" stroke="#525252" strokeWidth="6" />
        <circle cx="-36" cy="-98" r="14" fill="#333" />
        <circle cx="-36" cy="-62" r="14" fill="#333" />
      </g>

      {/* Still-leaking magnet arcs */}
      <circle cx="450" cy="230" r="168" fill="none" stroke={COLORS.lightCrimson} strokeWidth="4" strokeDasharray="12 10" />

      {/* Crimson X Strike */}
      <g transform={`translate(450, 230) scale(${0.78 + 0.22 * xPop})`} opacity={0.35 + 0.65 * xPop}>
        <line x1="-115" y1="-115" x2="115" y2="115" stroke={COLORS.lightCrimson} strokeWidth="18" strokeLinecap="round" />
        <line x1="115" y1="-115" x2="-115" y2="115" stroke={COLORS.lightCrimson} strokeWidth="18" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * S09 Pure SVG: Closed Door Shield + 100% Focus Brain Core.
 */
const OtherRoomResolutionProp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lockPop = spring({ frame: Math.max(0, frame - 350), fps, config: { damping: 12, stiffness: 120 } });
  const pulse = 1 + Math.sin(frame * 0.08) * 0.035;

  return (
    <svg width="900" height="460" viewBox="0 0 900 460">
      {/* Left Closed Door (Phone Outside) */}
      <g transform="translate(285, 230)">
        <rect x="-86" y="-135" width="172" height="270" rx="18" fill="#0F1822" stroke={COLORS.darkResolutionCyan} strokeWidth="4" />
        <circle cx="52" cy="0" r="9" fill={COLORS.darkMonitorGlow} />
        <text x="0" y="-32" textAnchor="middle" fill={COLORS.darkResolutionCyan} fontFamily="sans-serif" fontWeight="900" fontSize="22">
          OTHER
        </text>
        <text x="0" y="2" textAnchor="middle" fill={COLORS.darkResolutionCyan} fontFamily="sans-serif" fontWeight="900" fontSize="22">
          ROOM
        </text>
      </g>

      {/* Right Full Focus Core */}
      <g transform={`translate(600, 230) scale(${pulse * (0.9 + 0.1 * lockPop)})`}>
        <circle cx="0" cy="0" r="140" fill="#0A2229" stroke={COLORS.darkMonitorGlow} strokeWidth="5" />
        <text x="0" y="-10" textAnchor="middle" fill={COLORS.darkMonitorGlow} fontFamily="sans-serif" fontWeight="900" fontSize="54">
          100%
        </text>
        <text x="0" y="34" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontWeight="900" fontSize="26">
          FULL FOCUS
        </text>
      </g>
    </svg>
  );
};

export const SceneProps: React.FC<ScenePropArgs> = ({ sceneId }) => {
  switch (sceneId) {
    case 1:
      return <Scene01PhoneMagnetOverlay />;
    case 2:
      return <TwoGroupPuzzleDareProp />;
    case 3:
      return <DeskVsOtherRoomProp />;
    case 4:
      return <NoPhoneCrushedProp />;
    case 5:
      return <QuietBrickDrainProp />;
    case 6:
      return <Scene06PuppyTowerOverlay />;
    case 7:
      return <MysteryBoxGuardProp />;
    case 8:
      return <UpsideDownFailProp />;
    case 9:
      return <OtherRoomResolutionProp />;
    default:
      return <Scene01PhoneMagnetOverlay />;
  }
};
