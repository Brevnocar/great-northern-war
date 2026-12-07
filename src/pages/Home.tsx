import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, Map, ShieldCheck, Compass } from 'lucide-react';
import { motion } from 'framer-motion';
import { images, imageSet, imageSrc } from '../data/images';
import { battleList } from '../data/battles';
import { warTimeline } from '../data/warTimeline';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

const keyEvents = warTimeline.filter((event) =>
  ['1700', '1708', '1709', '1714', '1721'].includes(event.year),
);

const features = [
  {
    icon: BookOpen,
    title: 'Первоисточники и исследования',
    text: 'Каждый раздел опирается на книги, статьи и музейные собрания. Ссылки собраны отдельно — можно проверить любую цифру.',
  },
  {
    icon: Map,
    title: 'Карты и схемы',
    text: 'Исторические планы соседствуют с современными учебными реконструкциями. Мы прямо говорим, где схема, а где документ.',
  },
  {
    icon: ShieldCheck,
    title: 'Портреты и баталии',
    text: 'Только изображения из музеев, архивов и Wikimedia Commons. У каждого — автор, дата, собрание и правовой статус.',
  },
  {
    icon: Compass,
    title: 'Проверка знаний',
    text: 'По десять вопросов к каждому сражению: не викторина ради викторины, а способ заметить, что осталось непонятным.',
  },
];

