import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '@/config/constants';

export const useUIStore = create(
  persist(
    (set, get) => ({
      // ── State ───────────────────────────────────
      theme: 'dark',
      sidebarOpen: true,
      sidebarMobileOpen: false,
      searchOpen: false,
      searchQuery: '',
      settingsOpen: false,
      modelSelectorOpen: false,

      // ── Actions ─────────────────────────────────
      toggleTheme: () => set(state => ({
        theme: state.theme === 'dark' ? 'light' : 'dark',
      })),

      setTheme: (theme) => set({ theme }),

      toggleSidebar: () => set(state => ({
        sidebarOpen: !state.sidebarOpen,
      })),

      setSidebarOpen: (open) => set({ sidebarOpen: open }),

      toggleMobileSidebar: () => set(state => ({
        sidebarMobileOpen: !state.sidebarMobileOpen,
      })),

      closeMobileSidebar: () => set({ sidebarMobileOpen: false }),

      toggleSearch: () => set(state => ({
        searchOpen: !state.searchOpen,
        searchQuery: state.searchOpen ? '' : state.searchQuery,
      })),

      setSearchQuery: (query) => set({ searchQuery: query }),

      setSettingsOpen: (open) => set({ settingsOpen: open }),
      setModelSelectorOpen: (open) => set({ modelSelectorOpen: open }),
    }),
    {
      name: STORAGE_KEYS.UI,
      partialize: (state) => ({
        theme: state.theme,
        sidebarOpen: state.sidebarOpen,
      }),
    }
  )
);
