import { useState, memo } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, RefreshCw, Pencil, ThumbsUp, ThumbsDown, User } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import { useChatStore } from '@/store/useChatStore';
import { useAdminStore } from '@/store/useAdminStore';
import { streamChatCompletion, chatCompletion } from '@/api/openrouter';
import { copyToClipboard } from '@/utils/helpers';
import MarkdownRenderer from '@/components/common/MarkdownRenderer';
import toast from 'react-hot-toast';

const MessageBubble = memo(function MessageBubble({ message, isLast, isStreaming, conversationId }) {
  const { theme } = useUIStore();
  const isDark = theme === 'dark';
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(message.content);
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    await copyToClipboard(message.content);
    setCopied(true);
    toast.success('Copié !');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRegenerate = async () => {
    const chatStore = useChatStore.getState();
    const admin = useAdminStore.getState();
    const conv = chatStore.conversations.find(c => c.id === conversationId);
    if (!conv) return;

    // Find preceding user message
    const msgIndex = conv.messages.findIndex(m => m.id === message.id);
    const userMsg = conv.messages.slice(0, msgIndex).reverse().find(m => m.role === 'user');
    if (!userMsg) return;

    // Clear and regenerate
    chatStore.updateMessage(conversationId, message.id, '');
    chatStore.setStreaming(true);

    const controller = new AbortController();
    chatStore.setAbortController(controller);

    try {
      const allMessages = conv.messages.slice(0, msgIndex);
      const model = conv.model || admin.defaultModel;
      const sysPrompt = conv.systemPrompt || admin.systemPrompt;

      if (admin.streamingEnabled) {
        await streamChatCompletion({
          messages: allMessages,
          model,
          temperature: admin.temperature,
          topP: admin.topP,
          maxTokens: admin.maxTokens,
          systemPrompt: sysPrompt,
          signal: controller.signal,
          onChunk: (chunk) => {
            const store = useChatStore.getState();
            const c = store.conversations.find(x => x.id === conversationId);
            const msg = c?.messages.find(m => m.id === message.id);
            if (msg) {
              chatStore.updateMessage(conversationId, message.id, msg.content + chunk);
            }
          },
        }).then(result => {
          admin.trackRequest(result.responseTime, result.usage?.totalTokens);
        });
      } else {
        const result = await chatCompletion({
          messages: allMessages,
          model,
          temperature: admin.temperature,
          topP: admin.topP,
          maxTokens: admin.maxTokens,
          systemPrompt: sysPrompt,
          signal: controller.signal,
        });
        chatStore.updateMessage(conversationId, message.id, result.content);
        admin.trackRequest(result.responseTime, result.usage?.totalTokens);
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        admin.trackError(error);
        chatStore.updateMessage(conversationId, message.id, `❌ Erreur: ${error.message}`);
      }
    } finally {
      chatStore.setStreaming(false);
      chatStore.setAbortController(null);
    }
  };

  const handleEdit = async () => {
    if (!editContent.trim()) return;
    const chatStore = useChatStore.getState();
    const admin = useAdminStore.getState();
    const conv = chatStore.conversations.find(c => c.id === conversationId);
    if (!conv) return;

    const msgIndex = conv.messages.findIndex(m => m.id === message.id);

    // Remove messages after edited one
    const toRemove = conv.messages.slice(msgIndex);
    toRemove.forEach(m => chatStore.deleteMessage(conversationId, m.id));

    // Add edited message and new assistant placeholder
    chatStore.addMessage(conversationId, { role: 'user', content: editContent.trim() });
    const assistantId = chatStore.addMessage(conversationId, { role: 'assistant', content: '' });

    setIsEditing(false);
    chatStore.setStreaming(true);

    const controller = new AbortController();
    chatStore.setAbortController(controller);

    try {
      const newMessages = [...conv.messages.slice(0, msgIndex), { role: 'user', content: editContent.trim() }];
      const model = conv.model || admin.defaultModel;
      const sysPrompt = conv.systemPrompt || admin.systemPrompt;

      if (admin.streamingEnabled) {
        await streamChatCompletion({
          messages: newMessages,
          model,
          temperature: admin.temperature,
          topP: admin.topP,
          maxTokens: admin.maxTokens,
          systemPrompt: sysPrompt,
          signal: controller.signal,
          onChunk: (chunk) => {
            const store = useChatStore.getState();
            const c = store.conversations.find(x => x.id === conversationId);
            const msg = c?.messages.find(m => m.id === assistantId);
            if (msg) {
              chatStore.updateMessage(conversationId, assistantId, msg.content + chunk);
            }
          },
        }).then(result => {
          admin.trackRequest(result.responseTime, result.usage?.totalTokens);
        });
      } else {
        const result = await chatCompletion({
          messages: newMessages,
          model,
          temperature: admin.temperature,
          topP: admin.topP,
          maxTokens: admin.maxTokens,
          systemPrompt: sysPrompt,
          signal: controller.signal,
        });
        chatStore.updateMessage(conversationId, assistantId, result.content);
        admin.trackRequest(result.responseTime, result.usage?.totalTokens);
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        admin.trackError(error);
        chatStore.updateMessage(conversationId, assistantId, `❌ Erreur: ${error.message}`);
      }
    } finally {
      chatStore.setStreaming(false);
      chatStore.setAbortController(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`group py-4 ${isUser ? '' : ''}`}
    >
      <div className="flex gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0 mt-0.5">
          {isUser ? (
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold
              ${isDark ? 'bg-gpt-border text-gpt-text' : 'bg-gray-200 text-gray-600'}`}>
              <User size={14} />
            </div>
          ) : (
            <div className="w-7 h-7 rounded-full bg-gpt-green flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364l2.0201-1.1638a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.4116-.6893zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0974-2.3616l2.603-1.5018 2.6032 1.5018v3.0036l-2.6032 1.5018-2.603-1.5018z"/>
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className={`text-xs font-semibold mb-1 ${isDark ? 'text-gpt-text' : 'text-gray-800'}`}>
            {isUser ? 'Vous' : 'Assistant'}
          </p>

          {isEditing ? (
            <div className="space-y-2">
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className={`w-full rounded-xl p-3 text-sm resize-none border outline-none
                  ${isDark ? 'bg-gpt-input border-gpt-border text-gpt-text' : 'bg-gray-50 border-gray-200 text-gray-800'}`}
                rows={Math.min(editContent.split('\n').length + 1, 8)}
                autoFocus
              />
              <div className="flex gap-2">
                <button onClick={handleEdit} className="px-4 py-1.5 bg-gpt-green text-white rounded-lg text-sm hover:bg-gpt-green-hover transition-colors">
                  Envoyer
                </button>
                <button onClick={() => { setIsEditing(false); setEditContent(message.content); }}
                  className={`px-4 py-1.5 rounded-lg text-sm transition-colors
                    ${isDark ? 'bg-gpt-border text-gpt-text hover:bg-gpt-hover' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}>
                  Annuler
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="chat-prose">
                {isUser ? (
                  <p className="whitespace-pre-wrap">{message.content}</p>
                ) : (
                  <MarkdownRenderer content={message.content} />
                )}
                {isStreaming && (
                  <span className="inline-block w-1.5 h-5 bg-gpt-text animate-pulse ml-0.5 -mb-1 rounded-sm" />
                )}
              </div>

              {/* Actions */}
              {!isStreaming && message.content && (
                <div className={`flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity`}>
                  <button onClick={handleCopy} className={`p-1.5 rounded-lg transition-colors
                    ${isDark ? 'hover:bg-gpt-hover text-gpt-text-secondary' : 'hover:bg-gray-100 text-gray-400'}`}
                    title="Copier">
                    {copied ? <Check size={14} className="text-gpt-green" /> : <Copy size={14} />}
                  </button>

                  {!isUser && (
                    <button onClick={handleRegenerate} className={`p-1.5 rounded-lg transition-colors
                      ${isDark ? 'hover:bg-gpt-hover text-gpt-text-secondary' : 'hover:bg-gray-100 text-gray-400'}`}
                      title="Régénérer">
                      <RefreshCw size={14} />
                    </button>
                  )}

                  {isUser && (
                    <button onClick={() => { setEditContent(message.content); setIsEditing(true); }}
                      className={`p-1.5 rounded-lg transition-colors
                        ${isDark ? 'hover:bg-gpt-hover text-gpt-text-secondary' : 'hover:bg-gray-100 text-gray-400'}`}
                      title="Modifier">
                      <Pencil size={14} />
                    </button>
                  )}

                  {!isUser && (
                    <>
                      <button className={`p-1.5 rounded-lg transition-colors
                        ${isDark ? 'hover:bg-gpt-hover text-gpt-text-secondary' : 'hover:bg-gray-100 text-gray-400'}`}
                        title="Utile">
                        <ThumbsUp size={14} />
                      </button>
                      <button className={`p-1.5 rounded-lg transition-colors
                        ${isDark ? 'hover:bg-gpt-hover text-gpt-text-secondary' : 'hover:bg-gray-100 text-gray-400'}`}
                        title="Pas utile">
                        <ThumbsDown size={14} />
                      </button>
                    </>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
});

export default MessageBubble;
