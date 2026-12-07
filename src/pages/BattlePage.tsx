import { Link, Navigate, NavLink, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, ArrowUpRight, Clock, MapPin, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { getBattle, battles, isSectionKey, sectionLabels, sectionOrder } from '../data/battles';
import type { Battle, BattleSlug, ContentBlock, SectionKey } from '../data/types';
import { images, imageSet, imageSrc } from '../data/images';
import { usePageTitle } from '../lib/usePageTitle';
import Figure from '../components/Figure';
import ScrollReveal from '../components/ScrollReveal';
import Timeline from '../components/Timeline';
import StatGrid from '../components/StatGrid';
import PeopleGrid from '../components/PeopleGrid';
import BattleMap from '../components/BattleMap';
import Quiz from '../components/Quiz';
import SectionHeading from '../components/SectionHeading';
import NotFound from './NotFound';

export default function BattlePage() {
  const { slug, section } = useParams<{ slug: string; section?: string }>();
  const battle = getBattle(slug);

  if (!battle) return <NotFound />;
  if (section && !isSectionKey(section)) {
    return <Navigate to={`/${battle.slug}`} replace />;
  }

  return <BattleView battle={battle} section={section as SectionKey | undefined} />;
}

function BattleView({ battle, section }: { battle: Battle; section?: SectionKey }) {
  usePageTitle(
    section && section !== 'quiz'
      ? `${battle.name} · ${sectionLabels[section]}`
      : battle.name,
  );

  return (
    <div>
      {section ? (
        <SubHero battle={battle} section={section} />
      ) : (
        <OverviewHero battle={battle} />
      )}
      <BattleTabs battle={battle} />

      {!section && <Overview battle={battle} />}
      {section === 'background' || section === 'battle' || section === 'aftermath' ? (
        <SectionContent battle={battle} section={section} />
      ) : null}
      {section === 'people' && <PeoplePage battle={battle} />}
      {section === 'map' && <MapPage battle={battle} />}
      {section === 'quiz' && <QuizPage battle={battle} />}
    </div>
  );
}

function ResultBadge({ battle, small = false }: { battle: Battle; small?: boolean }) {
  const defeat = battle.resultTone === 'defeat';
  return (
    <span
      className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono tracking-[0.14em] uppercase ${
        small ? 'text-[8px]' : 'text-[9px]'
      } ${
        defeat
          ? 'border-wine-bright/60 bg-wine/25 text-[#e3b0b4]'
          : 'border-gold/50 bg-gold/12 text-gold-soft'
      }`}
    >
      <span className={`h-1.5 w-1.5 ${defeat ? 'bg-[#c26a71]' : 'bg-gold'}`} />
      {battle.result}
    </span>
  );
}

function OverviewHero({ battle }: { battle: Battle }) {
  const image = images[battle.cover];
  return (
    <section className="relative min-h-[82svh] overflow-hidden">
      <img
        src={imageSrc(battle.cover, 1800)}
        srcSet={imageSet(battle.cover)}
        sizes="100vw"
        width={image.width}
        height={image.height}
        alt={image.alt}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: battle.coverPosition ?? 'center' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/78 to-ink/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />

      <div className="container-archive relative flex min-h-[82svh] flex-col justify-end pb-10 pt-32">
        <nav className="mb-6 flex items-center gap-2 font-mono text-[8.5px] tracking-[0.16em] text-paper/45 uppercase">
          <Link to="/" className="hover:text-gold-soft">
            Главная
          </Link>
          <span className="text-gold/40">/</span>
          <span className="text-paper/75">{battle.name}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-gold/35 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-gold/85 uppercase">
              Сражение {battle.order} / 03
            </span>
            <ResultBadge battle={battle} />
          </div>

          <h1 className="mt-5 font-display text-[clamp(3.6rem,12vw,9.2rem)] leading-[0.8] tracking-[-0.02em] uppercase text-paper">
            {battle.nameUpper}
          </h1>
          <p className="mt-2 font-display text-[clamp(1.5rem,3.2vw,2.5rem)] leading-none text-gold-soft">
            {battle.year}
          </p>

          <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 font-mono text-[9px] tracking-[0.14em] text-paper/60 uppercase">
            <span className="inline-flex items-center gap-2">
              <Clock size={11} className="text-gold/70" />
              {battle.dateHuman}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={11} className="text-gold/70" />
              {battle.place}
            </span>
          </div>

          <p className="mt-6 max-w-2xl font-display text-[clamp(1.15rem,2vw,1.55rem)] leading-relaxed text-paper/82">
            {battle.lede}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function SubHero({ battle, section }: { battle: Battle; section: SectionKey }) {
  const image = images[battle.cover];
  const meta =
    section === 'people'
      ? { kicker: 'Галерея участников', title: 'Люди сражения', intro: 'Командиры, политики и случайные свидетели. У каждого — своя логика и своя цена участия.' }
      : section === 'map'
        ? { kicker: 'Пространство боя', title: 'Карта и местность', intro: 'Современная учебная схема, исторический план и объяснение того, как рельеф повлиял на решения.' }
        : section === 'quiz'
          ? { kicker: 'Проверка знаний', title: 'Тест', intro: 'Десять вопросов с пояснениями. Не спешите: важнее понять, чем угадать.' }
          : { kicker: '', title: '', intro: '' };

  const content =
    section === 'background' || section === 'battle' || section === 'aftermath'
      ? battle.sections.find((item) => item.key === section)
      : undefined;

  return (
    <section className="relative min-h-[46svh] overflow-hidden">
      <img
        src={imageSrc(battle.cover, 1200)}
        srcSet={imageSet(battle.cover)}
        sizes="100vw"
        width={image.width}
        height={image.height}
        alt={image.alt}
        className="absolute inset-0 h-full w-full object-cover opacity-55"
        style={{ objectPosition: battle.coverPosition ?? 'center' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/55" />
      <div className="container-archive relative flex min-h-[46svh] flex-col justify-end pb-9 pt-28">
        <nav className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[8.5px] tracking-[0.16em] text-paper/45 uppercase">
          <Link to="/" className="hover:text-gold-soft">
            Главная
          </Link>
          <span className="text-gold/40">/</span>
          <Link to={`/${battle.slug}`} className="hover:text-gold-soft">
            {battle.name}
          </Link>
          <span className="text-gold/40">/</span>
          <span className="text-paper/75">{sectionLabels[section]}</span>
        </nav>
        <p className="kicker">
          {content?.kicker ?? meta.kicker} · {battle.year}
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.6rem,7vw,5.8rem)] leading-[0.9] uppercase text-paper">
          {content?.title ?? meta.title}
        </h1>
        <p className="mt-4 max-w-2xl font-display text-[clamp(1.1rem,1.9vw,1.45rem)] leading-relaxed text-paper/70">
          {content?.intro ?? meta.intro}
        </p>
      </div>
    </section>
  );
}

function BattleTabs({ battle }: { battle: Battle }) {
  const items = [
    { to: `/${battle.slug}`, label: 'Обзор', exact: true },
    ...sectionOrder.map((key) => ({
      to: `/${battle.slug}/${key}`,
      label: key === 'background' ? 'Предыстория' : key === 'battle' ? 'Сражение' : key === 'aftermath' ? 'Итоги' : sectionLabels[key],
      exact: false,
    })),
  ];
  return (
    <div className="sticky top-[68px] z-30 border-y border-gold/20 bg-ink/95 backdrop-blur-md md:top-[78px]">
      <div className="container-archive overflow-x-auto">
        <nav className="flex min-w-max items-center gap-1 py-1" aria-label="Разделы сражения">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                `relative px-3 py-3 font-mono text-[9px] tracking-[0.15em] uppercase transition-colors ${
                  isActive ? 'text-gold-soft' : 'text-paper/50 hover:text-paper'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && <span className="absolute inset-x-2 bottom-0 h-px bg-gold" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}

function Overview({ battle }: { battle: Battle }) {
  const chapters = battle.sections.map((section, index) => ({
    ...section,
    numeral: ['I', 'II', 'III'][index] ?? String(index + 1),
  }));

  return (
    <>
      <section className="border-b border-gold/15 py-14 md:py-20">
        <div className="container-archive">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="kicker">Коротко о сражении</p>
              <p className="mt-5 font-display text-[clamp(1.45rem,2.3vw,2.1rem)] leading-[1.24] text-paper">
                {battle.short}
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link to={`/${battle.slug}/battle`} className="link-underline">
                  К ходу сражения
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
            <div>
              <StatGrid facts={battle.stats} columns="grid-cols-2 md:grid-cols-3" />
              <p className="mt-4 flex items-start gap-2 text-[12px] leading-relaxed text-paper/40">
                <Info size={13} className="mt-0.5 flex-none text-gold/50" />
                Числа в источниках расходятся. Мы указываем диапазоны и поясняем, откуда они
                взяты, в разделе «Итоги» и в списке источников.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-archive">
          <SectionHeading
            kicker="Структура раздела"
            title="Три главы и архив"
            intro="Можно читать подряд, а можно открыть нужную главу. В конце — карта, портреты, факты и тест."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {chapters.map((chapter, index) => (
              <ScrollReveal key={chapter.key} delay={index * 0.06}>
                <Link
                  to={`/${battle.slug}/${chapter.key}`}
                  className="group flex h-full flex-col border border-gold/20 bg-forest/20 p-6 transition-colors hover:border-gold/50 hover:bg-forest/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl leading-none text-gold/40">
                      {chapter.numeral}
                    </span>
                    <span className="font-mono text-[8px] tracking-[0.18em] text-paper/35 uppercase">
                      {chapter.label}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-[clamp(1.6rem,2.6vw,2.15rem)] leading-tight text-paper">
                    {chapter.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-paper/55">
                    {chapter.intro}
                  </p>
                  <span className="link-underline mt-6">
                    Читать главу
                    <ArrowUpRight size={13} />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-gold/15 bg-forest/20 py-14 md:py-20">
        <div className="container-archive">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading kicker="Хронология" title="Событие за событием" />
            <Link to="/timeline" className="link-underline flex-none">
              Вся война
              <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="mt-10">
            <Timeline events={battle.timeline} />
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-archive">
          <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
            <div className="min-w-0">
              <BattleMap variant={battle.slug} />
            </div>
            <div>
              <p className="kicker">Карта</p>
              <h2 className="display-md mt-3">Где это было</h2>
              <p className="mt-5 text-[14.5px] leading-relaxed text-paper/60">
                Схема показывает расположение сторон и ключевые точки местности. Это
                современная учебная реконструкция, а не старинный план: она обобщает
                исторические данные и не заменяет карту эпохи.
              </p>
              <Link to={`/${battle.slug}/map`} className="link-underline mt-7">
                Карта и исторический план
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-gold/15 py-14 md:py-20">
        <div className="container-archive">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading kicker="Люди" title="Кто принимал решения" />
            <Link to={`/${battle.slug}/people`} className="link-underline flex-none">
              Все участники
              <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="mt-10">
            <PeopleGrid people={battle.people} limit={3} />
          </div>
        </div>
      </section>

      <section className="border-t border-gold/15 py-14 md:py-20">
        <div className="container-archive">
          <SectionHeading kicker="Факты" title="Что стоит запомнить" />
          <div className="mt-9">
            <StatGrid
              facts={battle.facts}
              columns={
                battle.facts.length % 4 === 0
                  ? 'grid-cols-2 md:grid-cols-4'
                  : 'grid-cols-2 md:grid-cols-3'
              }
            />
          </div>
        </div>
      </section>

      <section className="border-t border-gold/15 py-14 md:py-20">
        <div className="container-archive">
          <div className="relative overflow-hidden border border-gold/25 bg-forest/30 p-7 md:p-12">
            <span className="pointer-events-none absolute -right-6 -top-8 font-display text-[10rem] leading-none text-gold/[0.06]">
              ?
            </span>
            <div className="relative grid gap-7 md:grid-cols-[1.4fr_1fr] md:items-center">
              <div>
                <p className="kicker">Проверка знаний</p>
                <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] leading-tight text-paper">
                  Десять вопросов о {battle.nameGenitive === 'Полтавы' ? 'Полтаве' : battle.nameGenitive}
                </h2>
                <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-paper/60">
                  Причины, командиры, числа и последствия. После каждого ответа — пояснение, в
                  конце — разбор ошибок.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Link
                  to={`/${battle.slug}/quiz`}
                  className="inline-flex items-center gap-2 bg-gold px-5 py-3 font-mono text-[10px] tracking-[0.16em] text-ink uppercase transition-colors hover:bg-gold-soft"
                >
                  Начать тест
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/sources"
                  className="inline-flex items-center gap-2 border border-gold/40 px-5 py-3 font-mono text-[10px] tracking-[0.16em] text-gold-soft uppercase transition-colors hover:bg-gold/10"
                >
                  Источники
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BattlePager battle={battle} />
    </>
  );
}

function SectionContent({ battle, section }: { battle: Battle; section: 'background' | 'battle' | 'aftermath' }) {
  const data = battle.sections.find((item) => item.key === section);
  if (!data) return null;
  const index = battle.sections.findIndex((item) => item.key === section);
  const prev = battle.sections[index - 1];
  const next = battle.sections[index + 1];

  return (
    <>
      <article className="py-12 md:py-20">
        <div className="container-archive grid gap-12 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-16">
          <div className="min-w-0 max-w-3xl">
            {data.blocks.map((block, blockIndex) => (
              <Block
                key={block.id}
                block={block}
                battle={battle}
                isFirst={blockIndex === 0}
              />
            ))}
            <div className="mt-4 flex flex-col gap-4 border-t border-gold/20 pt-8 sm:flex-row sm:justify-between">
              {prev ? (
                <Link to={`/${battle.slug}/${prev.key}`} className="group flex items-start gap-3">
                  <ChevronLeft size={16} className="mt-1 text-gold" />
                  <span>
                    <span className="block font-mono text-[8px] tracking-[0.16em] text-paper/40 uppercase">
                      Предыдущая глава
                    </span>
                    <span className="mt-1 block font-display text-xl text-paper group-hover:text-gold-soft">
                      {prev.title}
                    </span>
                  </span>
                </Link>
              ) : (
                <Link to={`/${battle.slug}`} className="group flex items-start gap-3">
                  <ChevronLeft size={16} className="mt-1 text-gold" />
                  <span>
                    <span className="block font-mono text-[8px] tracking-[0.16em] text-paper/40 uppercase">
                      К обзору
                    </span>
                    <span className="mt-1 block font-display text-xl text-paper group-hover:text-gold-soft">
                      {battle.name}
                    </span>
                  </span>
                </Link>
              )}
              {next ? (
                <Link
                  to={`/${battle.slug}/${next.key}`}
                  className="group flex items-start gap-3 text-right sm:justify-end"
                >
                  <span>
                    <span className="block font-mono text-[8px] tracking-[0.16em] text-paper/40 uppercase">
                      Следующая глава
                    </span>
                    <span className="mt-1 block font-display text-xl text-paper group-hover:text-gold-soft">
                      {next.title}
                    </span>
                  </span>
                  <ChevronRight size={16} className="mt-1 text-gold" />
                </Link>
              ) : (
                <Link
                  to={`/${battle.slug}/people`}
                  className="group flex items-start gap-3 text-right sm:justify-end"
                >
                  <span>
                    <span className="block font-mono text-[8px] tracking-[0.16em] text-paper/40 uppercase">
                      Дальше
                    </span>
                    <span className="mt-1 block font-display text-xl text-paper group-hover:text-gold-soft">
                      Люди сражения
                    </span>
                  </span>
                  <ChevronRight size={16} className="mt-1 text-gold" />
                </Link>
              )}
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-36 border-l border-gold/20 pl-5">
              <p className="mono-label text-gold/70">На этой странице</p>
              <nav className="mt-4 space-y-2.5">
                {data.blocks.map((block) => (
                  <a
                    key={block.id}
                    href={`#${block.id}`}
                    className="block text-[12.5px] leading-snug text-paper/45 transition-colors hover:text-gold-soft"
                  >
                    {block.title}
                  </a>
                ))}
              </nav>
              <div className="mt-8 border-t border-gold/15 pt-4">
                <Link
                  to={`/${battle.slug}/map`}
                  className="block font-mono text-[9px] tracking-[0.14em] text-gold/70 uppercase hover:text-gold-soft"
                >
                  Перейти к карте
                </Link>
                <Link
                  to={`/${battle.slug}/quiz`}
                  className="mt-3 block font-mono text-[9px] tracking-[0.14em] text-gold/70 uppercase hover:text-gold-soft"
                >
                  Пройти тест
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>
      <BattlePager battle={battle} />
    </>
  );
}

function Block({
  block,
  battle,
  isFirst,
}: {
  block: ContentBlock;
  battle: Battle;
  isFirst: boolean;
}) {
  return (
    <section id={block.id} className={`scroll-mt-40 ${isFirst ? '' : 'mt-12 md:mt-16'}`}>
      <ScrollReveal>
        {block.kicker && (
          <p className="font-mono text-[8.5px] tracking-[0.2em] text-gold/80 uppercase">
            {block.kicker}
          </p>
        )}
        <h2 className="mt-3 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] leading-[1.05] text-paper">
          {block.title}
        </h2>
        <div className="prose-archive mt-5 text-[15.5px] leading-[1.78] md:text-[16.5px]">
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>

        {block.list && (
          <ul className="mt-5 space-y-3 border-l border-gold/30 pl-5">
            {block.list.map((item) => (
              <li key={item.term} className="text-[14.5px] leading-relaxed text-paper/65">
                <strong className="text-paper">{item.term}.</strong> {item.text}
              </li>
            ))}
          </ul>
        )}

        {block.quote && (
          <blockquote className="my-7 border-y border-gold/25 py-6">
            <p className="font-display text-[clamp(1.3rem,2.4vw,1.8rem)] leading-relaxed text-gold-soft italic">
              «{block.quote.text}»
            </p>
            <footer className="mt-3 font-mono text-[9px] tracking-[0.14em] text-paper/40 uppercase">
              {block.quote.source}
            </footer>
          </blockquote>
        )}

        {block.image && (
          <Figure
            imageKey={block.image}
            caption={block.imageCaption}
            className="mt-7"
            sizes="(max-width: 1024px) 100vw, 760px"
          />
        )}

        {block.note && (
          <aside className="mt-6 flex gap-3 border border-gold/20 bg-forest/20 p-4">
            <Info size={15} className="mt-0.5 flex-none text-gold/75" />
            <p className="text-[12.5px] leading-relaxed text-paper/50">{block.note}</p>
          </aside>
        )}
      </ScrollReveal>
      <span className="sr-only">{battle.name}</span>
    </section>
  );
}

function PeoplePage({ battle }: { battle: Battle }) {
  return (
    <section className="py-12 md:py-20">
      <div className="container-archive">
        <p className="max-w-3xl text-[14.5px] leading-relaxed text-paper/55">
          Портреты происходят из музеев и архивов; подписи содержат автора, дату и правовой
          статус. Там, где прижизненного портрета нет, стоит более поздняя гравюра или
          реконструкция — и мы говорим об этом прямо.
        </p>
        <div className="mt-8">
          <PeopleGrid people={battle.people} />
        </div>
        <div className="mt-10 border-t border-gold/20 pt-7">
          <Link to={`/${battle.slug}/quiz`} className="link-underline">
            Проверить, как запомнились люди и решения
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
      <div className="mt-14">
        <BattlePager battle={battle} />
      </div>
    </section>
  );
}

function MapPage({ battle }: { battle: Battle }) {
  const historical =
    battle.slug === 'narva'
      ? 'narva-plan-1703'
      : battle.slug === 'lesnaya'
        ? 'lesnaya-plan-1883'
        : 'poltava-plan-1895';

  return (
    <section className="py-12 md:py-20">
      <div className="container-archive">
        <p className="mb-8 max-w-2xl text-[14.5px] leading-relaxed text-paper/55">
          Сначала — современная схема с объяснением расположения сторон. Ниже — исторический
          план или карта, по которым можно сравнить, как менялось представление о сражении.
          Схема не выдаёт себя за документ эпохи.
        </p>

        <div className="min-w-0">
          <BattleMap variant={battle.slug} />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-start">
          <Figure
            imageKey={historical}
            caption="Исторический план сражения. Обратите внимание: подписи, масштаб и степень точности отличаются от современной схемы."
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div>
            <h2 className="font-display text-3xl text-paper">Что важно на схеме</h2>
            <ul className="mt-5 space-y-4">
              {(battle.slug === 'narva'
                ? [
                    'Нарва и Ивангород стоят на противоположных берегах Наровы; мост между лагерями был уязвим.',
                    'Русские войска растянуты в осадных линиях, а не построены для полевого боя.',
                    'Карл XII атакует с запада, при сильном ветре и метели — в лицо русским.',
                  ]
                : battle.slug === 'lesnaya'
                  ? [
                      'Шведская колонна растянута вдоль дороги; обоз превращён в вагенбург.',
                      'Русские атакуют с нескольких направлений, используя леса и численное превосходство.',
                      'Путь отхода Левенгаупта идёт к Пропойску, к переправе через Сож.',
                    ]
                  : [
                      'Русский лагерь у Яковцов прикрыт рекой и лесами; фронт выходит на открытую долину.',
                      'Линия редутов пересекает подходы; шведы вынуждены прорываться через неё.',
                      'Полтава остаётся на правом берегу Ворсклы, гарнизон держит город в осаде.',
                    ]
              ).map((item) => (
                <li key={item} className="flex gap-3 text-[14.5px] leading-relaxed text-paper/62">
                  <span className="mt-[7px] h-1.5 w-1.5 flex-none rotate-45 bg-gold/80" />
                  {item}
                </li>
              ))}
            </ul>
            <aside className="mt-7 border border-gold/20 bg-forest/20 p-4">
              <p className="font-mono text-[8.5px] tracking-[0.16em] text-gold/70 uppercase">
                Важно
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-paper/50">
                Исторические планы XVIII–XIX веков часто схематичны и содержат ошибки. Мы
                используем их как иллюстрацию, а не как основной источник координат.
              </p>
            </aside>
          </div>
        </div>
      </div>
      <div className="mt-14">
        <BattlePager battle={battle} />
      </div>
    </section>
  );
}

function QuizPage({ battle }: { battle: Battle }) {
  const others = (Object.keys(battles) as BattleSlug[]).filter((slug) => slug !== battle.slug);
  return (
    <section className="py-12 md:py-20">
      <div className="container-archive">
        <p className="mb-8 max-w-2xl text-[14.5px] leading-relaxed text-paper/55">
          Один правильный вариант из четырёх. После выбора ответа появится пояснение — его можно
          использовать как подсказку для повторения. В конце — счёт и разбор всех вопросов.
        </p>
        <div className="max-w-4xl">
          <Quiz questions={battle.quiz} title={`Тест · ${battle.name}`} />
        </div>

        <div className="mt-12 border-t border-gold/20 pt-7">
          <p className="mono-label text-gold/70">Другие тесты</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {others.map((slug) => (
              <Link
                key={slug}
                to={`/${slug}/quiz`}
                className="inline-flex items-center gap-2 border border-gold/35 px-4 py-2.5 font-mono text-[9px] tracking-[0.14em] text-gold-soft uppercase transition-colors hover:bg-gold/10"
              >
                {battles[slug].name}
                <ArrowUpRight size={12} />
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-14">
        <BattlePager battle={battle} />
      </div>
    </section>
  );
}

function BattlePager({ battle }: { battle: Battle }) {
  const prev = battle.prevSlug ? battles[battle.prevSlug] : undefined;
  const next = battle.nextSlug ? battles[battle.nextSlug] : undefined;
  const count = (prev ? 1 : 0) + (next ? 1 : 0);
  if (!count) return null;

  return (
    <section className="border-t border-gold/20">
      <div
        className={`container-archive grid gap-px border-x border-gold/15 bg-gold/15 ${
          count === 2 ? 'sm:grid-cols-2' : ''
        }`}
      >
        {prev && (
          <Link
            to={`/${prev.slug}`}
            className="group bg-ink p-7 transition-colors hover:bg-forest/40 md:p-9"
          >
            <span className="flex items-center gap-2 font-mono text-[8.5px] tracking-[0.17em] text-paper/40 uppercase">
              <ChevronLeft size={13} className="text-gold" />
              Предыдущее сражение
            </span>
            <span className="mt-3 flex items-baseline justify-between gap-4">
              <span className="font-display text-3xl uppercase text-paper group-hover:text-gold-soft md:text-4xl">
                {prev.name}
              </span>
              <span className="font-display text-xl text-gold/50">{prev.year}</span>
            </span>
            <span className="mt-2 block font-mono text-[9px] tracking-[0.12em] text-paper/40 uppercase">
              {prev.dateHuman}
            </span>
          </Link>
        )}
        {next && (
          <Link
            to={`/${next.slug}`}
            className="group bg-ink p-7 transition-colors hover:bg-forest/40 md:p-9 sm:text-right"
          >
            <span className="flex items-center gap-2 font-mono text-[8.5px] tracking-[0.17em] text-paper/40 uppercase sm:justify-end">
              Следующее сражение
              <ChevronRight size={13} className="text-gold" />
            </span>
            <span className="mt-3 flex items-baseline justify-between gap-4">
              <span className="font-display text-xl text-gold/50 sm:order-1">{next.year}</span>
              <span className="font-display text-3xl uppercase text-paper group-hover:text-gold-soft md:text-4xl sm:order-2">
                {next.name}
              </span>
            </span>
            <span className="mt-2 block font-mono text-[9px] tracking-[0.12em] text-paper/40 uppercase">
              {next.dateHuman}
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
