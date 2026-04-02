import { specItems } from '../data/siteContent';

import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Specs() {
  return (
    <section id="specs" className="bg-deep px-6 py-22 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag="Our Machine" title="Robot" highlight="Specs" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {specItems.map((item, index) => (
            <Reveal key={item.label} delay={index * 50}>
              <article className="bg-panel/90 rounded-[1.75rem] border border-white/10 px-6 py-7 text-center shadow-[0_20px_45px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-1">
                <p className="mb-4 text-3xl">{item.icon}</p>
                <p className="font-display text-primary text-2xl font-black tracking-[0.12em] uppercase">
                  {item.value}
                </p>
                <p className="text-copy/45 mt-3 text-xs font-semibold tracking-[0.3em] uppercase">
                  {item.label}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
