<div align="center">

# 🤖 AI Chat Assistant

**Interface de chat IA moderne, multi-providers et open-source**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Démo](#) · [Installation](#-installation-rapide) · [Configuration](#-configuration) · [Providers](#-providers-supportés)

</div>

---

## ✨ Présentation

AI Chat Assistant est une interface de chat complète inspirée de ChatGPT, construite avec **React + Vite**. Elle supporte **9 providers IA** (OpenAI, Anthropic, Groq, DeepSeek, Mistral, Google Gemini, Together AI, Cohere et OpenRouter) avec un moteur de streaming SSE unifié.

Conçu pour être déployé en quelques minutes, entièrement configurable via variables d'environnement, sans backend requis.

---

## 🖼️ Aperçu

```
┌─────────────────────────────────────────────────────────────┐
│  ☰  AI Assistant              [Modèle ▾]          [⚙️] [◑]  │
├──────────────┬──────────────────────────────────────────────┤
│              │                                              │
│  + Nouveau   │     Bonjour, comment puis-je vous           │
│    chat      │     aider aujourd'hui ?                      │
│              │                                              │
│  Aujourd'hui │  ┌─────────────────────────────────────┐    │
│  > Chat #1   │  │ 💬 Envoyer un message...   📎  ➤   │    │
│  > Chat #2   │  └─────────────────────────────────────┘    │
│              │                                              │
└──────────────┴──────────────────────────────────────────────┘
```

---

## 🚀 Fonctionnalités

### Chat
- **Streaming en temps réel** — les réponses s'affichent token par token via SSE
- **Rendu Markdown complet** — titres, listes, tableaux, blocs de code avec coloration syntaxique
- **Copie de code en un clic** — bouton copy sur chaque bloc de code
- **Arrêt du streaming** — interrompez une réponse à tout moment
- **Régénération de réponse** — relancez la dernière réponse en un clic
- **Édition de messages** — modifiez un message utilisateur et relancez depuis ce point
- **Glisser-déposer de fichiers** — déposez un `.txt`, `.json`, `.py`, `.js`... directement dans le chat
- **Gestion des erreurs** — retry automatique (×2) avec message d'erreur explicite

### Conversations
- **Historique persistant** — sauvegarde automatique dans `localStorage`
- **Titrage automatique** — le titre de la conversation est généré à partir du premier message
- **Recherche globale** — recherchez dans toutes vos conversations (`Ctrl+K`)
- **Suppression & renommage** — gestion complète des conversations depuis la sidebar
- **Système prompt par conversation** — personnalisez l'instruction système conversation par conversation

### Interface
- **Thème dark / light** — bascule en un clic, persisté entre sessions
- **Sidebar responsive** — repliable sur mobile et desktop
- **Sélecteur de modèles** — modèles groupés par provider avec description et taille de contexte
- **Animations fluides** — transitions via Framer Motion
- **Raccourcis clavier** — navigation rapide sans souris (voir tableau ci-dessous)

### Administration
- **Dashboard de monitoring** — suivi des requêtes, tokens consommés, temps de réponse moyen, erreurs
- **Gestion des modèles** — ajout de modèles personnalisés, activation/désactivation
- **Paramètres IA** — température, Top-P, max tokens, prompt système global
- **Mode maintenance** — désactive l'interface pour les utilisateurs

---

## 🔌 Providers supportés

| Provider | Modèles inclus | Clé requise | Gratuit |
|---|---|---|---|
| **OpenRouter** | Venice 24B, Llama 3.1 8B, Mistral 7B, Gemma 2 9B, Qwen 2 7B, Nemotron 70B | `VITE_OPENROUTER_API_KEY` | ✅ (modèles `:free`) |
| **OpenAI** | GPT-4o, GPT-4o mini, GPT-4 Turbo, GPT-3.5 Turbo, o1 mini | `VITE_OPENAI_API_KEY` | ❌ |
| **Anthropic** | Claude 3.5 Sonnet, Claude 3.5 Haiku, Claude 3 Opus, Claude 3 Haiku | `VITE_ANTHROPIC_API_KEY` | ❌ |
| **Groq** | Llama 3.3 70B, Llama 3.1 8B Instant, Mixtral 8x7B, Gemma 2 9B | `VITE_GROQ_API_KEY` | ✅ (tier gratuit) |
| **DeepSeek** | DeepSeek V3, DeepSeek R1 | `VITE_DEEPSEEK_API_KEY` | ❌ (très bon marché) |
| **Mistral AI** | Mistral Large, Mistral Small, Codestral, Mixtral 8x22B | `VITE_MISTRAL_API_KEY` | ❌ |
| **Google** | Gemini 2.0 Flash, Gemini 1.5 Pro, Gemini 1.5 Flash, Gemini 1.5 Flash 8B | `VITE_GOOGLE_API_KEY` | ✅ (Flash 8B) |
| **Together AI** | Llama 3 70B, Mixtral 8x7B | `VITE_TOGETHER_API_KEY` | ❌ |
| **Cohere** | Command A, Command R+, Command R, Command R7B | `VITE_COHERE_API_KEY` | ❌ |

> **Conseil débutant :** commencez avec **Groq** (gratuit, ultra-rapide) ou les modèles **OpenRouter `:free`** — aucune carte bancaire nécessaire.

---

## 📦 Installation rapide

### Prérequis

- [Node.js](https://nodejs.org) ≥ 18
- npm ≥ 9 (ou yarn / pnpm)
- Une clé API pour au moins un provider (voir tableau ci-dessus)

### Étapes

```bash
# 1. Cloner le dépôt
git clone https://github.com/Iceeva/ai-chat-assistant.git
cd ai-chat-assistant

# 2. Installer les dépendances
npm install

# 3. Configurer les variables d'environnement
cp .env.example .env

# 4. Ajouter vos clés API dans .env (voir section Configuration)

# 5. Lancer en développement
npm run dev
```

L'application sera disponible sur **http://localhost:5173**

---

## ⚙️ Configuration

Copiez `.env.example` en `.env` et renseignez uniquement les clés des providers que vous souhaitez utiliser.

```env
# ── OpenRouter (modèles gratuits disponibles) ───────
VITE_OPENROUTER_API_KEY=sk-or-v1-...

# ── OpenAI ──────────────────────────────────────────
VITE_OPENAI_API_KEY=sk-...

# ── Anthropic (Claude) ──────────────────────────────
VITE_ANTHROPIC_API_KEY=sk-ant-...

# ── Groq (ultra-rapide, tier gratuit) ───────────────
VITE_GROQ_API_KEY=gsk_...

# ── DeepSeek ────────────────────────────────────────
VITE_DEEPSEEK_API_KEY=sk-...

# ── Mistral AI ──────────────────────────────────────
VITE_MISTRAL_API_KEY=...

# ── Google Gemini ───────────────────────────────────
VITE_GOOGLE_API_KEY=AIza...

# ── Together AI ─────────────────────────────────────
VITE_TOGETHER_API_KEY=...

# ── Cohere ──────────────────────────────────────────
VITE_COHERE_API_KEY=...

# ── Application ─────────────────────────────────────
VITE_APP_NAME=AI Assistant
VITE_DEFAULT_MODEL=cognitivecomputations/dolphin-mistral-24b-venice-edition:free
```

> ⚠️ Les clés API sont utilisées **directement depuis le navigateur**. Ne déployez pas cette application sur un serveur public sans ajouter une couche d'authentification.

### Obtenir les clés API

| Provider | URL |
|---|---|
| OpenRouter | https://openrouter.ai/keys |
| OpenAI | https://platform.openai.com/api-keys |
| Anthropic | https://console.anthropic.com/keys |
| Groq | https://console.groq.com/keys |
| DeepSeek | https://platform.deepseek.com/api_keys |
| Mistral AI | https://console.mistral.ai/api-keys |
| Google | https://aistudio.google.com/apikey |
| Together AI | https://api.together.ai/settings/api-keys |
| Cohere | https://dashboard.cohere.com/api-keys |

---

## 🏗️ Architecture

```
src/
├── api/
│   └── multiProvider.js     # Client HTTP universel (9 providers)
├── components/
│   ├── admin/               # Dashboard, monitoring, paramètres
│   ├── chat/                # ChatArea, MessageBubble, TypingIndicator
│   ├── layout/              # AppLayout, Header
│   ├── sidebar/             # Sidebar, ConversationItem, UserMenu
│   └── ui/                  # Button, Modal, ModelSelector, Toast
├── config/
│   ├── constants.js         # Constantes globales, raccourcis clavier
│   └── models.js            # Catalogue des modèles par provider
├── hooks/
│   ├── useAutoResize.js     # Textarea auto-resize
│   ├── useAutoScroll.js     # Scroll automatique en bas
│   ├── useKeyboardShortcuts.js
│   └── useStreamResponse.js # Hook de streaming
├── services/
│   └── chatService.js       # Orchestration envoi/réception messages
├── store/
│   ├── useAdminStore.js     # État administration (Zustand + persist)
│   ├── useChatStore.js      # État conversations (Zustand + persist)
│   └── useUIStore.js        # État interface (thème, sidebar…)
└── utils/
    ├── helpers.js
    └── storage.js
```

### Flux d'une requête

```
Utilisateur tape → ChatArea.jsx
  → chatService.js (résout provider depuis models.js)
    → multiProvider.js (construit la requête selon le provider)
      → API provider (streaming SSE)
        → onChunk() → updateMessage() → rendu React
```

---

## ⌨️ Raccourcis clavier

| Raccourci | Action |
|---|---|
| `Ctrl + Shift + N` | Nouvelle conversation |
| `Ctrl + Shift + B` | Afficher/masquer la sidebar |
| `Ctrl + K` | Ouvrir la recherche |
| `Ctrl + Shift + D` | Basculer dark/light mode |
| `/` | Focus sur l'input de chat |
| `Escape` | Fermer les modales / recherche |
| `Enter` | Envoyer le message |
| `Shift + Enter` | Saut de ligne dans l'input |

---

## 🛠️ Stack technique

| Catégorie | Technologie |
|---|---|
| Framework | React 18 |
| Build | Vite 5 |
| Style | TailwindCSS 3 |
| État global | Zustand (avec persist middleware) |
| Routing | React Router v6 |
| Animations | Framer Motion |
| Markdown | react-markdown + remark-gfm |
| Coloration syntaxique | react-syntax-highlighter |
| Icônes | lucide-react |
| Notifications | react-hot-toast |
| HTTP | Fetch API natif (streaming SSE) |

---

## 🚢 Déploiement

### Vercel (recommandé)

```bash
npm install -g vercel
vercel --prod
```

Ajoutez vos variables d'environnement dans **Settings → Environment Variables** sur le dashboard Vercel.

### Netlify

```bash
npm run build
# Déposez le dossier dist/ sur Netlify, ou connectez le repo
```

### Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
```

```bash
docker build -t ai-chat-assistant .
docker run -p 80:80 ai-chat-assistant
```

> ⚠️ Pour Docker, les variables `VITE_*` doivent être définies **au moment du build** (`docker build --build-arg VITE_OPENROUTER_API_KEY=sk-...`), pas à l'exécution.

### Build manuel

```bash
npm run build
# Le dossier dist/ est prêt à être servi par n'importe quel serveur statique
```

---

## 🔧 Personnalisation

### Ajouter un modèle personnalisé

Dans `src/config/models.js`, ajoutez une entrée au tableau `AVAILABLE_MODELS` :

```js
{
  id: 'mon-modele-custom',        // ID exact attendu par l'API
  name: 'Mon Modèle',             // Nom affiché dans le sélecteur
  provider: 'Mon Provider',       // Nom affiché (groupement UI)
  apiProvider: 'openai',          // Client à utiliser (openai/anthropic/groq/…)
  description: 'Description courte',
  contextLength: 128000,
  isFree: false,
}
```

### Ajouter un nouveau provider

Dans `src/api/multiProvider.js` :

1. Ajoutez la clé dans `API_KEYS`
2. Ajoutez l'endpoint dans `ENDPOINTS` (ou gérez-le dans une fonction `build*Request`)
3. Créez une fonction `buildMonProviderRequest()` si le format diffère d'OpenAI
4. Créez un parser `parseMonProviderChunk()` si le format SSE diffère
5. Branchez tout dans `streamChatCompletion()` et `chatCompletion()`

### Modifier le prompt système par défaut

Dans `src/config/constants.js` :

```js
export const DEFAULT_SYSTEM_PROMPT = `Votre prompt système ici...`;
```

---

## ❓ FAQ

**Q : Les clés API sont-elles sécurisées ?**
Les clés `VITE_*` sont embarquées dans le bundle JavaScript côté client. Pour une utilisation personnelle ou interne, c'est acceptable. Pour un déploiement public, ajoutez un proxy backend qui cache les clés.

**Q : Puis-je utiliser plusieurs providers en même temps ?**
Oui. Chaque conversation utilise le modèle sélectionné au moment de son démarrage. Vous pouvez changer de modèle entre les conversations librement.

**Q : L'historique est-il synchronisé entre appareils ?**
Non, l'historique est stocké dans le `localStorage` du navigateur. Pour une synchronisation multi-appareils, il faudrait ajouter un backend (Supabase, Firebase, etc.).

**Q : Comment désactiver un provider ?**
Laissez simplement sa clé vide dans le `.env`. Si vous tentez d'utiliser un modèle de ce provider, une erreur explicite s'affichera dans le chat.

**Q : Le streaming ne fonctionne pas avec certains modèles OpenAI (o1) ?**
Certains modèles comme `o1-mini` ne supportent pas le streaming. Ils sont marqués `noStreaming: true` dans `models.js` et basculent automatiquement en mode non-streaming.

---

## 🤝 Contribution

Les contributions sont les bienvenues !

```bash
# Fork → Clone → Branche
git checkout -b feature/ma-fonctionnalite

# Développement + tests
npm run dev

# Commit conventionnel
git commit -m "feat: ajout support provider XYZ"

# Pull Request
```

---

## 📄 Licence

MIT — voir le fichier [LICENSE](LICENSE) pour les détails.

---

## 📄 AUTHORS

AUTHORS — voir le fichier [AUTHORS](AUTHORS) pour les détails.

---
