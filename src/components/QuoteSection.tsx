import { Reveal } from './Reveal';

export function QuoteSection() {
  return (
    <section className="border-y border-white/10 bg-[linear-gradient(135deg,rgba(30,144,255,0.08),rgba(0,195,255,0.05))] px-6 py-18 text-center md:px-8">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <p className="text-copy/82 text-lg leading-9 sm:text-2xl sm:leading-11">
            "Doing your work{' '}
            <span className="text-primary font-semibold">to the best of your ability</span>,
            treating others with respect and kindness. That is what{' '}
            <span className="font-semibold text-white">FIRST</span> is built on, and that is who we
            are."
          </p>
        </Reveal>
        <Reveal className="mt-5" delay={100}>
          <p className="text-copy/38 text-xs font-semibold tracking-[0.32em] uppercase">
            Gracious Professionalism Core Value of FIRST
          </p>
        </Reveal>
      </div>
    </section>
  );
}
