import { useEffect, useState } from 'react';
import { Menu, X, Wrench } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Услуги', href: '#services' },
  { label: 'Цены', href: '#pricing' },
  { label: 'Преимущества', href: '#advantages' },
  { label: 'Контакты', href: '#contacts' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-graphite-950/95 backdrop-blur-md border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="DRIVEPOINT — на главную">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white shadow-lg shadow-brand-600/40">
            <Wrench className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-xl font-extrabold tracking-[0.12em] text-white uppercase">
            Drive<span className="text-brand-500">Point</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Основная навигация">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wide text-zinc-300 transition-colors hover:text-brand-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            className="inline-flex items-center rounded-full bg-brand-500 px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-brand-600/30 transition-all duration-300 hover:bg-brand-600 hover:-translate-y-0.5"
          >
            Записаться
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden rounded-lg p-2 text-zinc-300 hover:text-white hover:bg-white/5"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          className="md:hidden border-t border-white/5 bg-graphite-950/95 px-6 pb-6 pt-2 backdrop-blur-md"
          aria-label="Мобильная навигация"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-base font-semibold uppercase tracking-wide text-zinc-200 hover:text-brand-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-full bg-brand-500 px-5 py-3 text-center text-sm font-bold uppercase tracking-wide text-white"
          >
            Записаться на обслуживание
          </a>
        </nav>
      )}
    </header>
  );
}
