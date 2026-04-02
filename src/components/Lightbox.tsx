import { useEffect } from 'react';

type LightboxProps = {
  imageSrc: string | null;
  onClose: () => void;
};

export function Lightbox({ imageSrc, onClose }: LightboxProps) {
  useEffect(() => {
    if (!imageSrc) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [imageSrc, onClose]);

  if (!imageSrc) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 px-6 py-10"
      role="dialog"
      aria-modal="true"
      aria-label="Expanded gallery image"
      onClick={event => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <button
        type="button"
        className="text-copy/80 absolute top-6 right-6 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold tracking-[0.22em] uppercase transition-colors duration-200 hover:text-white"
        onClick={onClose}
      >
        Close
      </button>
      <img
        src={imageSrc}
        alt="Expanded team gallery"
        className="bg-panel max-h-[88vh] max-w-[92vw] rounded-3xl border border-white/10 object-contain shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
      />
    </div>
  );
}
