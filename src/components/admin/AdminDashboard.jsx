import { useAdminStore } from '@/store/useAdminStore';
import { useUIStore } from '@/store/useUIStore';
import { formatNumber } from '@/utils/helpers';
import { BarChart3, Zap, Clock, AlertTriangle, MessageSquare, Activity, TrendingUp, Server } from 'lucide-react';

export default function AdminDashboard() {
  const { stats } = useAdminStore();
  const { theme } = useUIStore();
  const isDark = theme === 'dark';

  const cards = [
    { icon: MessageSquare, label: 'Total Requêtes', value: formatNumber(stats.totalRequests), color: 'text-blue-400', bg: 'bg-blue-500/10' },
    { icon: Zap, label: 'Tokens Utilisés', value: formatNumber(stats.totalTokensUsed), color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
    { icon: Clock, label: 'Temps Moyen', value: `${stats.avgResponseTime}ms`, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { icon: AlertTriangle, label: 'Erreurs', value: formatNumber(stats.totalErrors), color: 'text-red-400', bg: 'bg-red-500/10' },
    { icon: TrendingUp, label: 'Taux Succès', value: stats.totalRequests > 0 ? `${Math.round((1 - stats.totalErrors / stats.totalRequests) * 100)}%` : '100%', color: 'text-green-400', bg: 'bg-green-500/10' },
    { icon: Activity, label: 'Coût Estimé', value: `$${(stats.totalTokensUsed * 0.000001).toFixed(4)}`, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  ];

  // Last 7 days activity
  const last7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    last7Days.push({
      date: d.toLocaleDateString('fr-FR', { weekday: 'short' }),
      count: stats.requestsPerDay[key] || 0,
    });
  }
  const maxCount = Math.max(...last7Days.map(d => d.count), 1);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cards.map(card => (
          <div key={card.label} className={`stat-card ${isDark ? '' : 'bg-gray-50 border-gray-200'}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                <card.icon size={18} className={card.color} />
              </div>
            </div>
            <p className="text-xl font-bold">{card.value}</p>
            <p className={`text-xs mt-1 ${isDark ? 'text-gpt-text-secondary' : 'text-gray-500'}`}>{card.label}</p>
          </div>
        ))}
      </div>

      {/* Activity Chart */}
      <div className={`stat-card ${isDark ? '' : 'bg-gray-50 border-gray-200'}`}>
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <BarChart3 size={16} className="text-gpt-green" />
          Activité (7 derniers jours)
        </h3>
        <div className="flex items-end gap-2 h-32">
          {last7Days.map((day, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex items-end justify-center" style={{ height: '100px' }}>
                <div
                  className="w-full max-w-8 rounded-t-lg bg-gpt-green/20 hover:bg-gpt-green/40 transition-colors relative group"
                  style={{ height: `${Math.max((day.count / maxCount) * 100, 4)}%` }}
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 hidden group-hover:block
                    bg-gpt-sidebar text-xs px-2 py-1 rounded-lg whitespace-nowrap">
                    {day.count}
                  </div>
                </div>
              </div>
              <span className={`text-[10px] ${isDark ? 'text-gpt-text-secondary/50' : 'text-gray-400'}`}>
                {day.date}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Errors */}
      {stats.errors.length > 0 && (
        <div className={`stat-card ${isDark ? '' : 'bg-gray-50 border-gray-200'}`}>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle size={16} className="text-red-400" />
            Erreurs Récentes
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {stats.errors.slice(-10).reverse().map((err, i) => (
              <div key={i} className={`text-xs p-3 rounded-xl ${isDark ? 'bg-red-500/5 text-red-300' : 'bg-red-50 text-red-600'}`}>
                <span className="opacity-50">{new Date(err.timestamp).toLocaleString('fr-FR')}</span>
                <p className="mt-0.5">{err.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
