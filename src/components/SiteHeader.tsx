import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Главная', exact: true },
  { to: '/narva', label: 'Нарва' },
  { to: '/lesnaya', label: 'Лесная' },
  { to: '/poltava', label: 'Полтава' },
  { to: '/timeline', label: 'Хронология' },
  { to: '/sources', label: 'Источники' },
];

function isActive(pathname: string, to: string, exact?: boolean) {
  if (exact) return pathname === to;
  return pathname === to || pathname.startsWith(`${to}/`);
}

export default function SiteHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      setScrolled(top > 24);
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, top / height) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || open
            ? 'border-b border-gold/20 bg-ink/94 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent'
        }`}
      >
        <div
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gold/70 transition-transform duration-150"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
        <div className="container-archive flex h-[68px] items-center justify-between gap-6 md:h-[78px]">
          <Link to="/" className="group flex items-center gap-3" aria-label="На главную">
            <span className="relative flex h-10 w-10 flex-none items-center justify-center border border-gold/45 transition-colors group-hover:border-gold">
              <span className="font-display text-[19px] leading-none text-gold-soft">СВ</span>
              <span className="absolute -bottom-[3px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 rotate-45 bg-ink" />
            </span>
            <span className="block">
              <span className="block font-mono text-[8px] tracking-[0.3em] text-gold uppercase sm:text-[9px]">
                1700 — 1721
              </span>
              <span className="block font-display text-[15px] leading-tight tracking-[0.06em] text-paper uppercase sm:text-[17px]">
                Северная война
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.exact}
                className={({ isActive: active }) =>
                  `relative py-2 font-mono text-[10px] tracking-[0.19em] uppercase transition-colors ${
                    active ? 'text-gold-soft' : 'text-paper/72 hover:text-paper'
                  }`
                }
              >
                {({ isActive: active }) => (
                  <>
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-[1px] h-px bg-gold"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/sources"
              className="hidden items-center gap-2 border border-gold/35 px-4 py-2 font-mono text-[9px] tracking-[0.18em] text-gold-soft uppercase transition-colors hover:border-gold hover:bg-gold/10 md:inline-flex"
            >
              Архив
              <ArrowUpRight size={12} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-10 w-10 items-center justify-center border border-gold/35 text-gold-soft lg:hidden"
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-[68px] lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(circle_at_75%_15%,rgba(107,34,41,0.55),transparent_55%),radial-gradient(circle_at_10%_85%,rgba(35,66,50,0.8),transparent_55%)]" />
            <nav
              className="container-archive relative flex flex-1 flex-col justify-center gap-1 py-8"
              aria-label="Мобильная навигация"
            >
              {navItems.map((item, index) => {
                const active = isActive(pathname, item.to, item.exact);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + index * 0.045, duration: 0.35 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.exact}
                      className="group flex items-baseline justify-between border-b border-gold/15 py-4"
                    >
                      <span
                        className={`font-display text-[clamp(2rem,9vw,3.6rem)] leading-none uppercase ${
                          active ? 'text-gold-soft' : 'text-paper'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] text-gold/60">
                        0{index + 1}
                      </span>
                    </NavLink>
                  </motion.div>
                );
              })}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="mt-8 max-w-sm font-display text-lg text-sand italic"
              >
                Учебный исторический архив о трёх сражениях, изменивших Северную Европу.
              </motion.p>
            </nav>
            <div className="container-archive relative border-t border-gold/15 py-4">
              <p className="font-mono text-[9px] tracking-[0.22em] text-gold/60 uppercase">
                © 2026 · Северная война · Учебный проект · 8В · Иван Демидов
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
