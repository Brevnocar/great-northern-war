import ScrollReveal from './ScrollReveal';
import type { TimelineEvent } from '../data/types';

type Props = {
  events: TimelineEvent[];
  compact?: boolean;
};

export default function Timeline({ events, compact = false }: Props) {
  return (
    <ol className="relative">
      <span
        className="absolute bottom-2 left-[0.7rem] top-2 w-px bg-gradient-to-b from-gold/60 via-gold/25 to-transparent md:left-[calc(9rem+1.5rem+0.7rem)]"
        aria-hidden="true"
      />
      {events.map((event, index) => (
        <li key={`${event.date}-${event.title}`} className="relative">
          <ScrollReveal delay={Math.min(index * 0.03, 0.18)}>
            <div className="grid grid-cols-[1.4rem_1fr] gap-4 pb-9 md:grid-cols-[9rem_1.4rem_1fr] md:gap-6 md:pb-11">
              <div className="hidden pt-[3px] text-right md:block">
                <span className="font-mono text-[10px] leading-relaxed tracking-[0.12em] text-gold/90 uppercase">
                  {event.date}
                </span>
              </div>
              <div className="relative flex justify-center pt-[2px]">
                <span className="relative z-10 mt-[7px] block h-[15px] w-[15px] rotate-45 border border-gold/70 bg-ink">
                  <span className="absolute inset-[4px] bg-gold/80" />
                </span>
              </div>
              <div className={`min-w-0 ${compact ? 'pb-1' : 'pb-2'}`}>
                <span className="mb-2 block font-mono text-[10px] tracking-[0.13em] text-gold/90 uppercase md:hidden">
                  {event.date}
                </span>
                <h3 className="font-display text-[clamp(1.35rem,2.2vw,1.85rem)] leading-tight text-paper">
                  {event.title}
                </h3>
                <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-paper/62">
                  {event.text}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </li>
      ))}
    </ol>
  );
}
