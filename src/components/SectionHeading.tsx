import ScrollReveal from './ScrollReveal';

type Props = {
  kicker?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  className?: string;
  id?: string;
};

export default function SectionHeading({
  kicker,
  title,
  intro,
  align = 'left',
  className = '',
  id,
}: Props) {
  return (
    <ScrollReveal className={`${align === 'center' ? 'text-center' : ''} ${className}`}>
      {kicker && (
        <p className={`kicker ${align === 'center' ? 'justify-center' : ''}`}>{kicker}</p>
      )}
      <h2 id={id} className="display-lg mt-4 max-w-4xl text-paper">
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-6 max-w-2xl text-[15px] leading-relaxed text-paper/62 ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {intro}
        </p>
      )}
    </ScrollReveal>
  );
}
