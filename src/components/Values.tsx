import { valueCards } from '../data/siteContent';

import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Values() {
  return (
    <section id="values" className="bg-deeper px-6 py-22 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag="What Drives Us" title="Our" highlight="Values" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {valueCards.map((card, index) => (
            <Reveal key={card.title} delay={index * 50}>
              <article className="bg-panel/92 h-full rounded-[1.75rem] border border-white/10 px-6 py-7 shadow-[0_20px_48px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-1">
                <p className="mb-4 text-3xl">{card.icon}</p>
                <h3 className="font-display text-lg font-black tracking-[0.12em] text-white uppercase">
                  {card.title}
                </h3>
                <p className="text-copy/62 mt-4 text-sm leading-7">{card.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
