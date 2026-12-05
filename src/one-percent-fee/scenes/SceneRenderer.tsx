import React from "react";
import { useCurrentFrame } from "remotion";
import { SceneMeta } from "../constants";
import { SafeZoneContainer } from "../components/SafeZoneContainer";
import { TypographyStack } from "../components/Typography";
import { SceneTransitionOverlay } from "../components/Transitions";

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
} from "../components/props/Scene09to11Props";
import {
  Scene12Hero,
  Scene13Hero,
  Scene14Hero,
} from "../components/props/Scene12to14Props";

interface SceneRendererProps {
  scene: SceneMeta;
}

export const SceneRenderer: React.FC<SceneRendererProps> = ({ scene }) => {
  const frame = useCurrentFrame();

  const transitionStart = scene.durationFrames - scene.transitionDuration;
  const transitionProgress =
    frame >= transitionStart
      ? Math.min(
          1,
          Math.max(0, (frame - transitionStart) / scene.transitionDuration)
        )
      : 0;

  const renderHeroProp = () => {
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
      default:
        return null;
    }
  };

  return (
    <SafeZoneContainer
      luminance={scene.luminance}
      sceneId={scene.id}
      durationFrames={scene.durationFrames}
    >
      {/* Hero Visual Area (Upper Zone, Y: 300 to 760 within 1080x1920) */}
      <div
        style={{
          position: "absolute",
          top: 30,
          left: 0,
          right: 0,
          height: 480,
          overflow: "visible",
        }}
      >
        {renderHeroProp()}
      </div>

      {/* Kinetic Typography Area (Lower Zone, Y: 820 to 1240 within 1080x1920) */}
      <TypographyStack scene={scene} luminance={scene.luminance} />

      {/* Scene Exit Transition Overlay */}
      <SceneTransitionOverlay
        progress={transitionProgress}
        type={scene.transitionOut}
      />
    </SafeZoneContainer>
  );
};
