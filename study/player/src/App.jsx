import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Player } from "@remotion/player";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Download,
  Layers,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
} from "lucide-react";
import { getStudyEpisodeEntry, StudyJsonEpisode } from "@study-src/episodeRegistry";

const SPEEDS = [0.75, 1.0, 1.25, 1.5, 2.0];

const STATUS_META = {
  unseen: {
    label: "Unseen",
    color: "#E5A95C",
    bg: "rgba(229,169,92,0.12)",
    border: "rgba(229,169,92,0.28)",
  },
  shaky: {
    label: "Shaky",
    color: "#E07A7A",
    bg: "rgba(224,122,122,0.12)",
    border: "rgba(224,122,122,0.28)",
  },
  mastered: {
    label: "Mastered",
    color: "#5CB88A",
    bg: "rgba(92,184,138,0.12)",
    border: "rgba(92,184,138,0.25)",
  },
};

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function formatDurationShort(sec) {
  const s = Math.max(0, Math.round(sec || 0));
  if (s >= 60) return `${Math.round(s / 60)}m`;
  return `${s}s`;
}

function getDepWindow(dep) {
  const first = dep?.timestamps?.[0];
  return {
    start: Number(first?.startSec ?? 0),
    end: Number(first?.endSec ?? 0),
  };
}

function getActiveDependency(deps = [], t) {
  if (!deps.length) return null;
  const inRange = deps.find((d) =>
    (d.timestamps || []).some((w) => t >= Number(w.startSec) && t <= Number(w.endSec))
  );
  if (inRange) return inRange;
  const prior = [...deps].reverse().find((d) => t >= getDepWindow(d).start);
  return prior || deps[0];
}

