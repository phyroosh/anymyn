import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { TopUtilityBar, LeftNavRail } from './components/Navbar.jsx';
import StudioHomeView from './components/StudioHomeView.jsx';
import LibraryView from './components/LibraryView.jsx';
import SeriesLibraryView from './components/SeriesLibraryView.jsx';
import WorkspaceView from './components/WorkspaceView.jsx';
import ScheduleView from './components/ScheduleView.jsx';
import PlaylistsView from './components/PlaylistsView.jsx';
import AnalyticsView from './components/AnalyticsView.jsx';
import CommentsView from './components/CommentsView.jsx';
import YouTubeSettingsModal from './components/YouTubeSettingsModal.jsx';
import PublishConfirmationModal from './components/PublishConfirmationModal.jsx';
import PublishingModal from './components/PublishingModal.jsx';
import MetadataEditorModal from './components/MetadataEditorModal.jsx';
import {
  selectLatestStudioProject,
  zonedDateTimeToIso,
  DEFAULT_LOCAL_TIMEZONE
} from './utils/studioHelpers.js';
import {
  loadPersistedUiState,
  savePersistedUiState
} from './utils/uiStatePersistence.js';
import { CheckCircle2, AlertCircle, Sparkles, X } from 'lucide-react';

export default function App() {
  const [initialUi] = useState(() => loadPersistedUiState());
  const [channels, setChannels] = useState([]);
  const [voicePresets, setVoicePresets] = useState([]);
  const [oauthApps, setOauthApps] = useState([]);
  const [activeChannelKey, setActiveChannelKey] = useState(
    initialUi.activeChannelKey || 'anymyn-finance'
  );
  const [currentTab, setCurrentTab] = useState(initialUi.currentTab || 'studio');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [projects, setProjects] = useState([]);
  const [seriesList, setSeriesList] = useState([]);
  const [selectedSeriesId, setSelectedSeriesId] = useState(initialUi.selectedSeriesId || null);
  const [channelVideos, setChannelVideos] = useState([]);
  const [overview, setOverview] = useState(null);
  const [selectedProjectByChannel, setSelectedProjectByChannel] = useState(
    initialUi.selectedProjectByChannel || {}
  );
  const [selectedStudioByChannel, setSelectedStudioByChannel] = useState(
    initialUi.selectedStudioByChannel || {}
  );
  const [selectedProjectSlug, setSelectedProjectSlug] = useState(
    (initialUi.selectedProjectByChannel || {})[initialUi.activeChannelKey || 'anymyn-finance'] ||
      null
  );
  const [selectedStudioSlug, setSelectedStudioSlug] = useState(
    (initialUi.selectedStudioByChannel || {})[initialUi.activeChannelKey || 'anymyn-finance']
      ?.slug || null
  );
  const [isManuallySelectedHero, setIsManuallySelectedHero] = useState(
    Boolean(
      (initialUi.selectedStudioByChannel || {})[initialUi.activeChannelKey || 'anymyn-finance']
        ?.manual
    )
  );
  const [selectedVideoId, setSelectedVideoId] = useState(initialUi.selectedVideoId || null);
  const [workspaceActiveTab, setWorkspaceActiveTab] = useState(
    initialUi.workspaceActiveTab || 'youtube'
  );
  const [libraryViewPrefs, setLibraryViewPrefs] = useState(
    initialUi.libraryViewPrefs || {
      searchQuery: '',
      sourceFilter: 'all',
      statusFilter: 'all',
      viewMode: 'grid'
    }
  );
  const [analyticsRange, setAnalyticsRange] = useState(initialUi.analyticsRange || '28d');
  const [youtubeAuth, setYoutubeAuth] = useState(null);
  const [syncState, setSyncState] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const [theme, setTheme] = useState(() => {
    return (
      (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme')) ||
      (typeof localStorage !== 'undefined' && localStorage.getItem('anymyn-theme')) ||
      'dark'
    );
  });

  const dark = theme === 'dark';

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('anymyn-theme', nextTheme);
  };

  const [uploadState, setUploadState] = useState({});
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState('channels');
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [pendingUpload, setPendingUpload] = useState(null);
  const [publishModalProjectSlug, setPublishModalProjectSlug] = useState(null);
  const [metadataModalProjectSlug, setMetadataModalProjectSlug] = useState(null);
  const [toast, setToast] = useState(null);

  const handleOpenSettings = (tab = 'channels') => {
    setSettingsTab(tab === 'youtube' ? 'channels' : tab);
    setIsSettingsOpen(true);
  };

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((curr) => (curr?.message === message ? null : curr));
    }, 4500);
  }, []);

  const effectiveChannelKey =
    activeChannelKey === 'all' ? 'all' : activeChannelKey || 'anymyn-finance';
  const channelQueryParam =
    effectiveChannelKey && effectiveChannelKey !== 'all'
      ? `channelKey=${encodeURIComponent(effectiveChannelKey)}`
      : '';
  const appendChannelParam = (url) => {
    if (!channelQueryParam) return url;
    return url.includes('?') ? `${url}&${channelQueryParam}` : `${url}?${channelQueryParam}`;
  };

  useEffect(() => {
    const nextProjectMap = selectedProjectSlug
      ? { ...selectedProjectByChannel, [effectiveChannelKey]: selectedProjectSlug }
      : selectedProjectByChannel;
    const nextStudioMap = selectedStudioSlug
      ? {
          ...selectedStudioByChannel,
          [effectiveChannelKey]: { slug: selectedStudioSlug, manual: isManuallySelectedHero }
        }
      : selectedStudioByChannel;
    savePersistedUiState({
      activeChannelKey: effectiveChannelKey,
      currentTab,
      selectedProjectByChannel: nextProjectMap,
      selectedStudioByChannel: nextStudioMap,
      selectedSeriesId,
      selectedVideoId,
      workspaceActiveTab,
      libraryViewPrefs,
      analyticsRange
    });
  }, [
    effectiveChannelKey,
    currentTab,
    selectedProjectSlug,
    selectedStudioSlug,
    isManuallySelectedHero,
    selectedSeriesId,
    selectedVideoId,
    workspaceActiveTab,
    libraryViewPrefs,
    analyticsRange
  ]);

  const handleSwitchChannel = (nextChannelKey) => {
    if (selectedProjectSlug) {
      setSelectedProjectByChannel((prev) => ({
        ...prev,
        [effectiveChannelKey]: selectedProjectSlug
      }));
    }
    if (selectedStudioSlug) {
      setSelectedStudioByChannel((prev) => ({
        ...prev,
        [effectiveChannelKey]: { slug: selectedStudioSlug, manual: isManuallySelectedHero }
      }));
    }
    setActiveChannelKey(nextChannelKey);
    const savedProj = selectedProjectByChannel[nextChannelKey] || null;
    const savedStudio = selectedStudioByChannel[nextChannelKey] || null;
    setSelectedProjectSlug(savedProj);
    setSelectedStudioSlug(savedStudio?.slug || null);
    setIsManuallySelectedHero(Boolean(savedStudio?.manual));
    setSelectedSeriesId(null);
    setSelectedVideoId(null);
  };

  const loadData = useCallback(async () => {
    try {
      const ytChannelKey = effectiveChannelKey === 'all' ? '' : channelQueryParam;
      const ytUrl = (base) => (ytChannelKey ? `${base}?${ytChannelKey}` : base);

      const [
        overviewRes,
        projectsRes,
        ytRes,
        channelVideosRes,
        syncRes,
        seriesRes,
        channelsRes,
        presetsRes,
        oauthAppsRes
      ] = await Promise.all([
        fetch(appendChannelParam('/api/overview')).then((r) => r.json()).catch(() => ({ success: false })),
        fetch(appendChannelParam('/api/projects')).then((r) => r.json()).catch(() => ({ success: false })),
        fetch(ytUrl('/api/youtube/status')).then((r) => r.json()).catch(() => ({ success: false })),
        fetch(ytUrl('/api/youtube/videos')).then((r) => r.json()).catch(() => ({ success: false })),
        fetch(ytUrl('/api/youtube/sync-status')).then((r) => r.json()).catch(() => ({ success: false })),
        fetch(appendChannelParam('/api/series')).then((r) => r.json()).catch(() => ({ success: false })),
        fetch('/api/channels').then((r) => r.json()).catch(() => ({ success: false })),
        fetch('/api/voice-presets').then((r) => r.json()).catch(() => ({ success: false })),
        fetch('/api/oauth-apps').then((r) => r.json()).catch(() => ({ success: false }))
      ]);

      if (channelsRes.success && channelsRes.channels) {
        setChannels(channelsRes.channels);
        if (
          effectiveChannelKey !== 'all' &&
          channelsRes.channels.length > 0 &&
          !channelsRes.channels.some((c) => c.id === effectiveChannelKey)
        ) {
          setActiveChannelKey(channelsRes.channels[0].id);
        }
      }
      if (presetsRes.success && presetsRes.presets) setVoicePresets(presetsRes.presets);
      if (oauthAppsRes.success && oauthAppsRes.apps) setOauthApps(oauthAppsRes.apps);

      if (overviewRes.success) setOverview(overviewRes);
      setSeriesList(seriesRes.success && seriesRes.series ? seriesRes.series : []);
      setChannelVideos(
        channelVideosRes.success && channelVideosRes.videos ? channelVideosRes.videos : []
      );
      setSyncState(syncRes.success ? syncRes.syncState : null);

      if (projectsRes.success && projectsRes.projects) {
        const list = projectsRes.projects;
        setProjects(list);

        const autoLatest =
          (projectsRes.latestStudioSlug &&
            list.find((p) => p.slug === projectsRes.latestStudioSlug)) ||
          selectLatestStudioProject(list);

        setSelectedStudioSlug((prev) => {
          if (prev && list.some((p) => p.slug === prev)) return prev;
          return autoLatest ? autoLatest.slug : null;
        });

        setSelectedProjectSlug((prev) => {
          if (prev && list.some((p) => p.slug === prev)) return prev;
          const preferred = autoLatest || list.find((p) => p.hasRenderedVideo) || list[0];
          return preferred ? preferred.slug : null;
        });
      }

      if (ytRes.success) setYoutubeAuth(ytRes);
    } catch (err) {
      console.error('Failed to load studio data:', err);
      showToast('Error connecting to ANYMYN Studio backend', 'error');
    }
  }, [showToast, effectiveChannelKey]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    const timer = setInterval(() => {
      const url =
        effectiveChannelKey !== 'all'
          ? `/api/youtube/sync-status?channelKey=${encodeURIComponent(effectiveChannelKey)}`
          : '/api/youtube/sync-status';
      fetch(url)
        .then((r) => r.json())
        .then((data) => {
          if (data.success && data.syncState) setSyncState(data.syncState);
        })
        .catch(() => {});
    }, 30000);
    return () => clearInterval(timer);
  }, [effectiveChannelKey]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await loadData();
      showToast('Studio project index refreshed', 'success');
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleSyncChannel = async () => {
    setIsSyncing(true);
    try {
      const res = await fetch('/api/youtube/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channelKey: effectiveChannelKey !== 'all' ? effectiveChannelKey : null
        })
      });
      const data = await res.json();
      if (data.success) {
        showToast(
          `YouTube channel synchronized: ${data.syncedVideosCount || 0} videos updated`,
          'success'
        );
        await loadData();
      } else {
        showToast(data.error || 'Failed to synchronize channel', 'error');
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleSelectProject = (slug) => {
    setSelectedProjectSlug(slug);
    const matchingProj = projects.find((p) => p.slug === slug);
    const ytVideoId =
      matchingProj?.metadata?.youtubeVideoId || matchingProj?.latestUpload?.youtube_video_id;
    setSelectedVideoId(ytVideoId || null);
    setCurrentTab('workspace');
  };

  const handleLoadInStudio = (slug) => {
    setSelectedStudioSlug(slug);
    setIsManuallySelectedHero(true);
    setCurrentTab('studio');
  };

  const handleResetToLatestHero = () => {
    const autoLatest =
      (overview?.latestStudioSlug && projects.find((p) => p.slug === overview.latestStudioSlug)) ||
      selectLatestStudioProject(projects);
    setSelectedStudioSlug(autoLatest ? autoLatest.slug : null);
    setIsManuallySelectedHero(false);
  };

  const handleSelectVideo = (videoId) => {
    setSelectedVideoId(videoId);
    const matchingVideo = channelVideos.find((v) => v.video_id === videoId);
    if (matchingVideo?.project_slug) {
      setSelectedProjectSlug(matchingVideo.project_slug);
    } else {
      setSelectedProjectSlug(null);
    }
    setCurrentTab('workspace');
  };

  const handleSaveMetadata = async (slug, metadata) => {
    try {
      const res = await fetch(`/api/projects/${slug}/metadata`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(metadata)
      });
      const data = await res.json();
      if (data.success) {
        showToast('Metadata saved successfully', 'success');
        await loadData();
        return data;
      } else {
        showToast(data.error || 'Failed to save metadata', 'error');
        return null;
      }
    } catch (err) {
      showToast(err.message, 'error');
      return null;
    }
  };

  const handleGenerateMetadata = async (slug, force = false) => {
    try {
      const res = await fetch(`/api/projects/${slug}/metadata/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ force })
      });
      const data = await res.json();
      if (data.success) {
        showToast(data.message || 'YouTube metadata generated successfully', 'success');
        await loadData();
        return data;
      } else {
        showToast(data.error || 'Failed to generate metadata', 'error');
        return null;
      }
    } catch (err) {
      showToast(err.message, 'error');
      return null;
    }
  };

  const handleApproveMetadata = async (slug) => {
    try {
      const res = await fetch(`/api/projects/${slug}/metadata/approve`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        showToast('Metadata approved for release', 'success');
        await loadData();
        return data;
      } else {
        showToast(data.error || 'Failed to approve metadata', 'error');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleRestoreMetadata = async (slug) => {
    try {
      const res = await fetch(`/api/projects/${slug}/metadata/restore`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        showToast('Original AI metadata draft restored', 'success');
        await loadData();
        return data;
      } else {
        showToast(data.error || 'Failed to restore metadata', 'error');
        return null;
      }
    } catch (err) {
      showToast(err.message, 'error');
      return null;
    }
  };

  const handleScheduleVideo = async (slug, scheduledPublishTime, timezone = DEFAULT_LOCAL_TIMEZONE) => {
    try {
      const res = await fetch(`/api/youtube/schedule/${slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scheduledPublishTime, timezone })
      });
      const data = await res.json();
      if (data.success) {
        showToast(`Video scheduled for release in ${timezone}`, 'success');
        await loadData();
        return data;
      } else {
        showToast(data.error || 'Failed to schedule video', 'error');
        throw new Error(data.error || 'Failed to schedule video');
      }
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  };

  const handleCancelSchedule = async (slug) => {
    try {
      const res = await fetch(`/api/youtube/cancel-schedule/${slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const data = await res.json();
      if (data.success) {
        showToast('Scheduled release cancelled (reverted to private)', 'info');
        await loadData();
        return data;
      } else {
        showToast(data.error || 'Failed to cancel schedule', 'error');
        throw new Error(data.error || 'Failed to cancel schedule');
      }
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  };

  const executeUpload = async (project, formData, customThumbnail) => {
    const slug = project.slug;

    if (customThumbnail) {
      const thumbData = new FormData();
      thumbData.append('thumbnail', customThumbnail);
      try {
        await fetch(`/api/projects/${slug}/thumbnail`, { method: 'POST', body: thumbData });
      } catch (err) {
        console.warn('Custom thumbnail upload skipped:', err);
      }
    }

    try {
      setUploadState((prev) => ({
        ...prev,
        [slug]: {
          status: 'uploading',
          progress: 1,
          percent: 1,
          bytesUploaded: 0,
          totalBytes: project.probe?.size || 0,
          message: 'Initiating upload stream...'
        }
      }));

      const tagsArray = Array.isArray(formData.tags)
        ? formData.tags
        : String(formData.tags || '')
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean);

      const isScheduled = formData.privacy === 'scheduled';
      let scheduledPublishTime = null;
      if (isScheduled) {
        if (formData.scheduledPublishTime) {
          scheduledPublishTime = formData.scheduledPublishTime;
        } else if (formData.scheduledDate && formData.scheduledTime) {
          scheduledPublishTime = zonedDateTimeToIso(
            formData.scheduledDate,
            formData.scheduledTime,
            formData.timezone || DEFAULT_LOCAL_TIMEZONE
          );
        }
      }

      const res = await fetch('/api/youtube/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectSlug: slug,
          channelKey:
            project.channelKey || (effectiveChannelKey !== 'all' ? effectiveChannelKey : undefined),
          title: formData.title,
          description: formData.description,
          tags: tagsArray,
          categoryId: formData.category || '27',
          defaultLanguage: formData.language || 'en',
          privacyStatus: formData.privacy || 'private',
          scheduledPublishTime,
          timezone: formData.timezone || DEFAULT_LOCAL_TIMEZONE,
          isSyntheticMedia: formData.isSynthetic,
          confirmPublic: Boolean(formData.confirmPublic)
        })
      });

      const data = await res.json();
      if (!data.success) {
        const errMsg = data.error || data.message || 'Failed to start upload';
        setUploadState((prev) => ({
          ...prev,
          [slug]: { status: 'failed', progress: 0, percent: 0, error: errMsg, message: errMsg }
        }));
        showToast(errMsg, 'error');
        return { error: errMsg };
      }

      const uploadId = data.uploadId;
      const pollInterval = setInterval(async () => {
        try {
          const pollRes = await fetch(`/api/youtube/upload-progress/${uploadId}`);
          const pollData = await pollRes.json();

          if (pollData.success && pollData.progress) {
            const prog = pollData.progress;
            setUploadState((prev) => ({ ...prev, [slug]: prog }));

            if (['success', 'completed', 'scheduled'].includes(prog.status)) {
              clearInterval(pollInterval);
              showToast(
                prog.status === 'scheduled'
                  ? `Scheduled on YouTube: "${formData.title}"`
                  : `Uploaded to YouTube: "${formData.title}"`,
                'success'
              );
              await loadData();
            } else if (['error', 'failed'].includes(prog.status)) {
              clearInterval(pollInterval);
              showToast(prog.error || 'Upload error occurred', 'error');
              await loadData();
            }
          }
        } catch (err) {
          console.error('Polling error:', err);
        }
      }, 800);

      return { success: true, uploadId };
    } catch (err) {
      setUploadState((prev) => ({
        ...prev,
        [slug]: {
          status: 'failed',
          progress: 0,
          percent: 0,
          error: err.message,
          message: err.message
        }
      }));
      showToast(err.message, 'error');
      return { error: err.message };
    }
  };

  const handleUploadToYouTube = (project, formData, customThumbnail) => {
    if (formData.privacy === 'public' || formData.privacy === 'scheduled') {
      setPendingUpload({ project, formData, customThumbnail });
      setIsConfirmOpen(true);
    } else {
      executeUpload(project, { ...formData, confirmPublic: true }, customThumbnail);
    }
  };

  const autoLatestProject = useMemo(() => {
    if (overview?.latestStudioSlug) {
      const found = projects.find((p) => p.slug === overview.latestStudioSlug);
      if (found) return found;
    }
    return selectLatestStudioProject(projects);
  }, [overview?.latestStudioSlug, projects]);

  const heroProject = useMemo(() => {
    if (selectedStudioSlug) {
      const found = projects.find((p) => p.slug === selectedStudioSlug);
      if (found) return found;
    }
    return autoLatestProject;
  }, [selectedStudioSlug, projects, autoLatestProject]);

  const activeProject =
    projects.find((p) => p.slug === selectedProjectSlug) ||
    (selectedProjectSlug ? null : projects[0]);
  const activeVideo =
    channelVideos.find((v) => v.video_id === selectedVideoId) ||
    (activeProject?.metadata?.youtubeVideoId
      ? channelVideos.find((v) => v.video_id === activeProject.metadata.youtubeVideoId)
      : null);

  const publishModalProject = publishModalProjectSlug
    ? projects.find((p) => p.slug === publishModalProjectSlug) || heroProject
    : null;

  const metadataModalProject = metadataModalProjectSlug
    ? projects.find((p) => p.slug === metadataModalProjectSlug) || heroProject
    : null;

  const scheduledCount =
    overview?.youtubeStats?.scheduledVideos ||
    projects.filter((p) => {
      const m = p.metadata || {};
      return (
        m.privacyStatus === 'scheduled' ||
        m.youtubeStatus === 'scheduled' ||
        (m.scheduledPublishTime && new Date(m.scheduledPublishTime) > new Date())
      );
    }).length;

  return (
    <div
      className={`min-h-screen flex flex-col font-sans antialiased transition-colors duration-200 ${
        dark ? 'bg-[#09090B] text-zinc-100' : 'bg-[#F9F9F8] text-zinc-900'
      }`}
    >
      <TopUtilityBar
        setCurrentTab={setCurrentTab}
        channels={channels}
        activeChannelKey={effectiveChannelKey}
        onSelectChannel={handleSwitchChannel}
        onOpenSettings={handleOpenSettings}
        youtubeAuth={youtubeAuth}
        onSyncChannel={handleSyncChannel}
        isSyncing={isSyncing}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
        lastSyncedAt={syncState?.last_synced_at || overview?.syncState?.last_synced_at}
        theme={theme}
        onToggleTheme={toggleTheme}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
      />

      <div className="flex-1 flex min-h-0 relative">
        <LeftNavRail
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          scheduledCount={scheduledCount}
          seriesCount={seriesList.length}
          dark={dark}
          mobileNavOpen={mobileNavOpen}
          setMobileNavOpen={setMobileNavOpen}
        />

        <main className="flex-1 min-w-0 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-6xl mx-auto">
            {(currentTab === 'studio' || currentTab === 'dashboard') && (
              <StudioHomeView
                projects={projects}
                heroProject={heroProject}
                isManuallySelected={
                  isManuallySelectedHero &&
                  Boolean(autoLatestProject && heroProject?.slug !== autoLatestProject.slug)
                }
                onResetToLatest={handleResetToLatestHero}
                onSelectHeroSlug={(slug) => {
                  setSelectedStudioSlug(slug);
                  setIsManuallySelectedHero(
                    Boolean(autoLatestProject && slug !== autoLatestProject.slug)
                  );
                }}
                youtubeAuth={youtubeAuth}
                uploadState={uploadState}
                onOpenPublishModal={(proj) => setPublishModalProjectSlug(proj.slug)}
                onOpenMetadataModal={(proj) => setMetadataModalProjectSlug(proj.slug)}
                onGenerateMetadata={handleGenerateMetadata}
                onOpenYouTubeSettings={() => handleOpenSettings('channels')}
                onNavigateTab={setCurrentTab}
                onOpenWorkspace={handleSelectProject}
                onOpenSeries={(seriesId) => {
                  setSelectedSeriesId(seriesId);
                  setCurrentTab('series');
                }}
                onRefresh={handleRefresh}
                isRefreshing={isRefreshing}
                dark={dark}
              />
            )}

            {currentTab === 'library' && (
              <LibraryView
                projects={projects}
                channelVideos={channelVideos}
                initialFilters={libraryViewPrefs}
                onFiltersChange={setLibraryViewPrefs}
                onSelectProject={handleSelectProject}
                onSelectVideo={handleSelectVideo}
                onLoadInStudio={handleLoadInStudio}
                onOpenSeries={(seriesId) => {
                  setSelectedSeriesId(seriesId);
                  setCurrentTab('series');
                }}
                dark={dark}
              />
            )}

            {currentTab === 'series' && (
              <SeriesLibraryView
                seriesList={seriesList}
                activeChannelKey={effectiveChannelKey}
                initialSelectedSeriesId={selectedSeriesId}
                onSelectSeriesChange={setSelectedSeriesId}
                onClearInitialSeries={() => setSelectedSeriesId(null)}
                onSelectProject={handleSelectProject}
                onRefreshStudio={loadData}
                showToast={showToast}
                dark={dark}
              />
            )}

            {currentTab === 'schedule' && (
              <ScheduleView
                projects={projects}
                activeChannelKey={effectiveChannelKey}
                onSelectProject={handleSelectProject}
                onRefresh={loadData}
                onReschedule={handleScheduleVideo}
                onCancelSchedule={handleCancelSchedule}
                dark={dark}
              />
            )}

            {currentTab === 'playlists' && (
              <PlaylistsView
                channelVideos={channelVideos}
                activeChannelKey={effectiveChannelKey}
                onOpenYouTubeSettings={() => handleOpenSettings('channels')}
                showToast={showToast}
                dark={dark}
              />
            )}

            {currentTab === 'analytics' && (
              <AnalyticsView
                activeChannelKey={effectiveChannelKey}
                initialRange={analyticsRange}
                onRangeChange={setAnalyticsRange}
                onOpenYouTubeSettings={() => handleOpenSettings('channels')}
                showToast={showToast}
                dark={dark}
              />
            )}

            {currentTab === 'comments' && (
              <CommentsView
                activeChannelKey={effectiveChannelKey}
                onOpenYouTubeSettings={() => handleOpenSettings('channels')}
                showToast={showToast}
                dark={dark}
              />
            )}

            {currentTab === 'workspace' && (
              <WorkspaceView
                project={activeProject}
                selectedVideo={activeVideo}
                projects={projects}
                onSelectProject={handleSelectProject}
                initialTab={workspaceActiveTab}
                onTabChange={setWorkspaceActiveTab}
                youtubeAuth={youtubeAuth}
                onSaveMetadata={handleSaveMetadata}
                onUploadToYouTube={handleUploadToYouTube}
                uploadState={uploadState}
                onOpenYouTubeSettings={() => handleOpenSettings('channels')}
                onOpenElevenLabsSettings={() => handleOpenSettings('elevenlabs')}
                onRefreshProject={loadData}
                onGenerateMetadata={handleGenerateMetadata}
                onApproveMetadata={handleApproveMetadata}
                onRestoreMetadata={handleRestoreMetadata}
                onScheduleVideo={handleScheduleVideo}
                onCancelSchedule={handleCancelSchedule}
                onOpenSeries={(seriesId) => {
                  setSelectedSeriesId(seriesId);
                  setCurrentTab('series');
                }}
                showToast={showToast}
                dark={dark}
              />
            )}
          </div>
        </main>
      </div>

      {/* Publishing Flow Modal */}
      <PublishingModal
        isOpen={Boolean(publishModalProjectSlug)}
        onClose={() => setPublishModalProjectSlug(null)}
        project={publishModalProject}
        youtubeAuth={youtubeAuth}
        uploadProgress={publishModalProject ? uploadState[publishModalProject.slug] : null}
        onSaveMetadata={handleSaveMetadata}
        onStartUpload={executeUpload}
        dark={dark}
      />

      {/* Metadata Editor Modal */}
      <MetadataEditorModal
        isOpen={Boolean(metadataModalProjectSlug)}
        onClose={() => setMetadataModalProjectSlug(null)}
        project={metadataModalProject}
        onSaveMetadata={handleSaveMetadata}
        onGenerateMetadata={handleGenerateMetadata}
        onRestoreMetadata={handleRestoreMetadata}
        onRefreshStudio={loadData}
        showToast={showToast}
        dark={dark}
      />

      {/* Settings Modal */}
      <YouTubeSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        initialTab={settingsTab}
        channels={channels}
        activeChannelKey={effectiveChannelKey}
        voicePresets={voicePresets}
        oauthApps={oauthApps}
        onSelectChannel={handleSwitchChannel}
        onRefreshStudio={loadData}
        showToast={showToast}
        onRefreshAuth={async () => {
          const url =
            effectiveChannelKey !== 'all'
              ? `/api/youtube/status?channelKey=${encodeURIComponent(effectiveChannelKey)}`
              : '/api/youtube/status';
          const res = await fetch(url).then((r) => r.json());
          if (res.success) setYoutubeAuth(res);
          return res;
        }}
        onSyncChannel={handleSyncChannel}
        isSyncing={isSyncing}
        dark={dark}
      />

      {/* Guarded Public/Scheduled Confirmation Modal */}
      {pendingUpload && (
        <PublishConfirmationModal
          isOpen={isConfirmOpen}
          onClose={() => {
            setIsConfirmOpen(false);
            setPendingUpload(null);
          }}
          onConfirm={() => {
            if (pendingUpload) {
              executeUpload(
                pendingUpload.project,
                { ...pendingUpload.formData, confirmPublic: true },
                pendingUpload.customThumbnail
              );
              setPendingUpload(null);
            }
          }}
          project={pendingUpload.project}
          formData={pendingUpload.formData}
          dark={dark}
        />
      )}

      {/* Global Toast Banner */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-2xl border text-xs font-medium ${
              dark
                ? 'bg-[#18181C] border-white/15 text-zinc-100'
                : 'bg-zinc-900 border-zinc-800 text-white'
            }`}
          >
            {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
            {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />}
            {toast.type === 'info' && <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />}
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Close notification"
              className="p-1 rounded hover:bg-white/10 opacity-70 hover:opacity-100 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
