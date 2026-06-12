// ═══════════════════════════════════════════════════
// Multi-Provider API Client — Streaming & Non-Streaming
// ═══════════════════════════════════════════════════
//
// Providers supportés :
//   openrouter · openai · anthropic · groq
//   deepseek · mistral · google · together · cohere
//
// Les providers openai/groq/deepseek/together partagent
// le même format OpenAI-compatible.
// Anthropic et Google ont leurs propres formats.
// ═══════════════════════════════════════════════════

import { OPENROUTER_API_URL } from '@/config/constants';
import { getModelById } from '@/config/models';

// ── 1. Résolution des clés API ───────────────────────

const API_KEYS = {
  openrouter: () => import.meta.env.VITE_OPENROUTER_API_KEY || '',
  openai:     () => import.meta.env.VITE_OPENAI_API_KEY     || '',
  anthropic:  () => import.meta.env.VITE_ANTHROPIC_API_KEY  || '',
  groq:       () => import.meta.env.VITE_GROQ_API_KEY       || '',
  deepseek:   () => import.meta.env.VITE_DEEPSEEK_API_KEY   || '',
  mistral:    () => import.meta.env.VITE_MISTRAL_API_KEY     || '',
  google:     () => import.meta.env.VITE_GOOGLE_API_KEY      || '',
  together:   () => import.meta.env.VITE_TOGETHER_API_KEY   || '',
  cohere:     () => import.meta.env.VITE_COHERE_API_KEY      || '',
};

function getApiKey(provider) {
  const fn = API_KEYS[provider];
  if (!fn) throw new Error(`Provider inconnu : "${provider}"`);
  const key = fn();
  if (!key) throw new Error(
    `Clé API manquante pour "${provider}". ` +
    `Ajoutez VITE_${provider.toUpperCase()}_API_KEY dans votre .env`
  );
  return key;
}

// ── 2. Endpoints ────────────────────────────────────

const ENDPOINTS = {
  openrouter: OPENROUTER_API_URL,
  openai:     'https://api.openai.com/v1/chat/completions',
  groq:       'https://api.groq.com/openai/v1/chat/completions',
  deepseek:   'https://api.deepseek.com/chat/completions',
  mistral:    'https://api.mistral.ai/v1/chat/completions',
  together:   'https://api.together.xyz/v1/chat/completions',
  // Anthropic et Google ont des endpoints spécifiques gérés séparément
};

// ── 3. Construction de la requête selon le provider ──

/**
 * Prépare { url, headers, body } pour les providers
 * compatibles OpenAI (openrouter, openai, groq, deepseek, mistral, together).
 */
