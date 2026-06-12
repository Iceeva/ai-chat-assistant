import { useState, useCallback, useRef } from 'react';
import { streamChatCompletion } from '@/api/multiProvider';
import { useAdminStore } from '@/store/useAdminStore';
import { getModelById } from '@/config/models';

/**
 * Hook for managing streamed AI responses.
 * Compatible multi-provider — résout automatiquement le provider
 * à partir du modèle sélectionné.
 */
export default function useStreamResponse() {
  const [streamedText, setStreamedText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const controllerRef = useRef(null);

  const startStream = useCallback(async ({ messages, model, systemPrompt }) => {
    const admin = useAdminStore.getState();
    const controller = new AbortController();
    controllerRef.current = controller;

    const resolvedModel    = model || admin.defaultModel;
    const resolvedProvider = getModelById(resolvedModel)?.apiProvider || 'openrouter';

    setIsLoading(true);
    setStreamedText('');

    try {
      const result = await streamChatCompletion({
        messages,
        model: resolvedModel,
        provider: resolvedProvider,
        temperature:  admin.temperature,
        topP:         admin.topP,
        maxTokens:    admin.maxTokens,
        systemPrompt: systemPrompt || admin.systemPrompt,
        signal: controller.signal,
        onChunk: (chunk) => {
          setStreamedText(prev => prev + chunk);
        },
      });

      admin.trackRequest(result.responseTime, result.usage?.totalTokens);
      return result;
    } catch (error) {
      if (error.name !== 'AbortError') {
        admin.trackError(error);
        throw error;
      }
    } finally {
      setIsLoading(false);
      controllerRef.current = null;
    }
  }, []);

  const stopStream = useCallback(() => {
    controllerRef.current?.abort();
    setIsLoading(false);
  }, []);

  const resetStream = useCallback(() => {
    setStreamedText('');
  }, []);

  return { streamedText, isLoading, startStream, stopStream, resetStream };
}
