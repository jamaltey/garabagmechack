import { useState } from 'react';

import { faqItems } from '../data/siteContent';
import { cn } from '../lib/cn';

import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-deeper px-6 py-22 md:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeader tag="Questions" title="Frequently Asked" highlight="Questions" />
        <div className="space-y-3">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <Reveal key={item.question} delay={index * 45}>
                <article className="bg-panel/92 overflow-hidden rounded-[1.6rem] border border-white/10">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="font-display text-sm font-black tracking-[0.12em] text-white uppercase sm:text-base">
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        'text-primary text-xs font-semibold transition-transform duration-300',
                        isOpen && 'rotate-180'
                      )}
                    >
                      ▼
                    </span>
                  </button>
                  <div
                    className={cn(
                      'grid transition-[grid-template-rows] duration-300 ease-out',
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="text-copy/65 px-6 pb-6 text-sm leading-7">{item.answer}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
