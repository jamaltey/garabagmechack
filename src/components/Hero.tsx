import { useRef, type ChangeEvent } from 'react';

type HeroProps = {
  emblem: string;
  onUpload: (file: File) => Promise<void>;
};

export function Hero({ emblem, onUpload }: HeroProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFileSelection = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    try {
      await onUpload(file);
    } finally {
      event.target.value = '';
    }
  };

  return (
    <section
      className="relative overflow-hidden px-6 pt-32 pb-18 sm:pb-24 md:px-8 md:pt-36"
      role="banner"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(30,144,255,0.18),transparent_48%),radial-gradient(circle_at_80%_20%,rgba(240,165,0,0.12),transparent_25%)]" />
      <div className="via-primary/20 absolute inset-x-0 top-8 h-px bg-gradient-to-r from-transparent to-transparent" />
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <span className="border-primary/25 bg-primary/10 text-primary mb-6 rounded-full border px-4 py-2 text-xs font-semibold tracking-[0.28em] uppercase">
          Student-led robotics from Baku
        </span>

        <button
          type="button"
          className="group relative mb-8 flex flex-col items-center"
          onClick={() => inputRef.current?.click()}
          aria-label="Upload team emblem"
        >
          <span className="hero-ring border-primary/20 absolute inset-[-16px] rounded-full border" />
          <img
            className="hero-emblem border-primary/45 bg-panel relative z-10 h-40 w-40 rounded-full border-4 object-cover shadow-[0_0_48px_rgba(30,144,255,0.32),0_0_120px_rgba(30,144,255,0.12)] sm:h-48 sm:w-48"
            src={emblem}
            alt="Mechack 9030 emblem"
          />
          <span className="border-primary/15 bg-primary/6 text-copy/60 group-hover:border-primary/35 group-hover:text-copy/90 mt-5 rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.28em] uppercase transition-colors duration-200">
            Upload emblem
          </span>
        </button>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          className="hidden"
          onChange={handleFileSelection}
        />

        <p className="font-display mb-4 bg-[linear-gradient(135deg,var(--primary),var(--secondary))] bg-clip-text text-6xl leading-none font-black tracking-[0.12em] text-transparent uppercase sm:text-7xl md:text-8xl">
          9030
        </p>
        <h1 className="font-display mb-4 text-2xl font-black tracking-[0.6em] text-white uppercase sm:text-3xl">
          Mechack
        </h1>
        <p className="text-accent mb-6 text-sm font-semibold tracking-[0.4em] uppercase sm:text-base">
          Baku FIRST Robotics Competition
        </p>
        <p className="text-copy/70 max-w-2xl text-base leading-8 sm:text-lg">
          Building robots. Building the future. Competing on the world stage of FRC with precision,
          passion, and <span className="font-semibold text-white">Gracious Professionalism</span>.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#join"
            className="from-primary to-secondary rounded-full bg-gradient-to-r px-8 py-4 text-sm font-semibold tracking-[0.26em] text-white uppercase shadow-[0_18px_42px_rgba(30,144,255,0.32)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_54px_rgba(30,144,255,0.4)]"
          >
            Join Us
          </a>
          <a
            href="#about"
            className="border-primary text-primary hover:bg-primary/10 rounded-full border-2 px-8 py-4 text-sm font-semibold tracking-[0.26em] uppercase transition-colors duration-200"
          >
            Our Story
          </a>
        </div>
      </div>
    </section>
  );
}
