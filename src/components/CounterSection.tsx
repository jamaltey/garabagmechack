import { counterItems } from '../data/siteContent';
import { useCountUp } from '../hooks/useCountUp';
import { useInViewOnce } from '../hooks/useInViewOnce';

import { Reveal } from './Reveal';

function CounterCard({ label, value }: { label: string; value: number }) {
  const [ref, isVisible] = useInViewOnce<HTMLDivElement>(0.45);
  const animatedValue = useCountUp(value, isVisible);

  return (
    <Reveal className="h-full">
      <div
        ref={ref}
        className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] px-6 py-8 text-center"
      >
        <p className="font-display text-primary text-4xl font-black tracking-[0.12em] sm:text-5xl">
          {animatedValue.toLocaleString()}
        </p>
        <p className="text-copy/45 mt-4 text-xs font-semibold tracking-[0.3em] uppercase">
          {label}
        </p>
      </div>
    </Reveal>
  );
}

export function CounterSection() {
  return (
    <section
      id="counter"
      className="border-y border-white/10 bg-[linear-gradient(135deg,rgba(30,144,255,0.08),rgba(0,195,255,0.04))] px-6 py-18 md:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {counterItems.map(item => (
          <CounterCard key={item.label} label={item.label} value={item.value} />
        ))}
      </div>
    </section>
  );
}
