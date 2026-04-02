import { useEffect, useRef } from 'react';

import { useHasFinePointer } from '../hooks/useHasFinePointer';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasFinePointer = useHasFinePointer();
  const enabled = hasFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled || !glowRef.current) {
      return undefined;
    }

    const updatePosition = (event: PointerEvent) => {
      const node = glowRef.current;

      if (!node) {
        return;
      }

      node.style.left = `${event.clientX}px`;
      node.style.top = `${event.clientY}px`;
    };

    window.addEventListener('pointermove', updatePosition, { passive: true });

    return () => window.removeEventListener('pointermove', updatePosition);
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return <div ref={glowRef} className="cursor-glow" aria-hidden="true" />;
}
