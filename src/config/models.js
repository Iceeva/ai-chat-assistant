// ═══════════════════════════════════════════════════
// Models Configuration — Multi-Provider
// ═══════════════════════════════════════════════════
//
// Chaque modèle possède un champ `apiProvider` qui
// indique quel client HTTP utiliser dans multiProvider.js.
//
// apiProvider values:
//   'openrouter' → OpenRouter (clé VITE_OPENROUTER_API_KEY)
//   'openai'     → OpenAI    (clé VITE_OPENAI_API_KEY)
//   'anthropic'  → Anthropic (clé VITE_ANTHROPIC_API_KEY)
//   'groq'       → Groq      (clé VITE_GROQ_API_KEY)
//   'deepseek'   → DeepSeek  (clé VITE_DEEPSEEK_API_KEY)
//   'mistral'    → Mistral   (clé VITE_MISTRAL_API_KEY)
//   'google'     → Google    (clé VITE_GOOGLE_API_KEY)
//   'together'   → Together  (clé VITE_TOGETHER_API_KEY)
//   'cohere'     → Cohere    (clé VITE_COHERE_API_KEY)
// ═══════════════════════════════════════════════════

export const DEFAULT_MODEL =
  import.meta.env.VITE_DEFAULT_MODEL ||
  'cognitivecomputations/dolphin-mistral-24b-venice-edition:free';

