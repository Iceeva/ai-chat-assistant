import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PanelLeftClose, PanelLeftOpen, Plus, ChevronDown,
  Settings, Shield, Moon, Sun, Sparkles
} from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import { useChatStore } from '@/store/useChatStore';
import { useAdminStore } from '@/store/useAdminStore';
import { getModelName } from '@/config/models';
import ModelSelector from '@/components/ui/ModelSelector';

export default function Header() {
  const navigate = useNavigate();
  const { sidebarOpen, toggleSidebar, toggleMobileSidebar, theme, toggleTheme } = useUIStore();
  const { getActiveConversation, createConversation } = useChatStore();
  const { appName, getAllModels } = useAdminStore();
  const [showModelSelector, setShowModelSelector] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const conv = getActiveConversation();
  const modelName = conv ? getModelName(conv.model) : getModelName(useAdminStore.getState().defaultModel);

  const handleNewChat = () => {
    createConversation();
    navigate('/');
  };

  return (
    <header className={`sticky top-0 z-30 flex items-center justify-between h-12 px-3 border-b
      ${theme === 'dark' ? 'bg-gpt-dark border-transparent' : 'bg-white border-gpt-light-border'}`}>

      {/* Left: Sidebar toggle + New Chat (mobile) */}
      <div className="flex items-center gap-1">
        {/* Desktop toggle */}
        <button
          onClick={toggleSidebar}
          className="hidden md:flex items-center justify-center w-9 h-9 rounded-lg hover:bg-gpt-hover transition-colors"
          title="Toggle sidebar"
        >
          {sidebarOpen
            ? <PanelLeftClose size={18} className="text-gpt-text-secondary" />
            : <PanelLeftOpen size={18} className="text-gpt-text-secondary" />
          }
        </button>

        {/* Mobile toggle */}
        <button
          onClick={toggleMobileSidebar}
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg hover:bg-gpt-hover transition-colors"
        >
          <PanelLeftOpen size={18} className="text-gpt-text-secondary" />
        </button>

        {/* New chat button */}
        <button
          onClick={handleNewChat}
          className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-gpt-hover transition-colors"
          title="Nouveau chat"
        >
          <Plus size={18} className="text-gpt-text-secondary" />
        </button>
      </div>

      {/* Center: Model selector */}
      <div className="relative">
        <button
          onClick={() => setShowModelSelector(!showModelSelector)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-gpt-hover transition-colors text-sm font-medium"
        >
          <Sparkles size={14} className="text-gpt-text-secondary" />
          <span className={theme === 'dark' ? 'text-gpt-text' : 'text-gray-700'}>{modelName}</span>
          <ChevronDown size={14} className="text-gpt-text-secondary" />
        </button>

        <AnimatePresence>
          {showModelSelector && (
            <ModelSelector
              currentModel={conv?.model || useAdminStore.getState().defaultModel}
              onSelect={(model) => {
                if (conv) {
                  useChatStore.getState().setConversationModel(conv.id, model);
                } else {
                  useAdminStore.getState().setDefaultModel(model);
                }
                setShowModelSelector(false);
              }}
              onClose={() => setShowModelSelector(false)}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Right: Menu */}
      <div className="relative flex items-center gap-1">
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-gpt-hover transition-colors"
          title="Toggle thème"
        >
          {theme === 'dark' ? <Sun size={16} className="text-gpt-text-secondary" /> : <Moon size={16} className="text-gray-500" />}
        </button>

        <button
          onClick={() => navigate('/admin')}
          className="flex items-center justify-center w-9 h-9 rounded-lg hover:bg-gpt-hover transition-colors"
          title="Admin"
        >
          <Settings size={16} className="text-gpt-text-secondary" />
        </button>
      </div>
    </header>
  );
}
