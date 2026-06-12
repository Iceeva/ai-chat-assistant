// ═══════════════════════════════════════════════════
// Utility Helpers
// ═══════════════════════════════════════════════════

/**
 * Format a timestamp to relative or absolute time.
 */
export function formatTime(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'À l\'instant';
  if (minutes < 60) return `il y a ${minutes}min`;
  if (hours < 24) return `il y a ${hours}h`;
  if (days < 7) return `il y a ${days}j`;

  return new Date(timestamp).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
  });
}

/**
 * Group conversations by date.
 */
export function groupConversationsByDate(conversations) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const yesterday = today - 86400000;
  const weekAgo = today - 7 * 86400000;
  const monthAgo = today - 30 * 86400000;

  const groups = {
    'Aujourd\'hui': [],
    'Hier': [],
    '7 derniers jours': [],
    '30 derniers jours': [],
    'Plus ancien': [],
  };

  // Sort: pinned first, then by updatedAt
  const sorted = [...conversations].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return b.updatedAt - a.updatedAt;
  });

  sorted.forEach(conv => {
    const t = conv.updatedAt || conv.createdAt;
    if (t >= today) groups['Aujourd\'hui'].push(conv);
    else if (t >= yesterday) groups['Hier'].push(conv);
    else if (t >= weekAgo) groups['7 derniers jours'].push(conv);
    else if (t >= monthAgo) groups['30 derniers jours'].push(conv);
    else groups['Plus ancien'].push(conv);
  });

  // Remove empty groups
  return Object.entries(groups).filter(([, convs]) => convs.length > 0);
}

/**
 * Copy text to clipboard.
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  }
}

/**
 * Generate a random ID.
 */
export function randomId() {
  return Math.random().toString(36).substring(2, 15);
}

/**
 * Truncate text.
 */
export function truncate(text, length = 50) {
  if (!text || text.length <= length) return text;
  return text.substring(0, length) + '...';
}

/**
 * Format file size.
 */
export function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

/**
 * Estimate token count (rough).
 */
export function estimateTokens(text) {
  return Math.ceil(text.length / 4);
}

/**
 * Format number with separators.
 */
export function formatNumber(n) {
  return new Intl.NumberFormat('fr-FR').format(n);
}
