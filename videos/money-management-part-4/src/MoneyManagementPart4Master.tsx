import React from 'react';
import { Audio, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { THEME } from './theme';
import { StudioGridBackground } from './StudioGridBackground';
import { Shot1GoldenTrap } from './Shot1GoldenTrap';
import { Shot2UpwardRatchet } from './Shot2UpwardRatchet';
import { Shot3PhantomFragility } from './Shot3PhantomFragility';
import { Shot4FiftyPercentRaiseRule } from './Shot4FiftyPercentRaiseRule';
import { Shot5EightLakhPayoff } from './Shot5EightLakhPayoff';
import { Shot6GrowingFortress } from './Shot6GrowingFortress';

export const MoneyManagementPart4Master: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle unbroken cinematic camera drift across 55.5s (1,665 frames)
  const cameraPanX = interpolate(
    frame,
    [0, 500, 1000, 1400, 1665],
    [0, 8, -6, 6, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const cameraPanY = interpolate(
    frame,
    [0, 850, 1665],
    [0, -4, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const lightFocusX = interpolate(
    frame,
    [0, 850, 1665],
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
      <Audio src={staticFile('audio/money-management-part-4/master_audio.mp3')} />

      {/* 3. Sequence of Foreground Scenes Locked Strictly to Real Buster Audio */}
      {/* Shot 1: The Golden Trap (0.000s - 5.000s | Frames 0 - 150) */}
      <Sequence from={0} durationInFrames={150}>
        <Shot1GoldenTrap />
      </Sequence>

      {/* Shot 2: The Upward Ratchet (5.000s - 16.333s | Frames 150 - 490) */}
      <Sequence from={150} durationInFrames={340}>
        <Shot2UpwardRatchet />
      </Sequence>

      {/* Shot 3: The Phantom Fragility (16.333s - 26.667s | Frames 490 - 800) */}
      <Sequence from={490} durationInFrames={310}>
        <Shot3PhantomFragility />
      </Sequence>

      {/* Shot 4: The Fifty Percent Raise Rule (26.667s - 36.667s | Frames 800 - 1100) */}
      <Sequence from={800} durationInFrames={300}>
        <Shot4FiftyPercentRaiseRule />
      </Sequence>

      {/* Shot 5: The Eight Lakh Payoff (36.667s - 47.900s | Frames 1100 - 1437) */}
      <Sequence from={1100} durationInFrames={337}>
        <Shot5EightLakhPayoff />
      </Sequence>

      {/* Shot 6: The Growing Fortress (47.900s - 55.500s | Frames 1437 - 1665) */}
      <Sequence from={1437} durationInFrames={228}>
        <Shot6GrowingFortress />
      </Sequence>
    </div>
  );
};
