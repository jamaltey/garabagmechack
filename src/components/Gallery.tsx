import { useRef, type ChangeEvent } from 'react';

import type { GalleryImageMap, GallerySlot } from '../types/site';

import { cn } from '../lib/cn';

import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

type GalleryProps = {
  emblem: string;
  slots: GallerySlot[];
  images: GalleryImageMap;
  onUpload: (slotId: number, file: File) => Promise<void>;
  onOpenLightbox: (imageSrc: string) => void;
};

type GalleryCardProps = {
  slot: GallerySlot;
  imageSrc: string;
  onUpload: (slotId: number, file: File) => Promise<void>;
  onOpenLightbox: (imageSrc: string) => void;
};

function GalleryCard({ slot, imageSrc, onUpload, onOpenLightbox }: GalleryCardProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSelection = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    try {
      await onUpload(slot.id, file);
    } finally {
      event.target.value = '';
    }
  };

  if (slot.id === 0) {
    return (
      <button
        type="button"
        className="group bg-panel relative flex min-h-[280px] w-full items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 px-8 py-10 shadow-[0_22px_60px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:-translate-y-1"
        onClick={() => onOpenLightbox(imageSrc)}
        aria-label="Open team emblem"
      >
        <img
          src={imageSrc}
          alt="Mechack 9030 emblem in gallery"
          className="h-full max-h-[260px] w-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </button>
    );
  }

  return (
    <div className="group bg-panel relative min-h-[190px] overflow-hidden rounded-[1.75rem] border border-white/10 shadow-[0_18px_45px_rgba(0,0,0,0.2)]">
      {imageSrc ? (
        <button
          type="button"
          className="absolute inset-0"
          onClick={() => onOpenLightbox(imageSrc)}
          aria-label={`Open ${slot.label} photo`}
        >
          <img
            src={imageSrc}
            alt={slot.label}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </button>
      ) : (
        <button
          type="button"
          className="text-copy/28 hover:text-copy/55 flex h-full min-h-[190px] w-full flex-col items-center justify-center gap-3 px-5 transition-colors duration-200"
          onClick={() => inputRef.current?.click()}
          aria-label={`Upload ${slot.label} photo`}
        >
          <span className="text-4xl">{slot.icon}</span>
          <span className="text-xs font-semibold tracking-[0.28em] uppercase">{slot.label}</span>
        </button>
      )}

      <button
        type="button"
        className={cn(
          'absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.24em] uppercase transition-all duration-200',
          imageSrc
            ? 'hover:border-primary/35 hover:bg-primary/20 border-white/15 bg-black/45 text-white backdrop-blur-sm'
            : 'border-primary/30 bg-primary/10 text-primary hover:border-primary/45'
        )}
        onClick={() => inputRef.current?.click()}
      >
        {imageSrc ? 'Replace photo' : 'Upload photo'}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/gif,image/webp"
        className="hidden"
        onChange={handleSelection}
      />
    </div>
  );
}

export function Gallery({ emblem, slots, images, onUpload, onOpenLightbox }: GalleryProps) {
  return (
    <section id="gallery" className="bg-deeper px-6 py-22 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag="Moments" title="Team" highlight="Gallery" />
        <div className="grid gap-4 md:grid-cols-3">
          {slots.map((slot, index) => (
            <Reveal
              key={slot.id}
              className={cn(slot.featured && 'md:col-span-2 md:row-span-2')}
              delay={index * 40}
            >
              <GalleryCard
                slot={slot}
                imageSrc={slot.id === 0 ? emblem : (images[slot.id] ?? '')}
                onUpload={onUpload}
                onOpenLightbox={onOpenLightbox}
              />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6" delay={220}>
          <p className="text-copy/35 text-center text-xs font-semibold tracking-[0.26em] uppercase">
            Click any cell to upload a photo. Click existing photos to enlarge.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
