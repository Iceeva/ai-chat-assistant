import { useEffect } from 'react';
import { useChatStore } from '@/store/useChatStore';
import { useUIStore } from '@/store/useUIStore';

export default function useKeyboardShortcuts() {
  useEffect(() => {
    const handleKeyDown = (e) => {
      const ctrl = e.ctrlKey || e.metaKey;
      const shift = e.shiftKey;

      // Ctrl+Shift+N → New chat
      if (ctrl && shift && e.key === 'N') {
        e.preventDefault();
        useChatStore.getState().createConversation();
      }

      // Ctrl+Shift+B → Toggle sidebar
      if (ctrl && shift && e.key === 'B') {
        e.preventDefault();
        useUIStore.getState().toggleSidebar();
      }

      // Ctrl+K → Search
      if (ctrl && e.key === 'k') {
        e.preventDefault();
        useUIStore.getState().toggleSearch();
      }

      // Ctrl+Shift+D → Toggle theme
      if (ctrl && shift && e.key === 'D') {
        e.preventDefault();
        useUIStore.getState().toggleTheme();
      }

      // Escape → Close search/modals
      if (e.key === 'Escape') {
        const ui = useUIStore.getState();
        if (ui.searchOpen) ui.toggleSearch();
        if (ui.settingsOpen) ui.setSettingsOpen(false);
        if (ui.modelSelectorOpen) ui.setModelSelectorOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
}
