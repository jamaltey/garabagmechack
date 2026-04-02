import type { TickerItem } from '../types/site';

type TickerProps = {
  items: TickerItem[];
};

export function Ticker({ items }: TickerProps) {
  const repeatedItems = [...items, ...items];

  return (
    <div className="bg-primary/8 relative z-10 overflow-hidden border-y border-white/10 py-3">
      <div className="ticker-track flex w-max min-w-full gap-14 whitespace-nowrap">
        {repeatedItems.map((item, index) => (
          <span
            key={`${item.text}-${index}`}
            className="text-copy/55 text-xs font-semibold tracking-[0.3em] uppercase"
          >
            {item.text.includes('9030') ? (
              <>
                {item.text.split('9030')[0]}
                <span className="text-primary">9030</span>
                {item.text.split('9030')[1]}
              </>
            ) : (
              item.text
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