export default function App() {
  const [courses, setCourses] = useState([]);
  const [selectedCourseSlug, setSelectedCourseSlug] = useState("");
  const [selectedChapterKey, setSelectedChapterKey] = useState("");
  const [selectedEpisodeId, setSelectedEpisodeId] = useState("");
  const [episodeScenesData, setEpisodeScenesData] = useState(null);
  const [playbackSource, setPlaybackSource] = useState("live"); // "live" | "mp4"
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [pausedByCheatCard, setPausedByCheatCard] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);
  const [expandedCardId, setExpandedCardId] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // "course" | "chapter" | null
  const [exportState, setExportState] = useState("idle"); // "idle" | "rendering" | "done"
  const [busyDepId, setBusyDepId] = useState("");
  const [hoverScrub, setHoverScrub] = useState(null);
  const [partEnded, setPartEnded] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [autoAdvanceSec, setAutoAdvanceSec] = useState(null);
  const [toast, setToast] = useState({ visible: false, message: "", color: "#7C9BFF" });

  const playerRef = useRef(null);
  const videoRef = useRef(null);
  const scrubberRef = useRef(null);
  const isScrubbingRef = useRef(false);
  const toastTimerRef = useRef(null);
  const prevStatusesRef = useRef(new Map());

  const showToast = useCallback((message, color = "#7C9BFF") => {
    setToast({ visible: true, message, color });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2600);
  }, []);

  const fetchCourses = useCallback(
    async ({ notifyUnlocked = false } = {}) => {
      const res = await fetch("/api/study/courses");
      const data = await res.json();
      const list = data.courses || [];

      // Detect newly unlocked parts for live notifications
      const nextMap = new Map();
      for (const c of list) {
        for (const ep of c.episodes || []) {
          nextMap.set(ep.episodeId, ep.status || "ready");
          const prevStatus = prevStatusesRef.current.get(ep.episodeId);
          if (
            notifyUnlocked &&
            prevStatus &&
            prevStatus !== "ready" &&
            (ep.status || "ready") === "ready"
          ) {
            showToast(`${ep.pillLabel || ep.title} unlocked & ready!`, "#5CB88A");
          }
        }
      }
      prevStatusesRef.current = nextMap;
      setCourses(list);

      if (list.length > 0 && !selectedCourseSlug) {
        const firstCourse = list[0];
        const firstCh = firstCourse.chapters?.[0];
        const firstReady =
          firstCh?.parts?.find((p) => p.status === "ready") ||
          firstCh?.parts?.[0] ||
          firstCourse.episodes?.[0];
        setSelectedCourseSlug(firstCourse.courseSlug);
        setSelectedChapterKey(firstCh?.chapterKey || firstReady?.chapterKey || "");
        setSelectedEpisodeId(firstReady?.episodeId || "");
      }
    },
    [selectedCourseSlug, showToast]
  );

  useEffect(() => {
    fetchCourses({ notifyUnlocked: false }).catch((err) =>
      console.error("Failed loading study courses:", err)
    );
  }, [fetchCourses]);

  // Live SSE updates + quiet 10s fallback poll
  useEffect(() => {
    let es = null;
    try {
      es = new EventSource("/api/study/events");
      es.addEventListener("library_updated", () => {
        fetchCourses({ notifyUnlocked: true }).catch(() => {});
      });
    } catch {
      // Fallback polling handles environments without EventSource
    }
    const timer = setInterval(() => {
      fetchCourses({ notifyUnlocked: true }).catch(() => {});
    }, 10000);
    return () => {
      if (es) es.close();
      clearInterval(timer);
    };
  }, [fetchCourses]);

  useEffect(() => {
    const close = () => setOpenDropdown(null);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const currentCourse = useMemo(
    () => courses.find((c) => c.courseSlug === selectedCourseSlug) || courses[0] || null,
    [courses, selectedCourseSlug]
  );

  const currentChapter = useMemo(() => {
    if (!currentCourse) return null;
    return (
      currentCourse.chapters?.find((ch) => ch.chapterKey === selectedChapterKey) ||
      currentCourse.chapters?.[0] ||
      null
    );
  }, [currentCourse, selectedChapterKey]);

  const chapterParts = useMemo(() => {
    if (currentChapter?.parts?.length) return currentChapter.parts;
    return currentCourse?.episodes || [];
  }, [currentChapter, currentCourse]);

  const currentEpisode = useMemo(() => {
    return (
      chapterParts.find((e) => e.episodeId === selectedEpisodeId) ||
      chapterParts.find((e) => e.status === "ready") ||
      chapterParts[0] ||
      null
    );
  }, [chapterParts, selectedEpisodeId]);

  const nextPart = useMemo(() => {
    if (!currentEpisode) return null;
    const idx = chapterParts.findIndex((p) => p.episodeId === currentEpisode.episodeId);
    return idx >= 0 && idx + 1 < chapterParts.length ? chapterParts[idx + 1] : null;
  }, [chapterParts, currentEpisode]);

  const tsxEntry = useMemo(
    () => (currentEpisode ? getStudyEpisodeEntry(currentEpisode.episodeId) : undefined),
    [currentEpisode]
  );

  // Load dynamic episode_scenes.json when episode uses StudyJsonEpisode
  useEffect(() => {
    let cancelled = false;
    if (!currentEpisode || tsxEntry || !currentEpisode.scenesUrl || currentEpisode.status !== "ready") {
      setEpisodeScenesData(null);
      return undefined;
    }
    fetch(currentEpisode.scenesUrl)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setEpisodeScenesData(data.episodeData || null);
      })
      .catch(() => {
        if (!cancelled) setEpisodeScenesData(null);
      });
    return () => {
      cancelled = true;
    };
  }, [currentEpisode?.episodeId, currentEpisode?.scenesUrl, currentEpisode?.status, tsxEntry]);

  const hasLiveComponent = Boolean(
    tsxEntry || (currentEpisode?.status === "ready" && episodeScenesData)
  );
  const liveFps = currentEpisode?.fps || 30;
  const durationSec =
    episodeScenesData?.durationSec ||
    currentEpisode?.durationSec ||
    tsxEntry?.durationSec ||
    1;
  const hasDraftMp4 = Boolean(currentEpisode?.draftMp4Url);
  const speed = SPEEDS[speedIdx];

  useEffect(() => {
    if (!hasLiveComponent && hasDraftMp4) {
      setPlaybackSource("mp4");
    } else if (hasLiveComponent && playbackSource === "mp4" && !hasDraftMp4) {
      setPlaybackSource("live");
    }
  }, [hasLiveComponent, hasDraftMp4, playbackSource]);

  const selectCourse = useCallback(
    (slug) => {
      setSelectedCourseSlug(slug);
      const chCourse = courses.find((c) => c.courseSlug === slug);
      const firstCh =
        chCourse?.chapters?.find((c) => c.status === "in_progress") ||
        chCourse?.chapters?.[0] ||
        null;
      const firstEp =
        firstCh?.parts?.find((p) => p.status === "ready") ||
        firstCh?.parts?.[0] ||
        chCourse?.episodes?.[0] ||
        null;
      setSelectedChapterKey(firstCh?.chapterKey || "");
      setSelectedEpisodeId(firstEp?.episodeId || "");
      setCurrentTime(0);
      setPartEnded(false);
      setAutoAdvanceSec(null);
      setExpandedCardId(null);
      setPausedByCheatCard(false);
      setIsPlaying(false);
      setStatusFilter("all");
      setOpenDropdown(null);
      showToast(`Switched to ${chCourse?.shortLabel || slug}`);
    },
    [courses, showToast]
  );

  const selectChapter = useCallback(
    (chKey) => {
      setSelectedChapterKey(chKey);
      const chObj = currentCourse?.chapters?.find((c) => c.chapterKey === chKey);
      const firstEp = chObj?.parts?.find((p) => p.status === "ready") || chObj?.parts?.[0];
      setSelectedEpisodeId(firstEp?.episodeId || "");
      setCurrentTime(0);
      setPartEnded(false);
      setAutoAdvanceSec(null);
      setExpandedCardId(null);
      setPausedByCheatCard(false);
      setIsPlaying(false);
      setStatusFilter("all");
      setOpenDropdown(null);
      if (chObj) showToast(`Loaded ${chObj.title}`);
    },
    [currentCourse, showToast]
  );

  const selectEpisode = useCallback(
    (epId, { autoPlay = false } = {}) => {
      const ep = chapterParts.find((e) => e.episodeId === epId);
      if (!ep) return;
      if (ep.status && ep.status !== "ready") {
        showToast(
          ep.status === "generating"
            ? `${ep.pillLabel || ep.title} is still generating…`
            : `${ep.pillLabel || ep.title} is queued`,
          "#E5A95C"
        );
        return;
      }
      setSelectedEpisodeId(epId);
      setCurrentTime(0);
      setPartEnded(false);
      setAutoAdvanceSec(null);
      setExpandedCardId(null);
      setPausedByCheatCard(false);
      setIsPlaying(autoPlay);
      setStatusFilter("all");
      setOpenDropdown(null);
      showToast(`Loaded ${ep.title}`);
      if (autoPlay) {
        setTimeout(() => {
          if (playbackSource === "live" && playerRef.current) playerRef.current.play();
          else if (playbackSource === "mp4" && videoRef.current) videoRef.current.play().catch(() => {});
        }, 120);
      }
    },
    [chapterParts, playbackSource, showToast]
  );

  // Attach @remotion/player frame & play/pause/ended listeners
  useEffect(() => {
    const player = playerRef.current;
    if (!player || playbackSource !== "live" || !hasLiveComponent) return undefined;

    const onFrameUpdate = (e) => {
      const f = e?.detail?.frame ?? 0;
      setCurrentTime(f / liveFps);
    };
    const onPlay = () => {
      setIsPlaying(true);
      setPartEnded(false);
      setAutoAdvanceSec(null);
      setPausedByCheatCard(false);
    };
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      setIsPlaying(false);
      setPartEnded(true);
    };

    player.addEventListener("frameupdate", onFrameUpdate);
    player.addEventListener("play", onPlay);
    player.addEventListener("pause", onPause);
    player.addEventListener("ended", onEnded);

    return () => {
      player.removeEventListener("frameupdate", onFrameUpdate);
      player.removeEventListener("play", onPlay);
      player.removeEventListener("pause", onPause);
      player.removeEventListener("ended", onEnded);
    };
  }, [playbackSource, liveFps, currentEpisode?.episodeId, hasLiveComponent]);

  // Optional 5s auto-advance countdown when a part ends and nextPart is ready
  useEffect(() => {
    if (!partEnded || !autoAdvance || !nextPart || nextPart.status !== "ready") {
      setAutoAdvanceSec(null);
      return undefined;
    }
    setAutoAdvanceSec(5);
    const interval = setInterval(() => {
      setAutoAdvanceSec((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          clearInterval(interval);
          selectEpisode(nextPart.episodeId, { autoPlay: true });
          return null;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [partEnded, autoAdvance, nextPart, selectEpisode]);

  useEffect(() => {
    if (playbackSource === "mp4" && videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [playbackSource, speed]);

  const pausePlayback = useCallback(() => {
    if (playbackSource === "live" && playerRef.current) {
      playerRef.current.pause();
    } else if (playbackSource === "mp4" && videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
  }, [playbackSource]);

  const playPlayback = useCallback(() => {
    setPausedByCheatCard(false);
    setPartEnded(false);
    setAutoAdvanceSec(null);
    if (playbackSource === "live" && playerRef.current) {
      playerRef.current.play();
    } else if (playbackSource === "mp4" && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
    setIsPlaying(true);
  }, [playbackSource]);

  const togglePlay = useCallback(
    (explicitState = null) => {
      if (!hasLiveComponent && !hasDraftMp4) return;
      const next = explicitState !== null ? explicitState : !isPlaying;
      if (next) playPlayback();
      else {
        setPausedByCheatCard(false);
        pausePlayback();
      }
    },
    [hasLiveComponent, hasDraftMp4, isPlaying, playPlayback, pausePlayback]
  );

  const seekTo = useCallback(
    (sec) => {
      const target = Math.max(0, Math.min(durationSec, Number(sec) || 0));
      setCurrentTime(target);
      setPartEnded(false);
      setAutoAdvanceSec(null);
      if (playbackSource === "live" && playerRef.current) {
        playerRef.current.seekTo(Math.round(target * liveFps));
      } else if (playbackSource === "mp4" && videoRef.current) {
        videoRef.current.currentTime = target;
      }
    },
    [durationSec, playbackSource, liveFps]
  );

  const skipBy = useCallback((delta) => seekTo(currentTime + delta), [currentTime, seekTo]);

  const queuedPrimers = useMemo(
    () => (currentCourse?.queue || []).filter((q) => q.kind === "primer_ep0"),
    [currentCourse]
  );

  const deps = useMemo(
    () =>
      (currentEpisode?.dependencies || []).map((d) => ({
        ...d,
        status: d.status || "unseen",
        queued: queuedPrimers.some((q) => (q.conceptIds || []).includes(d.id)),
      })),
    [currentEpisode, queuedPrimers]
  );

  const activeDep = useMemo(() => getActiveDependency(deps, currentTime), [deps, currentTime]);

  const counts = useMemo(
    () => ({
      all: deps.length,
      unseen: deps.filter((d) => d.status === "unseen").length,
      shaky: deps.filter((d) => d.status === "shaky").length,
      mastered: deps.filter((d) => d.status === "mastered").length,
    }),
    [deps]
  );

  const pinnedMatches =
    Boolean(activeDep) && (statusFilter === "all" || activeDep.status === statusFilter);

  const restDeps = useMemo(
    () =>
      deps.filter((d) => {
        if (activeDep && pinnedMatches && d.id === activeDep.id) return false;
        if (statusFilter !== "all" && d.status !== statusFilter) return false;
        return true;
      }),
    [deps, activeDep, pinnedMatches, statusFilter]
  );

  const handleToggleCard = useCallback(
    (depId) => {
      if (expandedCardId === depId) {
        setExpandedCardId(null);
        if (pausedByCheatCard) playPlayback();
      } else {
        setExpandedCardId(depId);
        setPausedByCheatCard(true);
        pausePlayback();
      }
    },
    [expandedCardId, pausedByCheatCard, playPlayback, pausePlayback]
  );

  const handleTickJump = useCallback(
    (dep) => {
      const { start } = getDepWindow(dep);
      seekTo(start + 0.5);
      setExpandedCardId(dep.id);
      setPausedByCheatCard(true);
      pausePlayback();
    },
    [seekTo, pausePlayback]
  );

  const handleMarkMastered = async (dep) => {
    setBusyDepId(dep.id);
    const nextStatus = dep.status === "mastered" ? "shaky" : "mastered";
    try {
      const res = await fetch("/api/study/knowledge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          conceptId: dep.id,
          name: dep.name,
          status: nextStatus,
          cheatCard: dep.cheatCard,
          sourceEpisode: currentEpisode?.episodeId,
        }),
      });
      if (!res.ok) throw new Error("Failed updating knowledge ledger");
      await fetchCourses();
      showToast(
        nextStatus === "mastered" ? `Mastered “${dep.name}” ✓` : `Marked “${dep.name}” as Shaky`,
        nextStatus === "mastered" ? "#5CB88A" : "#E07A7A"
      );
    } finally {
      setBusyDepId("");
    }
  };

  const handleQueuePrimer = async (dep) => {
    if (!currentCourse) return;
    setBusyDepId(dep.id);
    try {
      const res = await fetch("/api/study/queue-primer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseSlug: currentCourse.courseSlug,
          conceptId: dep.id,
          name: dep.name,
          cheatCard: dep.cheatCard,
          toggle: true,
        }),
      });
      const data = await res.json();
      await fetchCourses();
      if (data.removed) {
        showToast(`Removed “${dep.name}” from primer queue`, "#8F96A3");
      } else {
        showToast(`Queued 2-min primer for “${dep.name}”`, "#7C9BFF");
      }
    } finally {
      setBusyDepId("");
    }
  };

  const handleToggleWatched = async () => {
    if (!currentCourse || !currentChapter || !currentEpisode) return;
    const nextWatched = !currentEpisode.watched;
    await fetch("/api/study/part-status", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        courseSlug: currentCourse.courseSlug,
        chapterKey: currentChapter.chapterKey,
        episodeId: currentEpisode.episodeId,
        watched: nextWatched,
      }),
    });
    await fetchCourses();
    showToast(
      nextWatched ? `Marked ${currentEpisode.pillLabel || "part"} watched ✓` : "Marked unwatched",
      nextWatched ? "#5CB88A" : "#8F96A3"
    );
  };

  const handleCompleteChapter = async () => {
    if (!currentCourse || !currentChapter) return;
    await fetch("/api/study/chapter-complete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        courseSlug: currentCourse.courseSlug,
        chapterKey: currentChapter.chapterKey,
      }),
    });
    await fetchCourses();
    showToast(`Completed ${currentChapter.title} ✓`, "#5CB88A");
  };

  const handleExportMp4 = async () => {
    if (!currentEpisode || !currentCourse || exportState === "rendering") return;
    setExportState("rendering");
    showToast(`Rendering ${currentEpisode.pillLabel || currentEpisode.episodeId} · 720p24 MP4…`);
    try {
      const res = await fetch("/api/study/render-draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseSlug: currentCourse.courseSlug,
          episodeId: currentEpisode.episodeId,
          compositionId: currentEpisode.compositionId,
        }),
      });
      const data = await res.json();
      if (data.success) {
        await fetchCourses();
        setExportState("done");
        showToast("720p24 draft MP4 ready", "#5CB88A");
        setTimeout(() => setExportState("idle"), 2400);
      } else {
        setExportState("idle");
        showToast(data.error || "Render failed", "#E07A7A");
      }
    } catch {
      setExportState("idle");
      showToast("Render failed", "#E07A7A");
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.code === "Space") {
        e.preventDefault();
        togglePlay();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        skipBy(-5);
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        skipBy(5);
      } else if (e.code === "Escape") {
        if (openDropdown) setOpenDropdown(null);
        else if (expandedCardId) handleToggleCard(expandedCardId);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [togglePlay, skipBy, openDropdown, expandedCardId, handleToggleCard]);

  const computeScrubFromEvent = (e) => {
    const el = scrubberRef.current;
    if (!el) return { ratio: 0, time: 0 };
    const rect = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    return { ratio, time: ratio * durationSec };
  };

  const progressPct = Math.min(100, Math.max(0, (currentTime / durationSec) * 100));
  const allPartsWatched =
    chapterParts.length > 0 && chapterParts.every((p) => p.status === "ready" && p.watched);
  const currentPartIdx = chapterParts.findIndex((p) => p.episodeId === currentEpisode?.episodeId);

  const renderDependencyCard = (dep, isPinnedLive) => {
    const meta = STATUS_META[dep.status] || STATUS_META.unseen;
    const isExpanded = expandedCardId === dep.id;
    const isMastered = dep.status === "mastered";
    const { start, end } = getDepWindow(dep);

    const classes = [
      "cheat-card rounded-xl border transition-all duration-200",
      isPinnedLive
        ? "pinned-live-card is-active-pinned"
        : "bg-[#13161C] border-white/[0.065] hover:border-white/[0.13]",
      isExpanded ? "is-expanded ring-1 ring-[#7C9BFF]/30 bg-[#161A22]" : "",
      isMastered ? "is-mastered" : "",
    ].join(" ");

    return (
      <article key={dep.id} className={classes}>
        <button
          type="button"
          onClick={() => handleToggleCard(dep.id)}
          className="w-full text-left px-3.5 py-3 flex items-start justify-between gap-2.5 focus:outline-none"
        >
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: meta.color }}
              />
              <span
                className={`text-[13px] font-medium tracking-[-0.01em] truncate ${
                  isMastered && !isExpanded ? "text-[#88909E]" : "text-[#ECEEF2]"
                }`}
              >
                {dep.name}
              </span>
            </div>
            <div className="mt-1 pl-4 flex items-center gap-2 text-[11px] font-mono tabular-nums text-[#6E7685]">
              <span>
                {formatTime(start)} – {formatTime(end)}
              </span>
              <span className="text-white/15">·</span>
              <span style={{ color: meta.color, opacity: isMastered ? 0.8 : 0.95 }}>
                {meta.label}
              </span>
              {dep.queued && (
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-[#7C9BFF]/12 text-[#A8BEFF] font-sans font-medium">
                  Queued
                </span>
              )}
            </div>
          </div>
          <ChevronDown
            className={`w-3.5 h-3.5 shrink-0 mt-0.5 transition-transform duration-200 ${
              isExpanded ? "rotate-180 text-[#A8BEFF]" : "text-[#666E7C]"
            }`}
          />
        </button>

        <div className="cheat-body-wrap">
          <div className="cheat-body-inner">
            <div className="px-3.5 pb-3.5 pt-0.5 space-y-3 border-t border-white/[0.055]">
              <div className="flex items-center justify-between pt-2 text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[#9BB3FF]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C9BFF]" />
                  <span>{!isPlaying ? "Video paused · 5s refresher" : "5s refresher"}</span>
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    seekTo(start + 0.5);
                    showToast(`Jumped to ${formatTime(start)} · ${dep.name}`);
                  }}
                  className="text-[#7E8796] hover:text-[#ECEEF2] font-mono text-[10.5px] transition-colors"
                >
                  Jump to {formatTime(start)}
                </button>
              </div>

              <div>
                <div className="text-[10px] font-medium uppercase tracking-[0.07em] text-[#666E7C] mb-1">
                  Intuition
                </div>
                <p className="text-[12.5px] leading-[1.55] text-[#D3D8E2]">
                  {dep.cheatCard?.intuition || "No cheat-card intuition provided."}
                </p>
              </div>

              {dep.cheatCard?.formula && (
                <div className="formula-block rounded-lg px-3 py-2.5 text-[12.5px] text-[#DCE5FF] tracking-[-0.01em] overflow-x-auto">
                  {dep.cheatCard.formula}
                </div>
              )}

              {dep.cheatCard?.example && (
                <div>
                  <div className="text-[10px] font-medium uppercase tracking-[0.07em] text-[#666E7C] mb-1">
                    Quick Example
                  </div>
                  <p className="text-[12px] leading-[1.5] text-[#9BA3B2]">
                    {dep.cheatCard.example}
                  </p>
                </div>
              )}

              <div className="pt-1 flex items-center gap-2">
                <button
                  type="button"
                  disabled={busyDepId === dep.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMarkMastered(dep);
                  }}
                  className={`flex-1 h-8 px-2.5 rounded-lg text-[11.5px] font-medium flex items-center justify-center gap-1.5 transition-all border ${
                    isMastered
                      ? "bg-[#5CB88A]/15 text-[#7DD4A8] border-[#5CB88A]/35 hover:bg-[#5CB88A]/20"
                      : "bg-white/[0.06] text-[#ECEEF2] border-white/[0.1] hover:bg-[#5CB88A]/15 hover:text-[#8AE0B3] hover:border-[#5CB88A]/30"
                  }`}
                >
                  <span>{isMastered ? "Mastered ✓" : "Mark Mastered ✓"}</span>
                </button>

                <button
                  type="button"
                  disabled={busyDepId === dep.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleQueuePrimer(dep);
                  }}
                  className={`flex-1 h-8 px-2.5 rounded-lg text-[11.5px] font-medium flex items-center justify-center gap-1.5 transition-all border ${
                    dep.queued
                      ? "bg-[#7C9BFF]/16 text-[#B6C8FF] border-[#7C9BFF]/35"
                      : "bg-transparent text-[#9BA2B0] border-white/[0.08] hover:bg-white/[0.05] hover:text-[#ECEEF2]"
                  }`}
                >
                  <span>{dep.queued ? "Queued ✓" : "Queue 2-min Primer 🎬"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="bg-[#0B0C0E] text-[#ECEEF2] min-h-screen flex flex-col">
      {/* Slim Top Bar */}
      <header className="h-12 shrink-0 w-full bg-[#0D0E11]/90 backdrop-blur-md border-b border-white/[0.065] px-4 lg:px-5 flex items-center justify-between gap-3 z-30">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => courses[0] && selectCourse(courses[0].courseSlug)}
            className="flex items-center gap-2 pr-1 group focus:outline-none"
            title="Anymyn Study"
          >
            <span className="w-6 h-6 rounded-md bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:border-[#7C9BFF]/40 transition-colors">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M8 2L13.5 12.5H2.5L8 2Z"
                  stroke="#7C9BFF"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                />
                <circle cx="8" cy="9.2" r="1.4" fill="#ECEEF2" />
              </svg>
            </span>
            <span className="text-[13px] font-medium tracking-[-0.015em] text-[#ECEEF2] hidden sm:inline">
              Anymyn Study
            </span>
          </button>

          <span className="text-white/15 text-xs select-none">/</span>

          {/* Subject / Course Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpenDropdown((prev) => (prev === "course" ? null : "course"));
              }}
              className="h-7 px-2.5 rounded-md text-[12.5px] font-medium text-[#D1D5DE] hover:text-white hover:bg-white/[0.05] border border-transparent hover:border-white/[0.07] flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>{currentCourse?.shortLabel || currentCourse?.title || "No Courses"}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#6D7482]" />
            </button>
            {openDropdown === "course" && (
              <div className="absolute left-0 mt-1.5 w-64 rounded-xl bg-[#15181F] border border-white/[0.09] shadow-2xl shadow-black/70 p-1.5 z-50">
                {courses.map((c) => {
                  const active = c.courseSlug === currentCourse?.courseSlug;
                  return (
                    <button
                      key={c.courseSlug}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        selectCourse(c.courseSlug);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 transition-colors ${
                        active
                          ? "bg-white/[0.07] text-white"
                          : "text-[#A9B0BE] hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-medium truncate">
                          {c.shortLabel || c.title}
                        </div>
                        <div className="text-[11px] text-[#6E7685] truncate">
                          {c.completedChapters}/{c.totalChapters} chapters done
                        </div>
                      </div>
                      {active && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7C9BFF] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <span className="text-white/15 text-xs select-none">/</span>

          {/* Chapter Dropdown */}
          <div className="relative min-w-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setOpenDropdown((prev) => (prev === "chapter" ? null : "chapter"));
              }}
              className="h-7 px-2.5 rounded-md text-[12.5px] text-[#9BA2B0] hover:text-white hover:bg-white/[0.05] border border-transparent hover:border-white/[0.07] flex items-center gap-1.5 transition-colors max-w-[190px] sm:max-w-[280px]"
            >
              <span className="truncate">
                {currentChapter
                  ? `Ch ${currentChapter.chapterNumber}: ${currentChapter.title}`
                  : currentEpisode?.title || "Select Chapter"}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#6D7482] shrink-0" />
            </button>
            {openDropdown === "chapter" && (
              <div className="absolute left-0 mt-1.5 w-76 rounded-xl bg-[#15181F] border border-white/[0.09] shadow-2xl shadow-black/70 p-1.5 z-50">
                {(currentCourse?.chapters || []).map((ch) => {
                  const active = ch.chapterKey === currentChapter?.chapterKey;
                  const readyCount = (ch.parts || []).filter((p) => p.status === "ready").length;
                  return (
                    <button
                      key={ch.chapterKey}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        selectChapter(ch.chapterKey);
                      }}
                      className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 transition-colors ${
                        active
                          ? "bg-white/[0.07] text-white"
                          : "text-[#A9B0BE] hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-medium truncate">
                          Ch {ch.chapterNumber}: {ch.title}
                        </div>
                        <div className="text-[11px] font-mono text-[#6E7685]">
                          {readyCount}/{ch.parts?.length || 0} parts ready · {ch.status}
                        </div>
                      </div>
                      {ch.status === "completed" ? (
                        <Check className="w-3.5 h-3.5 text-[#5CB88A] shrink-0" />
                      ) : active ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7C9BFF] shrink-0" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right: Segmented Pill (Live | MP4) + Quiet 720p24 Export */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="h-7 p-0.5 rounded-full bg-white/[0.04] border border-white/[0.07] flex items-center text-[11.5px] font-medium"
            role="group"
            aria-label="Playback source"
          >
            <button
              type="button"
              disabled={!hasLiveComponent}
              onClick={() => {
                setPlaybackSource("live");
                showToast("Switched to Live Remotion canvas", "#7C9BFF");
              }}
              className={`h-6 px-2.5 rounded-full transition-all flex items-center gap-1.5 ${
                playbackSource === "live"
                  ? "bg-[#1F2430] text-[#ECEEF2] shadow-sm"
                  : "text-[#7F8694] hover:text-[#D1D5DE]"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C9BFF]" />
              <span>Live</span>
            </button>
            <button
              type="button"
              disabled={!hasDraftMp4}
              onClick={() => {
                setPlaybackSource("mp4");
                showToast("Switched to rendered 720p24 MP4", "#5CB88A");
              }}
              title={hasDraftMp4 ? "Play rendered 720p24 MP4" : "Click Export to render 720p24 MP4"}
              className={`h-6 px-2.5 rounded-full transition-all ${
                playbackSource === "mp4"
                  ? "bg-[#1F2430] text-[#ECEEF2] shadow-sm"
                  : hasDraftMp4
                    ? "text-[#7F8694] hover:text-[#D1D5DE]"
                    : "text-[#4D5462] cursor-not-allowed"
              }`}
            >
              MP4
            </button>
          </div>

          <button
            type="button"
            onClick={handleExportMp4}
            disabled={exportState === "rendering" || !currentEpisode?.compositionId}
            className="h-7 px-2.5 rounded-md text-[11.5px] font-medium text-[#8F96A3] hover:text-[#ECEEF2] hover:bg-white/[0.05] border border-white/[0.07] flex items-center gap-1.5 transition-colors"
            title="Render lightweight 720p @ 24fps draft MP4"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden md:inline">
              {exportState === "rendering"
                ? "Rendering…"
                : exportState === "done"
                  ? "Exported ✓"
                  : "Export 720p24"}
            </span>
          </button>
        </div>
      </header>

      {/* Main Split Workspace (~70% Left / ~30% Right) */}
      <main className="flex-1 flex flex-col lg:flex-row min-h-0 lg:h-[calc(100vh-3rem)]">
        {/* LEFT PANE: Lecture Stage */}
        <section
          className={`w-full ${
            isTheaterMode ? "lg:w-full" : "lg:w-[70%]"
          } flex flex-col justify-center px-5 py-6 sm:px-8 lg:px-10 xl:px-14 bg-[#0B0C0E] overflow-y-auto`}
        >
          <div className="w-full max-w-[980px] mx-auto flex flex-col gap-4">
            {/* 16:9 Stage (Pure, unobstructed canvas — zero floating overlay badges) */}
            <div
              onClick={() => togglePlay()}
              className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#0F1116] border border-white/[0.075] shadow-[0_24px_64px_-24px_rgba(0,0,0,0.85)] group select-none cursor-pointer"
            >
              {currentEpisode && playbackSource === "live" && tsxEntry ? (
                <Player
                  ref={playerRef}
                  component={tsxEntry.component}
                  durationInFrames={Math.max(1, Math.round(durationSec * liveFps))}
                  compositionWidth={1920}
                  compositionHeight={1080}
                  fps={liveFps}
                  controls={false}
                  playbackRate={speed}
                  inputProps={{
                    renderPreset: "live",
                    audioSrc: currentEpisode.audioStaticPath || undefined,
                  }}
                  style={{ width: "100%", height: "100%", pointerEvents: "none" }}
                />
              ) : currentEpisode && playbackSource === "live" && episodeScenesData ? (
                <Player
                  ref={playerRef}
                  component={StudyJsonEpisode}
                  durationInFrames={Math.max(1, Math.round(durationSec * liveFps))}
                  compositionWidth={1920}
                  compositionHeight={1080}
                  fps={liveFps}
                  controls={false}
                  playbackRate={speed}
                  inputProps={{
                    renderPreset: "live",
                    episodeData: episodeScenesData,
                    audioSrc: currentEpisode.audioStaticPath || undefined,
                  }}
                  style={{ width: "100%", height: "100%", pointerEvents: "none" }}
                />
              ) : currentEpisode && hasDraftMp4 ? (
                <video
                  ref={videoRef}
                  src={currentEpisode.draftMp4Url}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                  onPlay={() => {
                    setIsPlaying(true);
                    setPartEnded(false);
                    setPausedByCheatCard(false);
                  }}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => {
                    setIsPlaying(false);
                    setPartEnded(true);
                  }}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              ) : currentEpisode && currentEpisode.status !== "ready" ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#9AA2B1] text-sm p-6 text-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7C9BFF] pulse-dot" />
                  <div className="font-medium text-[#ECEEF2]">
                    {currentEpisode.title} ({currentEpisode.status})
                  </div>
                  <div className="text-xs text-[#6E7685]">
                    This part will unlock automatically as soon as it finishes building.
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#7D8594] text-sm p-6 text-center">
                  Drop numbered chapter PDFs into Stuff/&lt;Subject&gt;/ and say “Next chapter”.
                </div>
              )}
            </div>

            {/* Minimal Player Controls + Prerequisite Tick Scrubber */}
            <div className="flex flex-col gap-2 px-0.5">
              <div
                ref={scrubberRef}
                className="scrubber-track"
                role="slider"
                aria-label="Lecture timeline"
                aria-valuemin={0}
                aria-valuemax={Math.floor(durationSec)}
                aria-valuenow={Math.floor(currentTime)}
                tabIndex={0}
                onPointerDown={(e) => {
                  if (e.target.closest("[data-tick-dep]")) return;
                  isScrubbingRef.current = true;
                  scrubberRef.current?.setPointerCapture(e.pointerId);
                  const { time } = computeScrubFromEvent(e);
                  seekTo(time);
                }}
                onPointerMove={(e) => {
                  const { ratio, time } = computeScrubFromEvent(e);
                  const near = deps.find(
                    (d) => Math.abs(getDepWindow(d).start - time) < durationSec * 0.03
                  );
                  setHoverScrub({
                    ratio,
                    label: near ? `${formatTime(time)} · ${near.name}` : formatTime(time),
                  });
                  if (isScrubbingRef.current) seekTo(time);
                }}
                onPointerUp={(e) => {
                  if (isScrubbingRef.current) {
                    isScrubbingRef.current = false;
                    scrubberRef.current?.releasePointerCapture(e.pointerId);
                  }
                }}
                onPointerLeave={() => {
                  if (!isScrubbingRef.current) setHoverScrub(null);
                }}
              >
                {hoverScrub && (
                  <div
                    className="absolute -top-7 px-2 py-0.5 rounded-md bg-[#181B22] border border-white/[0.1] text-[11px] font-mono text-[#ECEEF2] whitespace-nowrap pointer-events-none shadow-lg -translate-x-1/2 z-20"
                    style={{ left: `${Math.max(8, Math.min(92, hoverScrub.ratio * 100))}%` }}
                  >
                    {hoverScrub.label}
                  </div>
                )}
                <div className="scrubber-rail">
                  <div className="scrubber-fill" style={{ width: `${progressPct}%` }} />
                  {deps.map((d) => {
                    const { start } = getDepWindow(d);
                    const pct = (start / durationSec) * 100;
                    const meta = STATUS_META[d.status] || STATUS_META.unseen;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        data-tick-dep={d.id}
                        title={`${d.name} (${formatTime(start)})`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTickJump(d);
                        }}
                        className="scrubber-tick"
                        style={{
                          left: `${pct}%`,
                          backgroundColor: meta.color,
                          opacity: d.status === "mastered" ? 0.42 : 0.88,
                        }}
                      />
                    );
                  })}
                  <div className="scrubber-thumb" style={{ left: `${progressPct}%` }} />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => togglePlay()}
                    className="w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] flex items-center justify-center text-[#ECEEF2] transition-colors"
                    title="Play / Pause (Space)"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => skipBy(-5)}
                    className="h-8 px-2 rounded-lg text-[11.5px] font-mono text-[#8F96A3] hover:text-[#ECEEF2] hover:bg-white/[0.05] flex items-center gap-1 transition-colors"
                    title="Back 5 seconds (Left Arrow)"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>5s</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => skipBy(5)}
                    className="h-8 px-2 rounded-lg text-[11.5px] font-mono text-[#8F96A3] hover:text-[#ECEEF2] hover:bg-white/[0.05] flex items-center gap-1 transition-colors"
                    title="Forward 5 seconds (Right Arrow)"
                  >
                    <span>5s</span>
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                  <div className="ml-1.5 text-[12px] font-mono tabular-nums text-[#8F96A3] select-none">
                    <span className="text-[#D8DCE5]">{formatTime(currentTime)}</span>
                    <span className="text-white/20 mx-0.5">/</span>
                    <span>{formatTime(durationSec)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !autoAdvance;
                      setAutoAdvance(next);
                      showToast(
                        next ? "Auto-advance to next part enabled (5s)" : "Auto-advance off"
                      );
                    }}
                    className={`h-7 px-2.5 rounded-md text-[11px] font-medium border transition-colors ${
                      autoAdvance
                        ? "bg-[#7C9BFF]/14 text-[#B6C8FF] border-[#7C9BFF]/30"
                        : "text-[#7D8594] border-transparent hover:text-[#ECEEF2] hover:bg-white/[0.05]"
                    }`}
                    title="Auto-advance when a part finishes and the next part is ready"
                  >
                    Auto-next
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIdx = (speedIdx + 1) % SPEEDS.length;
                      setSpeedIdx(nextIdx);
                      showToast(`Playback speed ${SPEEDS[nextIdx]}x`);
                    }}
                    className="h-7 px-2.5 rounded-md text-[11.5px] font-mono tabular-nums text-[#9BA2B0] hover:text-white hover:bg-white/[0.05] border border-transparent hover:border-white/[0.07] transition-colors"
                    title="Cycle playback speed"
                  >
                    {speed.toFixed(2).replace(/\.00$/, ".0")}x
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !isTheaterMode;
                      setIsTheaterMode(next);
                      if (next) showToast("Focus mode on — click again to restore X-Ray");
                    }}
                    className="w-7 h-7 rounded-md text-[#8F96A3] hover:text-white hover:bg-white/[0.05] flex items-center justify-center transition-colors"
                    title="Toggle focus mode"
                  >
                    {isTheaterMode ? (
                      <Minimize2 className="w-3.5 h-3.5" />
                    ) : (
                      <Maximize2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Quiet Footer + Multi-Part Pills + Seamless Continuation */}
            {currentEpisode && (
              <div className="pt-3 mt-1 border-t border-white/[0.06] flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h1 className="text-[15px] font-medium tracking-[-0.015em] text-[#ECEEF2] truncate m-0">
                        {currentEpisode.title}
                      </h1>
                      {!isPlaying && pausedByCheatCard && expandedCardId && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#7C9BFF]/10 border border-[#7C9BFF]/25 text-[11px] font-medium text-[#A8BEFF]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#7C9BFF] pulse-dot" />
                          <span>Auto-paused by Cheat-Card</span>
                        </span>
                      )}
                    </div>
                    {currentEpisode.subtitle && (
                      <p className="text-[12.5px] text-[#7D8594] mt-0.5 truncate mb-0">
                        {currentEpisode.subtitle}
                      </p>
                    )}
                  </div>

                  {/* Part Actions: Mark Watched & Complete Chapter */}
                  <div className="flex items-center gap-1.5 shrink-0 flex-wrap">
                    <button
                      type="button"
                      onClick={handleToggleWatched}
                      className={`h-7 px-2.5 rounded-lg text-[11.5px] font-medium border transition-colors ${
                        currentEpisode.watched
                          ? "bg-[#5CB88A]/16 text-[#7DD4A8] border-[#5CB88A]/35"
                          : "bg-white/[0.04] text-[#9BA2B0] border-white/[0.08] hover:text-white hover:bg-white/[0.08]"
                      }`}
                    >
                      {currentEpisode.watched ? "Watched ✓" : "Mark Watched"}
                    </button>

                    {currentChapter && (
                      <button
                        type="button"
                        onClick={handleCompleteChapter}
                        className={`h-7 px-2.5 rounded-lg text-[11.5px] font-medium border transition-colors ${
                          currentChapter.status === "completed"
                            ? "bg-[#5CB88A]/20 text-[#8AE0B3] border-[#5CB88A]/40"
                            : allPartsWatched
                              ? "bg-[#7C9BFF]/18 text-[#C7D7FF] border-[#7C9BFF]/40 hover:bg-[#7C9BFF]/25"
                              : "bg-transparent text-[#8F96A3] border-white/[0.07] hover:text-white hover:bg-white/[0.05]"
                        }`}
                      >
                        {currentChapter.status === "completed"
                          ? "Chapter Completed ✓"
                          : "Complete Chapter ✓"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Chapter -> Part Switcher Pills */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {chapterParts.map((ep, idx) => {
                    const active = ep.episodeId === currentEpisode.episodeId;
                    const st = ep.status || "ready";
                    const durText = ep.durationSec ? ` · ${formatDurationShort(ep.durationSec)}` : "";

                    if (st === "generating") {
                      return (
                        <button
                          key={ep.episodeId}
                          type="button"
                          onClick={() => selectEpisode(ep.episodeId)}
                          className="h-7 px-2.5 rounded-full text-[11.5px] font-medium border border-[#7C9BFF]/25 bg-[#7C9BFF]/8 text-[#9BB3FF] inline-flex items-center gap-1.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#7C9BFF] pulse-dot" />
                          <span>{ep.pillLabel || `Part ${idx + 1}`} · Generating…</span>
                        </button>
                      );
                    }
                    if (st === "queued") {
                      return (
                        <button
                          key={ep.episodeId}
                          type="button"
                          onClick={() => selectEpisode(ep.episodeId)}
                          className="h-7 px-2.5 rounded-full text-[11.5px] font-medium border border-white/[0.05] bg-transparent text-[#5A616E]"
                        >
                          {ep.pillLabel || `Part ${idx + 1}`} · Queued
                        </button>
                      );
                    }
                    return (
                      <button
                        key={ep.episodeId}
                        type="button"
                        onClick={() => selectEpisode(ep.episodeId)}
                        className={`h-7 px-2.5 rounded-full text-[11.5px] font-medium transition-all border ${
                          active
                            ? "bg-white/[0.1] text-[#ECEEF2] border-white/[0.18]"
                            : ep.watched
                              ? "bg-[#5CB88A]/10 text-[#7DD4A8] border-[#5CB88A]/25 hover:bg-[#5CB88A]/16"
                              : "bg-transparent text-[#7D8594] border-white/[0.07] hover:text-[#D1D5DE] hover:border-white/[0.14]"
                        }`}
                      >
                        {ep.pillLabel || `Part ${idx + 1}`}
                        {durText}
                        {ep.watched ? " ✓" : ""}
                      </button>
                    );
                  })}

                  {queuedPrimers.length > 0 && (
                    <span className="h-7 px-2.5 rounded-full text-[11px] font-medium bg-[#7C9BFF]/10 text-[#A8BEFF] border border-[#7C9BFF]/25 inline-flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7C9BFF]" />
                      <span>
                        +{queuedPrimers.length} Primer{queuedPrimers.length > 1 ? "s" : ""} queued
                      </span>
                    </span>
                  )}

                  {/* End-of-part Continue to Part N banner */}
                  {partEnded && nextPart && nextPart.status === "ready" && (
                    <button
                      type="button"
                      onClick={() => selectEpisode(nextPart.episodeId, { autoPlay: true })}
                      className="ml-auto h-7 px-3 rounded-full text-[11.5px] font-medium bg-[#7C9BFF]/18 hover:bg-[#7C9BFF]/28 text-[#D6E1FF] border border-[#7C9BFF]/40 inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>
                        Continue to {nextPart.pillLabel || `Part ${currentPartIdx + 2}`}
                        {autoAdvanceSec !== null ? ` (${autoAdvanceSec}s)` : ""}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {partEnded && nextPart && nextPart.status !== "ready" && (
                    <span className="ml-auto text-[11.5px] text-[#9BB3FF]">
                      {nextPart.pillLabel || "Next part"} is still building — it will unlock here automatically.
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* RIGHT PANE: Live Dependency X-Ray Sidebar */}
        {!isTheaterMode && (
          <aside className="w-full lg:w-[30%] lg:min-w-[330px] lg:max-w-[430px] bg-[#0E1014] border-t lg:border-t-0 lg:border-l border-white/[0.065] flex flex-col min-h-0">
            <div className="px-4 pt-4 pb-3 border-b border-white/[0.06] shrink-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#7C9BFF]" />
                  <h2 className="text-[13px] font-medium tracking-[-0.01em] text-[#ECEEF2] m-0">
                    Dependency X-Ray
                  </h2>
                </div>
                <span className="text-[11px] font-mono tabular-nums text-[#6E7685]">
                  {counts.all} {counts.all === 1 ? "concept" : "concepts"}
                </span>
              </div>

              {chapterParts.length > 1 && currentPartIdx >= 0 && (
                <div className="text-[11px] text-[#6E7685] mb-2.5 font-mono">
                  Ch {currentChapter?.chapterNumber || 1} · Part {currentPartIdx + 1} of{" "}
                  {chapterParts.length}
                </div>
              )}

              <div className="flex items-center gap-1 mt-2" role="tablist">
                {[
                  { key: "all", label: "All" },
                  { key: "unseen", label: "Unseen" },
                  { key: "shaky", label: "Shaky" },
                  { key: "mastered", label: "Mastered" },
                ].map((f) => {
                  const selected = statusFilter === f.key;
                  const dotColor = f.key === "all" ? null : STATUS_META[f.key].color;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setStatusFilter(f.key)}
                      className={`h-6 px-2 rounded-md text-[11px] font-medium flex items-center gap-1.5 transition-colors ${
                        selected
                          ? "bg-white/[0.09] text-[#ECEEF2]"
                          : "text-[#767E8D] hover:text-[#C8CEDB] hover:bg-white/[0.03]"
                      }`}
                    >
                      {dotColor && (
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: dotColor }}
                        />
                      )}
                      <span>{f.label}</span>
                      <span className="font-mono text-[10px] opacity-60 tabular-nums">
                        {counts[f.key]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-3.5 py-3.5 space-y-4">
              {activeDep && pinnedMatches && (
                <div>
                  <div className="flex items-center justify-between px-1 mb-2">
                    <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#6E7685]">
                      In This Moment
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#7C9BFF]/12 border border-[#7C9BFF]/25 text-[10.5px] font-mono tabular-nums text-[#A8BEFF]">
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-[#7C9BFF] ${
                          isPlaying ? "pulse-dot" : ""
                        }`}
                      />
                      <span>Active now · {formatTime(currentTime)}</span>
                    </span>
                  </div>
                  {renderDependencyCard(activeDep, true)}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between px-1 mb-2">
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#6E7685]">
                    Episode Dependencies
                  </span>
                  <span className="text-[10.5px] font-mono tabular-nums text-[#5A616E]">
                    {restDeps.length} {restDeps.length === 1 ? "item" : "items"}
                  </span>
                </div>
                {restDeps.length === 0 ? (
                  <div className="px-3 py-6 rounded-xl border border-dashed border-white/[0.07] text-center text-[12px] text-[#666E7C]">
                    No other dependencies in this filter.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {restDeps.map((d) => renderDependencyCard(d, false))}
                  </div>
                )}
              </div>
            </div>

            <div className="px-4 py-2.5 border-t border-white/[0.05] flex items-center justify-between text-[11px] text-[#5C6370] shrink-0">
              <span>Click any card for a 5s refresher</span>
              <span className="font-mono text-[10.5px] text-[#6E7685]">Space · Play</span>
            </div>
          </aside>
        )}
      </main>

      {/* Subtle Floating Toast */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
        <div
          className={`toast-pill px-3.5 py-2 rounded-full bg-[#171B24]/95 backdrop-blur-md border border-white/[0.1] shadow-2xl text-[12px] text-[#E4E8F0] flex items-center gap-2 ${
            toast.visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: toast.color }}
          />
          <span>{toast.message}</span>
        </div>
      </div>
    </div>
  );
}
