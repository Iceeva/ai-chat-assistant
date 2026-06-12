import { useAdminStore } from '@/store/useAdminStore';
import { useUIStore } from '@/store/useUIStore';
import toast from 'react-hot-toast';

export default function Settings() {
  const {
    temperature, topP, maxTokens, streamingEnabled, systemPrompt,
    appName, maintenanceMode,
    setTemperature, setTopP, setMaxTokens, setStreamingEnabled,
    setSystemPrompt, setAppName, setMaintenanceMode,
  } = useAdminStore();
  const { theme, toggleTheme } = useUIStore();
  const isDark = theme === 'dark';

  const inputClass = `w-full rounded-xl px-3 py-2 text-sm outline-none border
    ${isDark ? 'bg-gpt-sidebar border-gpt-border text-gpt-text' : 'bg-white border-gray-200 text-gray-800'}`;

  const labelClass = `block text-xs font-medium mb-1.5 ${isDark ? 'text-gpt-text-secondary' : 'text-gray-500'}`;

  return (
    <div className="space-y-8">
      {/* AI Parameters */}
      <section>
        <h3 className="font-semibold text-sm mb-4">Paramètres IA</h3>
        <div className="space-y-4">
          <div>
            <label className={labelClass}>Température : {temperature}</label>
            <input
              type="range" min="0" max="2" step="0.1" value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="w-full accent-gpt-green"
            />
            <div className="flex justify-between text-[10px] text-gpt-text-secondary/50">
              <span>Précis (0)</span><span>Créatif (2)</span>
            </div>
          </div>

          <div>
            <label className={labelClass}>Top P : {topP}</label>
            <input
              type="range" min="0" max="1" step="0.05" value={topP}
              onChange={(e) => setTopP(parseFloat(e.target.value))}
              className="w-full accent-gpt-green"
            />
          </div>

          <div>
            <label className={labelClass}>Max Tokens</label>
            <input
              type="number" value={maxTokens} min={256} max={32768}
              onChange={(e) => setMaxTokens(parseInt(e.target.value) || 4096)}
              className={inputClass}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Streaming</p>
              <p className={`text-xs ${isDark ? 'text-gpt-text-secondary/60' : 'text-gray-400'}`}>
                Afficher la réponse en temps réel
              </p>
            </div>
            <button
              onClick={() => setStreamingEnabled(!streamingEnabled)}
              className={`relative w-11 h-6 rounded-full transition-colors
                ${streamingEnabled ? 'bg-gpt-green' : isDark ? 'bg-gpt-border' : 'bg-gray-300'}`}
            >
              <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform
                ${streamingEnabled ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
            </button>
          </div>
        </div>
      </section>

      {/* System Prompt */}
      <section>
        <h3 className="font-semibold text-sm mb-4">Prompt Système Global</h3>
        <textarea
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
          rows={5}
          className={`${inputClass} resize-none`}
          placeholder="Instructions système pour l'IA..."
        />
      </section>

      {/* Application */}
      <section>
        <h3 className="font-semibold text-sm mb-4">Application</h3>
        <div className="space-y-4">
          <div>
            <label className={labelClass}>Nom de l'application</label>
            <input
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Thème</p>
              <p className={`text-xs ${isDark ? 'text-gpt-text-secondary/60' : 'text-gray-400'}`}>
                {theme === 'dark' ? 'Mode sombre' : 'Mode clair'}
              </p>
            </div>
            <button
              onClick={toggleTheme}
              className={`px-4 py-2 rounded-xl text-sm ${isDark ? 'bg-gpt-border hover:bg-gpt-hover' : 'bg-gray-200 hover:bg-gray-300'}`}
            >
              {isDark ? '☀️ Mode clair' : '🌙 Mode sombre'}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Mode maintenance</p>
              <p className={`text-xs ${isDark ? 'text-gpt-text-secondary/60' : 'text-gray-400'}`}>
                Désactiver l'envoi de messages
              </p>
            </div>
            <button
              onClick={() => { setMaintenanceMode(!maintenanceMode); toast.success(maintenanceMode ? 'Mode maintenance désactivé' : 'Mode maintenance activé'); }}
              className={`relative w-11 h-6 rounded-full transition-colors
                ${maintenanceMode ? 'bg-red-500' : isDark ? 'bg-gpt-border' : 'bg-gray-300'}`}
            >
              <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform
                ${maintenanceMode ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
            </button>
          </div>
        </div>
      </section>

      {/* Security Info */}
      <section>
        <h3 className="font-semibold text-sm mb-4">Sécurité</h3>
        <div className="space-y-2">
          {[
            { label: 'Clé API', desc: 'Stockée dans .env, jamais exposée côté client en prod', status: '✅' },
            { label: 'Retry automatique', desc: 'Jusqu\'à 2 tentatives sur erreur réseau', status: '✅' },
            { label: 'Protection spam', desc: 'Désactivation envoi pendant le streaming', status: '✅' },
            { label: 'Debounce', desc: 'Protection contre les envois multiples', status: '✅' },
            { label: 'localStorage', desc: 'Données stockées localement uniquement', status: '✅' },
          ].map((item, i) => (
            <div key={i} className={`flex items-center gap-3 p-3 rounded-xl text-sm
              ${isDark ? 'bg-gpt-hover/30' : 'bg-gray-50'}`}>
              <span>{item.status}</span>
              <div className="flex-1">
                <p className="font-medium text-xs">{item.label}</p>
                <p className={`text-[11px] ${isDark ? 'text-gpt-text-secondary/50' : 'text-gray-400'}`}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
