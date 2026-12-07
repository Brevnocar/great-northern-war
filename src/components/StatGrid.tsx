import ScrollReveal from './ScrollReveal';
import type { Fact } from '../data/types';

type Props = {
  facts: Fact[];
  className?: string;
  columns?: string;
};

export default function StatGrid({
  facts,
  className = '',
  columns = 'grid-cols-2 md:grid-cols-4',
}: Props) {
  return (
    <div className={`grid gap-2 ${columns} ${className}`}>
      {facts.map((fact, index) => (
        <ScrollReveal
          key={`${fact.value}-${fact.label}`}
          delay={index * 0.04}
          className="border border-gold/18 bg-ink-2 p-5 md:p-6"
        >
          <p className="stat-value">{fact.value}</p>
          <p className="mt-2 font-mono text-[9px] tracking-[0.18em] text-gold/80 uppercase">
            {fact.label}
          </p>
          {fact.note && (
            <p className="mt-1.5 text-[12px] leading-snug text-paper/45">{fact.note}</p>
          )}
        </ScrollReveal>
      ))}
    </div>
  );
}
