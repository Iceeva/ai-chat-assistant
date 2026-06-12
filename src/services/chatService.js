// ═══════════════════════════════════════════════════
// Chat Service — Orchestrates message sending
// ═══════════════════════════════════════════════════

import { streamChatCompletion, chatCompletion } from '@/api/multiProvider';
import { useChatStore } from '@/store/useChatStore';
import { useAdminStore } from '@/store/useAdminStore';
import { getModelById } from '@/config/models';
import toast from 'react-hot-toast';

const MAX_RETRIES = 2;
const RETRY_DELAY = 1000;

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Résout le provider à partir du modèle sélectionné.
 * Priorité : modèle connu dans le catalogue → openrouter par défaut.
 */
function resolveProvider(modelId) {
  return getModelById(modelId)?.apiProvider || 'openrouter';
}

/**
 * Send a message and get AI response with streaming.
 */
export async function sendMessage(content, conversationId) {
  const chatStore = useChatStore.getState();
  const adminStore = useAdminStore.getState();

  // Get or create conversation
  let convId = conversationId || chatStore.activeConversationId;
  if (!convId) {
    convId = chatStore.createConversation();
  }

  const conv = chatStore.conversations.find(c => c.id === convId);
  if (!conv) return;

  // Add user message
  chatStore.addMessage(convId, { role: 'user', content });

  // Auto-title on first message
  if (conv.messages.length === 0) {
    chatStore.autoTitle(convId, content);
  }

  // Create assistant message placeholder
  const assistantMsgId = chatStore.addMessage(convId, {
    role: 'assistant',
    content: '',
  });

  // Prepare request
  const messages = [...conv.messages, { role: 'user', content }];
  const model    = conv.model || adminStore.defaultModel;
  const provider = resolveProvider(model);
  const controller = new AbortController();

  chatStore.setStreaming(true);
  chatStore.setAbortController(controller);

  let retries = 0;
  let success  = false;

  while (retries <= MAX_RETRIES && !success) {
    try {
      if (adminStore.streamingEnabled) {
        // ── Streaming mode ────────────────────────
        const result = await streamChatCompletion({
          messages,
          model,
          provider,
          temperature: adminStore.temperature,
          topP:        adminStore.topP,
          maxTokens:   adminStore.maxTokens,
          systemPrompt: conv.systemPrompt || adminStore.systemPrompt,
          signal:      controller.signal,
          onChunk: (chunk) => {
            const store   = useChatStore.getState();
            const current = store.conversations
              .find(c => c.id === convId)
              ?.messages.find(m => m.id === assistantMsgId);
            if (current) {
              chatStore.updateMessage(convId, assistantMsgId, current.content + chunk);
            }
          },
        });

        adminStore.trackRequest(result.responseTime, result.usage?.totalTokens);
        success = true;

      } else {
        // ── Non-streaming mode ────────────────────
        const result = await chatCompletion({
          messages,
          model,
          provider,
          temperature: adminStore.temperature,
          topP:        adminStore.topP,
          maxTokens:   adminStore.maxTokens,
          systemPrompt: conv.systemPrompt || adminStore.systemPrompt,
          signal:      controller.signal,
        });

        chatStore.updateMessage(convId, assistantMsgId, result.content);
        adminStore.trackRequest(result.responseTime, result.usage?.totalTokens);
        success = true;
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        success = true;
        break;
      }

      retries++;
      adminStore.trackError(error);

      if (retries > MAX_RETRIES) {
        const errorMsg = `❌ Erreur: ${error.message}`;
        chatStore.updateMessage(convId, assistantMsgId, errorMsg);
        toast.error('Erreur de connexion à l\'API');
      } else {
        await sleep(RETRY_DELAY * retries);
      }
    }
  }

  chatStore.setStreaming(false);
  chatStore.setAbortController(null);
}

/**
 * Regenerate the last assistant response.
 */
export async function regenerateLastResponse(conversationId) {
  const chatStore = useChatStore.getState();
  const conv = chatStore.conversations.find(c => c.id === conversationId);
  if (!conv || conv.messages.length < 2) return;

  const lastUserMsg = [...conv.messages].reverse().find(m => m.role === 'user');
  if (!lastUserMsg) return;

  const lastAssistantMsg = [...conv.messages].reverse().find(m => m.role === 'assistant');
  if (lastAssistantMsg) {
    chatStore.deleteMessage(conversationId, lastAssistantMsg.id);
  }

  await sendMessage(lastUserMsg.content, conversationId);
}

/**
 * Edit a user message and regenerate from that point.
 */
export async function editAndRegenerate(conversationId, messageId, newContent) {
  const chatStore = useChatStore.getState();
  const conv = chatStore.conversations.find(c => c.id === conversationId);
  if (!conv) return;

  const msgIndex = conv.messages.findIndex(m => m.id === messageId);
  if (msgIndex === -1) return;

  const toRemove = conv.messages.slice(msgIndex);
  toRemove.forEach(m => chatStore.deleteMessage(conversationId, m.id));

  await sendMessage(newContent, conversationId);
}
