import { useAdminStore } from '@/store/useAdminStore';
import { useChatStore } from '@/store/useChatStore';
import { useUIStore } from '@/store/useUIStore';
import { formatNumber, estimateTokens } from '@/utils/helpers';
import { Activity, MessageSquare, HardDrive, Clock, Zap, RefreshCw } from 'lucide-react';
import { getStorageUsage } from '@/utils/storage';

export default function Monitoring() {
  const { stats, resetStats } = useAdminStore();
  const { conversations } = useChatStore();
  const { theme } = useUIStore();
  const isDark = theme === 'dark';

  const totalMessages = conversations.reduce((acc, c) => acc + c.messages.length, 0);
  const storageKB = Math.round(getStorageUsage() / 1024);

  const rows = [
    { icon: MessageSquare, label: 'Conversations totales', value: formatNumber(conversations.length) },
    { icon: MessageSquare, label: 'Messages totaux', value: formatNumber(totalMessages) },
    { icon: Zap, label: 'Requêtes API', value: formatNumber(stats.totalRequests) },
    { icon: Zap, label: 'Tokens utilisés', value: formatNumber(stats.totalTokensUsed) },
    { icon: Activity, label: 'Coût estimé', value: `$${(stats.totalTokensUsed * 0.000001).toFixed(6)}` },
    { icon: Clock, label: 'Temps de réponse moyen', value: `${stats.avgResponseTime}ms` },
    { icon: Activity, label: 'Erreurs API', value: formatNumber(stats.totalErrors) },
    { icon: HardDrive, label: 'Stockage local', value: `${storageKB} KB` },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Table */}
      <div className={`rounded-xl border overflow-hidden
        ${isDark ? 'border-gpt-border/30' : 'border-gray-200'}`}>
        {rows.map((row, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 px-4 py-3 text-sm
              ${i !== rows.length - 1 ? isDark ? 'border-b border-gpt-border/20' : 'border-b border-gray-100' : ''}
              ${isDark ? 'hover:bg-gpt-hover/30' : 'hover:bg-gray-50'}`}
          >
            <row.icon size={14} className="text-gpt-text-secondary/50 flex-shrink-0" />
            <span className={`flex-1 ${isDark ? 'text-gpt-text-secondary' : 'text-gray-600'}`}>{row.label}</span>
            <span className="font-medium">{row.value}</span>
          </div>
        ))}
      </div>

      {/* Response Times */}
      {stats.responseTimes.length > 0 && (
        <div className={`stat-card ${isDark ? '' : 'bg-gray-50 border-gray-200'}`}>
          <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
            <Clock size={14} className="text-cyan-400" />
            Temps de réponse récents (ms)
          </h3>
          <div className="flex items-end gap-1 h-16">
            {stats.responseTimes.slice(-30).map((time, i) => (
              <div
                key={i}
                className="flex-1 bg-cyan-500/20 hover:bg-cyan-500/40 rounded-t transition-colors relative group"
                style={{ height: `${Math.min((time / Math.max(...stats.responseTimes.slice(-30))) * 100, 100)}%`, minHeight: '2px' }}
              >
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 hidden group-hover:block
                  bg-gpt-sidebar text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap">
                  {time}ms
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reset */}
      <button
        onClick={() => { if (confirm('Réinitialiser les statistiques ?')) resetStats(); }}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-colors
          ${isDark ? 'bg-gpt-border/50 hover:bg-gpt-hover text-gpt-text-secondary' : 'bg-gray-200 hover:bg-gray-300 text-gray-600'}`}
      >
        <RefreshCw size={14} /> Réinitialiser les stats
      </button>
    </div>
  );
}
