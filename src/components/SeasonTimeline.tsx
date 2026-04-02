import { timelineItems } from '../data/siteContent';

import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function SeasonTimeline() {
  return (
    <section id="season" className="bg-deep px-6 py-22 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag="The Road To Competition" title="Season" highlight="Timeline" />
        <div className="mx-auto max-w-3xl pl-6 sm:pl-10">
          <div className="border-primary/30 relative border-l">
            {timelineItems.map((item, index) => (
              <Reveal key={item.title} className="relative pb-10 pl-8 last:pb-0" delay={index * 70}>
                <span className="border-deep bg-primary absolute top-2 -left-[9px] h-4 w-4 rounded-full border-4 shadow-[0_0_12px_rgba(30,144,255,0.5)]" />
                <p className="text-primary text-xs font-semibold tracking-[0.3em] uppercase">
                  {item.date}
                </p>
                <h3 className="font-display mt-3 text-lg font-black tracking-[0.12em] text-white uppercase">
                  {item.title}
                </h3>
                <p className="text-copy/62 mt-3 text-sm leading-7">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
