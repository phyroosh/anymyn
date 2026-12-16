#!/usr/bin/env node
/**
 * Localhost Study Player Server (127.0.0.1:4343)
 * Completely isolated from ANYMYN YouTube Studio Control Center (127.0.0.1:4242).
 * Supports multi-part chapter manifests, data-driven episode_scenes.json serving,
 * and live Server-Sent Events (SSE) updates for incremental publishing.
 */

import fs from "fs";
import path from "path";
import { spawn } from "child_process";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "../..");
const STUDY_DIR = path.join(ROOT_DIR, "study");
const COURSES_DIR = path.join(STUDY_DIR, "courses");
const KEY_CONCEPTS_DIR = path.join(STUDY_DIR, "key_concepts");
const LEDGER_PATH = path.join(STUDY_DIR, "knowledge_state.json");
const PROGRESS_PATH = path.join(STUDY_DIR, "library_progress.json");
const PLAYER_DIST = path.join(STUDY_DIR, "player", "dist");
const OUT_STUDY_DIR = path.join(ROOT_DIR, "out", "study");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");

const require = createRequire(path.join(STUDY_DIR, "player", "package.json"));
const express = require("express");

const PORT = Number(process.env.ANYMYN_STUDY_PORT || 4343);
const HOST = "127.0.0.1";

