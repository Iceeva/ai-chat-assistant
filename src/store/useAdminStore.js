import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS, DEFAULT_PARAMS, DEFAULT_SYSTEM_PROMPT } from '@/config/constants';
import { AVAILABLE_MODELS, DEFAULT_MODEL } from '@/config/models';

export const useAdminStore = create(
  persist(
    (set, get) => ({
      // ── AI Settings ─────────────────────────────
      defaultModel: DEFAULT_MODEL,
      temperature: DEFAULT_PARAMS.temperature,
      topP: DEFAULT_PARAMS.top_p,
      maxTokens: DEFAULT_PARAMS.max_tokens,
      streamingEnabled: true,
      systemPrompt: DEFAULT_SYSTEM_PROMPT,
      customModels: [],

      // ── App Settings ────────────────────────────
      appName: 'AI Assistant',
      maintenanceMode: false,

      // ── Stats ───────────────────────────────────
      stats: {
        totalRequests: 0,
        totalTokensUsed: 0,
        totalErrors: 0,
        avgResponseTime: 0,
        responseTimes: [],
        errors: [],
        requestsPerDay: {},
      },

      // ── Model Management ────────────────────────
      getAllModels: () => {
        return [...AVAILABLE_MODELS, ...get().customModels];
      },

      addCustomModel: (model) => {
        set(state => ({
          customModels: [...state.customModels, { ...model, isCustom: true }],
        }));
      },

      removeCustomModel: (id) => {
        set(state => ({
          customModels: state.customModels.filter(m => m.id !== id),
        }));
      },

      // ── Settings ────────────────────────────────
      setDefaultModel: (model) => set({ defaultModel: model }),
      setTemperature: (temp) => set({ temperature: temp }),
      setTopP: (topP) => set({ topP }),
      setMaxTokens: (tokens) => set({ maxTokens: tokens }),
      setStreamingEnabled: (enabled) => set({ streamingEnabled: enabled }),
      setSystemPrompt: (prompt) => set({ systemPrompt: prompt }),
      setAppName: (name) => set({ appName: name }),
      setMaintenanceMode: (enabled) => set({ maintenanceMode: enabled }),

      // ── Stats Tracking ──────────────────────────
      trackRequest: (responseTime, tokensUsed) => {
        const today = new Date().toISOString().split('T')[0];
        set(state => {
          const times = [...state.stats.responseTimes.slice(-99), responseTime];
          const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
          const rpd = { ...state.stats.requestsPerDay };
          rpd[today] = (rpd[today] || 0) + 1;
          return {
            stats: {
              ...state.stats,
              totalRequests: state.stats.totalRequests + 1,
              totalTokensUsed: state.stats.totalTokensUsed + (tokensUsed || 0),
              avgResponseTime: avg,
              responseTimes: times,
              requestsPerDay: rpd,
            },
          };
        });
      },

      trackError: (error) => {
        set(state => ({
          stats: {
            ...state.stats,
            totalErrors: state.stats.totalErrors + 1,
            errors: [...state.stats.errors.slice(-49), {
              message: error.message || error,
              timestamp: Date.now(),
            }],
          },
        }));
      },

      resetStats: () => {
        set(state => ({
          stats: {
            totalRequests: 0,
            totalTokensUsed: 0,
            totalErrors: 0,
            avgResponseTime: 0,
            responseTimes: [],
            errors: [],
            requestsPerDay: {},
          },
        }));
      },
    }),
    {
      name: STORAGE_KEYS.ADMIN,
    }
  )
);
