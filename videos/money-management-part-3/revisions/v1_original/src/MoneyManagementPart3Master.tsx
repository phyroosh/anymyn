import React from 'react';
import { Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { THEME } from './theme';
import { StudioGridBackground } from './StudioGridBackground';
import { Shot1GlassTower } from './Shot1GlassTower';
import { Shot2LiquidationTrap } from './Shot2LiquidationTrap';
import { Shot3HydraulicBufferVault } from './Shot3HydraulicBufferVault';
import { Shot4ThreeMonthNeedsRule } from './Shot4ThreeMonthNeedsRule';
import { Shot5ShockAbsorbed } from './Shot5ShockAbsorbed';
import { Shot6PermanentFortress } from './Shot6PermanentFortress';

export const MoneyManagementPart3Master: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle unbroken camera drift across 55.000s (1,650 frames)
  const cameraPanX = interpolate(
    frame,
    [0, 450, 900, 1300, 1650],
    [0, 10, -8, 8, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const cameraPanY = interpolate(
    frame,
    [0, 850, 1650],
    [0, -5, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const lightFocusX = interpolate(
    frame,
    [0, 850, 1650],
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
      <Audio src={staticFile('audio/money-management-part-3/master_audio.mp3')} />

      {/* 3. Sequence of Foreground Scenes Locked Strictly to Real Buster Audio */}
      {/* Shot 1: The Fragile Glass Tower (0.000s - 5.200s | Frames 0 - 156) */}
      <Sequence from={0} durationInFrames={156}>
        <Shot1GlassTower />
      </Sequence>

      {/* Shot 2: The Forced Liquidation Trap (5.200s - 15.900s | Frames 156 - 477) */}
      <Sequence from={156} durationInFrames={321}>
        <Shot2LiquidationTrap />
      </Sequence>

      {/* Shot 3: The Hydraulic Buffer Vault (15.900s - 22.667s | Frames 477 - 680) */}
      <Sequence from={477} durationInFrames={203}>
        <Shot3HydraulicBufferVault />
      </Sequence>

      {/* Shot 4: The 3-Month Needs Rule (22.667s - 33.267s | Frames 680 - 998) */}
      <Sequence from={680} durationInFrames={318}>
        <Shot4ThreeMonthNeedsRule />
      </Sequence>

      {/* Shot 5: The Shock Absorbed (33.267s - 43.367s | Frames 998 - 1301) */}
      <Sequence from={998} durationInFrames={303}>
        <Shot5ShockAbsorbed />
      </Sequence>

      {/* Shot 6: The Permanent Cashflow Fortress (43.367s - 55.000s | Frames 1301 - 1650) */}
      <Sequence from={1301} durationInFrames={349}>
        <Shot6PermanentFortress />
      </Sequence>
    </div>
  );
};
