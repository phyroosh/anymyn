import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SceneConfig } from "../constants";
import { SafeZoneContainer } from "../components/SafeZoneContainer";
import { TypographyStack } from "../components/Typography";
import { SceneTransitionOverlay, TransitionProps } from "../components/Transitions";

import {
  Scene01Hero,
  Scene02Hero,
  Scene03Hero,
  Scene04Hero,
} from "../components/props/Scene01to04Props";

import {
  Scene05Hero,
  Scene06Hero,
  Scene07Hero,
  Scene08Hero,
} from "../components/props/Scene05to08Props";

import {
  Scene09Hero,
  Scene10Hero,
  Scene11Hero,
  Scene12Hero,
} from "../components/props/Scene09to12Props";

import {
  Scene13Hero,
  Scene14Hero,
  Scene15Hero,
  Scene16Hero,
} from "../components/props/Scene13to16Props";

interface SceneRendererProps {
  scene: SceneConfig;
}

export const SceneRenderer: React.FC<SceneRendererProps> = ({ scene }) => {
  const frame = useCurrentFrame();

  // Render the Hero SVG component centered inside the Golden Box Hero Zone (Y: 320px - 780px)
  const renderHero = () => {
    switch (scene.id) {
      case 1:
        return <Scene01Hero />;
      case 2:
        return <Scene02Hero />;
      case 3:
        return <Scene03Hero />;
      case 4:
        return <Scene04Hero />;
      case 5:
        return <Scene05Hero />;
      case 6:
        return <Scene06Hero />;
      case 7:
        return <Scene07Hero />;
      case 8:
        return <Scene08Hero />;
      case 9:
        return <Scene09Hero />;
      case 10:
        return <Scene10Hero />;
      case 11:
        return <Scene11Hero />;
      case 12:
        return <Scene12Hero />;
      case 13:
        return <Scene13Hero />;
      case 14:
        return <Scene14Hero />;
      case 15:
        return <Scene15Hero />;
      case 16:
        return <Scene16Hero />;
      default:
        return null;
    }
  };

  // Determine transition type based on scene
  let transitionType: TransitionProps["type"] = "diagonal_slice";
  if (scene.id === 1) transitionType = "diagonal_slice";
  else if (scene.id === 2) transitionType = "whip_pan_right";
  else if (scene.id === 3) transitionType = "epiphany_flash";
  else if (scene.id === 4) transitionType = "whip_tilt_down";
  else if (scene.id === 5) transitionType = "diagonal_slice";
  else if (scene.id === 6) transitionType = "whip_pan_right";
  else if (scene.id === 7) transitionType = "whip_pan_left";
  else if (scene.id === 8) transitionType = "diagonal_slice";
  else if (scene.id === 9) transitionType = "whip_pan_left";
  else if (scene.id === 10) transitionType = "epiphany_flash";
  else if (scene.id === 11) transitionType = "whip_pan_right";
  else if (scene.id === 12) transitionType = "diagonal_slice";
  else if (scene.id === 13) transitionType = "whip_tilt_down";
  else if (scene.id === 14) transitionType = "diagonal_slice";
  else if (scene.id === 15) transitionType = "diagonal_slice";
  else if (scene.id === 16) transitionType = "resolving_fade";

  // Transition progress over final 8 frames of the scene (except scene 16 which fades internally)
  const transStart = Math.max(0, scene.durationFrames - 8);
  const transProgress =
    scene.id === 16
      ? 0
      : frame >= transStart
      ? interpolate(frame, [transStart, scene.durationFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <SafeZoneContainer luminance={scene.luminance}>
      {/* Hero Visual / SVG Illustration (Y: 320px to 780px in frame) */}
      {renderHero()}

      {/* Kinetic Typography Stack (Y: 830px to 1180px in frame) */}
      <TypographyStack lines={scene.lines} luminance={scene.luminance} />

      {/* Optical Transition Overlay */}
      <SceneTransitionOverlay progress={transProgress} type={transitionType} />
    </SafeZoneContainer>
  );
};
