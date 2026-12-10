import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import {
  DependencyMapCard,
  EquationBuildStage,
  LabeledDiagramStage,
  PauseAndPredictOverlay,
  QuoteBreakdownStage,
  secToFrame,
  SplitComparisonStage,
  StudySceneMeta,
  StudySceneRenderer,
} from "../../kit/study";

export interface Ep01AccelerationProps {
  renderPreset?: "live" | "draft" | "crisp";
  audioSrc?: string;
}

export const EP01_DURATION_SEC = 28;

const SCENES: StudySceneMeta[] = [
  {
    id: 1,
    slug: "s01_dep_map",
    conceptBadge: "Roadmap · Middle-School Up",
    startSec: 0,
    durationSec: 5,
    transitionOut: "diagonal_slice",
    transitionDurationSec: 0.25,
    luminance: "dark",
    widescreenLayout: "stacked_cinema",
    lines: {
      spans1: [
        { text: "NO", font: "monument", size: 68, color: "#00E5FF", sceneFrameOffset: 0 },
        { text: "BLACK BOXES", font: "monument", size: 68, color: "#FFFFFF", sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "Only ratios and slope before", font: "authority", size: 40, color: "#B8B8B8", sceneFrameOffset: 0 },
        { text: "acceleration", font: "prestige", size: 48, color: "#22A06B", sceneFrameOffset: 0, noTrailingSpace: true },
      ],
    },
  },
  {
    id: 2,
    slug: "s02_toy_car_vectors",
    conceptBadge: "Intuition First",
    startSec: 5,
    durationSec: 6,
    transitionOut: "whip_pan_right",
    transitionDurationSec: 0.2,
    luminance: "light",
    widescreenLayout: "split_hero_left",
    lines: {
      spans1: [
        { text: "Picture", font: "authority", size: 46, color: "#191919", sceneFrameOffset: 0 },
        { text: "a", font: "human", size: 52, color: "#525252", sceneFrameOffset: 0 },
        { text: "toy car", font: "prestige", size: 56, color: "#085B3A", sceneFrameOffset: 0, noTrailingSpace: true },
      ],
      spans2: [
        { text: "getting faster every tick", font: "authority", size: 40, color: "#525252", sceneFrameOffset: 0, noTrailingSpace: true },
      ],
    },
  },
  {
    id: 3,
    slug: "s03_equation_build",
    conceptBadge: "Formal Notation Second",
    startSec: 11,
    durationSec: 6,
    transitionOut: "epiphany_flash",
    transitionDurationSec: 0.2,
    luminance: "dark",
    widescreenLayout: "full_stage",
    lines: { spans1: [], spans2: [] },
  },
  {
    id: 4,
    slug: "s04_trap_vs_truth",
    conceptBadge: "Exam Trap Check",
    startSec: 17,
    durationSec: 6,
    transitionOut: "diagonal_slice",
    transitionDurationSec: 0.2,
    luminance: "accent",
    widescreenLayout: "full_stage",
    lines: { spans1: [], spans2: [] },
  },
  {
    id: 5,
    slug: "s05_word_problem",
    conceptBadge: "Word Problem X-Ray",
    startSec: 23,
    durationSec: 5,
    transitionOut: "resolving_fade",
    transitionDurationSec: 0.5,
    luminance: "dark",
    widescreenLayout: "full_stage",
    lines: { spans1: [], spans2: [] },
  },
];

