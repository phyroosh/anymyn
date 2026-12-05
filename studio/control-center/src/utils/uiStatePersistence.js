const STORAGE_KEY = 'anymyn.studio.uiState.v1';

const DEFAULT_UI_STATE = {
  activeChannelKey: 'anymyn-finance',
  currentTab: 'studio',
  selectedProjectByChannel: {},
  selectedStudioByChannel: {},
  selectedSeriesId: null,
  selectedVideoId: null,
  workspaceActiveTab: 'youtube',
  libraryViewPrefs: {
    searchQuery: '',
    sourceFilter: 'all',
    statusFilter: 'all',
    viewMode: 'grid'
  },
  analyticsRange: '28d'
};

export function loadPersistedUiState() {
  try {
    if (typeof localStorage === 'undefined') return { ...DEFAULT_UI_STATE };
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_UI_STATE };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_UI_STATE };
    return {
      ...DEFAULT_UI_STATE,
      ...parsed,
      libraryViewPrefs: {
        ...DEFAULT_UI_STATE.libraryViewPrefs,
        ...(parsed.libraryViewPrefs || {})
      },
      selectedProjectByChannel: parsed.selectedProjectByChannel || {},
      selectedStudioByChannel: parsed.selectedStudioByChannel || {}
    };
  } catch {
    return { ...DEFAULT_UI_STATE };
  }
}

let syncTimer = null;

export function savePersistedUiState(nextState) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    }
  } catch {
    // Ignore storage quota errors
  }

  // Debounced sync to SQLite backend so state also survives across origins/restarts
  if (typeof fetch !== 'undefined') {
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      fetch('/api/ui-state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextState)
      }).catch(() => {});
    }, 400);
  }
}
