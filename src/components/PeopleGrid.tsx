import ScrollReveal from './ScrollReveal';
import Figure from './Figure';
import type { Person } from '../data/types';

const sideLabel: Record<Person['side'], string> = {
  russia: 'Россия',
  sweden: 'Швеция',
  other: 'Другая сторона',
};

const sideClass: Record<Person['side'], string> = {
  russia: 'border-gold/40 text-gold-soft',
  sweden: 'border-wine-bright/60 text-[#dba3a8]',
  other: 'border-sand/35 text-sand',
};

type Props = {
  people: Person[];
  limit?: number;
};

export default function PeopleGrid({ people, limit }: Props) {
  const shown = limit ? people.slice(0, limit) : people;
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {shown.map((person, index) => (
        <ScrollReveal key={person.name} delay={Math.min(index * 0.05, 0.2)}>
          <article className="card-archive flex h-full flex-col p-4">
            <div className="flex items-start justify-between gap-3">
              <span
                className={`border px-2 py-1 font-mono text-[8px] tracking-[0.16em] uppercase ${sideClass[person.side]}`}
              >
                {sideLabel[person.side]}
              </span>
              <span className="font-mono text-[9px] text-paper/40">{person.years}</span>
            </div>
            {person.image ? (
              <Figure
                imageKey={person.image}
                ratio="4 / 5"
                sizes="(max-width: 640px) 90vw, (max-width: 1280px) 40vw, 360px"
                className="mt-4"
                imageClassName="object-top"
                compact
              />
            ) : (
              <div className="mt-4 flex aspect-[4/5] flex-col items-center justify-center gap-3 border border-gold/20 bg-forest/40 px-6 text-center">
                <span className="font-mono text-[8px] tracking-[0.18em] text-gold/50 uppercase">
                  Портрет не сохранился
                </span>
                <span className="font-display text-2xl leading-tight text-sand/70">
                  {person.name}
                </span>
              </div>
            )}
            <div className="mt-4 flex flex-1 flex-col">
              <h3 className="font-display text-2xl leading-tight text-paper">{person.name}</h3>
              <p className="mt-1 font-mono text-[9px] leading-relaxed tracking-[0.12em] text-gold/70 uppercase">
                {person.role}
              </p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-paper/60">{person.text}</p>
              {person.fate && (
                <p className="mt-3 border-t border-gold/15 pt-3 text-[12px] leading-relaxed text-paper/45">
                  <span className="text-gold/60">После: </span>
                  {person.fate}
                </p>
              )}
            </div>
          </article>
        </ScrollReveal>
      ))}
    </div>
  );
}
