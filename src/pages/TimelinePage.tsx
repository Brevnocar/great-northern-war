import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { warTimeline } from '../data/warTimeline';
import { battleList } from '../data/battles';
import { usePageTitle } from '../lib/usePageTitle';
import ScrollReveal from '../components/ScrollReveal';

const filters = [
  { id: 'all', label: 'Все события' },
  { id: 'narva', label: 'Нарва' },
  { id: 'lesnaya', label: 'Лесная' },
  { id: 'poltava', label: 'Полтава' },
  { id: 'context', label: 'Контекст' },
] as const;

type FilterId = (typeof filters)[number]['id'];

export default function TimelinePage() {
  usePageTitle('Хронология Северной войны');
  const [filter, setFilter] = useState<FilterId>('all');

  const events = useMemo(() => {
    if (filter === 'all') return warTimeline;
    if (filter === 'context') return warTimeline.filter((event) => !event.battle);
    return warTimeline.filter((event) => event.battle === filter);
  }, [filter]);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-gold/20 pb-12 pt-32 md:pb-16 md:pt-40">
        <div className="pointer-events-none absolute -right-10 top-16 font-display text-[clamp(8rem,22vw,20rem)] leading-none text-gold/[0.04]">
          1721
        </div>
        <div className="container-archive relative">
          <p className="kicker">1700 — 1721 · двадцать один год</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.86] uppercase text-paper">
            Хронология
            <br />
            <span className="italic text-gold-soft">войны</span>
          </h1>
          <p className="mt-6 max-w-2xl font-display text-[clamp(1.15rem,2vw,1.5rem)] leading-relaxed text-paper/68">
            От объявления войны в августе 1700 года до Ништадтского мира. Три сражения
            отмечены отдельно — по ним можно отфильтровать линию.
          </p>

          <div className="mt-9 flex flex-wrap gap-2">
            {battleList.map((battle) => (
              <Link
                key={battle.slug}
                to={`/${battle.slug}`}
                className="inline-flex items-center gap-2 border border-gold/30 px-3.5 py-2 font-mono text-[9px] tracking-[0.14em] text-gold-soft uppercase transition-colors hover:bg-gold/10"
              >
                {battle.name} · {battle.year}
                <ArrowUpRight size={11} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="container-archive">
          <div className="flex flex-wrap gap-2 border-b border-gold/20 pb-4">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`border px-3.5 py-2 font-mono text-[9px] tracking-[0.15em] uppercase transition-colors ${
                  filter === item.id
                    ? 'border-gold bg-gold/15 text-gold-soft'
                    : 'border-gold/20 text-paper/50 hover:border-gold/45 hover:text-paper'
                }`}
                aria-pressed={filter === item.id}
              >
                {item.label}
              </button>
            ))}
            <span className="ml-auto self-center font-mono text-[9px] tracking-[0.14em] text-paper/35 uppercase">
              {events.length} событий
            </span>
          </div>

          <div className="relative mt-8">
            <span className="absolute bottom-4 left-[0.8rem] top-4 w-px bg-gradient-to-b from-gold/50 via-gold/20 to-transparent md:left-[calc(8.5rem+1.5rem+0.8rem)]" />
            {events.map((event, index) => (
              <ScrollReveal key={`${event.date}-${event.title}`} delay={Math.min(index * 0.025, 0.15)}>
                <article className="relative grid grid-cols-[1.6rem_1fr] gap-4 pb-10 md:grid-cols-[8.5rem_1.6rem_1fr] md:gap-6 md:pb-12">
                  <div className="hidden text-right md:block">
                    <p className="font-display text-4xl leading-none text-gold/55">{event.year}</p>
                    <p className="mt-1 font-mono text-[8.5px] leading-relaxed tracking-[0.1em] text-paper/40 uppercase">
                      {event.date}
                    </p>
                  </div>
                  <div className="relative flex justify-center">
                    <span
                      className={`relative z-10 mt-[7px] block h-[15px] w-[15px] rotate-45 border bg-ink ${
                        event.tone === 'sweden'
                          ? 'border-[#9a4a52]'
                          : event.tone === 'russia'
                            ? 'border-gold'
                            : 'border-sand/60'
                      }`}
                    >
                      <span
                        className={`absolute inset-[4px] ${
                          event.tone === 'sweden'
                            ? 'bg-[#9a4a52]'
                            : event.tone === 'russia'
                              ? 'bg-gold'
                              : 'bg-sand/70'
                        }`}
                      />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 md:hidden">
                      <span className="font-display text-2xl text-gold/70">{event.year}</span>
                      <span className="font-mono text-[8.5px] tracking-[0.1em] text-paper/40 uppercase">
                        {event.date}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-display text-[clamp(1.5rem,2.8vw,2.2rem)] leading-tight text-paper">
                        {event.title}
                      </h2>
                      {event.battle && (
                        <Link
                          to={`/${event.battle}`}
                          className="border border-gold/30 px-2 py-0.5 font-mono text-[7.5px] tracking-[0.13em] text-gold-soft uppercase hover:bg-gold/10"
                        >
                          {event.battle === 'narva' ? 'Нарва' : event.battle === 'lesnaya' ? 'Лесная' : 'Полтава'}
                        </Link>
                      )}
                    </div>
                    <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-paper/60">
                      {event.text}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {events.length === 0 && (
            <p className="py-16 text-center font-display text-2xl text-paper/50">
              Для этого фильтра событий пока нет.
            </p>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 pt-6">
            <p className="flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-paper/40 uppercase">
              <CalendarDays size={13} className="text-gold/60" />
              Даты до 1918 года — по старому стилю, в скобках — по новому
            </p>
            <Link to="/sources" className="link-underline">
              Источники хронологии
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