export const AVAILABLE_MODELS = [

  // ─────────────────────────────────────────────────
  // OPENROUTER — modèles gratuits & non-censurés
  // ─────────────────────────────────────────────────
  {
    id: 'cognitivecomputations/dolphin-mistral-24b-venice-edition:free',
    name: 'Venice Uncensored 24B',
    provider: 'OpenRouter',
    apiProvider: 'openrouter',
    description: 'Non censuré — Très bon (gratuit)',
    contextLength: 32768,
    isFree: true,
    isDefault: true,
  },
  {
    id: 'meta-llama/llama-3.1-8b-instruct:free',
    name: 'Llama 3.1 8B',
    provider: 'OpenRouter · Meta',
    apiProvider: 'openrouter',
    description: 'Rapide, efficace, gratuit',
    contextLength: 131072,
    isFree: true,
  },
  {
    id: 'mistralai/mistral-7b-instruct:free',
    name: 'Mistral 7B',
    provider: 'OpenRouter · Mistral AI',
    apiProvider: 'openrouter',
    description: 'Efficace pour les tâches générales (gratuit)',
    contextLength: 32768,
    isFree: true,
  },
  {
    id: 'openrouter/free',
    name: 'OpenRouter Free Router',
    provider: 'OpenRouter',
    description: 'Choisit automatiquement le meilleur modèle gratuit disponible',
    contextLength: 128000,
    isFree: true,
    isDefault: true,
  },
  {
    id: 'google/gemma-2-9b-it:free',
    name: 'Gemma 2 9B',
    provider: 'OpenRouter · Google',
    apiProvider: 'openrouter',
    description: 'Léger et performant (gratuit)',
    contextLength: 8192,
    isFree: true,
  },
  {
    id: 'qwen/qwen-2-7b-instruct:free',
    name: 'Qwen 2 7B',
    provider: 'OpenRouter · Alibaba',
    apiProvider: 'openrouter',
    description: 'Multilingue performant (gratuit)',
    contextLength: 32768,
    isFree: true,
  },
  {
    id: 'nvidia/llama-3.1-nemotron-70b-instruct:free',
    name: 'Nemotron 70B',
    provider: 'OpenRouter · NVIDIA',
    apiProvider: 'openrouter',
    description: 'Très puissant (gratuit)',
    contextLength: 131072,
    isFree: true,
  },

  // ─────────────────────────────────────────────────
  // OPENAI
  // ─────────────────────────────────────────────────
  {
    id: 'gpt-4o-mini',
    name: 'GPT-4o mini',
    provider: 'OpenAI',
    apiProvider: 'openai',
    description: 'Rapide et intelligent — excellent rapport qualité/prix',
    contextLength: 128000,
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    apiProvider: 'openai',
    description: 'Meilleur modèle multimodal OpenAI',
    contextLength: 128000,
  },
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    apiProvider: 'openai',
    description: 'Puissant, fenêtre de contexte 128k',
    contextLength: 128000,
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    provider: 'OpenAI',
    apiProvider: 'openai',
    description: 'Rapide et économique',
    contextLength: 16385,
  },
  {
    id: 'o1-mini',
    name: 'o1 mini',
    provider: 'OpenAI',
    apiProvider: 'openai',
    description: 'Raisonnement avancé, compact',
    contextLength: 128000,
    noStreaming: true, // o1 ne supporte pas le streaming
  },

  // ─────────────────────────────────────────────────
  // ANTHROPIC (Claude)
  // ─────────────────────────────────────────────────
  {
    id: 'claude-3-5-sonnet-20241022',
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    apiProvider: 'anthropic',
    description: 'Intelligence et vitesse équilibrées — recommandé',
    contextLength: 200000,
  },
  {
    id: 'claude-3-5-haiku-20241022',
    name: 'Claude 3.5 Haiku',
    provider: 'Anthropic',
    apiProvider: 'anthropic',
    description: 'Ultra-rapide, très économique',
    contextLength: 200000,
  },
  {
    id: 'claude-3-opus-20240229',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    apiProvider: 'anthropic',
    description: 'Plus puissant de la gamme Claude 3',
    contextLength: 200000,
  },
  {
    id: 'claude-3-haiku-20240307',
    name: 'Claude 3 Haiku',
    provider: 'Anthropic',
    apiProvider: 'anthropic',
    description: 'Compact et rapide',
    contextLength: 200000,
  },

  // ─────────────────────────────────────────────────
  // GROQ — ultra-rapide (inférence hardware)
  // ─────────────────────────────────────────────────
  {
    id: 'llama-3.3-70b-versatile',
    name: 'Llama 3.3 70B',
    provider: 'Groq',
    apiProvider: 'groq',
    description: 'Ultra-rapide — Llama 3.3 sur hardware Groq',
    contextLength: 128000,
  },
  {
    id: 'llama-3.1-8b-instant',
    name: 'Llama 3.1 8B Instant',
    provider: 'Groq',
    apiProvider: 'groq',
    description: 'Extrêmement rapide et léger',
    contextLength: 128000,
  },
  {
    id: 'mixtral-8x7b-32768',
    name: 'Mixtral 8x7B',
    provider: 'Groq',
    apiProvider: 'groq',
    description: 'MoE performant via Groq',
    contextLength: 32768,
  },
  {
    id: 'gemma2-9b-it',
    name: 'Gemma 2 9B (Groq)',
    provider: 'Groq',
    apiProvider: 'groq',
    description: 'Gemma 2 de Google, ultra-rapide via Groq',
    contextLength: 8192,
  },

  // ─────────────────────────────────────────────────
  // DEEPSEEK
  // ─────────────────────────────────────────────────
  {
    id: 'deepseek-chat',
    name: 'DeepSeek V3',
    provider: 'DeepSeek',
    apiProvider: 'deepseek',
    description: 'Excellent rapport qualité/prix — très compétent en code',
    contextLength: 128000,
  },
  {
    id: 'deepseek-reasoner',
    name: 'DeepSeek R1',
    provider: 'DeepSeek',
    apiProvider: 'deepseek',
    description: 'Raisonnement avancé (chain-of-thought)',
    contextLength: 64000,
  },

  // ─────────────────────────────────────────────────
  // MISTRAL
  // ─────────────────────────────────────────────────
  {
    id: 'mistral-large-latest',
    name: 'Mistral Large',
    provider: 'Mistral AI',
    apiProvider: 'mistral',
    description: 'Meilleur modèle Mistral — multilingual',
    contextLength: 131072,
  },
  {
    id: 'mistral-small-latest',
    name: 'Mistral Small',
    provider: 'Mistral AI',
    apiProvider: 'mistral',
    description: 'Rapide et économique',
    contextLength: 131072,
  },
  {
    id: 'codestral-latest',
    name: 'Codestral',
    provider: 'Mistral AI',
    apiProvider: 'mistral',
    description: 'Spécialisé code — très performant',
    contextLength: 32000,
  },
  {
    id: 'open-mixtral-8x22b',
    name: 'Mixtral 8x22B',
    provider: 'Mistral AI',
    apiProvider: 'mistral',
    description: 'Grand modèle MoE open-source',
    contextLength: 65536,
  },

  // ─────────────────────────────────────────────────
  // GOOGLE GEMINI
  // ─────────────────────────────────────────────────
  {
    id: 'gemini-2.0-flash-001',
    name: 'Gemini 2.0 Flash',
    provider: 'Google',
    apiProvider: 'google',
    description: 'Ultra-rapide, multimodal — nouvelle génération',
    contextLength: 1048576,
  },
  {
    id: 'gemini-1.5-pro-002',
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    apiProvider: 'google',
    description: 'Contexte 2M tokens, très puissant',
    contextLength: 2097152,
  },
  {
    id: 'gemini-1.5-flash-002',
    name: 'Gemini 1.5 Flash',
    provider: 'Google',
    apiProvider: 'google',
    description: 'Rapide et polyvalent',
    contextLength: 1048576,
  },
  {
    id: 'gemini-1.5-flash-8b',
    name: 'Gemini 1.5 Flash 8B',
    provider: 'Google',
    apiProvider: 'google',
    description: 'Ultra-léger, très rapide, gratuit',
    contextLength: 1048576,
    isFree: true,
  },

  // ─────────────────────────────────────────────────
  // TOGETHER AI
  // ─────────────────────────────────────────────────
  {
    id: 'meta-llama/Llama-3-70b-chat-hf',
    name: 'Llama 3 70B',
    provider: 'Together AI',
    apiProvider: 'together',
    description: 'Llama 3 70B via Together',
    contextLength: 8192,
  },
  {
    id: 'mistralai/Mixtral-8x7B-Instruct-v0.1',
    name: 'Mixtral 8x7B',
    provider: 'Together AI',
    apiProvider: 'together',
    description: 'Mixtral via Together — bon rapport coût/perf',
    contextLength: 32768,
  },

  // ─────────────────────────────────────────────────
  // COHERE
  // ─────────────────────────────────────────────────
  {
    id: 'command-a-03-2025',
    name: 'Command A',
    provider: 'Cohere',
    apiProvider: 'cohere',
    description: 'Meilleur modèle Cohere — agents, RAG, multilingual',
    contextLength: 256000,
  },
  {
    id: 'command-r-plus-08-2024',
    name: 'Command R+ (08-2024)',
    provider: 'Cohere',
    apiProvider: 'cohere',
    description: 'Puissant pour la recherche et le RAG',
    contextLength: 128000,
  },
  {
    id: 'command-r-08-2024',
    name: 'Command R (08-2024)',
    provider: 'Cohere',
    apiProvider: 'cohere',
    description: 'Rapide, efficace, bon marché',
    contextLength: 128000,
  },
  {
    id: 'command-r7b-12-2024',
    name: 'Command R7B',
    provider: 'Cohere',
    apiProvider: 'cohere',
    description: 'Compact et ultra-rapide',
    contextLength: 128000,
  },
];

// ── Helpers ──────────────────────────────────────────
export const getModelById = (id) =>
  AVAILABLE_MODELS.find((m) => m.id === id);

export const getModelName = (id) =>
  getModelById(id)?.name || id.split('/').pop();

export const getModelProvider = (id) =>
  getModelById(id)?.apiProvider || 'openrouter';

/** Regroupe les modèles par provider pour l'UI */
export const getModelsByProvider = () => {
  return AVAILABLE_MODELS.reduce((acc, model) => {
    const key = model.provider.split(' · ')[0]; // "OpenRouter · Meta" → "OpenRouter"
    if (!acc[key]) acc[key] = [];
    acc[key].push(model);
    return acc;
  }, {});
};
