import { useEffect, useRef } from 'react';

export function useAutoReveal(triggerKey?: string | number) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof window === 'undefined') return;

    const candidates = Array.from(
      root.querySelectorAll<HTMLElement>(
        'header, section, article, .grid > *, ul > li, [data-auto-reveal]'
      )
    );

    const targets = candidates.filter(
      (el) =>
        !candidates.some(
          (other) => other !== el && el.contains(other)
        )
    );

    if (targets.length === 0) return;

    const revealElement = (el: HTMLElement, delayMs = 0) => {
      el.style.transitionDelay = delayMs > 0 ? `${delayMs}ms` : '0ms';
      el.setAttribute('data-reveal', 'visible');
    };

    const revealAllImmediately = () => {
      targets.forEach((el) => {
        el.style.transitionDelay = '0ms';
        el.setAttribute('data-reveal', 'visible');
      });
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      revealAllImmediately();
      return;
    }

    const viewportCutoff = window.innerHeight * 0.94;
    const pendingTargets: HTMLElement[] = [];

    targets.forEach((el) => {
      if (el.getAttribute('data-reveal') === 'visible') return;
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportCutoff) {
        revealElement(el);
      } else {
        el.setAttribute('data-reveal', 'pending');
        pendingTargets.push(el);
      }
    });

    if (pendingTargets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleBatch = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement);

        visibleBatch.forEach((el, index) => {
          const delayMs = Math.min(index * 120, 480);
          revealElement(el, delayMs);
          observer.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    pendingTargets.forEach((el) => observer.observe(el));

    window.addEventListener('beforeprint', revealAllImmediately);

    return () => {
      observer.disconnect();
      window.removeEventListener('beforeprint', revealAllImmediately);
    };
  }, [triggerKey]);

  return containerRef;
}
