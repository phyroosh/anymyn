import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import {
  ComparisonColumn,
  DependencyMapCard,
  DependencyMapNode,
  DiagramEdge,
  DiagramNode,
  DiagramVector,
  EquationBuildStage,
  EquationStep,
  LabeledDiagramStage,
  NiosDefinitionStage,
  PauseAndPredictOverlay,
  PauseCheckpointConfig,
  QuoteBreakdownStage,
  QuoteSegment,
  secToFrame,
  SplitComparisonStage,
  StudyFormat,
  StudyRenderPreset,
  StudySceneMeta,
  StudySceneRenderer,
} from "../kit/study";

export type StudySceneKind =
  | "dependency_map"
  | "labeled_diagram"
  | "equation_build"
  | "split_comparison"
  | "quote_breakdown"
  | "nios_definition"
  | "typo_hero";

export interface StudySceneStageProps {
  title?: string;
  // dependency_map
  nodes?: DependencyMapNode[] | DiagramNode[];
  // labeled_diagram
  figureStaticPath?: string;
  figureCaption?: string;
  edges?: DiagramEdge[];
  vectors?: DiagramVector[];
  showAxes?: boolean;
  xAxisLabel?: string;
  yAxisLabel?: string;
  // equation_build
  steps?: EquationStep[];
  // split_comparison
  left?: ComparisonColumn;
  right?: ComparisonColumn;
  // quote_breakdown
  segments?: QuoteSegment[];
  monospace?: boolean;
  // nios_definition
  boardLabel?: string;
  markWeight?: string;
  bookDefinition?: string;
  mustWriteKeywords?: string[];
  formula?: string;
  siUnit?: string;
  kidIntuition?: string;
  examTip?: string;
  revealIntuitionAtSec?: number;
}

export interface StudyJsonScene extends StudySceneMeta {
  kind: StudySceneKind;
  stageProps?: StudySceneStageProps;
}

export interface StudyEpisodeBundle {
  version?: string;
  episodeId: string;
  title: string;
  format?: StudyFormat;
  width?: number;
  height?: number;
  audioSrc?: string | null;
  durationSec: number;
  pauseCheckpoints?: PauseCheckpointConfig[];
  scenes: StudyJsonScene[];
}

export interface StudyJsonEpisodeProps {
  episodeData?: StudyEpisodeBundle;
  audioSrc?: string;
  renderPreset?: StudyRenderPreset;
}

const MemoStage = React.memo<{ scene: StudyJsonScene }>(({ scene }) => {
  const sp = scene.stageProps ?? {};
  const title = sp.title || scene.conceptBadge || scene.slug;

  let content: React.ReactNode = null;
  switch (scene.kind) {
    case "dependency_map":
      content = (
        <DependencyMapCard
          title={sp.title}
          luminance={scene.luminance}
          nodes={(sp.nodes as DependencyMapNode[]) || []}
        />
      );
      break;
    case "labeled_diagram":
      content = (
        <LabeledDiagramStage
          title={title}
          luminance={scene.luminance}
          sceneStartSec={scene.startSec}
          figureStaticPath={sp.figureStaticPath}
          figureCaption={sp.figureCaption}
          nodes={(sp.nodes as DiagramNode[]) || []}
          edges={sp.edges || []}
          vectors={sp.vectors || []}
          showAxes={sp.showAxes}
          xAxisLabel={sp.xAxisLabel}
          yAxisLabel={sp.yAxisLabel}
        />
      );
      break;
    case "equation_build":
      content = (
        <EquationBuildStage
          title={title}
          steps={sp.steps || []}
          luminance={scene.luminance}
          sceneStartSec={scene.startSec}
        />
      );
      break;
    case "split_comparison":
      content = (
        <SplitComparisonStage
          title={title}
          left={
            sp.left || {
              heading: "Option A",
              points: [],
            }
          }
          right={
            sp.right || {
              heading: "Option B",
              points: [],
            }
          }
          luminance={scene.luminance}
          sceneStartSec={scene.startSec}
        />
      );
      break;
    case "quote_breakdown":
      content = (
        <QuoteBreakdownStage
          title={title}
          segments={sp.segments || []}
          luminance={scene.luminance}
          sceneStartSec={scene.startSec}
          monospace={sp.monospace}
        />
      );
      break;
    case "nios_definition":
      content = (
        <NiosDefinitionStage
          title={sp.title || title}
          boardLabel={sp.boardLabel}
          markWeight={sp.markWeight}
          bookDefinition={sp.bookDefinition || ""}
          mustWriteKeywords={sp.mustWriteKeywords}
          formula={sp.formula}
          siUnit={sp.siUnit}
          kidIntuition={sp.kidIntuition}
          examTip={sp.examTip}
          luminance={scene.luminance}
          sceneStartSec={scene.startSec}
          revealIntuitionAtSec={sp.revealIntuitionAtSec}
        />
      );
      break;
    case "typo_hero":
    default:
      content = null;
      break;
  }

  return <StudySceneRenderer scene={scene} stageContent={content} />;
});

/**
 * Universal data-driven Study Mode player & renderer.
 * Renders modular scenes/*.json bundles of up to 20-30 minutes using windowed
 * Remotion Sequences (premountFor=1s) so memory stays flat and scrubbing is instant.
 */
export const StudyJsonEpisode: React.FC<StudyJsonEpisodeProps> = ({
  episodeData,
  audioSrc,
}) => {
  const { fps } = useVideoConfig();
  const scenes = episodeData?.scenes || [];
  const checkpoints = episodeData?.pauseCheckpoints || [];
  const resolvedAudio = audioSrc || episodeData?.audioSrc || undefined;

  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      {resolvedAudio && <Audio src={staticFile(resolvedAudio)} volume={1} />}

      {scenes.map((scene) => (
        <Sequence
          key={`${scene.id}-${scene.slug}`}
          from={secToFrame(scene.startSec, fps)}
          durationInFrames={Math.max(1, secToFrame(scene.durationSec, fps))}
          premountFor={Math.max(1, Math.round(fps))}
        >
          <MemoStage scene={scene} />
        </Sequence>
      ))}

      {checkpoints.map((cp, idx) => (
        <PauseAndPredictOverlay key={`${cp.startSec}-${idx}`} checkpoint={cp} />
      ))}
    </AbsoluteFill>
  );
};
