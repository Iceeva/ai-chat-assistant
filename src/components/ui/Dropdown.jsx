import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';

export default function Dropdown({ trigger, items, align = 'right' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { theme } = useUIStore();
  const isDark = theme === 'dark';

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <div onClick={() => setOpen(!open)}>{trigger}</div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className={`absolute ${align === 'right' ? 'right-0' : 'left-0'} top-full mt-1 z-50
              min-w-48 rounded-xl border shadow-xl py-1 overflow-hidden
              ${isDark ? 'bg-gpt-input border-gpt-border' : 'bg-white border-gray-200'}`}
          >
            {items.map((item, i) =>
              item.divider ? (
                <div key={i} className={`border-t my-1 ${isDark ? 'border-gpt-border/50' : 'border-gray-100'}`} />
              ) : (
                <button
                  key={i}
                  onClick={() => { item.action?.(); setOpen(false); }}
                  className={`flex items-center gap-2 w-full px-3 py-2 text-sm transition-colors
                    ${item.danger ? 'text-red-400 hover:bg-red-500/10' :
                      isDark ? 'hover:bg-gpt-hover text-gpt-text-secondary' : 'hover:bg-gray-50 text-gray-600'}`}
                >
                  {item.icon && <item.icon size={14} />}
                  {item.label}
                </button>
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
