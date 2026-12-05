import assert from "node:assert/strict";
import { buildSync } from "esbuild";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);

function loadTsModule(entryRelPath) {
  const absEntry = path.resolve(process.cwd(), entryRelPath);
  const res = buildSync({
    entryPoints: [absEntry],
    bundle: true,
    write: false,
    format: "cjs",
    platform: "node",
    external: ["remotion"],
  });
  const code = res.outputFiles[0].text;
  const mod = { exports: {} };
  const wrapper = new Function("exports", "require", "module", "__filename", "__dirname", code);
  wrapper(mod.exports, require, mod, absEntry, path.dirname(absEntry));
  return mod.exports;
}

const physics = loadTsModule("src/kit/scene/kinetic/physics.ts");
const choreography = loadTsModule("src/kit/scene/kinetic/choreography.ts");
const showcase = loadTsModule("src/kinetic-showcase/constants.ts");

// 1. Deterministic 8-shard triangular tessellation
const shardsA = physics.getShatterShards("test-seed", "right", 1.1);
const shardsB = physics.getShatterShards("test-seed", "right", 1.1);
assert.equal(shardsA.length, 8, "Expected 8 tessellating shatter shards");
assert.deepEqual(shardsA, shardsB, "Shatter shards must be deterministic across workers");
for (const s of shardsA) {
  assert.match(s.clipPath, /^polygon\(/, "Shard must use polygon clip-path");
  assert.ok(s.vx > 0, `Right-biased shard ${s.id} should accelerate toward next word`);
}

// 2. Neighbor impact transfer & bilateral collide de-duplication
const spans = [
  { text: "shatters", font: "prestige", sceneFrameOffset: 90, kinetic: "shatter", kineticConfig: { triggerFrameOffset: 108, transferImpactToNext: true } },
  { text: "through", font: "authority", sceneFrameOffset: 96, kinetic: "none" },
];
const imp = physics.computeIncomingImpulse(spans, 1, 0, 0);
assert.ok(imp, "Word following shatter should receive incoming shockwave");
assert.equal(imp.impactFrame, 112, "Shard flight should hit next word 4 frames post-fracture");
assert.equal(imp.direction, "right");

const collidePair = [
  { text: "ideas", font: "authority", sceneFrameOffset: 22, kinetic: "collide", kineticConfig: { triggerFrameOffset: 48, direction: "right" } },
  { text: "collide", font: "prestige", sceneFrameOffset: 41, kinetic: "collide", kineticConfig: { triggerFrameOffset: 48, direction: "left" } },
];
assert.equal(physics.computeIncomingImpulse(collidePair, 0, 0, 0), undefined);
assert.equal(physics.computeIncomingImpulse(collidePair, 1, 0, 0), undefined);

// 3. Camera impulse safe-zone clamping under extreme stacking
const extremeImpulses = [
  { frameOffset: 10, type: "shake", intensity: 4.0, durationFrames: 16 },
  { frameOffset: 10, type: "punch_in", intensity: 4.0, durationFrames: 16 },
  { frameOffset: 10, type: "impact_jolt", intensity: 4.0, durationFrames: 16, direction: "down" },
];
const cam = physics.computeCameraImpulses(12, 60, extremeImpulses);
assert.ok(Math.abs(cam.x) <= 28, "Camera impulse X must clamp within safe zone");
assert.ok(Math.abs(cam.y) <= 24, "Camera impulse Y must clamp within safe zone");
assert.ok(cam.scaleDelta <= 0.08 && cam.scaleDelta >= -0.04, "Camera scale delta must clamp safely");
assert.ok(Math.abs(cam.rotDeg) <= 3.5, "Camera rotation must clamp safely");

// 4. Thermal color progression
assert.equal(physics.computeThermalColor("#FFFFFF", "#D32F2F", 0), "#FFFFFF");
assert.match(physics.computeThermalColor("#FFFFFF", "#D32F2F", 0.5), /^rgb\(/);
assert.match(physics.computeThermalColor("#FFFFFF", "#D32F2F", 1.0), /^rgb\(/);

// 5. Whisper marker -> kinetic mapping & showcase coverage
assert.equal(choreography.suggestKineticForWhisperMarkers(["[!]", "[S]"], "friction"), "shatter");
assert.equal(choreography.suggestKineticForWhisperMarkers(["[!]", "[P]"], "impact"), "slam");
assert.equal(choreography.suggestKineticForWhisperMarkers(["[S]"], "growth"), "stretch");
assert.equal(choreography.suggestKineticForWhisperMarkers(["[~]"], "reveal"), "scatter");

assert.equal(showcase.SCENES_DATA.length, 4);
for (const scene of showcase.SCENES_DATA) {
  const peaks = choreography.countPeakWordsInScene(scene);
  assert.ok(peaks >= 1 && peaks <= 3, `Scene ${scene.id} peak count (${peaks}) out of range`);
}

console.log("[ALL PASS] Kinetic engine unit & invariant checks passed (6/6 groups).");
