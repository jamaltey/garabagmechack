import { aboutParagraphs, aboutStats } from '../data/siteContent';

import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

type AboutProps = {
  emblem: string;
};

export function About({ emblem }: AboutProps) {
  return (
    <section id="about" className="bg-deeper px-6 py-22 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag="Who We Are" title="About" highlight="Mechack" />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <Reveal className="space-y-5">
            {aboutParagraphs.map(paragraph => (
              <p key={paragraph} className="text-copy/72 text-base leading-8">
                {paragraph}
              </p>
            ))}

            <div className="grid gap-4 pt-4 sm:grid-cols-2 xl:grid-cols-4">
              {aboutStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="bg-panel/90 rounded-3xl border border-white/10 px-5 py-6 text-center shadow-[0_16px_40px_rgba(0,0,0,0.18)] transition-transform duration-200 hover:-translate-y-1"
                  style={{ transitionDelay: `${index * 60}ms` }}
                >
                  <p className="font-display text-primary text-3xl font-black tracking-[0.14em] uppercase">
                    {stat.value}
                  </p>
                  <p className="text-copy/40 mt-2 text-xs font-semibold tracking-[0.28em] uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="h-full">
            <div className="from-panel to-panel-2 flex h-full min-h-[360px] flex-col items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-br px-8 py-10 text-center shadow-[0_24px_60px_rgba(0,0,0,0.24)]">
              <img
                src={emblem}
                alt="Mechack 9030 emblem"
                className="border-primary/35 bg-panel h-40 w-40 rounded-full border-4 object-cover shadow-[0_0_36px_rgba(30,144,255,0.18)]"
              />
              <p className="font-display mt-6 text-sm font-black tracking-[0.38em] text-white uppercase">
                Team Mechack
              </p>
              <p className="text-copy/50 mt-3 text-sm tracking-[0.28em] uppercase">Baku FRC 9030</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
