import React from 'react';
import { Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { THEME } from './theme';
import { StudioGridBackground } from './StudioGridBackground';
import { Shot1SafeDecay } from './Shot1SafeDecay';
import { Shot2MeltingIceBlock } from './Shot2MeltingIceBlock';
import { Shot3StockPickingCasino } from './Shot3StockPickingCasino';
import { Shot4CompoundEngine } from './Shot4CompoundEngine';
import { Shot5HundredThousandPayoff } from './Shot5HundredThousandPayoff';
import { Shot6UnstoppableFlywheel } from './Shot6UnstoppableFlywheel';

export const MoneyManagementPart5Master: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle unbroken cinematic camera drift across 57.0s (1,710 frames)
  const cameraPanX = interpolate(
    frame,
    [0, 500, 1000, 1450, 1710],
    [0, 8, -6, 6, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const cameraPanY = interpolate(
    frame,
    [0, 850, 1710],
    [0, -4, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const lightFocusX = interpolate(
    frame,
    [0, 850, 1710],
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
      <Audio src={staticFile('audio/money-management-part-5/master_audio.mp3')} />

      {/* 3. Sequence of Foreground Scenes Locked to Buster Audio Timing */}
      {/* Shot 1: The Safe Decay (0.000s - 5.500s | Frames 0 - 165) */}
      <Sequence from={0} durationInFrames={165}>
        <Shot1SafeDecay />
      </Sequence>

      {/* Shot 2: The Melting Ice Block (5.500s - 16.000s | Frames 165 - 480) */}
      <Sequence from={165} durationInFrames={315}>
        <Shot2MeltingIceBlock />
      </Sequence>

      {/* Shot 3: The Stock Picking Casino (16.000s - 26.500s | Frames 480 - 795) */}
      <Sequence from={480} durationInFrames={315}>
        <Shot3StockPickingCasino />
      </Sequence>

      {/* Shot 4: The Compound Engine (26.500s - 38.000s | Frames 795 - 1140) */}
      <Sequence from={795} durationInFrames={345}>
        <Shot4CompoundEngine />
      </Sequence>

      {/* Shot 5: The Hundred-Thousand Dollar Payoff (38.000s - 49.500s | Frames 1140 - 1485) */}
      <Sequence from={1140} durationInFrames={345}>
        <Shot5HundredThousandPayoff />
      </Sequence>

      {/* Shot 6: The Unstoppable Flywheel (49.500s - 57.000s | Frames 1485 - 1710) */}
      <Sequence from={1485} durationInFrames={225}>
        <Shot6UnstoppableFlywheel />
      </Sequence>
    </div>
  );
};