function buildOpenAIRequest({ provider, model, messages, systemPrompt, temperature, topP, maxTokens, stream }) {
  const apiKey = getApiKey(provider);
  const formattedMessages = [];

  if (systemPrompt) {
    formattedMessages.push({ role: 'system', content: systemPrompt });
  }
  formattedMessages.push(...messages.map(m => ({ role: m.role, content: m.content })));

  const headers = {
    'Authorization': `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  };

  // OpenRouter demande des headers supplémentaires
  if (provider === 'openrouter') {
    headers['HTTP-Referer'] = window.location.origin;
    headers['X-Title'] = import.meta.env.VITE_APP_NAME || 'AI Assistant';
  }

  const body = {
    model,
    messages: formattedMessages,
    temperature,
    top_p: topP,
    max_tokens: maxTokens,
    stream,
  };

  return { url: ENDPOINTS[provider], headers, body };
}

/**
 * Prépare { url, headers, body } pour Anthropic (Claude).
 * L'API Anthropic est différente : pas de "messages system" inline,
 * streaming via SSE avec des events "content_block_delta".
 */
function buildAnthropicRequest({ model, messages, systemPrompt, temperature, maxTokens, stream }) {
  const apiKey = getApiKey('anthropic');

  const formattedMessages = messages.map(m => ({
    role: m.role === 'assistant' ? 'assistant' : 'user',
    content: m.content,
  }));

  const body = {
    model,
    messages: formattedMessages,
    max_tokens: maxTokens || 4096,
    temperature,
    stream,
  };

  if (systemPrompt) {
    body.system = systemPrompt;
  }

  return {
    url: 'https://api.anthropic.com/v1/messages',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
      'Content-Type': 'application/json',
    },
    body,
  };
}

/**
 * Prépare { url, headers, body } pour Google Gemini.
 * L'API Gemini utilise un format "contents" avec "parts".
 */
function buildGoogleRequest({ model, messages, systemPrompt, temperature, maxTokens, stream }) {
  const apiKey = getApiKey('google');

  // Convertit les messages au format Gemini
  const contents = messages.map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }));

  const body = {
    contents,
    generationConfig: {
      temperature,
      maxOutputTokens: maxTokens || 4096,
    },
  };

  if (systemPrompt) {
    body.systemInstruction = { parts: [{ text: systemPrompt }] };
  }

  // Gemini: endpoint différent selon streaming ou non
  const action = stream ? 'streamGenerateContent' : 'generateContent';
  const streamParam = stream ? '&alt=sse' : '';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:${action}?key=${apiKey}${streamParam}`;

  return {
    url,
    headers: { 'Content-Type': 'application/json' },
    body,
  };
}

/**
 * Prépare { url, headers, body } pour Cohere.
 */
// function buildCohereRequest({ model, messages, systemPrompt, temperature, maxTokens, stream }) {
//   const apiKey = getApiKey('cohere');

//   // Cohere utilise un format "chat_history" + "message"
//   const lastMessage = messages[messages.length - 1];
//   const chatHistory = messages.slice(0, -1).map(m => ({
//     role: m.role === 'assistant' ? 'CHATBOT' : 'USER',
//     message: m.content,
//   }));

//   const body = {
//     model,
//     message: lastMessage?.content || '',
//     chat_history: chatHistory,
//     temperature,
//     max_tokens: maxTokens || 4096,
//     stream,
//   };

//   if (systemPrompt) {
//     body.preamble = systemPrompt;
//   }

//   return {
//     url: 'https://api.cohere.com/v1/chat',
//     headers: {
//       'Authorization': `Bearer ${apiKey}`,
//       'Content-Type': 'application/json',
//     },
//     body,
//   };
// }

// ── 4. Parsers de chunks SSE ─────────────────────────

/**
 * Prépare { url, headers, body } pour Cohere. 
 * Utilise l'API v2 (/v2/chat) qui est OpenAI-compatible.
 * Obligatoire pour command-a-03-2025 et tous les nouveaux modèles.
 * L'API v1 (/v1/chat) plante sur les messages vides (placeholder streaming).
 */
function buildCohereRequest({ model, messages, systemPrompt, temperature, maxTokens, stream }) {
  const apiKey = getApiKey('cohere');

  // Cohere v2 : format OpenAI-compatible { role, content }
  // Filtre les messages avec content vide (placeholder streaming)
  const formattedMessages = [];

  if (systemPrompt) {
    formattedMessages.push({ role: 'system', content: systemPrompt });
  }

  messages
    .filter(m => m.content && m.content.trim() !== '')
    .forEach(m => formattedMessages.push({ role: m.role, content: m.content }));

  const body = {
    model,
    messages: formattedMessages,
    temperature,
    max_tokens: maxTokens || 4096,
    stream,
  };

  return {
    url: 'https://api.cohere.com/v2/chat',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body,
  };
}

/** Extrait le texte d'un chunk SSE format OpenAI */
function parseOpenAIChunk(data) {
  try {
    const json = JSON.parse(data);
    return json.choices?.[0]?.delta?.content || '';
  } catch {
    return '';
  }
}

/** Extrait le texte d'un chunk SSE format Anthropic */
function parseAnthropicChunk(data) {
  try {
    const json = JSON.parse(data);
    if (json.type === 'content_block_delta' && json.delta?.type === 'text_delta') {
      return json.delta.text || '';
    }
    return '';
  } catch {
    return '';
  }
}

/** Extrait le texte d'un chunk SSE format Google Gemini */
function parseGoogleChunk(data) {
  try {
    const json = JSON.parse(data);
    return json.candidates?.[0]?.content?.parts?.[0]?.text || '';
  } catch {
    return '';
  }
}

/** Extrait le texte d'un chunk SSE format Cohere */
function parseCohereChunk(data) {
  try {
    const json = JSON.parse(data);
    if (json.event_type === 'text-generation') {
      return json.text || '';
    }
    return '';
  } catch {
    return '';
  }
}

/** Sélectionne le bon parser selon le provider */
function getChunkParser(provider) {
  if (provider === 'anthropic') return parseAnthropicChunk;
  if (provider === 'google')    return parseGoogleChunk;
  if (provider === 'cohere')    return parseCohereChunk;
  return parseOpenAIChunk; // openrouter, openai, groq, deepseek, mistral, together
}

// ── 5. Lecture du stream SSE ─────────────────────────

/**
 * Lit un ReadableStream SSE ligne par ligne et appelle onChunk pour chaque token.
 * Retourne { fullText }.
 */
async function readSSEStream(response, provider, onChunk) {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const parseChunk = getChunkParser(provider);
  let fullText = '';
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || !trimmed.startsWith('data: ')) continue;
      const data = trimmed.slice(6);
      if (data === '[DONE]') continue;

      const text = parseChunk(data);
      if (text) {
        fullText += text;
        onChunk?.(text);
      }
    }
  }

  return { fullText };
}

// ── 6. Gestion des erreurs HTTP ──────────────────────

async function handleHttpError(response, provider) {
  let message = `Erreur ${response.status} (${provider})`;
  try {
    const err = await response.json();
    // Formats d'erreur différents selon les providers
    message =
      err.error?.message ||           // OpenAI / OpenRouter
      err.message ||                   // Anthropic / Groq
      err.detail ||                    // Certains providers
      err.errors?.[0]?.message ||     // Cohere
      message;
  } catch {
    // Si le corps n'est pas du JSON valide
  }
  throw new Error(message);
}

// ── 7. API publique ──────────────────────────────────

