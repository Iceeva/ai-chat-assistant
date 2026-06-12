import { useEffect } from 'react';
import AppRoutes from './routes/AppRoutes';
import { useUIStore } from './store/useUIStore';
import useKeyboardShortcuts from './hooks/useKeyboardShortcuts';

export default function App() {
  const { theme } = useUIStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.classList.toggle('light', theme === 'light');
  }, [theme]);

  useKeyboardShortcuts();

  return <AppRoutes />;
}
