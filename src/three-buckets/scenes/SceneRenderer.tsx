import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS, SceneConfig } from "../constants";
import {
  DarkVoidEnvironment,
  LightStudioEnvironment,
  EmeraldCanvasEnvironment,
} from "../components/Environments";
import { KineticLine } from "../components/Typography";
import { SceneTransitionOverlay } from "../components/Transitions";

import {
  Scene01Props,
  Scene02Props,
  Scene03Props,
  Scene04Props,
} from "../components/props/Scene01to04Props";
import {
  Scene05Props,
  Scene06Props,
  Scene07Props,
  Scene08Props,
} from "../components/props/Scene05to08Props";
import {
  Scene09Props,
  Scene10Props,
  Scene11Props,
  Scene12Props,
} from "../components/props/Scene09to12Props";

interface SceneRendererProps {
  scene: SceneConfig;
}

export const SceneRenderer: React.FC<SceneRendererProps> = ({ scene }) => {
  const frame = useCurrentFrame();

  // Subtle continuous camera drift across the scene
  const cameraScale = interpolate(
    frame,
    [0, scene.durationInFrames],
    [1.0, 1.04],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Transition Out progress calculation
  const tFrames = scene.transitionOut.durationFrames;
  const tStart = Math.max(0, scene.durationInFrames - tFrames);
  const transitionProgress = interpolate(
    frame,
    [tStart, scene.durationInFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Render physical props for current scene
  const renderProps = () => {
    switch (scene.id) {
      case 1:
        return <Scene01Props />;
      case 2:
        return <Scene02Props />;
      case 3:
        return <Scene03Props />;
      case 4:
        return <Scene04Props />;
      case 5:
        return <Scene05Props />;
      case 6:
        return <Scene06Props />;
      case 7:
        return <Scene07Props />;
      case 8:
        return <Scene08Props />;
      case 9:
        return <Scene09Props />;
      case 10:
        return <Scene10Props />;
      case 11:
        return <Scene11Props />;
      case 12:
        return <Scene12Props />;
      default:
        return null;
    }
  };

  // Render kinetic typography stack for current scene
  const renderTypography = () => {
    switch (scene.id) {
      case 1:
        return (
          <>
            {/* Stack A: 0 - 132 frames */}
            {frame < 135 && (
              <>
                <KineticLine
                  text="worst thing"
                  startFrame={6}
                  posY={44}
                  fontRole="authority"
                  color={COLORS.textWhite}
                />
                <KineticLine
                  text="for"
                  startFrame={40}
                  posY={50}
                  fontRole="human"
                  color={COLORS.textWhite}
                />
                <KineticLine
                  text="budget"
                  startFrame={95}
                  posY={56}
                  fontRole="prestige"
                  color={COLORS.textWhite}
                />
              </>
            )}

            {/* Stack B: 138 - 300 frames */}
            {frame >= 135 && (
              <>
                <KineticLine
                  text="track every single"
                  startFrame={147}
                  posY={45}
                  fontRole="authority"
                  color={COLORS.textWhite}
                />
                <KineticLine
                  text="rupee spend"
                  startFrame={216}
                  posY={54}
                  fontRole="prestige"
                  color={COLORS.textWhite}
                  highlight={{
                    text: "rupee",
                    boxColor: COLORS.crimsonRed,
                    textColor: COLORS.textWhite,
                  }}
                />
              </>
            )}
          </>
        );

      case 2:
        return (
          <>
            {/* Stack A: 0 - 155 frames */}
            {frame < 160 && (
              <>
                <KineticLine
                  text="logging 300"
                  startFrame={12}
                  posY={44}
                  fontRole="authority"
                  color={COLORS.textCharcoal}
                />
                <KineticLine
                  text="tiny expenses"
                  startFrame={65}
                  posY={53}
                  fontRole="authority"
                  color={COLORS.textCharcoal}
                />
              </>
            )}

            {/* Stack B: 160 - 314 frames */}
            {frame >= 160 && (
              <>
                <KineticLine
                  text="drains willpower"
                  startFrame={165}
                  posY={43}
                  fontRole="authority"
                  color={COLORS.textCharcoal}
                />
                <KineticLine
                  text="until you"
                  startFrame={225}
                  posY={50}
                  fontRole="human"
                  color={COLORS.textCharcoal}
                />
                <KineticLine
                  text="quit."
                  startFrame={260}
                  posY={58}
                  fontRole="prestige"
                  color={COLORS.textWhite}
                  highlight={{
                    text: "quit.",
                    boxColor: COLORS.crimsonRed,
                    textColor: COLORS.textWhite,
                  }}
                />
              </>
            )}
          </>
        );

      case 3:
        return (
          <>
            {/* Stack A: 0 - 245 frames */}
            {frame < 250 && (
              <>
                <KineticLine
                  text="WORSE:"
                  startFrame={18}
                  posY={30}
                  fontRole="monument"
                  tracking="0.22em"
                  color={COLORS.textWhite}
                />
                <KineticLine
                  text="rent, groceries, fun"
                  startFrame={55}
                  posY={38}
                  fontRole="authority"
                  color={COLORS.textWhite}
                />
                <KineticLine
                  text="one account"
                  startFrame={160}
                  posY={46}
                  fontRole="authority"
                  color={COLORS.textWhite}
                />
              </>
            )}

            {/* Stack B: 250 - 358 frames */}
            {frame >= 250 && (
              <>
                <KineticLine
                  text="your balance"
                  startFrame={255}
                  posY={36}
                  fontRole="authority"
                  color={COLORS.textWhite}
                />
                <KineticLine
                  text="lies"
                  startFrame={280}
                  posY={44}
                  fontRole="prestige"
                  color={COLORS.textWhite}
                  highlight={{
                    text: "lies",
                    boxColor: COLORS.crimsonRed,
                    textColor: COLORS.textWhite,
                  }}
                />
                <KineticLine
                  text="to you."
                  startFrame={305}
                  posY={51}
                  fontRole="human"
                  color={COLORS.textWhite}
                />
              </>
            )}
          </>
        );

      case 4:
        return (
          <>
            <KineticLine
              text="one casual dinner"
              startFrame={12}
              posY={38}
              fontRole="authority"
              color={COLORS.textCharcoal}
            />
            <KineticLine
              text="steals"
              startFrame={102}
              posY={46}
              fontRole="prestige"
              color={COLORS.textWhite}
              highlight={{
                text: "steals",
                boxColor: COLORS.crimsonRed,
                textColor: COLORS.textWhite,
              }}
            />
            <KineticLine
              text="from"
              startFrame={134}
              posY={53}
              fontRole="human"
              color={COLORS.textCharcoal}
            />
            <KineticLine
              text="bills."
              startFrame={158}
              posY={59}
              fontRole="authority"
              color={COLORS.textCharcoal}
            />
          </>
        );

      case 5:
        return (
          <>
            <KineticLine
              text="split your paycheck"
              startFrame={125}
              posY={36}
              fontRole="authority"
              color={COLORS.textWhite}
            />
            <KineticLine
              text="into"
              startFrame={185}
              posY={43}
              fontRole="human"
              color={COLORS.textWhite}
            />
            <KineticLine
              text="three simple buckets"
              startFrame={215}
              posY={51}
              fontRole="prestige"
              color={COLORS.emeraldCanvas}
              highlight={{
                text: "three simple buckets",
                boxColor: COLORS.textWhite,
                textColor: COLORS.emeraldCanvas,
              }}
            />
          </>
        );

      case 6:
        return (
          <>
            <KineticLine
              text="50% needs"
              startFrame={12}
              posY={36}
              fontRole="authority"
              color={COLORS.textCharcoal}
              highlight={{
                text: "50%",
                boxColor: COLORS.mintGreen,
                textColor: COLORS.textWhite,
              }}
            />
            <KineticLine
              text="30% wants"
              startFrame={105}
              posY={45}
              fontRole="authority"
              color={COLORS.textCharcoal}
            />
            <KineticLine
              text="20% future"
              startFrame={205}
              posY={54}
              fontRole="authority"
              color={COLORS.textCharcoal}
            />
          </>
        );

      case 7:
        return (
          <>
            {frame < 115 && (
              <KineticLine
                text="60,000 rupees"
                startFrame={20}
                posY={46}
                fontRole="authority"
                color={COLORS.textWhite}
              />
            )}
            {frame >= 115 && (
              <>
                <KineticLine
                  text="30,000"
                  startFrame={120}
                  posY={39}
                  fontRole="prestige"
                  color={COLORS.textWhite}
                  highlight={{
                    text: "30,000",
                    boxColor: COLORS.mintGreen,
                    textColor: COLORS.textWhite,
                  }}
                />
                <KineticLine
                  text="covers rent"
                  startFrame={160}
                  posY={48}
                  fontRole="authority"
                  color={COLORS.textWhite}
                />
                <KineticLine
                  text="and food."
                  startFrame={190}
                  posY={55}
                  fontRole="authority"
                  color={COLORS.textWhite}
                />
              </>
            )}
          </>
        );

      case 8:
        return (
          <>
            {frame < 235 && (
              <>
                <KineticLine
                  text="18,000 wants"
                  startFrame={10}
                  posY={40}
                  fontRole="authority"
                  color={COLORS.textCharcoal}
                />
                <KineticLine
                  text="spend guilt-free"
                  startFrame={180}
                  posY={49}
                  fontRole="authority"
                  color={COLORS.textCharcoal}
                  highlight={{
                    text: "guilt-free",
                    boxColor: COLORS.mintGreen,
                    textColor: COLORS.textWhite,
                  }}
                />
              </>
            )}
            {frame >= 235 && (
              <>
                <KineticLine
                  text="without logging"
                  startFrame={240}
                  posY={42}
                  fontRole="authority"
                  color={COLORS.textCharcoal}
                />
                <KineticLine
                  text="a single"
                  startFrame={280}
                  posY={49}
                  fontRole="human"
                  color={COLORS.textCharcoal}
                />
                <KineticLine
                  text="coffee."
                  startFrame={310}
                  posY={56}
                  fontRole="prestige"
                  color={COLORS.textCharcoal}
                />
              </>
            )}
          </>
        );

      case 9:
        return (
          <>
            <KineticLine
              text="12,000"
              startFrame={18}
              posY={38}
              fontRole="prestige"
              color={COLORS.darkVoid}
              highlight={{
                text: "12,000",
                boxColor: COLORS.electricCyan,
                textColor: COLORS.darkVoid,
              }}
            />
            <KineticLine
              text="locks away"
              startFrame={54}
              posY={46}
              fontRole="authority"
              color={COLORS.textWhite}
            />
            <KineticLine
              text="for"
              startFrame={95}
              posY={52}
              fontRole="human"
              color={COLORS.textWhite}
            />
            <KineticLine
              text="FUTURE."
              startFrame={118}
              posY={59}
              fontRole="monument"
              color={COLORS.electricCyan}
              tracking="0.22em"
            />
          </>
        );

      case 10:
        return (
          <>
            {frame < 220 && (
              <>
                <KineticLine
                  text="essential bills"
                  startFrame={70}
                  posY={38}
                  fontRole="authority"
                  color={COLORS.textCharcoal}
                />
                <KineticLine
                  text="creep past 50%"
                  startFrame={145}
                  posY={47}
                  fontRole="authority"
                  color={COLORS.textCharcoal}
                  highlight={{
                    text: "50%",
                    boxColor: COLORS.crimsonRed,
                    textColor: COLORS.textWhite,
                  }}
                />
              </>
            )}
            {frame >= 220 && (
              <>
                <KineticLine
                  text="spot the"
                  startFrame={230}
                  posY={36}
                  fontRole="human"
                  color={COLORS.textCharcoal}
                />
                <KineticLine
                  text="warning light"
                  startFrame={255}
                  posY={44}
                  fontRole="prestige"
                  color={COLORS.textWhite}
                  highlight={{
                    text: "warning light",
                    boxColor: COLORS.crimsonRed,
                    textColor: COLORS.textWhite,
                  }}
                />
                <KineticLine
                  text="before debt"
                  startFrame={305}
                  posY={53}
                  fontRole="authority"
                  color={COLORS.textCharcoal}
                />
              </>
            )}
          </>
        );

      case 11:
        return (
          <>
            {frame < 120 && (
              <>
                <KineticLine
                  text="stop chasing"
                  startFrame={18}
                  posY={42}
                  fontRole="authority"
                  color={COLORS.textWhite}
                />
                <KineticLine
                  text="every receipt."
                  startFrame={55}
                  posY={51}
                  fontRole="prestige"
                  color={COLORS.textWhite}
                />
              </>
            )}
            {frame >= 120 && (
              <>
                <KineticLine
                  text="build three"
                  startFrame={125}
                  posY={41}
                  fontRole="authority"
                  color={COLORS.textWhite}
                />
                <KineticLine
                  text="clear walls"
                  startFrame={165}
                  posY={50}
                  fontRole="prestige"
                  color={COLORS.emeraldCanvas}
                  highlight={{
                    text: "clear walls",
                    boxColor: COLORS.textWhite,
                    textColor: COLORS.emeraldCanvas,
                  }}
                />
              </>
            )}
          </>
        );

      case 12:
        return (
          <>
            <KineticLine
              text="let the"
              startFrame={12}
              posY={38}
              fontRole="human"
              color={COLORS.textWhite}
            />
            <KineticLine
              text="buckets"
              startFrame={32}
              posY={45}
              fontRole="authority"
              color={COLORS.textWhite}
            />
            <KineticLine
              text="do the"
              startFrame={55}
              posY={51}
              fontRole="authority"
              color={COLORS.textWhite}
            />
            <KineticLine
              text="BUDGETING"
              startFrame={72}
              posY={59}
              fontRole="monument"
              color={COLORS.cyanAccent}
              tracking="0.22em"
              fontSize={78}
            />
          </>
        );

      default:
        return null;
    }
  };

  const isScene10 = scene.id === 10;
  const isScene10LampOn = isScene10 && frame >= 148;

  const content = (
    <div
      style={{
        width: "100%",
        height: "100%",
        transform: `scale(${cameraScale})`,
        transformOrigin: "center center",
      }}
    >
      {renderProps()}
      {renderTypography()}
    </div>
  );

  return (
    <AbsoluteFill>
      {scene.environment === "dark_void" && (
        <DarkVoidEnvironment>{content}</DarkVoidEnvironment>
      )}
      {scene.environment === "light_studio" && (
        <LightStudioEnvironment
          ambientGlowColor={COLORS.crimsonRed}
          ambientGlowOpacity={isScene10LampOn ? 0.28 : 0}
        >
          {content}
        </LightStudioEnvironment>
      )}
      {scene.environment === "emerald_canvas" && (
        <EmeraldCanvasEnvironment>{content}</EmeraldCanvasEnvironment>
      )}

      {/* Transition Out Overlay */}
      <SceneTransitionOverlay
        progress={transitionProgress}
        type={scene.transitionOut.type}
      />
    </AbsoluteFill>
  );
};
