import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SceneData, TIMING } from "../constants";
import { Environment } from "../components/Environments";
import { KineticTypography } from "../components/Typography";
import { TransitionOverlay } from "../components/Transitions";
import { SceneProp } from "../components/props/SceneProp";

interface SceneRendererProps {
  scene: SceneData;
}

export const SceneRenderer: React.FC<SceneRendererProps> = ({ scene }) => {
  const frame = useCurrentFrame();

  // Subtle Camera Motion: 3% Push-in or lateral tracking
  const cameraScale = interpolate(frame, [0, TIMING.sceneFrames], [1, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cameraDriftX = interpolate(frame, [0, TIMING.sceneFrames], [0, scene.id % 2 === 0 ? 8 : -8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isDark = scene.environment === "dark-void" || scene.environment === "jewel-tone";

  return (
    <Environment type={scene.environment}>
      {/* 3D Camera Container */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: cameraScale,
          translate: `${cameraDriftX}px 0`,
          transformOrigin: "center center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* BACKGROUND DEFOCUSED LAYER (Z = +500) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            filter: "blur(20px)",
            opacity: 0.4,
          }}
        />

        {/* HERO PLANE (Z = 0, Sharp Focus) */}
        <div
          style={{
            position: "absolute",
            top: 540,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          <SceneProp propType={scene.propType} />
        </div>

        {/* FOREGROUND DEFOCUSED LAYER (Z = -300) */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 30,
          }}
        >
          {/* Subtle dust / particle sparkles in dark environments */}
          {isDark && (
            <div
              style={{
                position: "absolute",
                top: 200,
                right: 80,
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor: "#FFE082",
                boxShadow: "0 0 12px #FFE082",
                filter: "blur(1px)",
                opacity: 0.6,
              }}
            />
          )}
        </div>

        {/* KINETIC TYPOGRAPHY (Top Third) */}
        <KineticTypography
          typography={scene.typography}
          isDarkEnvironment={isDark}
        />
      </div>

      {/* TRANSITION OUT OVERLAY */}
      <TransitionOverlay
        type={scene.transitionEffect}
        accentColor={scene.transitionAccent}
        nextSceneType={scene.environment}
      />
    </Environment>
  );
};
