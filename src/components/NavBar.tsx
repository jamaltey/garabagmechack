import type { NavItem } from '../types/site';

import { cn } from '../lib/cn';

type NavBarProps = {
  emblem: string;
  items: NavItem[];
  activeSection: string;
  mobileOpen: boolean;
  onToggleMenu: () => void;
};

export function NavBar({ emblem, items, activeSection, mobileOpen, onToggleMenu }: NavBarProps) {
  return (
    <header className="bg-deeper/85 fixed inset-x-0 top-0 z-50 border-b border-white/10 backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8"
        aria-label="Main navigation"
      >
        <a href="#top" className="group flex items-center gap-3" aria-label="Mechack 9030 home">
          <img
            className="border-primary/55 bg-panel h-11 w-11 rounded-full border-2 object-cover shadow-[0_0_20px_rgba(30,144,255,0.3)] transition-transform duration-300 group-hover:scale-105"
            src={emblem}
            alt="Mechack 9030 emblem"
          />
          <span className="font-display text-sm font-black tracking-[0.32em] text-white uppercase sm:text-base">
            <span className="text-primary">MECHACK</span> <span className="text-accent">9030</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {items.map(item => {
            const isActive = item.href === `#${activeSection}`;

            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  'relative text-xs font-semibold tracking-[0.28em] uppercase transition-colors duration-200',
                  item.cta
                    ? 'bg-primary rounded-full px-5 py-3 text-white shadow-[0_12px_30px_rgba(30,144,255,0.25)] hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(30,144,255,0.35)]'
                    : isActive
                      ? 'text-primary'
                      : 'text-copy/70 hover:text-primary'
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <button
          type="button"
          className="bg-panel/80 text-primary flex h-11 w-11 items-center justify-center rounded-full border border-white/10 md:hidden"
          onClick={onToggleMenu}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          <span className="relative h-4 w-5">
            <span
              className={cn(
                'bg-primary absolute top-0 left-0 h-0.5 w-5 rounded-full transition-transform duration-300',
                mobileOpen && 'translate-y-[7px] rotate-45'
              )}
            />
            <span
              className={cn(
                'bg-primary absolute top-[7px] left-0 h-0.5 w-5 rounded-full transition-opacity duration-300',
                mobileOpen && 'opacity-0'
              )}
            />
            <span
              className={cn(
                'bg-primary absolute top-[14px] left-0 h-0.5 w-5 rounded-full transition-transform duration-300',
                mobileOpen && '-translate-y-[7px] -rotate-45'
              )}
            />
          </span>
        </button>
      </nav>
    </header>
  );
}