export const Ep01Acceleration: React.FC<Ep01AccelerationProps> = ({ audioSrc }) => {
  const { fps } = useVideoConfig();

  const renderStage = (scene: StudySceneMeta) => {
    switch (scene.id) {
      case 1:
        return (
          <DependencyMapCard
            luminance={scene.luminance}
            nodes={[
              { id: "ratios", name: "Division & Ratios", state: "mastered" },
              { id: "slope", name: "Slope = Rise / Run", state: "primer" },
              { id: "accel", name: "Acceleration (a)", state: "current" },
              { id: "kin", name: "Motion Equations", state: "next" },
            ]}
          />
        );
      case 2:
        return (
          <LabeledDiagramStage
            title="Toy Car Speed Each Second"
            luminance={scene.luminance}
            sceneStartSec={scene.startSec}
            showAxes
            xAxisLabel="Time (s)"
            yAxisLabel="Speed (m/s)"
            nodes={[
              { id: "t0", label: "t = 0s", sublabel: "0 m/s", x: 180, y: 420, width: 150, height: 74, color: "#525252" },
              { id: "t1", label: "t = 1s", sublabel: "4 m/s", x: 460, y: 290, width: 150, height: 74, color: "#085B3A", revealAtSec: 6.2 },
              { id: "t2", label: "t = 2s", sublabel: "8 m/s", x: 760, y: 160, width: 150, height: 74, color: "#0284C7", revealAtSec: 7.8 },
            ]}
            edges={[
              { from: "t0", to: "t1", label: "+4 m/s", color: "#085B3A", revealAtSec: 6.2 },
              { from: "t1", to: "t2", label: "+4 m/s", color: "#0284C7", revealAtSec: 7.8 },
            ]}
          />
        );
      case 3:
        return (
          <EquationBuildStage
            title="Mapping the Toy Car to Physics Symbols"
            luminance={scene.luminance}
            sceneStartSec={scene.startSec}
            steps={[
              {
                id: "words",
                revealAtSec: 11,
                annotation: "Start in plain English: how much speed did we add each second?",
                tokens: [
                  { kind: "text", value: "Acceleration", accent: "#00E5FF" },
                  { kind: "operator", value: "=" },
                  { kind: "fraction", numerator: "Speed Gained", denominator: "Time Passed", accent: "#22A06B" },
                ],
              },
              {
                id: "symbols",
                revealAtSec: 13.0,
                annotation: "Greek Delta (Δ) simply means 'change in'",
                tokens: [
                  { kind: "symbol", value: "a", accent: "#00E5FF", intuitionLabel: "accel", highlightAtSec: 13.2 },
                  { kind: "operator", value: "=" },
                  { kind: "fraction", numerator: "Δv", denominator: "Δt", accent: "#22A06B", intuitionLabel: "change ÷ time", highlightAtSec: 14.0 },
                ],
              },
              {
                id: "units",
                revealAtSec: 15.0,
                annotation: "Meters per second, per second → m/s²",
                tokens: [
                  { kind: "symbol", value: "a" },
                  { kind: "operator", value: "=" },
                  { kind: "fraction", numerator: "8 − 0 m/s", denominator: "2 s" },
                  { kind: "operator", value: "=" },
                  { kind: "symbol", value: "4", accent: "#00E5FF" },
                  { kind: "sup", base: "m/s", script: "2", accent: "#22A06B", intuitionLabel: "unit" },
                ],
              },
            ]}
          />
        );
      case 4:
        return (
          <SplitComparisonStage
            title="Common Exam Trap vs. Baby Intuition"
            luminance={scene.luminance}
            sceneStartSec={scene.startSec}
            left={{
              heading: "Trap: 'Acceleration = Speed'",
              badge: "AVOID",
              tone: "danger",
              points: [
                "A car cruising at a steady 60 mph has ZERO acceleration.",
                "m/s measures how fast right now, not how fast speed is changing.",
              ],
            }}
            right={{
              heading: "Truth: 'Speed Change per Tick'",
              badge: "CORRECT",
              tone: "success",
              revealAtSec: 18.5,
              points: [
                "Acceleration only exists when your speedometer needle moves.",
                "m/s² means 'meters per second gained every single second'.",
              ],
            }}
          />
        );
      default:
        return (
          <QuoteBreakdownStage
            title="Spot the Symbols Inside Any Exam Sentence"
            luminance={scene.luminance}
            sceneStartSec={scene.startSec}
            segments={[
              { text: "A skateboard starts" },
              {
                text: "from rest",
                tag: "v₀ = 0",
                highlightColor: "#00E5FF",
                revealAtSec: 23.2,
                note: "'from rest' always gives v₀ = 0 m/s",
              },
              { text: "and reaches" },
              {
                text: "12 m/s",
                tag: "v_f",
                highlightColor: "#22A06B",
                revealAtSec: 24.4,
                note: "Final speed v_f = 12 m/s",
              },
              { text: "in" },
              {
                text: "3 seconds.",
                tag: "Δt",
                highlightColor: "#F59E0B",
                revealAtSec: 25.5,
                note: "Δt = 3 s → a = 12 / 3 = 4 m/s²",
              },
            ]}
          />
        );
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      {audioSrc && <Audio src={staticFile(audioSrc)} volume={1} />}

      {SCENES.map((scene) => (
        <Sequence
          key={scene.id}
          from={secToFrame(scene.startSec, fps)}
          durationInFrames={Math.max(1, secToFrame(scene.durationSec, fps))}
        >
          <StudySceneRenderer scene={scene} stageContent={renderStage(scene)} />
        </Sequence>
      ))}

      <PauseAndPredictOverlay
        checkpoint={{
          prompt: "If a car stays at 50 m/s for 10 seconds, what is its acceleration?",
          hint: "Ask: how much did the speedometer needle move?",
          startSec: 19.2,
          durationSec: 3.4,
        }}
      />
    </AbsoluteFill>
  );
};
