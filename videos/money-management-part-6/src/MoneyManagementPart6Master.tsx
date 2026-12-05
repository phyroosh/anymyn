import React from 'react';
import { Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { THEME } from './theme';
import { StudioGridBackground } from './StudioGridBackground';
import { Shot1WallStreetParadox } from './Shot1WallStreetParadox';
import { Shot2SprintWithAnchor } from './Shot2SprintWithAnchor';
import { Shot3BalanceScaleMath } from './Shot3BalanceScaleMath';
import { Shot4SeventeenYearTrap } from './Shot4SeventeenYearTrap';
import { Shot5GuaranteedShield } from './Shot5GuaranteedShield';
import { Shot6CutAnchorFlywheel } from './Shot6CutAnchorFlywheel';

export const MoneyManagementPart6Master: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle unbroken cinematic camera drift across 63.0s (1,890 frames)
  const cameraPanX = interpolate(
    frame,
    [0, 550, 1100, 1600, 1890],
    [0, 8, -6, 6, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const cameraPanY = interpolate(
    frame,
    [0, 950, 1890],
    [0, -4, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const lightFocusX = interpolate(
    frame,
    [0, 950, 1890],
    [48, 52, 50],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        width: THEME.layout.width,
        height: THEME.layout.height,
        backgroundColor: THEME.colors.bgWall,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 1. Persistent Ivory Studio Perspective Grid Mounted ONCE at Master Level */}
      <StudioGridBackground
        cameraPanX={cameraPanX}
        cameraPanY={cameraPanY}
        lightFocusX={lightFocusX}
      />

      {/* 2. Master Audio Track (-16.5 LUFS Normalized Stereo Master with Buster Lead) */}
      <Audio src={staticFile('audio/money-management-part-6/master_audio.mp3')} />

      {/* 3. Sequence of Foreground Scenes Locked to Buster Audio Timing */}
      {/* Shot 1: The Wall Street Paradox Hook (0.000s - 6.500s | Frames 0 - 195) */}
      <Sequence from={0} durationInFrames={195}>
        <Shot1WallStreetParadox />
      </Sequence>

      {/* Shot 2: The Iron Anchor on Your Sprint (6.500s - 18.500s | Frames 195 - 555) */}
      <Sequence from={195} durationInFrames={360}>
        <Shot2SprintWithAnchor />
      </Sequence>

      {/* Shot 3: The Leaking Balance Scale (18.500s - 34.000s | Frames 555 - 1020) */}
      <Sequence from={555} durationInFrames={465}>
        <Shot3BalanceScaleMath />
      </Sequence>

      {/* Shot 4: The Seventeen-Year Trap (34.000s - 44.500s | Frames 1020 - 1335) */}
      <Sequence from={1020} durationInFrames={315}>
        <Shot4SeventeenYearTrap />
      </Sequence>

      {/* Shot 5: The Guaranteed 24% Shield (44.500s - 55.000s | Frames 1335 - 1650) */}
      <Sequence from={1335} durationInFrames={315}>
        <Shot5GuaranteedShield />
      </Sequence>

      {/* Shot 6: Cutting the Anchor Takeaway (55.000s - 63.000s | Frames 1650 - 1890) */}
      <Sequence from={1650} durationInFrames={240}>
        <Shot6CutAnchorFlywheel />
      </Sequence>
    </div>
  );
};
