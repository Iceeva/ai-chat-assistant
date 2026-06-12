import { useEffect, useRef, useCallback, useState } from 'react';

/**
 * Smart auto-scroll: scrolls to bottom during streaming,
 * but respects user scroll-up.
 */
export default function useAutoScroll(deps = []) {
  const scrollRef = useRef(null);
  const bottomRef = useRef(null);
  const [userScrolled, setUserScrolled] = useState(false);

  const scrollToBottom = useCallback((smooth = true) => {
    bottomRef.current?.scrollIntoView({
      behavior: smooth ? 'smooth' : 'instant',
    });
    setUserScrolled(false);
  }, []);

  // Detect user scroll-up
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const atBottom = scrollHeight - scrollTop - clientHeight < 80;
      setUserScrolled(!atBottom);
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-scroll when deps change and user hasn't scrolled up
  useEffect(() => {
    if (!userScrolled) {
      scrollToBottom(false);
    }
  }, deps);

  return { scrollRef, bottomRef, scrollToBottom, userScrolled };
}
