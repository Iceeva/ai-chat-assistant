import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import { useAdminStore } from '@/store/useAdminStore';

export default function WelcomeScreen({ suggestions, onSuggestionClick }) {
  const { theme } = useUIStore();
  const { appName } = useAdminStore();
  const isDark = theme === 'dark';

  return (
    <div className="flex flex-col items-center justify-center min-h-full px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center max-w-xl"
      >
        {/* Logo */}
        <motion.div
          initial={{ y: -10 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="w-12 h-12 mx-auto rounded-full bg-gpt-green/10 flex items-center justify-center mb-4">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-gpt-green">
              <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729z"/>
            </svg>
          </div>
          <h1 className={`text-2xl font-semibold ${isDark ? 'text-gpt-text' : 'text-gray-800'}`}>
            Comment puis-je vous aider ?
          </h1>
        </motion.div>

        {/* Suggestion cards */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8"
        >
          {suggestions.map((suggestion, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSuggestionClick(suggestion)}
              className={`text-left rounded-2xl border p-4 text-sm transition-colors
                ${isDark
                  ? 'border-gpt-border/50 hover:border-gpt-border hover:bg-gpt-hover/30 text-gpt-text-secondary'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600'
                }`}
            >
              {suggestion}
            </motion.button>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
