import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Mic,
  FileAudio,
  Settings,
  Play,
  Pause,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { getStudioTokens, StatusBadge } from './ui/StudioPrimitives.jsx';

export default function WorkspaceVoiceoverSection({
  project,
  onRefreshProject,
  onOpenSettings,
  dark = true
}) {
  const [voStatus, setVoStatus] = useState(null);
  const [isLoadingStatus, setIsLoadingStatus] = useState(true);
  const [isGenerating, setIsGenerating] = useState(null); // 'gemini' | 'elevenlabs' | null
  const [isUploading, setIsUploading] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [scriptAudit, setScriptAudit] = useState(null);
  const [isAuditingScript, setIsAuditingScript] = useState(false);

  const audioRef = useRef(null);
  const fileInputRef = useRef(null);

  const { surface, surfaceSubtle, btnPrimary, btnSecondary, btnGhost } = getStudioTokens(dark);
  const slug = project?.slug;

  const loadScriptAudit = async () => {
    if (!slug) return;
    setIsAuditingScript(true);
    try {
      const res = await fetch(`/api/projects/${slug}/script-audit`);
      const data = await res.json();
      if (res.ok && data.success) {
        setScriptAudit(data.audit);
      } else {
        setScriptAudit(null);
      }
    } catch (_) {
      setScriptAudit(null);
    } finally {
      setIsAuditingScript(false);
    }
  };

  const loadStatus = async () => {
    if (!slug) return;
    setIsLoadingStatus(true);
    try {
      const res = await fetch(`/api/elevenlabs/status/${slug}`);
      const data = await res.json();
      if (data.success) setVoStatus(data);
    } catch (err) {
      console.warn('Failed to fetch voiceover status:', err);
    } finally {
      setIsLoadingStatus(false);
    }
  };

  useEffect(() => {
    loadStatus();
    loadScriptAudit();
    setIsPlayingAudio(false);
  }, [slug]);

  const handleManualUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !slug) return;
    setIsUploading(true);
    setFeedbackMessage(null);
    const fd = new FormData();
    fd.append('audio', file);
    try {
      const res = await fetch(`/api/elevenlabs/upload-audio/${slug}`, {
        method: 'POST',
        body: fd
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFeedbackMessage({
          type: 'success',
          text: `Voiceover recording (${file.name}) received & verified (${data.qc?.duration || 0}s).`
        });
        await loadStatus();
        onRefreshProject?.();
      } else {
        setFeedbackMessage({ type: 'error', text: data.error || 'Failed to upload audio' });
      }
    } catch (err) {
      setFeedbackMessage({ type: 'error', text: err.message });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleGenerateGeminiTts = async (force = false) => {
    if (!slug) return;
    setIsGenerating('gemini');
    setFeedbackMessage(null);
    try {
      const res = await fetch(`/api/voiceover/generate-gemini/${slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          forceRegenerate: force,
          channelKey: project?.channelKey || undefined
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFeedbackMessage({
          type: 'success',
          text: data.cached
            ? 'Voiceover is already up to date with the current script.'
            : `Generated ${data.duration}s voiceover via Gemini TTS!`
        });
        await loadStatus();
        onRefreshProject?.();
      } else {
        setFeedbackMessage({ type: 'error', text: data.error || 'Gemini TTS generation failed' });
      }
    } catch (err) {
      setFeedbackMessage({ type: 'error', text: err.message });
    } finally {
      setIsGenerating(null);
    }
  };

  const handleGenerateViaApi = async (force = false) => {
    if (!slug) return;
    if (
      force &&
      !window.confirm('Generate voiceover via ElevenLabs API? This will consume credits.')
    ) {
      return;
    }
    setIsGenerating('elevenlabs');
    setFeedbackMessage(null);
    try {
      const res = await fetch(`/api/elevenlabs/generate/${slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ forceRegenerate: force })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFeedbackMessage({
          type: 'success',
          text: data.cached
            ? 'Voiceover is already up to date with the current script.'
            : `Generated ${data.duration}s voiceover via ElevenLabs API!`
        });
        await loadStatus();
        onRefreshProject?.();
      } else {
        setFeedbackMessage({ type: 'error', text: data.error || 'ElevenLabs generation failed' });
      }
    } catch (err) {
      setFeedbackMessage({ type: 'error', text: err.message });
    } finally {
      setIsGenerating(null);
    }
  };

  const hasAudio = Boolean(voStatus?.hasAudio || project?.hasVoiceover);
  const voiceFile =
    voStatus?.audioFile ||
    project?.assets?.voiceoverOriginalFilename ||
    'voiceover_gemini_original.wav';
  const scriptLines = (project?.elevenLabsScript || project?.script || '')
    .split('\n')
    .filter((l) => l.trim().length > 0);

  return (
    <div className="space-y-4">
      {/* Voiceover Pipeline Card */}
      <div className={`rounded-2xl p-5 space-y-4 ${surface}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">Voiceover Pipeline</div>
            <div className="text-xs opacity-60 mt-0.5">
              {project?.channel?.ttsVoiceName || 'Gemini 3.8 Flash TTS'} ·{' '}
              <span className="font-mono">{voiceFile}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {hasAudio && (
              <button
                type="button"
                onClick={() => {
                  if (!audioRef.current) return;
                  if (audioRef.current.paused) {
                    audioRef.current.play().then(() => setIsPlayingAudio(true)).catch(() => {});
                  } else {
                    audioRef.current.pause();
                    setIsPlayingAudio(false);
                  }
                }}
                className={`px-2.5 py-1 rounded-lg text-xs inline-flex items-center gap-1 cursor-pointer ${btnSecondary}`}
              >
                {isPlayingAudio ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isPlayingAudio ? 'Pause VO' : 'Play VO'}
              </button>
            )}
            <StatusBadge
              status={isLoadingStatus ? 'Checking' : hasAudio ? 'Rendered' : 'Missing'}
              dark={dark}
            />
          </div>
        </div>

        {hasAudio && (
          <audio
            ref={audioRef}
            src={`/api/media/audio/${slug}?stem=voiceover`}
            onEnded={() => setIsPlayingAudio(false)}
            className="hidden"
          />
        )}

        {feedbackMessage && (
          <div
            className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
              feedbackMessage.type === 'success'
                ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-400'
                : 'bg-rose-500/10 border border-rose-500/25 text-rose-400'
            }`}
          >
            {feedbackMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{feedbackMessage.text}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={Boolean(isGenerating)}
            onClick={() => handleGenerateGeminiTts(hasAudio)}
            className={`px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer ${btnPrimary}`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isGenerating === 'gemini' ? 'Generating Gemini TTS…' : 'Generate Gemini TTS'}
          </button>
          <button
            type="button"
            disabled={Boolean(isGenerating)}
            onClick={() => handleGenerateViaApi(hasAudio)}
            className={`px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer ${btnSecondary}`}
          >
            <Mic className="w-3.5 h-3.5 text-amber-500" />
            {isGenerating === 'elevenlabs' ? 'Synthesizing…' : 'Generate via ElevenLabs API'}
          </button>
          <label
            className={`px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer ${btnSecondary}`}
          >
            <FileAudio className="w-3.5 h-3.5" />
            {isUploading ? 'Uploading…' : 'Manual Audio Override (.mp3 / .wav)'}
            <input
              ref={fileInputRef}
              type="file"
              accept=".mp3,.wav,audio/*"
              onChange={handleManualUpload}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={() => onOpenSettings?.('elevenlabs')}
            className={`px-3 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer ${btnGhost}`}
          >
            <Settings className="w-3.5 h-3.5" />
            Configure API Settings
          </button>
        </div>
      </div>

      {/* ELI10 Script Clarity Check */}
      {scriptAudit && scriptAudit.metrics && (
        <div className={`rounded-2xl p-5 space-y-3 ${surface}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-sm font-semibold">Explain-Like-I&apos;m-10 (ELI10) Clarity</div>
              <div className="text-xs opacity-60 mt-0.5">{scriptAudit.gradeLabel}</div>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge
                status={
                  isAuditingScript
                    ? 'Checking'
                    : `${scriptAudit.verdict} · ${scriptAudit.eli10Score}/100`
                }
                tone={scriptAudit.passed ? 'emerald' : 'amber'}
                dark={dark}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className={`p-3 rounded-xl ${surfaceSubtle}`}>
              <div className="opacity-55 text-[11px] uppercase tracking-wider">Grade Level</div>
              <div className="font-semibold mt-0.5">
                {scriptAudit.metrics.fleschKincaidGrade}
              </div>
              <div className="opacity-55 text-[11px]">Target &lt;= 4.5</div>
            </div>
            <div className={`p-3 rounded-xl ${surfaceSubtle}`}>
              <div className="opacity-55 text-[11px] uppercase tracking-wider">Avg Sentence</div>
              <div className="font-semibold mt-0.5">
                {scriptAudit.metrics.avgSentenceWords} words
              </div>
              <div className="opacity-55 text-[11px]">Target 7–11w</div>
            </div>
            <div className={`p-3 rounded-xl ${surfaceSubtle}`}>
              <div className="opacity-55 text-[11px] uppercase tracking-wider">Unique Numbers</div>
              <div className="font-semibold mt-0.5">
                {scriptAudit.metrics.distinctNumbers}
              </div>
              <div className="opacity-55 text-[11px]">3-Number Diet (&lt;= 6)</div>
            </div>
            <div className={`p-3 rounded-xl ${surfaceSubtle}`}>
              <div className="opacity-55 text-[11px] uppercase tracking-wider">Toy / Story Cues</div>
              <div className="font-semibold mt-0.5">
                {scriptAudit.metrics.analogyCuesCount}
              </div>
              <div className="opacity-55 text-[11px]">
                {scriptAudit.metrics.contractionsCount} contractions
              </div>
            </div>
          </div>

          {Array.isArray(scriptAudit.findings) && scriptAudit.findings.length > 0 && (
            <div className="space-y-1.5 pt-1">
              {scriptAudit.findings.slice(0, 5).map((f, idx) => (
                <div
                  key={idx}
                  className={`px-3 py-2 rounded-xl text-xs flex flex-col gap-0.5 ${surfaceSubtle}`}
                >
                  <div className="font-medium">
                    <span className="uppercase text-[10px] tracking-wider opacity-65 mr-1.5">
                      [{f.severity}]
                    </span>
                    {f.match}
                  </div>
                  <div className="opacity-70">{f.suggestion}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Script Viewer */}
      <div className={`rounded-2xl p-5 space-y-3 ${surface}`}>
        <div className="text-xs font-semibold uppercase tracking-wider opacity-55">
          Script &amp; Narration Text
        </div>
        {scriptLines.length === 0 ? (
          <div className={`p-6 rounded-xl text-xs opacity-60 text-center ${surfaceSubtle}`}>
            No script file found for this project yet.
          </div>
        ) : (
          <pre
            className={`p-4 rounded-xl text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-[420px] overflow-y-auto ${surfaceSubtle}`}
          >
            {project?.elevenLabsScript || project?.script}
          </pre>
        )}
      </div>
    </div>
  );
}
