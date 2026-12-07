import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Compass } from 'lucide-react';
import { usePageTitle } from '../lib/usePageTitle';

export default function NotFound() {
  usePageTitle('Страница не найдена');
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_70%_30%,rgba(107,34,41,0.22),transparent_55%)]" />
      <div className="container-archive relative py-16 text-center">
        <p className="kicker justify-center">Ошибка навигации</p>
        <p className="mt-5 font-display text-[clamp(6rem,20vw,15rem)] leading-none text-gold/25">
          404
        </p>
        <h1 className="mx-auto mt-2 max-w-2xl font-display text-[clamp(2rem,5vw,4rem)] leading-tight text-paper">
          Эта страница потерялась
          <br />
          <span className="italic text-gold-soft">между архивами</span>
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-paper/60">
          Возможно, адрес набран с ошибкой. Вернитесь на главную или откройте одно из трёх
          сражений.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-gold px-5 py-3 font-mono text-[10px] tracking-[0.16em] text-ink uppercase transition-colors hover:bg-gold-soft"
          >
            <ArrowLeft size={13} />
            На главную
          </Link>
          <Link
            to="/timeline"
            className="inline-flex items-center gap-2 border border-gold/40 px-5 py-3 font-mono text-[10px] tracking-[0.16em] text-gold-soft uppercase transition-colors hover:bg-gold/10"
          >
            <Compass size={13} />
            Хронология
          </Link>
          <Link
            to="/sources"
            className="inline-flex items-center gap-2 border border-gold/40 px-5 py-3 font-mono text-[10px] tracking-[0.16em] text-gold-soft uppercase transition-colors hover:bg-gold/10"
          >
            <BookOpen size={13} />
            Источники
          </Link>
        </div>
      </div>
    </section>
  );
}
