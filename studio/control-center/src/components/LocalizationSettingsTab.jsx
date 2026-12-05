import React, { useState, useEffect } from 'react';
import { Globe, CheckCircle2, AlertCircle, AlertTriangle, RefreshCw } from 'lucide-react';
import { getStudioTokens, StatusBadge } from './ui/StudioPrimitives.jsx';

export default function LocalizationSettingsTab({ showToast, dark = true }) {
  const [profileData, setProfileData] = useState(null);
  const [activeProfileId, setActiveProfileId] = useState('usa');
  const [projects, setProjects] = useState([]);
  const [selectedAuditSlug, setSelectedAuditSlug] = useState('');
  const [auditResult, setAuditResult] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuditing, setIsAuditing] = useState(false);

  const { surfaceSubtle, btnPrimary, inputCls } = getStudioTokens(dark);

  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      try {
        const [profRes, projRes] = await Promise.all([
          fetch('/api/localization/profile').then((r) => r.json()).catch(() => ({})),
          fetch('/api/projects?summary=1').then((r) => r.json()).catch(() => ({}))
        ]);
        if (profRes.success) {
          setProfileData(profRes.profile);
          setActiveProfileId(profRes.activeProfileId || 'usa');
        }
        if (projRes.success && Array.isArray(projRes.projects)) {
          setProjects(projRes.projects);
          if (projRes.projects.length > 0) {
            setSelectedAuditSlug(projRes.projects[0].slug);
          }
        }
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []);

  const handleSwitchProfile = async (newId) => {
    try {
      const res = await fetch('/api/localization/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ activeProfileId: newId })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setActiveProfileId(newId);
        setProfileData(data.profile);
        showToast?.(`Switched localization profile to ${data.profile.name}`, 'success');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    }
  };

  const handleRunAudit = async () => {
    if (!selectedAuditSlug) return;
    setIsAuditing(true);
    setAuditResult(null);
    try {
      const res = await fetch(`/api/localization/audit/${selectedAuditSlug}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setAuditResult(data.audit);
      } else {
        showToast?.(data.error || 'Audit failed', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsAuditing(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-12 text-center text-xs opacity-60">
        Loading localization configuration…
      </div>
    );
  }

  const p = profileData || {};

  return (
    <div className="space-y-5">
      {/* Active Profile Summary */}
      <div className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 ${surfaceSubtle}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">{p.name || 'United States (Default)'}</span>
              <StatusBadge status="Active Standard" tone="emerald" dark={dark} />
            </div>
            <div className="text-xs opacity-65 mt-0.5">
              {p.targetMarket || 'United States'} · {p.currency || 'USD'} ({p.currencySymbol || '$'}) ·{' '}
              {p.languageLocale || 'en-US'}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleSwitchProfile(activeProfileId)}
          className="text-[11px] font-mono opacity-60 hover:opacity-100 cursor-pointer"
        >
          studio/config/localization.json
        </button>
      </div>

      {/* Production Spec Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className={`rounded-xl p-3.5 ${surfaceSubtle}`}>
          <div className="opacity-55 text-[11px] uppercase tracking-wider mb-1">Currency</div>
          <div className="font-semibold">
            {p.currency || 'USD'} ({p.currencySymbol || '$'})
          </div>
          <div className="opacity-65 mt-1">Spoken "{p.currencySpokenForm || 'dollars'}"</div>
        </div>
        <div className={`rounded-xl p-3.5 ${surfaceSubtle}`}>
          <div className="opacity-55 text-[11px] uppercase tracking-wider mb-1">Language</div>
          <div className="font-semibold">
            {p.primaryLanguage || 'American English'} ({p.languageLocale || 'en-US'})
          </div>
          <div className="opacity-65 mt-1">US spelling &amp; idioms</div>
        </div>
        <div className={`rounded-xl p-3.5 ${surfaceSubtle}`}>
          <div className="opacity-55 text-[11px] uppercase tracking-wider mb-1">Voiceover</div>
          <div className="font-semibold">{p.narrationVoice?.voiceName || 'Mako (en-US)'}</div>
          <div className="opacity-65 mt-1 font-mono">{p.narrationVoice?.voiceId || 'en-us-mako'}</div>
        </div>
      </div>

      {/* Live Project Audit */}
      <div className={`rounded-2xl p-4 space-y-3 ${surfaceSubtle}`}>
        <div className="text-xs font-semibold">Live Project Localization Audit</div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedAuditSlug}
            onChange={(e) => {
              setSelectedAuditSlug(e.target.value);
              setAuditResult(null);
            }}
            className={`flex-1 min-w-[200px] ${inputCls}`}
          >
            {projects.map((proj) => (
              <option key={proj.slug} value={proj.slug}>
                {proj.title || proj.slug} ({proj.slug})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleRunAudit}
            disabled={isAuditing || !selectedAuditSlug}
            className={`px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer ${btnPrimary}`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isAuditing ? 'animate-spin' : ''}`} />
            {isAuditing ? 'Auditing…' : 'Run Audit'}
          </button>
        </div>

        {auditResult && (
          <div className="space-y-2 pt-2 border-t border-current/10">
            <div className="flex items-center gap-2 text-xs font-semibold">
              {auditResult.overallPassed ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-400">
                    PASSED: 100% USA Standard Compliant ({auditResult.slug})
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                  <span className="text-rose-400">
                    FAILED: {auditResult.totalErrors} non-US token(s) detected
                  </span>
                </>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(auditResult.sections || {}).map(([key, sec]) => {
                const passed = sec.passed !== false;
                return (
                  <div
                    key={key}
                    className={`p-2.5 rounded-lg flex items-center justify-between text-xs border ${
                      dark ? 'border-white/10 bg-black/20' : 'border-zinc-200 bg-white'
                    }`}
                  >
                    <span className="truncate capitalize">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                    <span className={passed ? 'text-emerald-500 font-semibold' : 'text-rose-400 font-semibold'}>
                      {passed ? 'PASS' : `${sec.errors?.length || 0} ERR`}
                    </span>
                  </div>
                );
              })}
            </div>

            {!auditResult.overallPassed && (
              <div className="space-y-1 max-h-36 overflow-y-auto pt-1">
                {Object.entries(auditResult.sections || {}).flatMap(([secName, sec]) =>
                  (sec.errors || []).map((err, idx) => (
                    <div
                      key={`${secName}-${idx}`}
                      className="text-[11px] p-2 rounded bg-rose-500/10 border border-rose-500/20 text-rose-300 flex items-start gap-1.5"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>
                        <strong>[{secName}]</strong> {err.message} <em>{err.snippet}</em>
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
