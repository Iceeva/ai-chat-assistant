import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { STORAGE_KEYS, DEFAULT_SYSTEM_PROMPT } from '@/config/constants';
import { DEFAULT_MODEL } from '@/config/models';

export const useChatStore = create(
  persist(
    (set, get) => ({
      // ── State ───────────────────────────────────
      conversations: [],
      activeConversationId: null,
      isStreaming: false,
      abortController: null,

      // ── Getters ─────────────────────────────────
      getActiveConversation: () => {
        const { conversations, activeConversationId } = get();
        return conversations.find(c => c.id === activeConversationId) || null;
      },

      getMessages: () => {
        const conv = get().getActiveConversation();
        return conv?.messages || [];
      },

      // ── Actions ─────────────────────────────────
      createConversation: () => {
        const id = uuidv4();
        const conv = {
          id,
          title: 'Nouveau chat',
          messages: [],
          model: DEFAULT_MODEL,
          systemPrompt: DEFAULT_SYSTEM_PROMPT,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          pinned: false,
        };
        set(state => ({
          conversations: [conv, ...state.conversations],
          activeConversationId: id,
        }));
        return id;
      },

      setActiveConversation: (id) => {
        set({ activeConversationId: id });
      },

      deleteConversation: (id) => {
        set(state => {
          const filtered = state.conversations.filter(c => c.id !== id);
          const newActive = state.activeConversationId === id
            ? (filtered[0]?.id || null)
            : state.activeConversationId;
          return { conversations: filtered, activeConversationId: newActive };
        });
      },

      renameConversation: (id, title) => {
        set(state => ({
          conversations: state.conversations.map(c =>
            c.id === id ? { ...c, title, updatedAt: Date.now() } : c
          ),
        }));
      },

      togglePinConversation: (id) => {
        set(state => ({
          conversations: state.conversations.map(c =>
            c.id === id ? { ...c, pinned: !c.pinned, updatedAt: Date.now() } : c
          ),
        }));
      },

      addMessage: (conversationId, message) => {
        const msg = { id: uuidv4(), ...message, createdAt: Date.now() };
        set(state => ({
          conversations: state.conversations.map(c =>
            c.id === conversationId
              ? { ...c, messages: [...c.messages, msg], updatedAt: Date.now() }
              : c
          ),
        }));
        return msg.id;
      },

      updateMessage: (conversationId, messageId, content) => {
        set(state => ({
          conversations: state.conversations.map(c =>
            c.id === conversationId
              ? {
                  ...c,
                  messages: c.messages.map(m =>
                    m.id === messageId ? { ...m, content } : m
                  ),
                }
              : c
          ),
        }));
      },

      deleteMessage: (conversationId, messageId) => {
        set(state => ({
          conversations: state.conversations.map(c =>
            c.id === conversationId
              ? { ...c, messages: c.messages.filter(m => m.id !== messageId) }
              : c
          ),
        }));
      },

      autoTitle: (conversationId, firstMessage) => {
        const title = firstMessage.length > 40
          ? firstMessage.substring(0, 40) + '...'
          : firstMessage;
        set(state => ({
          conversations: state.conversations.map(c =>
            c.id === conversationId && c.title === 'Nouveau chat'
              ? { ...c, title }
              : c
          ),
        }));
      },

      setConversationModel: (conversationId, model) => {
        set(state => ({
          conversations: state.conversations.map(c =>
            c.id === conversationId ? { ...c, model } : c
          ),
        }));
      },

      setStreaming: (isStreaming) => set({ isStreaming }),
      setAbortController: (controller) => set({ abortController: controller }),

      stopStreaming: () => {
        const { abortController } = get();
        if (abortController) abortController.abort();
        set({ isStreaming: false, abortController: null });
      },

      clearAllConversations: () => {
        set({ conversations: [], activeConversationId: null });
      },

      exportConversations: () => {
        return JSON.stringify(get().conversations, null, 2);
      },

      importConversations: (json) => {
        try {
          const imported = JSON.parse(json);
          if (!Array.isArray(imported)) throw new Error('Invalid format');
          set(state => ({
            conversations: [...imported, ...state.conversations],
          }));
          return true;
        } catch {
          return false;
        }
      },
    }),
    {
      name: STORAGE_KEYS.CONVERSATIONS,
      partialize: (state) => ({
        conversations: state.conversations,
        activeConversationId: state.activeConversationId,
      }),
    }
  )
);
