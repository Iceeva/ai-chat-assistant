// ═══════════════════════════════════════════════════
// Local Storage Helpers
// ═══════════════════════════════════════════════════

export function getItem(key, fallback = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('localStorage full or unavailable:', e);
  }
}

export function removeItem(key) {
  try {
    localStorage.removeItem(key);
  } catch {}
}

/**
 * Get estimated storage usage.
 */
export function getStorageUsage() {
  let total = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    total += (localStorage.getItem(key) || '').length;
  }
  return total; // in characters (roughly bytes for ASCII)
}
