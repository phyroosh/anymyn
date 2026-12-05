import React from 'react';
import { Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { THEME } from './theme';
import { StudioGridBackground } from './StudioGridBackground';
import { Shot1ReceiptFracture } from './Shot1ReceiptFracture';
import { Shot2SinglePotIllusion } from './Shot2SinglePotIllusion';
import { Shot3ThreeChannelAqueduct } from './Shot3ThreeChannelAqueduct';
import { Shot4ConcreteSixtyK } from './Shot4ConcreteSixtyK';
import { Shot5NeedsWarningGauge } from './Shot5NeedsWarningGauge';
import { Shot6ThreeWallSeal } from './Shot6ThreeWallSeal';

export const MoneyManagementPart2Master: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle unbroken camera drift across 57.900s (1,737 frames)
  const cameraPanX = interpolate(
    frame,
    [0, 440, 920, 1310, 1737],
    [0, 10, -8, 8, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const cameraPanY = interpolate(
    frame,
    [0, 920, 1737],
    [0, -5, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const lightFocusX = interpolate(
    frame,
    [0, 920, 1737],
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
      <Audio src={staticFile('audio/money-management-part-2/master_audio.mp3')} />

      {/* 3. Sequence of Foreground Scenes Locked Strictly to Real Buster Audio */}
      {/* Shot 1: The Anti-Tracking Hook (0.000s - 4.400s | Frames 0 - 132) */}
      <Sequence from={0} durationInFrames={132}>
        <Shot1ReceiptFracture />
      </Sequence>

      {/* Shot 2: Decision Fatigue & Single-Pot Illusion (4.400s - 18.500s | Frames 132 - 555) */}
      <Sequence from={132} durationInFrames={423}>
        <Shot2SinglePotIllusion />
      </Sequence>

      {/* Shot 3: The 3-Channel Brass Aqueduct (18.500s - 30.667s | Frames 555 - 920) */}
      <Sequence from={555} durationInFrames={365}>
        <Shot3ThreeChannelAqueduct />
      </Sequence>

      {/* Shot 4: Concrete ₹60,000 Split & Guilt-Free Zone (30.667s - 43.667s | Frames 920 - 1310) */}
      <Sequence from={920} durationInFrames={390}>
        <Shot4ConcreteSixtyK />
      </Sequence>

      {/* Shot 5: The Built-In 50% Needs Warning Gauge (43.667s - 50.400s | Frames 1310 - 1512) */}
      <Sequence from={1310} durationInFrames={202}>
        <Shot5NeedsWarningGauge />
      </Sequence>

      {/* Shot 6: The 3-Wall Seal & Hero Takeaway (50.400s - 57.900s | Frames 1512 - 1737) */}
      <Sequence from={1512} durationInFrames={225}>
        <Shot6ThreeWallSeal />
      </Sequence>
    </div>
  );
};
