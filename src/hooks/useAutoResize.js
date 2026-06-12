import { useCallback, useEffect, useRef } from 'react';

/**
 * Auto-resize textarea to fit content.
 */
export default function useAutoResize(maxHeight = 200) {
  const ref = useRef(null);

  const resize = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    const scrollHeight = el.scrollHeight;
    el.style.height = Math.min(scrollHeight, maxHeight) + 'px';
    el.style.overflowY = scrollHeight > maxHeight ? 'auto' : 'hidden';
  }, [maxHeight]);

  useEffect(() => {
    resize();
  }, [resize]);

  return { ref, resize };
}
