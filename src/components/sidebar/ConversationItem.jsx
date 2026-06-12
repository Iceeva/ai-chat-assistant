import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, MoreHorizontal, Pencil, Trash2, Pin, PinOff, Check, X } from 'lucide-react';
import { useChatStore } from '@/store/useChatStore';
import { useUIStore } from '@/store/useUIStore';

export default function ConversationItem({ conversation, isActive, onClick }) {
  const { renameConversation, deleteConversation, togglePinConversation } = useChatStore();
  const { theme } = useUIStore();
  const [showMenu, setShowMenu] = useState(false);
  const [isRenaming, setIsRenaming] = useState(false);
  const [newTitle, setNewTitle] = useState(conversation.title);
  const inputRef = useRef(null);
  const menuRef = useRef(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    if (isRenaming && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isRenaming]);

  // Close menu on outside click
  useEffect(() => {
    if (!showMenu) return;
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showMenu]);

  const handleRename = () => {
    if (newTitle.trim()) {
      renameConversation(conversation.id, newTitle.trim());
    }
    setIsRenaming(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="relative group"
    >
      <button
        onClick={isRenaming ? undefined : onClick}
        className={`flex items-center gap-3 w-full rounded-lg px-3 py-2.5 text-sm transition-colors text-left
          ${isActive
            ? isDark ? 'bg-gpt-hover text-white' : 'bg-gpt-light-hover text-gray-900'
            : isDark ? 'text-gpt-text-secondary hover:bg-gpt-hover/50 hover:text-gpt-text' : 'text-gray-600 hover:bg-gpt-light-hover hover:text-gray-900'
          }`}
      >
        {conversation.pinned && <Pin size={12} className="text-gpt-green flex-shrink-0" />}
        {!conversation.pinned && <MessageSquare size={14} className="flex-shrink-0 opacity-50" />}

        {isRenaming ? (
          <div className="flex items-center gap-1 flex-1 min-w-0">
            <input
              ref={inputRef}
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleRename();
                if (e.key === 'Escape') { setIsRenaming(false); setNewTitle(conversation.title); }
              }}
              className="flex-1 bg-transparent outline-none text-sm min-w-0"
              onClick={(e) => e.stopPropagation()}
            />
            <button onClick={(e) => { e.stopPropagation(); handleRename(); }} className="p-0.5"><Check size={14} className="text-gpt-green" /></button>
            <button onClick={(e) => { e.stopPropagation(); setIsRenaming(false); setNewTitle(conversation.title); }} className="p-0.5"><X size={14} /></button>
          </div>
        ) : (
          <span className="flex-1 truncate">{conversation.title}</span>
        )}

        {/* Hover actions */}
        {!isRenaming && (
          <div className={`flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? 'opacity-100' : ''}`}>
            <button
              onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
              className={`p-1 rounded ${isDark ? 'hover:bg-gpt-border/50' : 'hover:bg-gray-200'}`}
            >
              <MoreHorizontal size={14} />
            </button>
          </div>
        )}
      </button>

      {/* Context Menu */}
      {showMenu && (
        <div
          ref={menuRef}
          className={`absolute right-0 top-full mt-1 z-50 w-44 rounded-xl border shadow-xl py-1
            ${isDark ? 'bg-gpt-input border-gpt-border' : 'bg-white border-gray-200'}`}
        >
          <button
            onClick={() => { setShowMenu(false); setIsRenaming(true); }}
            className={`flex items-center gap-2 w-full px-3 py-2 text-sm ${isDark ? 'hover:bg-gpt-hover' : 'hover:bg-gray-50'}`}
          >
            <Pencil size={14} /> Renommer
          </button>
          <button
            onClick={() => { setShowMenu(false); togglePinConversation(conversation.id); }}
            className={`flex items-center gap-2 w-full px-3 py-2 text-sm ${isDark ? 'hover:bg-gpt-hover' : 'hover:bg-gray-50'}`}
          >
            {conversation.pinned ? <><PinOff size={14} /> Désépingler</> : <><Pin size={14} /> Épingler</>}
          </button>
          <div className={`border-t my-1 ${isDark ? 'border-gpt-border/50' : 'border-gray-100'}`} />
          <button
            onClick={() => { setShowMenu(false); deleteConversation(conversation.id); }}
            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10"
          >
            <Trash2 size={14} /> Supprimer
          </button>
        </div>
      )}
    </motion.div>
  );
}
