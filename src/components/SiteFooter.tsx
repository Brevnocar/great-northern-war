import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const columns = [
  {
    title: 'Сражения',
    links: [
      { to: '/narva', label: 'Нарва · 1700' },
      { to: '/lesnaya', label: 'Лесная · 1708' },
      { to: '/poltava', label: 'Полтава · 1709' },
    ],
  },
  {
    title: 'Архив',
    links: [
      { to: '/timeline', label: 'Хронология войны' },
      { to: '/sources', label: 'Источники' },
      { to: '/sources#images', label: 'Изображения' },
    ],
  },
  {
    title: 'Разделы',
    links: [
      { to: '/poltava/background', label: 'Предыстория Полтавы' },
      { to: '/poltava/battle', label: 'Ход сражения' },
      { to: '/poltava/quiz', label: 'Проверить знания' },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/20 bg-ink-2">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-gold/10" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-gold/10" />
      <div className="container-archive relative py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center border border-gold/40 font-display text-xl text-gold-soft">
                СВ
              </span>
              <div>
                <p className="font-mono text-[9px] tracking-[0.28em] text-gold uppercase">
                  1700 — 1721
                </p>
                <p className="font-display text-xl leading-tight tracking-[0.05em] uppercase">
                  Северная война
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-sm font-display text-lg leading-relaxed text-sand italic">
              Учебный исторический архив: три сражения, карты, портреты, документы и проверка
              знаний.
            </p>
            <Link to="/sources" className="link-underline mt-7">
              Как собраны материалы
              <ArrowUpRight size={13} />
            </Link>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <p className="mono-label text-gold/80">{column.title}</p>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="text-[15px] text-paper/74 transition-colors hover:text-gold-soft"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-gold/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] leading-relaxed tracking-[0.12em] text-paper/60">
            © 2026 · Северная война · Учебный проект · 8В · Иван Демидов
          </p>
          <p className="font-mono text-[9px] tracking-[0.14em] text-paper/40 uppercase">
            Изображения: общественное достояние / CC · см. «Источники»
          </p>
        </div>
      </div>
    </footer>
  );
}
