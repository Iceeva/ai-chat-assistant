import { useRef, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Globe } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { useUIStore } from '@/store/useUIStore';
import { getModelsByProvider } from '@/config/models';

// Couleur d'accent par provider pour le badge
const PROVIDER_COLORS = {
  OpenRouter: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  OpenAI:     'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Anthropic:  'bg-orange-500/10 text-orange-400 border-orange-500/20',
  Groq:       'bg-blue-500/10 text-blue-400 border-blue-500/20',
  DeepSeek:   'bg-sky-500/10 text-sky-400 border-sky-500/20',
  'Mistral AI': 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  Google:     'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  'Together AI': 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  Cohere:     'bg-teal-500/10 text-teal-400 border-teal-500/20',
};

const DEFAULT_COLOR = 'bg-gray-500/10 text-gray-400 border-gray-500/20';

export default function ModelSelector({ currentModel, onSelect, onClose }) {
  const { getAllModels } = useAdminStore();
  const { theme } = useUIStore();
  const ref = useRef(null);
  const isDark = theme === 'dark';

  const allModels = getAllModels();

  // Modèles groupés par provider (catalogue + custom)
  const grouped = useMemo(() => {
    return allModels.reduce((acc, model) => {
      // Pour les modèles custom, le provider peut être libre
      const key = model.provider?.split(' · ')[0] || 'Autre';
      if (!acc[key]) acc[key] = [];
      acc[key].push(model);
      return acc;
    }, {});
  }, [allModels]);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -5, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -5, scale: 0.97 }}
      transition={{ duration: 0.15 }}
      className={`absolute top-full mt-2 left-1/2 -translate-x-1/2 w-96 rounded-2xl border shadow-2xl overflow-hidden z-50
        ${isDark ? 'bg-gpt-input border-gpt-border' : 'bg-white border-gray-200'}`}
    >
      <div className="p-3 max-h-[70vh] overflow-y-auto">
        <h3 className={`text-sm font-semibold px-2 mb-3 ${isDark ? 'text-gpt-text' : 'text-gray-800'}`}>
          Choisir un modèle
        </h3>

        {Object.entries(grouped).map(([providerName, models]) => (
          <div key={providerName} className="mb-3">
            {/* Provider header */}
            <div className="flex items-center gap-2 px-2 mb-1">
              <span className={`text-[10px] font-semibold uppercase tracking-wider
                ${isDark ? 'text-gpt-text-secondary/50' : 'text-gray-400'}`}>
                {providerName}
              </span>
              <div className={`flex-1 h-px ${isDark ? 'bg-gpt-border/30' : 'bg-gray-100'}`} />
            </div>

            {/* Models */}
            <div className="space-y-0.5">
              {models.map(model => (
                <button
                  key={model.id}
                  onClick={() => onSelect(model.id)}
                  className={`flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-left transition-colors
                    ${currentModel === model.id
                      ? isDark ? 'bg-gpt-hover' : 'bg-gray-100'
                      : isDark ? 'hover:bg-gpt-hover/50' : 'hover:bg-gray-50'
                    }`}
                >
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <Sparkles
                      size={15}
                      className={currentModel === model.id ? 'text-gpt-green' : 'text-gpt-text-secondary/50'}
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className={`text-sm font-medium ${isDark ? 'text-gpt-text' : 'text-gray-800'}`}>
                        {model.name}
                      </span>
                      {model.isFree && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gpt-green/10 text-gpt-green font-medium border border-gpt-green/20">
                          FREE
                        </span>
                      )}
                      {model.noStreaming && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-yellow-500/10 text-yellow-400 font-medium border border-yellow-500/20">
                          NO STREAM
                        </span>
                      )}
                    </div>
                    <p className={`text-xs truncate mt-0.5 ${isDark ? 'text-gpt-text-secondary/60' : 'text-gray-400'}`}>
                      {model.description}
                    </p>
                    {model.contextLength && (
                      <p className={`text-[10px] mt-0.5 ${isDark ? 'text-gpt-text-secondary/40' : 'text-gray-300'}`}>
                        Contexte : {(model.contextLength / 1000).toFixed(0)}k tokens
                      </p>
                    )}
                  </div>

                  {/* Check */}
                  {currentModel === model.id && (
                    <Check size={15} className="text-gpt-green flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
