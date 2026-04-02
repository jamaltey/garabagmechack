import { useEffect, useState } from 'react';

export function useCountUp(target: number, shouldStart: boolean, duration = 1800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!shouldStart) {
      return undefined;
    }

    let animationFrame = 0;
    let startTime: number | null = null;

    const updateValue = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min((timestamp - startTime) / duration, 1);
      setValue(Math.round(target * progress));

      if (progress < 1) {
        animationFrame = window.requestAnimationFrame(updateValue);
      }
    };

    animationFrame = window.requestAnimationFrame(updateValue);

    return () => window.cancelAnimationFrame(animationFrame);
  }, [duration, shouldStart, target]);

  return value;
}
