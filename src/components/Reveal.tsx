import type { CSSProperties, ReactNode } from 'react';

import { useInViewOnce } from '../hooks/useInViewOnce';
import { cn } from '../lib/cn';

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const [ref, isVisible] = useInViewOnce<HTMLDivElement>();
  const style: CSSProperties = delay > 0 ? { transitionDelay: `${delay}ms` } : {};

  return (
    <div ref={ref} className={cn('reveal', isVisible && 'reveal-visible', className)} style={style}>
      {children}
    </div>
  );
}
