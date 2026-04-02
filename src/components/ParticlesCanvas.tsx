import { useEffect, useRef } from 'react';

import { useHasFinePointer } from '../hooks/useHasFinePointer';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

type Dot = {
  x: number;
  y: number;
  radius: number;
  velocityX: number;
  velocityY: number;
  alpha: number;
};

export function ParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasFinePointer = useHasFinePointer();
  const enabled = hasFinePointer && !prefersReducedMotion;

  useEffect(() => {
    if (!enabled || !canvasRef.current) {
      return undefined;
    }

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (!context) {
      return undefined;
    }

    const dots: Dot[] = Array.from({ length: 80 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: Math.random() * 1.4 + 0.3,
      velocityX: (Math.random() - 0.5) * 0.22,
      velocityY: (Math.random() - 0.5) * 0.22,
      alpha: Math.random() * 0.4 + 0.07,
    }));

    let animationFrame = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const renderFrame = () => {
      context.clearRect(0, 0, width, height);

      dots.forEach(dot => {
        dot.x += dot.velocityX;
        dot.y += dot.velocityY;

        if (dot.x < 0) {
          dot.x = width;
        } else if (dot.x > width) {
          dot.x = 0;
        }

        if (dot.y < 0) {
          dot.y = height;
        } else if (dot.y > height) {
          dot.y = 0;
        }

        context.beginPath();
        context.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(30, 144, 255, ${dot.alpha})`;
        context.fill();
      });

      animationFrame = window.requestAnimationFrame(renderFrame);
    };

    resizeCanvas();
    renderFrame();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
}