/**
 * streamChatCompletion — version multi-provider.
 *
 * Paramètres :
 *   messages      [{ role, content }]  historique de la conversation
 *   model         string               identifiant du modèle
 *   provider      string               apiProvider (openai, anthropic…)
 *   temperature   number               (défaut 0.7)
 *   topP          number               (défaut 1)
 *   maxTokens     number               (défaut 4096)
 *   systemPrompt  string               instruction système
 *   onChunk       (text) => void       appelé pour chaque token reçu
 *   signal        AbortSignal          pour annuler la requête
 *
 * Retourne : { fullText, usage: { totalTokens }, responseTime }
 */
export async function streamChatCompletion({
  messages,
  model,
  provider,
  temperature = 0.7,
  topP = 1,
  maxTokens = 4096,
  systemPrompt,
  onChunk,
  signal,
}) {
  const startTime = Date.now();

  // Résolution automatique du provider à partir du modèle si non fourni
  const resolvedProvider = provider || getModelById(model)?.apiProvider || 'openrouter';

  // Modèles sans streaming (ex: o1)
  const modelMeta = getModelById(model);
  if (modelMeta?.noStreaming) {
    const result = await chatCompletion({
      messages, model, provider: resolvedProvider,
      temperature, topP, maxTokens, systemPrompt, signal,
    });
    onChunk?.(result.content);
    return {
      fullText: result.content,
      usage: result.usage,
      responseTime: result.responseTime,
    };
  }

  // Construction de la requête selon le provider
  let reqConfig;
  if (resolvedProvider === 'anthropic') {
    reqConfig = buildAnthropicRequest({ model, messages, systemPrompt, temperature, maxTokens, stream: true });
  } else if (resolvedProvider === 'google') {
    reqConfig = buildGoogleRequest({ model, messages, systemPrompt, temperature, maxTokens, stream: true });
  } else if (resolvedProvider === 'cohere') {
    reqConfig = buildCohereRequest({ model, messages, systemPrompt, temperature, maxTokens, stream: true });
  } else {
    reqConfig = buildOpenAIRequest({
      provider: resolvedProvider, model, messages, systemPrompt,
      temperature, topP, maxTokens, stream: true,
    });
  }

  const response = await fetch(reqConfig.url, {
    method: 'POST',
    headers: reqConfig.headers,
    body: JSON.stringify(reqConfig.body),
    signal,
  });

  if (!response.ok) {
    await handleHttpError(response, resolvedProvider);
  }

  const { fullText } = await readSSEStream(response, resolvedProvider, onChunk);
  const responseTime = Date.now() - startTime;
  const estimatedTokens = Math.ceil(fullText.length / 4);

  return {
    fullText,
    usage: { totalTokens: estimatedTokens },
    responseTime,
  };
}

/**
 * chatCompletion — version non-streaming multi-provider.
 * Retourne : { content, usage: { totalTokens }, responseTime }
 */
export async function chatCompletion({
  messages,
  model,
  provider,
  temperature = 0.7,
  topP = 1,
  maxTokens = 4096,
  systemPrompt,
  signal,
}) {
  const startTime = Date.now();
  const resolvedProvider = provider || getModelById(model)?.apiProvider || 'openrouter';

  let reqConfig;
  if (resolvedProvider === 'anthropic') {
    reqConfig = buildAnthropicRequest({ model, messages, systemPrompt, temperature, maxTokens, stream: false });
  } else if (resolvedProvider === 'google') {
    reqConfig = buildGoogleRequest({ model, messages, systemPrompt, temperature, maxTokens, stream: false });
  } else if (resolvedProvider === 'cohere') {
    reqConfig = buildCohereRequest({ model, messages, systemPrompt, temperature, maxTokens, stream: false });
  } else {
    reqConfig = buildOpenAIRequest({
      provider: resolvedProvider, model, messages, systemPrompt,
      temperature, topP, maxTokens, stream: false,
    });
  }

  const response = await fetch(reqConfig.url, {
    method: 'POST',
    headers: reqConfig.headers,
    body: JSON.stringify(reqConfig.body),
    signal,
  });

  if (!response.ok) {
    await handleHttpError(response, resolvedProvider);
  }

  const json = await response.json();
  const responseTime = Date.now() - startTime;

  // Extraction du contenu selon le format de réponse du provider
  let content = '';
  let usage = {};

  if (resolvedProvider === 'anthropic') {
    content = json.content?.[0]?.text || '';
    usage = {
      totalTokens: (json.usage?.input_tokens || 0) + (json.usage?.output_tokens || 0),
    };
  } else if (resolvedProvider === 'google') {
    content = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
    usage = {
      totalTokens: (json.usageMetadata?.totalTokenCount) || Math.ceil(content.length / 4),
    };
  } else if (resolvedProvider === 'cohere') {
    content = json.text || '';
    usage = {
      totalTokens: (json.meta?.tokens?.input_tokens || 0) + (json.meta?.tokens?.output_tokens || 0),
    };
  } else {
    // Format OpenAI-compatible
    content = json.choices?.[0]?.message?.content || '';
    usage = {
      totalTokens: json.usage?.total_tokens || Math.ceil(content.length / 4),
    };
  }

  return { content, usage, responseTime };
}
