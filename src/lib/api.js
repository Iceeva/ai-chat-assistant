// Placeholder for optional backend proxy.
// Currently all API calls go directly to OpenRouter from the browser.
// To add a backend proxy, update the OPENROUTER_API_URL in constants.js
// to point to your backend endpoint.

export const API_BASE = import.meta.env.VITE_API_BASE || '';

export async function fetchWithRetry(url, options = {}, retries = 2) {
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url, options);
      if (res.ok) return res;
      if (i === retries) throw new Error(`HTTP ${res.status}`);
    } catch (err) {
      if (i === retries) throw err;
      await new Promise(r => setTimeout(r, 1000 * (i + 1)));
    }
  }
}
