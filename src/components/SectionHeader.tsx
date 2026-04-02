import { Reveal } from './Reveal';

type SectionHeaderProps = {
  tag: string;
  title: string;
  highlight: string;
};

export function SectionHeader({ tag, title, highlight }: SectionHeaderProps) {
  return (
    <div className="mb-12 text-center">
      <Reveal className="mb-2">
        <p className="text-primary text-xs font-semibold tracking-[0.35em] uppercase">{tag}</p>
      </Reveal>
      <Reveal className="mb-4" delay={80}>
        <h2 className="font-display text-3xl tracking-[0.14em] text-white uppercase sm:text-4xl">
          {title} <span className="text-primary">{highlight}</span>
        </h2>
      </Reveal>
      <Reveal delay={160}>
        <div className="from-primary to-secondary mx-auto h-1 w-16 rounded-full bg-gradient-to-r" />
      </Reveal>
    </div>
  );
}