function readJsonSafe(filePath, fallback = null) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmp = `${filePath}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + "\n", "utf8");
  fs.renameSync(tmp, filePath);
}

function loadLedger() {
  return (
    readJsonSafe(LEDGER_PATH) || {
      version: "1.0",
      baselinePolicy: "middle_school_only",
      updatedAt: new Date().toISOString(),
      concepts: {},
    }
  );
}

function loadLibraryProgress() {
  return (
    readJsonSafe(PROGRESS_PATH) || {
      version: "1.0",
      stuffRoot: "Stuff",
      defaultTargetPartMinutes: 25,
      updatedAt: new Date().toISOString(),
      subjects: {},
    }
  );
}

function hydrateDependencies(deps = [], ledger, keyConceptByConceptId = new Map()) {
  const concepts = ledger.concepts || {};
  return deps.map((dep) => {
    const entry = concepts[dep.id] || {};
    const linkedKc = keyConceptByConceptId.get(dep.id) || null;
    return {
      ...dep,
      status: entry.status || "unseen",
      masteredAt: entry.masteredAt || null,
      keyConceptEpisodeId: linkedKc?.episodeId || null,
      keyConceptSubject: linkedKc?.subject || null,
    };
  });
}

function scanKeyConcepts() {
  const results = [];
  if (!fs.existsSync(KEY_CONCEPTS_DIR)) return results;
  const ledger = loadLedger();
  const conceptStates = ledger.concepts || {};

  for (const subjName of fs.readdirSync(KEY_CONCEPTS_DIR).sort()) {
    const subjDir = path.join(KEY_CONCEPTS_DIR, subjName);
    if (!fs.statSync(subjDir).isDirectory() || subjName.startsWith(".")) continue;
    for (const kcName of fs.readdirSync(subjDir).sort()) {
      const kcDir = path.join(subjDir, kcName);
      if (!fs.statSync(kcDir).isDirectory() || kcName.startsWith(".")) continue;
      const metaPath = path.join(kcDir, "episode_meta.json");
      const meta = readJsonSafe(metaPath);
      if (!meta) continue;

      const scenesPath = path.join(kcDir, "episode_scenes.json");
      const hasScenesBundle = fs.existsSync(scenesPath);
      const episodeId = meta.episodeId || `kc-${subjName}-${kcName}`;
      const defaultMp4Rel = path.join("out", "study", "key-concepts", subjName, `${episodeId}.mp4`);
      const mp4Rel = meta.draftMp4Path || defaultMp4Rel;
      const mp4Abs = path.join(ROOT_DIR, mp4Rel);
      const hasMp4 = fs.existsSync(mp4Abs) && fs.statSync(mp4Abs).size > 1024;
      const conceptState = (meta.conceptId && conceptStates[meta.conceptId]) || {};

      results.push({
        ...meta,
        episodeId,
        kind: "key_concept",
        format: "shortform",
        aspectRatio: "9:16",
        width: Number(meta.width || 1080),
        height: Number(meta.height || 1920),
        subject: meta.subject || subjName,
        conceptSlug: meta.conceptSlug || kcName,
        status: meta.status || "ready",
        masteryStatus: conceptState.status || "unseen",
        watched: Boolean(meta.watched ?? false),
        hasScenesBundle,
        scenesUrl: hasScenesBundle ? `/api/study/scenes/${encodeURIComponent(episodeId)}` : null,
        compositionId: meta.compositionId || (hasScenesBundle ? "StudyJsonConceptShort" : undefined),
        dependencies: hydrateDependencies(meta.dependencies || [], ledger),
        draftMp4Url: hasMp4 ? `/${mp4Rel.replace(/\\/g, "/")}` : null,
      });
    }
  }
  return results;
}

function resolveEpisodeFilesIndex() {
  const index = new Map();
  if (fs.existsSync(COURSES_DIR)) {
    for (const courseSlug of fs.readdirSync(COURSES_DIR)) {
      const chaptersDir = path.join(COURSES_DIR, courseSlug, "chapters");
      if (!fs.existsSync(chaptersDir)) continue;
      for (const chName of fs.readdirSync(chaptersDir)) {
        const epsDir = path.join(chaptersDir, chName, "episodes");
        if (!fs.existsSync(epsDir)) continue;
        for (const epName of fs.readdirSync(epsDir)) {
          const epDir = path.join(epsDir, epName);
          const meta = readJsonSafe(path.join(epDir, "episode_meta.json"));
          const scenesPath = path.join(epDir, "episode_scenes.json");
          const id = meta?.episodeId || `${courseSlug}-${chName}-${epName}`;
          index.set(id, {
            courseSlug,
            chapterKey: chName,
            epDir,
            metaPath: path.join(epDir, "episode_meta.json"),
            scenesPath: fs.existsSync(scenesPath) ? scenesPath : null,
          });
        }
      }
    }
  }
  if (fs.existsSync(KEY_CONCEPTS_DIR)) {
    for (const subjName of fs.readdirSync(KEY_CONCEPTS_DIR)) {
      const subjDir = path.join(KEY_CONCEPTS_DIR, subjName);
      if (!fs.statSync(subjDir).isDirectory()) continue;
      for (const kcName of fs.readdirSync(subjDir)) {
        const kcDir = path.join(subjDir, kcName);
        if (!fs.statSync(kcDir).isDirectory()) continue;
        const meta = readJsonSafe(path.join(kcDir, "episode_meta.json"));
        const scenesPath = path.join(kcDir, "episode_scenes.json");
        const id = meta?.episodeId || `kc-${subjName}-${kcName}`;
        index.set(id, {
          courseSlug: "key-concepts",
          subject: meta?.subject || subjName,
          chapterKey: subjName,
          epDir: kcDir,
          metaPath: path.join(kcDir, "episode_meta.json"),
          scenesPath: fs.existsSync(scenesPath) ? scenesPath : null,
        });
      }
    }
  }
  return index;
}

function scanCourses() {
  if (!fs.existsSync(COURSES_DIR)) return [];
  const ledger = loadLedger();
  const progress = loadLibraryProgress();
  const keyConcepts = scanKeyConcepts().filter((k) => k.status === "ready");
  const keyConceptByConceptId = new Map();
  for (const kc of keyConcepts) {
    if (kc.conceptId && !keyConceptByConceptId.has(kc.conceptId)) {
      keyConceptByConceptId.set(kc.conceptId, kc);
    }
  }
  const entries = fs.readdirSync(COURSES_DIR).filter((name) => {
    const p = path.join(COURSES_DIR, name);
    return fs.statSync(p).isDirectory() && !name.startsWith(".");
  });

  return entries.map((courseSlug) => {
    const courseDir = path.join(COURSES_DIR, courseSlug);
    const manifest = readJsonSafe(path.join(courseDir, "course_manifest.json"), {});
    const queueData = readJsonSafe(path.join(courseDir, "study_queue.json"), { queue: [] });
    const subjectProg = (progress.subjects || {})[courseSlug] || null;
    const chaptersDir = path.join(courseDir, "chapters");

    const chapters = [];
    const episodes = [];

    if (fs.existsSync(chaptersDir)) {
      for (const chName of fs.readdirSync(chaptersDir).sort()) {
        const chDir = path.join(chaptersDir, chName);
        if (!fs.statSync(chDir).isDirectory()) continue;
        const chManifest = readJsonSafe(path.join(chDir, "chapter_manifest.json"), {});
        const progChapter = (subjectProg?.chapters || []).find((c) => c.chapterKey === chName) || null;
        const epsDir = path.join(chDir, "episodes");

        const chapterParts = [];
        if (fs.existsSync(epsDir)) {
          for (const epName of fs.readdirSync(epsDir).sort()) {
            const epDir = path.join(epsDir, epName);
            const metaPath = path.join(epDir, "episode_meta.json");
            const meta = readJsonSafe(metaPath);
            if (!meta) continue;

            const scenesPath = path.join(epDir, "episode_scenes.json");
            const hasScenesBundle = fs.existsSync(scenesPath);
            const progPart =
              (chManifest.parts || []).find((p) => p.episodeId === meta.episodeId) ||
              (progChapter?.parts || []).find((p) => p.episodeId === meta.episodeId) ||
              null;

            const status = progPart?.status || meta.status || "ready";
            const watched = Boolean(progPart?.watched ?? meta.watched ?? false);
            const defaultMp4Rel = path.join("out", "study", courseSlug, `${meta.episodeId || epName}.mp4`);
            const mp4Rel = meta.draftMp4Path || defaultMp4Rel;
            const mp4Abs = path.join(ROOT_DIR, mp4Rel);
            const hasMp4 = fs.existsSync(mp4Abs) && fs.statSync(mp4Abs).size > 1024;

            const epObj = {
              ...meta,
              chapter: chName,
              chapterKey: meta.chapterKey || chName,
              chapterTitle: chManifest.title || progChapter?.title || chName,
              partNumber: meta.partNumber ?? progPart?.partNumber ?? chapterParts.length + 1,
              status,
              watched,
              hasScenesBundle,
              scenesUrl: hasScenesBundle ? `/api/study/scenes/${encodeURIComponent(meta.episodeId)}` : null,
              compositionId: meta.compositionId || (hasScenesBundle ? "StudyJsonEpisode" : undefined),
              dependencies: hydrateDependencies(meta.dependencies || [], ledger, keyConceptByConceptId),
              draftMp4Url: hasMp4 ? `/${mp4Rel.replace(/\\/g, "/")}` : null,
            };

            chapterParts.push(epObj);
            episodes.push(epObj);
          }
        }

        chapterParts.sort((a, b) => (a.partNumber || 0) - (b.partNumber || 0));
        chapters.push({
          chapterKey: chName,
          chapterNumber: chManifest.chapterNumber ?? progChapter?.chapterNumber ?? chapters.length + 1,
          title: chManifest.title || progChapter?.title || chName,
          status: progChapter?.status || chManifest.status || "in_progress",
          completedAt: progChapter?.completedAt || chManifest.completedAt || null,
          parts: chapterParts,
        });
      }
    }

    return {
      courseSlug,
      shortLabel: subjectProg?.displayName || manifest.shortLabel || manifest.title || courseSlug,
      title: manifest.title || subjectProg?.displayName || courseSlug,
      subject: manifest.subject || courseSlug,
      totalChapters: subjectProg?.chapters?.length || chapters.length,
      completedChapters: (subjectProg?.chapters || chapters).filter((c) => c.status === "completed").length,
      queue: queueData.queue || [],
      chapters,
      episodes,
    };
  });
}

const app = express();
app.use(express.json({ limit: "2mb" }));

// Static mounts for rendered draft MP4s & live Remotion staticFile assets
fs.mkdirSync(OUT_STUDY_DIR, { recursive: true });
app.use("/out/study", express.static(OUT_STUDY_DIR));
app.use("/audio/study", express.static(path.join(PUBLIC_DIR, "audio", "study")));
app.use("/assets/study", express.static(path.join(PUBLIC_DIR, "assets", "study")));

// SSE client registry for live incremental publishing updates
const sseClients = new Set();
function broadcastLibraryUpdate(reason = "fs_change") {
  const payload = JSON.stringify({ type: "library_updated", reason, timestamp: new Date().toISOString() });
  for (const res of sseClients) {
    try {
      res.write(`event: library_updated\ndata: ${payload}\n\n`);
    } catch {
      sseClients.delete(res);
    }
  }
}

let watchTimer = null;
function scheduleBroadcast(reason) {
  if (watchTimer) clearTimeout(watchTimer);
  watchTimer = setTimeout(() => broadcastLibraryUpdate(reason), 250);
}

try {
  if (fs.existsSync(STUDY_DIR)) {
    fs.watch(STUDY_DIR, { recursive: true }, (_eventType, filename) => {
      if (!filename || filename.startsWith("player/") || filename.endsWith(".tmp")) return;
      scheduleBroadcast(filename);
    });
  }
} catch {
  // Fallback handled by client periodic refresh if recursive watch is unavailable
}

app.get("/api/study/health", (_req, res) => {
  res.json({ ok: true, mode: "study", port: PORT, sseClients: sseClients.size });
});

app.get("/api/study/events", (req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive",
  });
  res.write(`event: connected\ndata: ${JSON.stringify({ ok: true })}\n\n`);
  sseClients.add(res);
  req.on("close", () => {
    sseClients.delete(res);
  });
});

app.get("/api/study/courses", (_req, res) => {
  res.json({ success: true, courses: scanCourses() });
});

app.get("/api/study/key-concepts", (_req, res) => {
  res.json({ success: true, concepts: scanKeyConcepts() });
});

app.post("/api/study/key-concepts/watched", (req, res) => {
  const { episodeId, watched } = req.body || {};
  if (!episodeId || typeof watched !== "boolean") {
    return res.status(400).json({ error: "episodeId and boolean watched required" });
  }
  const idx = resolveEpisodeFilesIndex();
  const entry = idx.get(episodeId);
  if (!entry || !fs.existsSync(entry.metaPath)) {
    return res.status(404).json({ error: `Key concept '${episodeId}' not found` });
  }
  const meta = readJsonSafe(entry.metaPath, {});
  meta.watched = watched;
  meta.watchedAt = watched ? new Date().toISOString() : null;
  writeJsonAtomic(entry.metaPath, meta);
  broadcastLibraryUpdate("key_concept_watched");
  return res.json({ success: true, episodeId, watched });
});

app.get("/api/study/scenes/:episodeId", (req, res) => {
  const idx = resolveEpisodeFilesIndex();
  const entry = idx.get(req.params.episodeId);
  if (!entry || !entry.scenesPath) {
    return res.status(404).json({ error: `No episode_scenes.json found for '${req.params.episodeId}'` });
  }
  const bundle = readJsonSafe(entry.scenesPath);
  if (!bundle) {
    return res.status(500).json({ error: "Failed to parse episode_scenes.json" });
  }
  return res.json({ success: true, episodeData: bundle });
});

app.get("/api/study/knowledge", (_req, res) => {
  res.json(loadLedger());
});

app.post("/api/study/knowledge", (req, res) => {
  const { conceptId, name, status, cheatCard, sourceEpisode, notes } = req.body || {};
  if (!conceptId || !["mastered", "shaky", "unseen"].includes(status)) {
    return res.status(400).json({ error: "conceptId and valid status (mastered|shaky|unseen) required" });
  }
  const ledger = loadLedger();
  const concepts = (ledger.concepts = ledger.concepts || {});
  const prev = concepts[conceptId] || {};
  concepts[conceptId] = {
    ...prev,
    name: name || prev.name || conceptId,
    domain: prev.domain || (conceptId.includes(".") ? conceptId.split(".")[0] : "general"),
    status,
    cheatCard: cheatCard || prev.cheatCard,
    sourceEpisode: sourceEpisode || prev.sourceEpisode,
    notes: notes !== undefined ? notes : prev.notes,
    masteredAt: status === "mastered" ? new Date().toISOString() : null,
  };
  ledger.updatedAt = new Date().toISOString();
  writeJsonAtomic(LEDGER_PATH, ledger);
  broadcastLibraryUpdate("knowledge_updated");
  return res.json({ success: true, concept: concepts[conceptId] });
});

app.post("/api/study/part-status", (req, res) => {
  const { courseSlug, chapterKey, episodeId, watched } = req.body || {};
  if (!courseSlug || !chapterKey || !episodeId || typeof watched !== "boolean") {
    return res.status(400).json({ error: "courseSlug, chapterKey, episodeId, and boolean watched required" });
  }
  const progress = loadLibraryProgress();
  const subject = (progress.subjects || {})[courseSlug];
  const ch = subject?.chapters?.find((c) => c.chapterKey === chapterKey);
  const part = ch?.parts?.find((p) => p.episodeId === episodeId);
  if (part) {
    part.watched = watched;
    part.watchedAt = watched ? new Date().toISOString() : null;
    writeJsonAtomic(PROGRESS_PATH, progress);
  }

  const chDir = path.join(COURSES_DIR, courseSlug, "chapters", chapterKey);
  const chManifestPath = path.join(chDir, "chapter_manifest.json");
  const chManifest = readJsonSafe(chManifestPath);
  if (chManifest && Array.isArray(chManifest.parts)) {
    const mp = chManifest.parts.find((p) => p.episodeId === episodeId);
    if (mp) {
      mp.watched = watched;
      mp.watchedAt = watched ? new Date().toISOString() : null;
      chManifest.updatedAt = new Date().toISOString();
      writeJsonAtomic(chManifestPath, chManifest);
    }
  }

  const idx = resolveEpisodeFilesIndex();
  const epEntry = idx.get(episodeId);
  if (epEntry && fs.existsSync(epEntry.metaPath)) {
    const meta = readJsonSafe(epEntry.metaPath, {});
    meta.watched = watched;
    writeJsonAtomic(epEntry.metaPath, meta);
  }

  broadcastLibraryUpdate("part_status");
  return res.json({ success: true, episodeId, watched });
});

app.post("/api/study/chapter-complete", (req, res) => {
  const { courseSlug, chapterKey } = req.body || {};
  if (!courseSlug || !chapterKey) {
    return res.status(400).json({ error: "courseSlug and chapterKey required" });
  }
  const now = new Date().toISOString();
  const progress = loadLibraryProgress();
  const subject = (progress.subjects || {})[courseSlug];
  const ch = subject?.chapters?.find((c) => c.chapterKey === chapterKey);
  if (ch) {
    ch.status = "completed";
    ch.completedAt = now;
    writeJsonAtomic(PROGRESS_PATH, progress);
  }

  const chManifestPath = path.join(COURSES_DIR, courseSlug, "chapters", chapterKey, "chapter_manifest.json");
  const chManifest = readJsonSafe(chManifestPath);
  if (chManifest) {
    chManifest.status = "completed";
    chManifest.completedAt = now;
    chManifest.updatedAt = now;
    writeJsonAtomic(chManifestPath, chManifest);
  }

  broadcastLibraryUpdate("chapter_complete");
  return res.json({ success: true, courseSlug, chapterKey, status: "completed", completedAt: now });
});

app.post("/api/study/queue-primer", (req, res) => {
  const { courseSlug, conceptId, name, cheatCard, toggle = false } = req.body || {};
  if (!courseSlug || !conceptId) {
    return res.status(400).json({ error: "courseSlug and conceptId required" });
  }
  const queuePath = path.join(COURSES_DIR, courseSlug, "study_queue.json");
  const queueData = readJsonSafe(queuePath, { version: "1.0", courseSlug, queue: [] });
  const queue = (queueData.queue = queueData.queue || []);

  const existingIdx = queue.findIndex(
    (item) => item.kind === "primer_ep0" && (item.conceptIds || []).includes(conceptId)
  );
  if (existingIdx !== -1) {
    if (toggle) {
      const [removed] = queue.splice(existingIdx, 1);
      queueData.updatedAt = new Date().toISOString();
      writeJsonAtomic(queuePath, queueData);
      broadcastLibraryUpdate("primer_removed");
      return res.json({ success: true, queued: false, removed: true, item: removed });
    }
    return res.json({ success: true, queued: false, alreadyQueued: true, item: queue[existingIdx] });
  }

  const shortSlug = conceptId.split(".").pop().replace(/_/g, "-");
  const newItem = {
    episodeId: `ep00_${shortSlug}`,
    kind: "primer_ep0",
    conceptIds: [conceptId],
    title: `Bridge Primer: ${name || conceptId}`,
    targetMinutes: "2-3",
    prereqs: [],
    status: "queued",
    cheatCard: cheatCard || undefined,
    requestedAt: new Date().toISOString(),
  };

  let insertAt = 0;
  while (insertAt < queue.length && queue[insertAt].kind === "primer_ep0") {
    insertAt++;
  }
  queue.splice(insertAt, 0, newItem);
  queueData.updatedAt = new Date().toISOString();
  writeJsonAtomic(queuePath, queueData);

  const ledger = loadLedger();
  const prev = (ledger.concepts || {})[conceptId] || {};
  if (!prev.status || prev.status === "unseen") {
    ledger.concepts[conceptId] = {
      ...prev,
      name: name || prev.name || conceptId,
      domain: prev.domain || (conceptId.includes(".") ? conceptId.split(".")[0] : "general"),
      status: "shaky",
      cheatCard: cheatCard || prev.cheatCard,
      masteredAt: null,
    };
    ledger.updatedAt = new Date().toISOString();
    writeJsonAtomic(LEDGER_PATH, ledger);
  }

  broadcastLibraryUpdate("primer_queued");
  return res.json({ success: true, queued: true, alreadyQueued: false, item: newItem });
});

app.post("/api/study/render-draft", (req, res) => {
  const { courseSlug, episodeId, compositionId } = req.body || {};
  if (!courseSlug || !episodeId) {
    return res.status(400).json({ error: "courseSlug and episodeId required" });
  }
  const idx = resolveEpisodeFilesIndex();
  const epEntry = idx.get(episodeId);
  const resolvedComp = compositionId || (epEntry?.scenesPath ? "StudyJsonEpisode" : null);
  if (!resolvedComp) {
    return res.status(400).json({ error: "compositionId or episode_scenes.json required" });
  }

  const outRel = path.join("out", "study", courseSlug, `${episodeId}.mp4`);
  const args = [
    path.join(ROOT_DIR, "scripts", "study", "render_study.py"),
    "--composition",
    resolvedComp,
    "--out",
    outRel,
    "--preset",
    "draft",
    "--json",
  ];
  if (epEntry?.scenesPath && resolvedComp === "StudyJsonEpisode") {
    args.push("--scenes", epEntry.scenesPath);
  }

  const child = spawn("python3", args, { cwd: ROOT_DIR });
  let stdout = "";
  let stderr = "";
  child.stdout.on("data", (d) => (stdout += d.toString()));
  child.stderr.on("data", (d) => (stderr += d.toString()));
  child.on("close", (code) => {
    if (code === 0) {
      broadcastLibraryUpdate("draft_rendered");
      try {
        return res.json(JSON.parse(stdout));
      } catch {
        return res.json({ success: true, outMp4: outRel });
      }
    }
    return res.status(500).json({ success: false, error: stderr || `Render exited with ${code}` });
  });
});

if (fs.existsSync(PLAYER_DIST)) {
  app.use(express.static(PLAYER_DIST));
  app.get("/{*splat}", (_req, res) => {
    res.sendFile(path.join(PLAYER_DIST, "index.html"));
  });
}

app.listen(PORT, HOST, () => {
  console.log(`[ANYMYN Study Player] Listening on http://${HOST}:${PORT}`);
});
