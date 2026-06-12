import { useNavigate } from 'react-router-dom';
import { Settings, Shield, Moon, Sun, HelpCircle } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';

export default function UserMenu({ onClose }) {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useUIStore();
  const isDark = theme === 'dark';

  const items = [
    { icon: isDark ? Sun : Moon, label: isDark ? 'Mode clair' : 'Mode sombre', action: toggleTheme },
    { icon: Settings, label: 'Paramètres', action: () => navigate('/admin') },
    { icon: Shield, label: 'Sécurité', action: () => navigate('/admin') },
  ];

  return (
    <div className={`absolute bottom-full left-0 right-0 mb-1 rounded-xl border shadow-xl py-1
      ${isDark ? 'bg-gpt-input border-gpt-border' : 'bg-white border-gray-200'}`}>
      {items.map((item, i) => (
        <button
          key={i}
          onClick={() => { item.action(); onClose(); }}
          className={`flex items-center gap-3 w-full px-3 py-2.5 text-sm transition-colors
            ${isDark ? 'hover:bg-gpt-hover text-gpt-text-secondary' : 'hover:bg-gray-50 text-gray-600'}`}
        >
          <item.icon size={16} />
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}
