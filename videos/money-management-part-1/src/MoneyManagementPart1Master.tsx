import React from 'react';
import { Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { THEME } from './theme';
import { StudioGridBackground } from './StudioGridBackground';
import { Shot1BrokenFormula } from './Shot1BrokenFormula';
import { Shot2LeftoverTrap } from './Shot2LeftoverTrap';
import { Shot3TheInversion } from './Shot3TheInversion';
import { Shot4AutomatedSplit } from './Shot4AutomatedSplit';
import { Shot5DualVaults } from './Shot5DualVaults';
import { Shot6TheResolution } from './Shot6TheResolution';

export const MoneyManagementPart1Master: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle continuous camera drift across the entire 69.5-second documentary piece (2,085 frames)
  const cameraPanX = interpolate(
    frame,
    [0, 520, 1044, 1560, 2085],
    [0, 10, -8, 8, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const cameraPanY = interpolate(
    frame,
    [0, 1044, 2085],
    [0, -5, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const lightFocusX = interpolate(
    frame,
    [0, 1044, 2085],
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
      {/* 1. Persistent Studio Perspective Grid & Horizon Mounted ONCE at Master Level */}
      <StudioGridBackground
        cameraPanX={cameraPanX}
        cameraPanY={cameraPanY}
        lightFocusX={lightFocusX}
      />

      {/* 2. Master Audio Track (-16.7 LUFS Normalized Master with Roger ElevenLabs Lead) */}
      <Audio src={staticFile('audio/money-management-part-1/master_audio.mp3')} />

      {/* 3. Sequence of Transparent Foreground Scenes Locked to Real Spoken Audio */}
      {/* Shot 1: The Broken Formula (Frames 0 - 220 / 0.000s - 7.333s) */}
      <Sequence from={0} durationInFrames={220}>
        <Shot1BrokenFormula />
      </Sequence>

      {/* Shot 2: The Leftover Trap & Calendar Ring (Frames 220 - 750 / 7.333s - 25.000s) */}
      <Sequence from={220} durationInFrames={530}>
        <Shot2LeftoverTrap />
      </Sequence>

      {/* Shot 3: The Golden Inversion (Frames 750 - 1044 / 25.000s - 34.800s) */}
      <Sequence from={750} durationInFrames={294}>
        <Shot3TheInversion />
      </Sequence>

      {/* Shot 4: The 9:00 AM Automated Split (Frames 1044 - 1410 / 34.800s - 47.000s) */}
      <Sequence from={1044} durationInFrames={366}>
        <Shot4AutomatedSplit />
      </Sequence>

      {/* Shot 5: The Dual Vaults & 6.67x Divergence (Frames 1410 - 1803 / 47.000s - 60.100s) */}
      <Sequence from={1410} durationInFrames={393}>
        <Shot5DualVaults />
      </Sequence>

      {/* Shot 6: The Monumental Resolution (Frames 1803 - 2085 / 60.100s - 69.500s) */}
      <Sequence from={1803} durationInFrames={282}>
        <Shot6TheResolution />
      </Sequence>
    </div>
  );
};
