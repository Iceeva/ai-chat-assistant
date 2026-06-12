// ═══════════════════════════════════════════════════
// Application Constants
// ═══════════════════════════════════════════════════

export const APP_NAME = import.meta.env.VITE_APP_NAME || 'AI Assistant';

export const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export const DEFAULT_SYSTEM_PROMPT = `Tu es un assistant IA intelligent, serviable et professionnel. Tu réponds de manière claire, précise et bien structurée. Tu utilises du markdown pour formater tes réponses quand c'est approprié.`;

export const DEFAULT_PARAMS = {
  temperature: 0.7,
  top_p: 1,
  max_tokens: 4096,
  stream: true,
};

export const STORAGE_KEYS = {
  CONVERSATIONS: 'ai-chat-conversations',
  SETTINGS: 'ai-chat-settings',
  UI: 'ai-chat-ui',
  ADMIN: 'ai-chat-admin',
  STATS: 'ai-chat-stats',
};

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const SUPPORTED_FILE_TYPES = [
  'text/plain', 'text/markdown', 'text/csv',
  'application/json', 'text/html', 'text/css',
  'text/javascript', 'application/pdf',
];

export const KEYBOARD_SHORTCUTS = {
  NEW_CHAT: { key: 'n', ctrl: true, shift: true, desc: 'Nouveau chat' },
  TOGGLE_SIDEBAR: { key: 'b', ctrl: true, shift: true, desc: 'Toggle sidebar' },
  SEARCH: { key: 'k', ctrl: true, desc: 'Rechercher' },
  TOGGLE_THEME: { key: 'd', ctrl: true, shift: true, desc: 'Toggle thème' },
  FOCUS_INPUT: { key: '/', desc: 'Focus input' },
};
