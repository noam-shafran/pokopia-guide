import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SpoilerMode } from '../types/content';

interface AppState {
  playerLevel: number;
  spoilerMode: SpoilerMode;
  hasCompletedOnboarding: boolean;
  pinnedIds: string[];
  recentlyViewedIds: string[];
  completedChecklistIds: string[];
  searchHistory: string[];

  setPlayerLevel: (level: number) => void;
  setSpoilerMode: (mode: SpoilerMode) => void;
  completeOnboarding: () => void;
  togglePin: (id: string) => void;
  addRecentlyViewed: (id: string) => void;
  toggleChecklistItem: (id: string) => void;
  addSearchQuery: (query: string) => void;
  clearSearchHistory: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      playerLevel: 1,
      spoilerMode: 'safe',
      hasCompletedOnboarding: false,
      pinnedIds: [],
      recentlyViewedIds: [],
      completedChecklistIds: [],
      searchHistory: [],

      setPlayerLevel: (level) => set({ playerLevel: Math.max(1, Math.min(50, level)) }),

      setSpoilerMode: (mode) => set({ spoilerMode: mode }),

      completeOnboarding: () => set({ hasCompletedOnboarding: true }),

      togglePin: (id) => {
        const { pinnedIds } = get();
        if (pinnedIds.includes(id)) {
          set({ pinnedIds: pinnedIds.filter((p) => p !== id) });
        } else {
          set({ pinnedIds: [...pinnedIds, id] });
        }
      },

      addRecentlyViewed: (id) => {
        const { recentlyViewedIds } = get();
        const filtered = recentlyViewedIds.filter((r) => r !== id);
        set({ recentlyViewedIds: [id, ...filtered].slice(0, 20) });
      },

      toggleChecklistItem: (id) => {
        const { completedChecklistIds } = get();
        if (completedChecklistIds.includes(id)) {
          set({ completedChecklistIds: completedChecklistIds.filter((c) => c !== id) });
        } else {
          set({ completedChecklistIds: [...completedChecklistIds, id] });
        }
      },

      addSearchQuery: (query) => {
        const { searchHistory } = get();
        const trimmed = query.trim();
        if (!trimmed) return;
        const filtered = searchHistory.filter((q) => q !== trimmed);
        set({ searchHistory: [trimmed, ...filtered].slice(0, 10) });
      },

      clearSearchHistory: () => set({ searchHistory: [] }),
    }),
    {
      name: 'pokopia-guide-store',
    }
  )
);
