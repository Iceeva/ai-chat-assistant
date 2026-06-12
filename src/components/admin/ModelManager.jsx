import { useState } from 'react';
import { Plus, Trash2, Star, Sparkles } from 'lucide-react';
import { useAdminStore } from '@/store/useAdminStore';
import { useUIStore } from '@/store/useUIStore';
import { AVAILABLE_MODELS } from '@/config/models';
import toast from 'react-hot-toast';

export default function ModelManager() {
  const {
    defaultModel, customModels, getAllModels,
    setDefaultModel, addCustomModel, removeCustomModel,
  } = useAdminStore();
  const { theme } = useUIStore();
  const isDark = theme === 'dark';

  const [showAdd, setShowAdd] = useState(false);
  const [newModel, setNewModel] = useState({ id: '', name: '', provider: '', description: '', contextLength: 4096 });

  const allModels = getAllModels();

  const handleAddModel = () => {
    if (!newModel.id || !newModel.name) {
      toast.error('ID et nom requis');
      return;
    }
    addCustomModel(newModel);
    setNewModel({ id: '', name: '', provider: '', description: '', contextLength: 4096 });
    setShowAdd(false);
    toast.success('Modèle ajouté');
  };

  return (
    <div className="space-y-6">
      {/* Models List */}
      <div className="space-y-2">
        {allModels.map(model => (
          <div key={model.id} className={`flex items-center gap-4 p-4 rounded-xl border transition-colors
            ${isDark ? 'bg-gpt-input/50 border-gpt-border/30 hover:border-gpt-border' : 'bg-gray-50 border-gray-200'}`}>
            <Sparkles size={18} className={model.id === defaultModel ? 'text-gpt-green' : 'text-gpt-text-secondary/40'} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-sm">{model.name}</span>
                {model.isFree && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gpt-green/10 text-gpt-green">FREE</span>
                )}
                {model.isCustom && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400">CUSTOM</span>
                )}
              </div>
              <p className={`text-xs mt-0.5 ${isDark ? 'text-gpt-text-secondary/60' : 'text-gray-400'}`}>
                {model.provider} · {model.id}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => { setDefaultModel(model.id); toast.success('Modèle par défaut mis à jour'); }}
                className={`p-2 rounded-lg transition-colors ${model.id === defaultModel
                  ? 'text-gpt-green' : isDark ? 'text-gpt-text-secondary/30 hover:text-gpt-text-secondary' : 'text-gray-300 hover:text-gray-500'}`}
                title="Définir par défaut"
              >
                <Star size={16} fill={model.id === defaultModel ? 'currentColor' : 'none'} />
              </button>
              {model.isCustom && (
                <button
                  onClick={() => { removeCustomModel(model.id); toast.success('Modèle supprimé'); }}
                  className="p-2 rounded-lg text-red-400/50 hover:text-red-400 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Custom Model */}
      {showAdd ? (
        <div className={`p-4 rounded-xl border space-y-3
          ${isDark ? 'bg-gpt-input/50 border-gpt-border/30' : 'bg-gray-50 border-gray-200'}`}>
          <h4 className="font-medium text-sm">Ajouter un modèle OpenRouter</h4>
          <input
            value={newModel.id}
            onChange={(e) => setNewModel({ ...newModel, id: e.target.value })}
            placeholder="ID OpenRouter (ex: meta-llama/llama-3.1-70b)"
            className={`w-full rounded-xl px-3 py-2 text-sm outline-none border
              ${isDark ? 'bg-gpt-sidebar border-gpt-border text-gpt-text' : 'bg-white border-gray-200'}`}
          />
          <input
            value={newModel.name}
            onChange={(e) => setNewModel({ ...newModel, name: e.target.value })}
            placeholder="Nom d'affichage"
            className={`w-full rounded-xl px-3 py-2 text-sm outline-none border
              ${isDark ? 'bg-gpt-sidebar border-gpt-border text-gpt-text' : 'bg-white border-gray-200'}`}
          />
          <input
            value={newModel.provider}
            onChange={(e) => setNewModel({ ...newModel, provider: e.target.value })}
            placeholder="Provider"
            className={`w-full rounded-xl px-3 py-2 text-sm outline-none border
              ${isDark ? 'bg-gpt-sidebar border-gpt-border text-gpt-text' : 'bg-white border-gray-200'}`}
          />
          <div className="flex gap-2">
            <button onClick={handleAddModel} className="px-4 py-2 bg-gpt-green text-white rounded-xl text-sm hover:bg-gpt-green-hover">
              Ajouter
            </button>
            <button onClick={() => setShowAdd(false)} className={`px-4 py-2 rounded-xl text-sm
              ${isDark ? 'bg-gpt-border hover:bg-gpt-hover' : 'bg-gray-200 hover:bg-gray-300'}`}>
              Annuler
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowAdd(true)}
          className={`flex items-center gap-2 w-full p-4 rounded-xl border border-dashed text-sm transition-colors
            ${isDark
              ? 'border-gpt-border/50 text-gpt-text-secondary hover:border-gpt-border hover:bg-gpt-hover/30'
              : 'border-gray-300 text-gray-500 hover:border-gray-400 hover:bg-gray-50'}`}
        >
          <Plus size={16} /> Ajouter un modèle personnalisé
        </button>
      )}
    </div>
  );
}