export default function Home() {
  const cover = images['poltava-caravaque'];

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[94svh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={imageSrc('poltava-caravaque', 1800)}
            srcSet={imageSet('poltava-caravaque')}
            sizes="100vw"
            width={cover.width}
            height={cover.height}
            alt="Пётр I на коне в Полтавской битве. Картина Луи Каравака, 1718"
            className="h-full w-full object-cover object-[58%_35%]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/55" />
        </div>

        <div className="container-archive relative flex min-h-[94svh] flex-col justify-end pb-14 pt-32 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl"
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="h-px w-10 bg-gold/80" />
              <p className="font-mono text-[9px] tracking-[0.3em] text-gold uppercase sm:text-[10px]">
                Исторический архив · три сражения
              </p>
            </div>

            <h1 className="mt-6 text-paper">
              <span className="block font-display text-[clamp(3.2rem,12.4vw,10.8rem)] leading-[0.82] tracking-[-0.03em] uppercase">
                Северная
              </span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <span className="font-display text-[clamp(3.2rem,12.4vw,10.8rem)] leading-[0.82] tracking-[-0.03em] uppercase">
                  война
                </span>
                <span className="font-display text-[clamp(1.3rem,2.6vw,2.2rem)] tracking-[0.08em] text-gold-soft italic">
                  1700—1721
                </span>
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-paper/70 sm:text-[16px]">
              Двадцать один год борьбы за Балтику. Три сражения, которые определили её исход:
              катастрофа под Нарвой, победа у Лесной и Полтава, изменившая Европу.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/poltava"
                className="group inline-flex items-center gap-3 bg-paper px-6 py-3.5 font-mono text-[10px] tracking-[0.18em] text-ink uppercase transition-colors hover:bg-gold-soft"
              >
                Открыть архив
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/timeline"
                className="inline-flex items-center gap-2 border border-paper/30 px-6 py-3.5 font-mono text-[10px] tracking-[0.18em] text-paper/80 uppercase transition-colors hover:border-gold hover:text-gold-soft"
              >
                Хронология
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-12 grid max-w-3xl grid-cols-3 gap-px border-y border-gold/20 bg-gold/20"
          >
            {[
              { value: '21', label: 'год войны' },
              { value: '3', label: 'сражения' },
              { value: '1709', label: 'перелом' },
            ].map((item) => (
              <div key={item.label} className="bg-ink/55 px-4 py-3 backdrop-blur-sm sm:px-5">
                <p className="font-display text-2xl leading-none text-gold-soft sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 font-mono text-[8px] tracking-[0.18em] text-paper/55 uppercase sm:text-[9px]">
                  {item.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="pointer-events-none absolute bottom-6 right-6 hidden flex-col items-center gap-3 md:flex">
          <span className="font-mono text-[8px] tracking-[0.3em] text-paper/40 [writing-mode:vertical-rl]">
            ПРОКРУТИТЕ ВНИЗ
          </span>
          <span className="h-12 w-px bg-gradient-to-b from-gold/70 to-transparent" />
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="paper relative overflow-hidden border-y border-gold/30">
        <div className="container-archive relative grid gap-10 py-16 md:py-24 lg:grid-cols-[0.9fr_1.5fr] lg:gap-16">
          <div>
            <p className="font-mono text-[9px] tracking-[0.28em] text-[#7a5c34] uppercase">
              О проекте
            </p>
            <p className="mt-5 font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-[#23241f]">
              Не парад побед,
              <br />
              а разбор
              <br />
              <span className="italic text-[#6b2229]">решений</span>
            </p>
            <div className="mt-8 h-px w-24 bg-[#8a6a35]/60" />
            <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-[#4a4a40]">
              Учебный проект ученика 8В класса Ивана Демидова. Мы смотрим на войну как на
              цепочку выборов: политических, стратегических и человеческих.
            </p>
          </div>

          <div className="max-w-3xl">
            <p className="font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.35] text-[#2b2a24]">
              Северная война началась как попытка России и её союзников вернуть выход к Балтике
              и закончилась превращением Швеции во второстепенную державу, а России — в
              империю.
            </p>
            <p className="mt-6 text-[15px] leading-relaxed text-[#4a4a40]">
              Но за этим большим сюжетом стоят конкретные бои. Под Нарвой русская армия
              потеряла артиллерию и командный состав. У Лесной Пётр перехватил обоз, без
              которого Карл XII не мог воевать. Под Полтавой шведская полевая армия перестала
              существовать за несколько часов.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#4a4a40]">
              Мы показываем не только «что произошло», но и «почему это важно»: как связаны
              между собой три сражения, где заканчиваются факты и начинаются интерпретации и
              какие источники позволяют это проверить.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link to="/sources" className="group inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.17em] text-[#6b2229] uppercase">
                Источники проекта
                <ArrowUpRight size={13} />
              </Link>
              <Link to="/timeline" className="group inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.17em] text-[#6b2229] uppercase">
                Вся хронология
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[clamp(6rem,18vw,16rem)] leading-none text-[#8a6a35]/10"
          >
            1700
          </span>
        </div>
      </section>

      {/* THREE BATTLES */}
      <section className="relative py-16 md:py-24">
        <div className="container-archive">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              kicker="Три узла войны"
              title="От поражения к перелому"
              intro="Каждое сражение — отдельный архив: предыстория, ход боя, люди, карта, итоги и тест."
            />
            <Link to="/timeline" className="link-underline flex-none">
              Смотреть хронологию
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3 md:gap-4">
            {battleList.map((battle, index) => (
              <ScrollReveal
                key={battle.slug}
                delay={index * 0.08}
                className={index === 1 ? 'md:mt-10' : index === 2 ? 'md:mt-20' : ''}
              >
                <Link to={`/${battle.slug}`} className="group block">
                  <article className="card-archive flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={imageSrc(battle.cover, battle.cover === 'narva-kotzebue' ? 900 : 1200)}
                        srcSet={imageSet(battle.cover)}
                        sizes="(max-width: 768px) 92vw, 30vw"
                        width={images[battle.cover].width}
                        height={images[battle.cover].height}
                        alt={images[battle.cover].alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.04]"
                        style={{ objectPosition: battle.coverPosition ?? 'center' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-80" />
                      <span className="absolute left-4 top-4 border border-paper/25 bg-ink/55 px-2 py-1 font-mono text-[8px] tracking-[0.18em] text-paper/75 uppercase backdrop-blur-sm">
                        {battle.order} / 03
                      </span>
                      <p className="absolute bottom-3 left-4 font-display text-6xl leading-none text-paper/25">
                        {battle.year}
                      </p>
                    </div>

                    <div className="flex flex-1 flex-col p-5 md:p-6">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display text-[clamp(2rem,3.2vw,2.8rem)] leading-none uppercase text-paper">
                          {battle.name}
                        </h3>
                        <span className="font-mono text-[10px] text-gold/70">{battle.year}</span>
                      </div>
                      <p className="mt-1 font-mono text-[8.5px] tracking-[0.16em] text-gold/70 uppercase">
                        {battle.dateHuman}
                      </p>
                      <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-paper/58">
                        {battle.short}
                      </p>
                      <div className="mt-5 flex items-center justify-between border-t border-gold/15 pt-4">
                        <span className="font-mono text-[8.5px] tracking-[0.14em] text-paper/45 uppercase">
                          {battle.result}
                        </span>
                        <ArrowUpRight
                          size={16}
                          className="text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </div>
                    </div>
                  </article>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE TIMELINE */}
      <section className="relative overflow-hidden border-y border-gold/20 bg-forest/35 py-16 md:py-24">
        <div className="pointer-events-none absolute -right-20 top-10 font-display text-[22rem] leading-none text-gold/[0.04]">
          1709
        </div>
        <div className="container-archive relative">
          <SectionHeading
            kicker="Интерактивная хронология"
            title="Как война шла к перелому"
            intro="Выберите событие на линии — текст и дата обновятся. Полная хронология из 14 событий ждёт на отдельной странице."
          />
          <HomeTimeline />
        </div>
      </section>

      {/* CONNECTION */}
      <section className="py-16 md:py-24">
        <div className="container-archive">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="kicker">Связь сражений</p>
              <h2 className="display-lg mt-4">
                Одна война,
                <br />
                три поворота
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-paper/62">
                Нарва показала, чего у России нет. Лесная лишила Швецию ресурсов. Полтава
                превратила преимущество в победу. Это не три отдельных рассказа, а одна
                причинная цепочка.
              </p>
              <Link to="/poltava/aftermath" className="link-underline mt-8">
                Что изменила Полтава
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="relative">
              <div className="absolute left-[19px] top-4 bottom-4 w-px bg-gradient-to-b from-gold/70 via-gold/30 to-transparent sm:left-1/2" />
              {[
                {
                  year: '1700',
                  title: 'Поражение',
                  text: 'Нарва: потеря артиллерии, плена командиров, урок на годы.',
                  to: '/narva',
                },
                {
                  year: '1708',
                  title: 'Перехват',
                  text: 'Лесная: обоз, пушки и припасы не доходят до Карла XII.',
                  to: '/lesnaya',
                },
                {
                  year: '1709',
                  title: 'Перелом',
                  text: 'Полтава: шведская армия уничтожена, Россия выходит на Балтику.',
                  to: '/poltava',
                },
              ].map((item, index) => (
                <ScrollReveal key={item.year} delay={index * 0.1}>
                  <Link
                    to={item.to}
                    className={`group relative mb-6 flex gap-5 sm:mb-10 sm:w-1/2 ${
                      index % 2 === 0 ? 'sm:pr-10' : 'sm:ml-auto sm:pl-10'
                    }`}
                  >
                    <span className="relative z-10 mt-1 flex h-10 w-10 flex-none items-center justify-center border border-gold/50 bg-ink font-mono text-[9px] text-gold-soft sm:absolute sm:left-1/2 sm:-translate-x-1/2">
                      {item.year}
                    </span>
                    <div className={`${index % 2 === 0 ? 'sm:text-right' : ''}`}>
                      <p className="font-display text-3xl leading-none text-paper transition-colors group-hover:text-gold-soft">
                        {item.title}
                      </p>
                      <p className="mt-2 max-w-xs text-[13.5px] leading-relaxed text-paper/55 sm:inline-block">
                        {item.text}
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* METHOD */}
      <section className="paper border-y border-gold/30 py-16 md:py-24">
        <div className="container-archive">
          <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <p className="font-mono text-[9px] tracking-[0.28em] text-[#7a5c34] uppercase">
                Как читать архив
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[0.95] text-[#23241f]">
                Проверяемость
                <br />
                важнее
                <br />
                <span className="italic text-[#6b2229]">красоты</span>
              </h2>
            </div>
            <div className="grid gap-px border border-[#8a6a35]/30 bg-[#8a6a35]/30 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="bg-[#f4ecd9] p-6">
                  <feature.icon size={20} strokeWidth={1.4} className="text-[#6b2229]" />
                  <h3 className="mt-4 font-display text-xl leading-tight text-[#23241f]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#4a4a40]">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="container-archive relative text-center">
          <p className="kicker justify-center">Проверка знаний</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.96] text-paper">
            Знаете ли вы,
            <br />
            <span className="italic text-gold-soft">почему пала Полтава?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-paper/60">
            Десять вопросов о каждом сражении: причины, командиры, числа, последствия. С
            пояснениями и разбором ошибок.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/poltava/quiz"
              className="inline-flex items-center gap-2 bg-gold px-6 py-3.5 font-mono text-[10px] tracking-[0.18em] text-ink uppercase transition-colors hover:bg-gold-soft"
            >
              Тест о Полтаве
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/narva/quiz"
              className="inline-flex items-center gap-2 border border-gold/40 px-6 py-3.5 font-mono text-[10px] tracking-[0.18em] text-gold-soft uppercase transition-colors hover:bg-gold/10"
            >
              Тест о Нарве
            </Link>
            <Link
              to="/lesnaya/quiz"
              className="inline-flex items-center gap-2 border border-gold/40 px-6 py-3.5 font-mono text-[10px] tracking-[0.18em] text-gold-soft uppercase transition-colors hover:bg-gold/10"
            >
              Тест о Лесной
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function HomeTimeline() {
  const events = keyEvents.length ? keyEvents : warTimeline.slice(0, 5);
  const [active, setActive] = useState(0);
  const event = events[active];

  return (
    <div className="mt-12">
      <div className="overflow-x-auto pb-3">
        <div className="flex min-w-[640px] items-stretch border-t border-gold/25 pt-0">
          {events.map((item, index) => (
            <button
              key={`${item.year}-${item.title}`}
              type="button"
              onClick={() => setActive(index)}
              className={`relative flex-1 px-4 pb-4 pt-5 text-left transition-colors ${
                index === active ? 'bg-gold/8' : 'hover:bg-forest/30'
              }`}
              aria-pressed={index === active}
            >
              <span
                className={`absolute -top-[5px] left-4 h-[9px] w-[9px] rotate-45 border transition-colors ${
                  index === active ? 'border-gold bg-gold' : 'border-gold/50 bg-ink'
                }`}
              />
              <span
                className={`block font-display text-3xl leading-none ${
                  index === active ? 'text-gold-soft' : 'text-paper/45'
                }`}
              >
                {item.year}
              </span>
              <span
                className={`mt-2 block font-mono text-[8px] leading-relaxed tracking-[0.14em] uppercase ${
                  index === active ? 'text-paper/75' : 'text-paper/35'
                }`}
              >
                {item.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      <motion.div
        key={event.title}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mt-6 grid gap-6 border border-gold/20 bg-ink/45 p-6 md:grid-cols-[auto_1fr_auto] md:items-center md:p-8"
      >
        <p className="font-mono text-[10px] tracking-[0.18em] text-gold uppercase">
          {event.date}
        </p>
        <div>
          <h3 className="font-display text-2xl leading-tight text-paper md:text-3xl">
            {event.title}
          </h3>
          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-paper/60">{event.text}</p>
        </div>
        {event.battle ? (
          <Link
            to={`/${event.battle}`}
            className="link-underline flex-none self-start md:self-center"
          >
            Открыть
            <ArrowUpRight size={14} />
          </Link>
        ) : (
          <Link to="/timeline" className="link-underline flex-none self-start md:self-center">
            Все события
            <ArrowUpRight size={14} />
          </Link>
        )}
      </motion.div>
    </div>
  );
}
