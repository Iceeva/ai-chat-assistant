import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, BarChart3, Bot, Activity, Settings as SettingsIcon } from 'lucide-react';
import { useUIStore } from '@/store/useUIStore';
import Header from '@/components/layout/Header';
import AdminDashboard from '@/components/admin/AdminDashboard';
import ModelManager from '@/components/admin/ModelManager';
import Monitoring from '@/components/admin/Monitoring';
import Settings from '@/components/admin/Settings';

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'models', label: 'Modèles IA', icon: Bot },
  { id: 'monitoring', label: 'Monitoring', icon: Activity },
  { id: 'settings', label: 'Paramètres', icon: SettingsIcon },
];

export default function AdminPage() {
  const navigate = useNavigate();
  const { theme } = useUIStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const isDark = theme === 'dark';

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <AdminDashboard />;
      case 'models': return <ModelManager />;
      case 'monitoring': return <Monitoring />;
      case 'settings': return <Settings />;
      default: return <AdminDashboard />;
    }
  };

  return (
    <>
      <Header />
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
          {/* Back + Title */}
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => navigate('/')}
              className={`p-2 rounded-xl transition-colors
                ${isDark ? 'hover:bg-gpt-hover' : 'hover:bg-gray-100'}`}
            >
              <ArrowLeft size={18} />
            </button>
            <h1 className="text-xl font-bold">Administration</h1>
          </div>

          {/* Tabs */}
          <div className={`flex gap-1 mb-8 p-1 rounded-2xl
            ${isDark ? 'bg-gpt-sidebar' : 'bg-gray-100'}`}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 flex-1 justify-center px-4 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${activeTab === tab.id
                    ? isDark
                      ? 'bg-gpt-input text-white shadow-sm'
                      : 'bg-white text-gray-900 shadow-sm'
                    : isDark
                      ? 'text-gpt-text-secondary hover:text-gpt-text'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
              >
                <tab.icon size={14} />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15 }}
          >
            {renderContent()}
          </motion.div>
        </div>
      </div>
    </>
  );
}
