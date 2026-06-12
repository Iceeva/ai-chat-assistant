import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';

export default function Modal({ isOpen, onClose, title, children, maxWidth = 'max-w-lg' }) {
  const { theme } = useUIStore();
  const isDark = theme === 'dark';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay" onClick={onClose}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${maxWidth} rounded-2xl border shadow-2xl
              ${isDark ? 'bg-gpt-input border-gpt-border' : 'bg-white border-gray-200'}`}
          >
            {/* Header */}
            <div className={`flex items-center justify-between px-6 py-4 border-b
              ${isDark ? 'border-gpt-border/50' : 'border-gray-100'}`}>
              <h2 className="text-base font-semibold">{title}</h2>
              <button
                onClick={onClose}
                className={`p-1.5 rounded-lg transition-colors
                  ${isDark ? 'hover:bg-gpt-hover' : 'hover:bg-gray-100'}`}
              >
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="px-6 py-4 max-h-[70vh] overflow-y-auto">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
