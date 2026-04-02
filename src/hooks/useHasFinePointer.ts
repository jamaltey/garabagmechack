import { useEffect, useState } from 'react';

export function useHasFinePointer() {
  const [hasFinePointer, setHasFinePointer] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    return window.matchMedia('(pointer: fine)').matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const updatePointerMode = () => setHasFinePointer(mediaQuery.matches);

    updatePointerMode();
    mediaQuery.addEventListener('change', updatePointerMode);

    return () => mediaQuery.removeEventListener('change', updatePointerMode);
  }, []);

  return hasFinePointer;
}
