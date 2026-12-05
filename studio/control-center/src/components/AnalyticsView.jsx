import React, { useState, useEffect } from 'react';
import { BarChart3, Download, RefreshCw } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { getStudioTokens } from './ui/StudioPrimitives.jsx';

export default function AnalyticsView({
  activeChannelKey = 'anymyn-finance',
  initialRange = '28d',
  onRangeChange,
  onOpenYouTubeSettings,
  showToast,
  dark = true
}) {
  const [range, setRangeState] = useState(initialRange || '28d');
  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const { surface, btnPrimary, btnSecondary } = getStudioTokens(dark);
  const chParam =
    activeChannelKey && activeChannelKey !== 'all'
      ? `&channelKey=${encodeURIComponent(activeChannelKey)}`
      : '';

  const setRange = (r) => {
    setRangeState(r);
    onRangeChange?.(r);
  };

  const fetchAnalytics = async (selectedRange = range) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/youtube/analytics?range=${selectedRange}${chParam}`);
      const data = await res.json();
      if (data.success && data.report) {
        setReport(data.report);
      } else {
        showToast?.(data.error || 'Failed to fetch analytics', 'error');
      }
    } catch (err) {
      showToast?.(err.message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics(range);
  }, [range, activeChannelKey]);

  const handleExportCSV = () => {
    window.location.href = `/api/youtube/analytics/export?range=${range}${chParam}`;
  };

  const totals = report?.totals || {
    views: 0,
    estimatedMinutesWatched: 0,
    averageViewDurationSeconds: 0,
    averageViewPercentage: 0,
    subscribersGained: 0,
    likes: 0,
    comments: 0,
    shares: 0
  };
  const dailyPoints = Array.isArray(report?.daily) ? report.daily : [];
  const topVideos = Array.isArray(report?.topVideos) ? report.topVideos : [];

  const formatHours = (minutes) => {
    if (!minutes) return '0.0';
    return (Number(minutes) / 60).toFixed(1);
  };

  const formatDuration = (sec) => {
    if (!sec) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Analytics</h1>
          <p className="text-xs opacity-60 mt-0.5">
            Channel performance and per-video retention metrics
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className={`inline-flex p-1 rounded-xl ${dark ? 'bg-zinc-900' : 'bg-zinc-100'}`}>
            {[
              { id: '7d', label: '7 Days' },
              { id: '28d', label: '28 Days' },
              { id: '90d', label: '90 Days' },
              { id: '365d', label: '365 Days' }
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRange(r.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                  range === r.id
                    ? dark
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'bg-white text-zinc-900 shadow-sm'
                    : 'opacity-65 hover:opacity-100'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => fetchAnalytics(range)}
            disabled={isLoading}
            className={`px-3 py-1.5 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer ${btnSecondary}`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleExportCSV}
            disabled={!report?.available}
            className={`px-3 py-1.5 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 ${btnSecondary}`}
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {report && !report.available && report.requiresPermissionUpgrade ? (
        <div className={`rounded-2xl p-10 text-center space-y-4 ${surface}`}>
          <BarChart3 className="w-9 h-9 mx-auto text-amber-500 opacity-80" />
          <div>
            <h2 className="text-base font-semibold">YouTube Analytics Scope Required</h2>
            <p className="text-xs opacity-60 mt-1 max-w-md mx-auto leading-relaxed">
              {report.message ||
                'Grant read-only YouTube Analytics access (yt-analytics.readonly) to pull views, watch time, and audience retention.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenYouTubeSettings}
            className={`px-4 py-2.5 rounded-xl text-xs cursor-pointer ${btnPrimary}`}
          >
            Authorize YouTube Analytics
          </button>
        </div>
      ) : (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: `Views (${range})`, value: Number(totals.views || 0).toLocaleString() },
              {
                label: 'Watch Time (hrs)',
                value: formatHours(totals.estimatedMinutesWatched)
              },
              {
                label: 'Avg % Viewed',
                value: `${Number(totals.averageViewPercentage || 0).toFixed(1)}%`
              },
              {
                label: 'Subscribers Gained',
                value: `+${Number(totals.subscribersGained || 0).toLocaleString()}`
              }
            ].map((kpi) => (
              <div key={kpi.label} className={`rounded-2xl p-4 ${surface}`}>
                <div className="text-xs opacity-55">{kpi.label}</div>
                <div className="text-2xl font-semibold tracking-tight mt-1 font-mono">
                  {kpi.value}
                </div>
              </div>
            ))}
          </div>

          {/* Views Velocity Chart */}
          <div className={`rounded-2xl p-5 ${surface}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs font-semibold uppercase tracking-wider opacity-55">
                Views Velocity
              </div>
              {report?.startDate && report?.endDate && (
                <div className="text-[11px] font-mono opacity-50">
                  {report.startDate} → {report.endDate}
                </div>
              )}
            </div>
            {dailyPoints.length === 0 ? (
              <div className="h-52 flex items-center justify-center text-xs opacity-55">
                {isLoading ? 'Loading daily metrics…' : 'No daily time-series points returned for this window.'}
              </div>
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dailyPoints}>
                    <defs>
                      <linearGradient id="viewsFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}
                    />
                    <XAxis dataKey="day" stroke="#71717A" fontSize={11} />
                    <YAxis stroke="#71717A" fontSize={11} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: dark ? '#18181B' : '#FFFFFF',
                        border: dark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #E4E4E7',
                        borderRadius: 10,
                        fontSize: 12
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="views"
                      stroke="#F59E0B"
                      strokeWidth={2}
                      fill="url(#viewsFill)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Per-Video Breakdown */}
          <div className={`rounded-2xl overflow-hidden ${surface}`}>
            <div className="px-5 py-3.5 border-b border-current/10 text-xs font-semibold uppercase tracking-wider opacity-55">
              Per-Video Breakdown
            </div>
            {topVideos.length === 0 ? (
              <div className="p-8 text-center text-xs opacity-55">
                No per-video analytics rows available for this period.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="opacity-55 border-b border-current/10">
                    <tr>
                      <th className="py-3 px-5 font-medium">Video</th>
                      <th className="py-3 px-4 font-medium text-right">Views</th>
                      <th className="py-3 px-4 font-medium text-right">Watch Hrs</th>
                      <th className="py-3 px-4 font-medium text-right">Avg Dur</th>
                      <th className="py-3 px-4 font-medium text-right">Avg %</th>
                      <th className="py-3 px-5 font-medium text-right">Likes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-current/5">
                    {topVideos.map((v) => (
                      <tr key={v.video} className="hover:bg-current/[0.02]">
                        <td className="py-3 px-5 font-medium max-w-xs truncate">{v.title}</td>
                        <td className="py-3 px-4 text-right font-mono">
                          {Number(v.views || 0).toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {formatHours(v.estimatedMinutesWatched)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {formatDuration(v.averageViewDuration)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono">
                          {v.averageViewPercentage ? `${Number(v.averageViewPercentage).toFixed(1)}%` : '—'}
                        </td>
                        <td className="py-3 px-5 text-right font-mono">
                          {Number(v.likes || 0).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
