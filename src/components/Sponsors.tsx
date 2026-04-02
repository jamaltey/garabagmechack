import { sponsorItems } from '../data/siteContent';

import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Sponsors() {
  return (
    <section id="sponsors" className="bg-deep px-6 py-22 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag="Supported By" title="Our" highlight="Sponsors" />
        <Reveal>
          <div className="flex flex-wrap justify-center gap-4">
            {sponsorItems.map(item => {
              const baseClasses =
                'flex h-[84px] w-[170px] items-center justify-center rounded-[1.4rem] border border-white/10 bg-panel text-center text-xs font-semibold uppercase tracking-[0.24em] text-copy/35 transition-colors duration-200 hover:border-primary/30 hover:text-copy/70';

              if (item.href) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className={baseClasses}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <div key={item.label} className={baseClasses}>
                  {item.label}
                </div>
              );
            })}
          </div>
        </Reveal>
        <Reveal className="mt-7" delay={80}>
          <p className="text-copy/45 text-center text-sm">
            Want to support Mechack 9030? Reach out below.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
