import { footerConnectLinks, footerNavigationLinks } from '../data/siteContent';

import { Reveal } from './Reveal';

type FooterProps = {
  emblem: string;
};

export function Footer({ emblem }: FooterProps) {
  return (
    <footer className="bg-deeper border-t border-white/10 px-6 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <Reveal>
            <div>
              <div className="flex items-center gap-3">
                <img
                  src={emblem}
                  alt="Mechack 9030 emblem"
                  className="border-primary/35 bg-panel h-11 w-11 rounded-full border-2 object-cover"
                />
                <span className="font-display text-base font-black tracking-[0.22em] text-white uppercase">
                  <span className="text-primary">MECHACK</span>{' '}
                  <span className="text-accent">9030</span>
                </span>
              </div>
              <p className="text-copy/42 mt-5 max-w-sm text-sm leading-7">
                FIRST Robotics Competition Team 9030 from Baku, Azerbaijan. Inspiring the next
                generation of engineers through serious team culture and hands-on robotics.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div>
              <p className="text-primary text-xs font-semibold tracking-[0.34em] uppercase">
                Navigation
              </p>
              <div className="mt-5 space-y-3">
                {footerNavigationLinks.map(link => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-copy/48 hover:text-primary block text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div>
              <p className="text-primary text-xs font-semibold tracking-[0.34em] uppercase">
                Connect
              </p>
              <div className="mt-5 space-y-3">
                {footerConnectLinks.map(link => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noreferrer' : undefined}
                    className="text-copy/48 hover:text-primary block text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12 border-t border-white/10 pt-6" delay={180}>
          <p className="text-copy/28 text-center text-xs tracking-[0.24em] uppercase">
            © 2026 Mechack FRC Team 9030 Baku, Azerbaijan For Inspiration and Recognition of
            Science and Technology
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
