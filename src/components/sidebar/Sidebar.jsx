import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, Search, MessageSquare, Settings, X,
  Download, Upload, Trash2
} from 'lucide-react';
import { useChatStore } from '@/store/useChatStore';
import { useUIStore } from '@/store/useUIStore';
import ConversationItem from './ConversationItem';
import { groupConversationsByDate } from '@/utils/helpers';

export default function Sidebar() {
  const navigate = useNavigate();
  const { theme, searchOpen, searchQuery, toggleSearch, setSearchQuery, closeMobileSidebar } = useUIStore();
  const {
    conversations, activeConversationId, createConversation,
    clearAllConversations, exportConversations, importConversations,
  } = useChatStore();

  const [showSettings, setShowSettings] = useState(false);

  const handleNewChat = () => {
    createConversation();
    closeMobileSidebar();
    navigate('/');
  };

  const filteredConversations = useMemo(() => {
    if (!searchQuery) return conversations;
    const q = searchQuery.toLowerCase();
    return conversations.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.messages.some(m => m.content.toLowerCase().includes(q))
    );
  }, [conversations, searchQuery]);

  const groupedConversations = useMemo(
    () => groupConversationsByDate(filteredConversations),
    [filteredConversations]
  );

  const handleExport = () => {
    const data = exportConversations();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-chat-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        importConversations(ev.target.result);
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const isDark = theme === 'dark';

  return (
    <div className={`flex flex-col h-full w-[260px] ${isDark ? 'bg-gpt-sidebar' : 'bg-gpt-light-sidebar'}`}>
      {/* Top: New Chat + Search */}
      <div className="flex-shrink-0 p-2">
        *
        <button
          onClick={handleNewChat}
          className={`flex items-center gap-3 w-full rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
            ${isDark ? 'hover:bg-gpt-hover text-gpt-text' : 'hover:bg-gpt-light-hover text-gray-700'}`}
        >
          <Plus size={16} />
          <span>Nouveau chat</span>
        </button>

        {/* Search */}
        <button
          onClick={toggleSearch}
          className={`flex items-center gap-3 w-full rounded-lg px-3 py-2 text-sm transition-colors mt-1
            ${isDark ? 'hover:bg-gpt-hover text-gpt-text-secondary' : 'hover:bg-gpt-light-hover text-gray-500'}`}
        >
          <Search size={16} />
          <span>Rechercher</span>
          <span className="ml-auto text-xs opacity-50">⌘K</span>
        </button>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="relative mt-1">
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher..."
                  className={`w-full rounded-lg px-3 py-2 text-sm outline-none
                    ${isDark ? 'bg-gpt-input text-gpt-text placeholder-gpt-text-secondary/50' : 'bg-gpt-light-input text-gray-700'}`}
                />
                <button
                  onClick={() => { setSearchQuery(''); toggleSearch(); }}
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                >
                  <X size={14} className="text-gpt-text-secondary" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto px-2 no-scrollbar">
        {groupedConversations.length === 0 ? (
          <div className="text-center py-8">
            <MessageSquare size={24} className="mx-auto mb-2 text-gpt-text-secondary/30" />
            <p className="text-xs text-gpt-text-secondary/50">
              {searchQuery ? 'Aucun résultat' : 'Aucune conversation'}
            </p>
          </div>
        ) : (
          groupedConversations.map(([label, convs]) => (
            <div key={label} className="mb-2">
              <h3 className={`px-3 py-2 text-xs font-semibold ${isDark ? 'text-gpt-text-secondary/50' : 'text-gray-400'}`}>
                {label}
              </h3>
              {convs.map(conv => (
                <ConversationItem
                  key={conv.id}
                  conversation={conv}
                  isActive={conv.id === activeConversationId}
                  onClick={() => {
                    useChatStore.getState().setActiveConversation(conv.id);
                    closeMobileSidebar();
                    navigate(`/chat/${conv.id}`);
                  }}
                />
              ))}
            </div>
          ))
        )}
      </div>

      {/* Bottom: User Area */}
      <div className={`flex-shrink-0 border-t p-2 ${isDark ? 'border-gpt-border/30' : 'border-gpt-light-border'}`}>
        <button
          onClick={() => setShowSettings(!showSettings)}
          className={`flex items-center gap-3 w-full rounded-lg px-3 py-2.5 text-sm transition-colors
            ${isDark ? 'hover:bg-gpt-hover text-gpt-text-secondary' : 'hover:bg-gpt-light-hover text-gray-500'}`}
        >
          <div className="w-7 h-7 rounded-full bg-gpt-green flex items-center justify-center text-white text-xs font-bold">
            U
          </div>
          <span className="flex-1 text-left">Utilisateur</span>
          <Settings size={14} />
        </button>

        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="space-y-1 mt-1">
                <button onClick={handleExport} className={`sidebar-item w-full ${isDark ? '' : 'text-gray-600 hover:bg-gpt-light-hover'}`}>
                  <Download size={14} /> Exporter les chats
                </button>
                <button onClick={handleImport} className={`sidebar-item w-full ${isDark ? '' : 'text-gray-600 hover:bg-gpt-light-hover'}`}>
                  <Upload size={14} /> Importer des chats
                </button>
                <button
                  onClick={() => { if (confirm('Supprimer toutes les conversations ?')) clearAllConversations(); }}
                  className="sidebar-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
                >
                  <Trash2 size={14} /> Tout supprimer
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
