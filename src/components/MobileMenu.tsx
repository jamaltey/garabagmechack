import type { NavItem } from '../types/site';

import { cn } from '../lib/cn';

type MobileMenuProps = {
  items: NavItem[];
  activeSection: string;
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ items, activeSection, open, onClose }: MobileMenuProps) {
  return (
    <div
      className={cn(
        'bg-deeper/95 fixed inset-x-4 top-[88px] z-40 rounded-3xl border border-white/10 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-300 md:hidden',
        open
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-4 opacity-0'
      )}
      aria-hidden={!open}
    >
      <div className="flex flex-col gap-2">
        {items.map(item => {
          const isActive = item.href === `#${activeSection}`;

          return (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'rounded-2xl border px-4 py-3 text-sm font-semibold tracking-[0.24em] uppercase transition-colors duration-200',
                item.cta
                  ? 'border-primary/40 bg-primary text-white'
                  : isActive
                    ? 'border-primary/35 bg-primary/10 text-primary'
                    : 'bg-panel/80 text-copy/80 hover:border-primary/25 hover:text-primary border-white/10'
              )}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}
