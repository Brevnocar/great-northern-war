import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, ExternalLink, Image as ImageIcon, ShieldCheck } from 'lucide-react';
import { battleList } from '../data/battles';
import { generalSources, sourceKinds } from '../data/sources';
import { images, imageSrc } from '../data/images';
import type { SourceItem } from '../data/types';
import { usePageTitle } from '../lib/usePageTitle';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

const principles = [
  {
    title: 'Сначала — исследования',
    text: 'Основу составляют книги и научные статьи. Энциклопедии и Википедия используются для сверки дат и навигации, а не как единственное основание.',
  },
  {
    title: 'Числа — с оговорками',
    text: 'Там, где источники расходятся, мы указываем диапазон и объясняем причину расхождения. Одна «точная» цифра без сносок — плохой признак.',
  },
  {
    title: 'Изображения — из собраний',
    text: 'Все иллюстрации взяты из Wikimedia Commons, музеев и архивов. Для каждой указаны автор, дата, место и правовой статус.',
  },
  {
    title: 'Реконструкции помечены',
    text: 'Современные схемы и поздние картины не выдаются за документы эпохи. На картах стоит пометка «современная учебная реконструкция».',
  },
];

export default function SourcesPage() {
  usePageTitle('Источники и изображения');

  return (
    <div>
      <section className="relative overflow-hidden border-b border-gold/20 pb-12 pt-32 md:pb-16 md:pt-40">
        <div className="pointer-events-none absolute -left-10 top-20 font-display text-[clamp(8rem,24vw,22rem)] leading-none text-gold/[0.035]">
          ARX
        </div>
        <div className="container-archive relative">
          <p className="kicker">Проверяемость · библиография · права</p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.86] uppercase text-paper">
            Источники
            <br />
            <span className="italic text-gold-soft">и изображения</span>
          </h1>
          <p className="mt-6 max-w-2xl font-display text-[clamp(1.15rem,2vw,1.5rem)] leading-relaxed text-paper/68">
            Здесь собраны книги, статьи, энциклопедии, карты и музейные изображения, на которых
            основан проект. Ссылки проверялись в декабре 2026 года.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {battleList.map((battle) => (
              <a
                key={battle.slug}
                href={`#${battle.slug}`}
                className="border border-gold/30 px-3.5 py-2 font-mono text-[9px] tracking-[0.14em] text-gold-soft uppercase transition-colors hover:bg-gold/10"
              >
                {battle.name}
              </a>
            ))}
            <a
              href="#images"
              className="border border-gold/30 px-3.5 py-2 font-mono text-[9px] tracking-[0.14em] text-gold-soft uppercase transition-colors hover:bg-gold/10"
            >
              Изображения
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-gold/15 py-14 md:py-20">
        <div className="container-archive">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="kicker">Принципы</p>
              <h2 className="display-lg mt-4">
                Как собран
                <br />
                материал
              </h2>
              <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-paper/60">
                Проект учебный, но это не значит «примерно». Мы различаем три вещи: факт,
                интерпретацию и изображение. Для каждой — свой источник и своя степень
                надёжности.
              </p>
            </div>
            <div className="grid gap-px border border-gold/20 bg-gold/20 sm:grid-cols-2">
              {principles.map((item) => (
                <div key={item.title} className="bg-ink-2 p-6">
                  <ShieldCheck size={18} strokeWidth={1.4} className="text-gold/80" />
                  <h3 className="mt-4 font-display text-xl leading-tight text-paper">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-paper/50">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-archive max-w-5xl">
          <SectionHeading
            kicker="Общий контекст"
            title="Война целиком"
            intro="Работы, которые помогают увидеть Северную войну как единый процесс, а не набор отдельных битв."
          />
          <div className="mt-9">
            <SourceList items={generalSources} />
          </div>

          {battleList.map((battle) => (
            <section key={battle.slug} id={battle.slug} className="mt-16 scroll-mt-32 border-t border-gold/20 pt-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="kicker">
                    {battle.order} / 03 · {battle.year}
                  </p>
                  <h2 className="mt-3 font-display text-[clamp(2.4rem,5vw,3.8rem)] leading-none uppercase text-paper">
                    {battle.name}
                  </h2>
                </div>
                <Link to={`/${battle.slug}`} className="link-underline">
                  К разделу
                  <ArrowUpRight size={13} />
                </Link>
              </div>
              <p className="mt-4 max-w-2xl text-[13.5px] leading-relaxed text-paper/50">
                {battle.dateHuman}. Ниже — источники, использованные для предыстории, хода боя,
                итогов и проверочных вопросов. Часть ссылок ведёт на электронные публикации;
                бумажные издания указаны без URL.
              </p>
              <div className="mt-7">
                <SourceList items={battle.sources} />
              </div>
            </section>
          ))}
        </div>
      </section>

      <section id="images" className="scroll-mt-32 border-y border-gold/20 bg-forest/20 py-14 md:py-20">
        <div className="container-archive">
          <SectionHeading
            kicker="Визуальный архив"
            title="Изображения и права"
            intro="Все файлы скачаны с Wikimedia Commons, проверены и перекодированы в WebP. Ниже — полный список с авторами, датами и лицензиями."
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Object.values(images).map((image) => (
              <div key={image.key} className="flex gap-3 border border-gold/20 bg-ink-2/70 p-3">
                <img
                  src={imageSrc(image.key, image.widths[0])}
                  alt=""
                  width={80}
                  height={80}
                  loading="lazy"
                  className="h-20 w-20 flex-none border border-gold/15 object-cover"
                />
                <div className="min-w-0">
                  <p className="text-[13px] leading-snug text-paper/85">{image.title}</p>
                  <p className="mt-1 text-[11px] leading-snug text-paper/45">
                    {image.artist}, {image.date}
                  </p>
                  <p className="mt-1 font-mono text-[8px] leading-relaxed tracking-[0.1em] text-gold/60 uppercase">
                    {image.license}
                  </p>
                  <a
                    href={image.source}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-1 inline-flex items-center gap-1 font-mono text-[8px] tracking-[0.1em] text-gold-soft uppercase hover:text-paper"
                  >
                    Commons
                    <ExternalLink size={9} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 border border-gold/20 bg-ink/40 p-5 sm:grid-cols-2">
            <div className="flex gap-3">
              <ImageIcon size={16} className="mt-0.5 flex-none text-gold/75" />
              <p className="text-[12.5px] leading-relaxed text-paper/50">
                <strong className="text-paper/80">Общественное достояние (Public domain).</strong>{' '}
                Большинство картин и гравюр созданы до 1918 года, поэтому их авторские права
                истекли. Это не отменяет требования указывать автора и собрание.
              </p>
            </div>
            <div className="flex gap-3">
              <ShieldCheck size={16} className="mt-0.5 flex-none text-gold/75" />
              <p className="text-[12.5px] leading-relaxed text-paper/50">
                <strong className="text-paper/80">CC0 и CC BY-SA.</strong> Часть оцифровок
                музеев распространяется по CC0. Фотография мозаики Ломоносова — CC BY-SA 3.0
                (Serge Lachinov); это указано в подписи.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-archive max-w-4xl">
          <div className="grid gap-10 md:grid-cols-[auto_1fr] md:gap-12">
            <BookOpen size={30} strokeWidth={1.1} className="text-gold/70" />
            <div>
              <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-tight text-paper">
                Ограничения проекта
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-paper/60">
                Это учебная работа, а не академическая монография. Мы старались проверить
                ключевые даты и числа по нескольким источникам, но не претендуем на
                исчерпывающий разбор историографии. Там, где оценки расходятся, в тексте
                указаны диапазоны и оговорки.
              </p>
              <p className="mt-3 text-[14.5px] leading-relaxed text-paper/60">
                Ссылки на старую версию сайта Большой российской энциклопедии могут работать
                нестабильно: сайт периодически закрывает доступ. Если ссылка не открывается,
                используйте архивную копию или бумажное издание.
              </p>
              <p className="mt-5 font-mono text-[9px] tracking-[0.14em] text-gold/60 uppercase">
                Дата проверки ссылок: декабрь 2026 · учебный проект · 8В · Иван Демидов
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 pt-6">
            <Link to="/" className="link-underline">
              <ArrowUpRight size={13} className="rotate-[-135deg]" />
              На главную
            </Link>
            <Link to="/timeline" className="link-underline">
              Хронология войны
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function SourceList({ items }: { items: SourceItem[] }) {
  return (
    <ol className="divide-y divide-gold/12 border-y border-gold/20">
      {items.map((item, index) => (
        <ScrollReveal key={`${item.title}-${index}`} delay={Math.min(index * 0.02, 0.12)}>
          <li className="grid gap-2 py-4 sm:grid-cols-[2.2rem_1fr_auto] sm:gap-4">
            <span className="font-mono text-[9px] text-gold/50">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <p className="text-[14.5px] leading-snug text-paper/90">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="underline decoration-gold/30 underline-offset-2 transition-colors hover:text-gold-soft"
                  >
                    {item.title}
                  </a>
                ) : (
                  item.title
                )}
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-paper/45">
                {[item.author, item.year, item.publisher].filter(Boolean).join(' · ')}
              </p>
              {item.note && (
                <p className="mt-1 max-w-3xl text-[11.5px] leading-relaxed text-paper/35">
                  {item.note}
                </p>
              )}
            </div>
            <span className="self-start border border-gold/20 px-2 py-0.5 font-mono text-[7.5px] tracking-[0.12em] text-gold/60 uppercase">
              {sourceKinds[item.kind]}
            </span>
          </li>
        </ScrollReveal>
      ))}
    </ol>
  );
}
