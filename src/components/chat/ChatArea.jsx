import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Square, Send, Paperclip } from 'lucide-react';
import { useChatStore } from '@/store/useChatStore';
import { useAdminStore } from '@/store/useAdminStore';
import { useUIStore } from '@/store/useUIStore';
import { streamChatCompletion, chatCompletion } from '@/api/multiProvider';
import { getModelById } from '@/config/models';
import useAutoResize from '@/hooks/useAutoResize';
import useAutoScroll from '@/hooks/useAutoScroll';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import WelcomeScreen from './WelcomeScreen';
import toast from 'react-hot-toast';

export default function ChatArea() {
  const { theme } = useUIStore();
  const {
    conversations, activeConversationId, getActiveConversation, getMessages,
    createConversation, addMessage, updateMessage, autoTitle,
    isStreaming, setStreaming, setAbortController, stopStreaming,
  } = useChatStore();
  const admin = useAdminStore();
  const isDark = theme === 'dark';

  const [input, setInput] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const { ref: textareaRef, resize } = useAutoResize(200);
  const abortRef = useRef(null);

  const conv     = getActiveConversation();
  const messages = getMessages();

  const { scrollRef, bottomRef, scrollToBottom, userScrolled } = useAutoScroll([
    messages.length,
    messages[messages.length - 1]?.content,
  ]);

  useEffect(() => {
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }, [activeConversationId]);

  const handleSend = useCallback(async () => {
    const content = input.trim();
    if (!content || isStreaming) return;

    let convId = activeConversationId;
    if (!convId) {
      convId = createConversation();
    }

    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';

    addMessage(convId, { role: 'user', content });

    const currentConv = useChatStore.getState().conversations.find(c => c.id === convId);
    if (currentConv && currentConv.messages.length <= 1) {
      autoTitle(convId, content);
    }

    const assistantId = addMessage(convId, { role: 'assistant', content: '' });

    const controller = new AbortController();
    abortRef.current = controller;
    setStreaming(true);
    setAbortController(controller);

    try {
      const allMessages = useChatStore.getState().conversations
        .find(c => c.id === convId)?.messages
        .filter(m => m.id !== assistantId) || [];

      const model     = currentConv?.model || admin.defaultModel;
      const provider  = getModelById(model)?.apiProvider || 'openrouter';
      const sysPrompt = currentConv?.systemPrompt || admin.systemPrompt;

      if (admin.streamingEnabled) {
        await streamChatCompletion({
          messages: allMessages,
          model,
          provider,
          temperature: admin.temperature,
          topP:        admin.topP,
          maxTokens:   admin.maxTokens,
          systemPrompt: sysPrompt,
          signal: controller.signal,
          onChunk: (chunk) => {
            const store = useChatStore.getState();
            const c   = store.conversations.find(x => x.id === convId);
            const msg = c?.messages.find(m => m.id === assistantId);
            if (msg) {
              updateMessage(convId, assistantId, msg.content + chunk);
            }
          },
        }).then(result => {
          admin.trackRequest(result.responseTime, result.usage?.totalTokens);
        });
      } else {
        const result = await chatCompletion({
          messages: allMessages,
          model,
          provider,
          temperature: admin.temperature,
          topP:        admin.topP,
          maxTokens:   admin.maxTokens,
          systemPrompt: sysPrompt,
          signal: controller.signal,
        });
        updateMessage(convId, assistantId, result.content);
        admin.trackRequest(result.responseTime, result.usage?.totalTokens);
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        admin.trackError(error);
        updateMessage(convId, assistantId, `❌ Erreur: ${error.message}`);
        toast.error('Erreur API: ' + error.message);
      }
    } finally {
      setStreaming(false);
      setAbortController(null);
      abortRef.current = null;
    }
  }, [input, isStreaming, activeConversationId]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    const textFile = files.find(f =>
      f.type.startsWith('text/') || f.name.endsWith('.json') || f.name.endsWith('.md')
    );
    if (textFile) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setInput(prev => prev + '\n```\n' + ev.target.result + '\n```');
        resize();
      };
      reader.readAsText(textFile);
    }
  };

  const handleFileUpload = () => {
    const input = document.createElement('input');
    input.type   = 'file';
    input.accept = '.txt,.md,.json,.csv,.js,.jsx,.ts,.tsx,.py,.html,.css';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        setInput(prev =>
          prev + `\n\`\`\`${file.name.split('.').pop()}\n${ev.target.result}\n\`\`\``
        );
        resize();
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const suggestions = [
    "Explique-moi les concepts de base de React",
    "Écris un script Python pour trier une liste",
    "Génère un composant React avec TailwindCSS",
    "Aide-moi à débugger ce code JavaScript",
  ];

  return (
    <div className="flex-1 flex flex-col relative min-h-0">
      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto"
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        {messages.length === 0 ? (
          <WelcomeScreen
            suggestions={suggestions}
            onSuggestionClick={(s) => { setInput(s); textareaRef.current?.focus(); }}
          />
        ) : (
          <div className="max-w-chat mx-auto px-4 py-4 md:px-6">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  isLast={i === messages.length - 1}
                  isStreaming={isStreaming && i === messages.length - 1 && msg.role === 'assistant'}
                  conversationId={activeConversationId}
                />
              ))}
            </AnimatePresence>

            {isStreaming && messages[messages.length - 1]?.role === 'user' && (
              <TypingIndicator />
            )}
          </div>
        )}
        <div ref={bottomRef} className="h-4" />
      </div>

      {/* Scroll to bottom button */}
      <AnimatePresence>
        {userScrolled && messages.length > 0 && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => scrollToBottom(true)}
            className={`absolute bottom-32 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full shadow-lg
              flex items-center justify-center z-10 border
              ${isDark
                ? 'bg-gpt-input border-gpt-border hover:bg-gpt-hover'
                : 'bg-white border-gray-200 hover:bg-gray-50'
              }`}
          >
            <ArrowDown size={16} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Drag overlay */}
      <AnimatePresence>
        {isDragging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gpt-green/5 border-2 border-dashed border-gpt-green/30 rounded-xl z-10
              flex items-center justify-center"
          >
            <p className="text-gpt-green font-medium">Déposez votre fichier ici</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Area */}
      <div className={`flex-shrink-0 px-2 pb-3 pt-2 md:px-4 ${isDark ? 'bg-gpt-dark' : 'bg-white'}`}>
        <div className="max-w-chat mx-auto">
          <div className={`flex items-end gap-2 rounded-2xl border px-4 py-3 transition-colors
            ${isDark
              ? 'bg-gpt-input border-gpt-border/50 focus-within:border-gpt-border'
              : 'bg-gpt-light-input border-gpt-light-border focus-within:border-gray-300'
            }`}>

            {/* File upload */}
            <button
              onClick={handleFileUpload}
              className={`flex-shrink-0 p-1 rounded-lg transition-colors mb-0.5
                ${isDark ? 'text-gpt-text-secondary hover:text-gpt-text' : 'text-gray-400 hover:text-gray-600'}`}
              title="Joindre un fichier"
            >
              <Paperclip size={18} />
            </button>

            {/* Textarea */}
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => { setInput(e.target.value); resize(); }}
              onKeyDown={handleKeyDown}
              placeholder="Envoyer un message..."
              rows={1}
              className={`chat-input flex-1 ${isDark ? '' : 'text-gray-800 placeholder-gray-400'}`}
              disabled={admin.maintenanceMode}
            />

            {/* Send / Stop */}
            {isStreaming ? (
              <button
                onClick={stopStreaming}
                className="flex-shrink-0 w-8 h-8 rounded-lg bg-gpt-text flex items-center justify-center
                  hover:bg-gray-300 transition-colors mb-0.5"
              >
                <Square size={14} className="text-gpt-dark" fill="currentColor" />
              </button>
            ) : (
              <button
                onClick={handleSend}
                disabled={!input.trim() || admin.maintenanceMode}
                className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all mb-0.5
                  ${input.trim()
                    ? 'bg-gpt-text text-gpt-dark hover:bg-gray-300'
                    : isDark ? 'bg-gpt-border/50 text-gpt-text-secondary/30' : 'bg-gray-200 text-gray-400'
                  }`}
              >
                <Send size={14} />
              </button>
            )}
          </div>

          <p className={`text-[11px] text-center mt-2 ${isDark ? 'text-gpt-text-secondary/40' : 'text-gray-400'}`}>
            AI Assistant peut faire des erreurs. Pensez à vérifier les informations importantes.
          </p>
        </div>
      </div>
    </div>
  );
}
