import { useEffect, useState } from 'react';

import { cn } from '../lib/cn';

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 400);

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  return (
    <button
      type="button"
      className={cn(
        'bg-primary fixed right-4 bottom-4 z-40 flex h-12 w-12 items-center justify-center rounded-full text-lg font-black text-white shadow-[0_10px_30px_rgba(30,144,255,0.35)] transition-all duration-300 hover:-translate-y-1 md:right-8 md:bottom-8',
        isVisible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      )}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      ↑
    </button>
  );
}
