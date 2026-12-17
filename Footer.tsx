import { Wrench } from 'lucide-react';

const NAV = [
  { label: 'Услуги', href: '#services' },
  { label: 'Цены', href: '#pricing' },
  { label: 'Преимущества', href: '#advantages' },
  { label: 'Запись', href: '#booking' },
  { label: 'Контакты', href: '#contacts' },
];

const SERVICE_LINKS = [
  { label: 'Компьютерная диагностика', href: '#services' },
  { label: 'Замена масла', href: '#services' },
  { label: 'Ремонт тормозов', href: '#services' },
  { label: 'Шиномонтаж', href: '#services' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-graphite-950">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2 lg:max-w-xs">
            <a href="#top" className="flex items-center gap-3" aria-label="DRIVEPOINT — на главную">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white">
                <Wrench className="h-5 w-5" aria-hidden />
              </span>
              <span className="font-display text-xl font-extrabold tracking-[0.12em] text-white uppercase">
                Drive<span className="text-brand-500">Point</span>
              </span>
            </a>
            <p className="mt-5 text-sm leading-relaxed text-zinc-400">
              Современный автосервис полного цикла: диагностика, ремонт, ТО и шиномонтаж с
              гарантией до 24 месяцев.
            </p>
          </div>

          <nav aria-label="Навигация в подвале">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
              Разделы
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-brand-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Услуги в подвале">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">Услуги</h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-brand-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 border-t border-white/5 pt-8">
          <p className="text-center text-xs leading-relaxed text-zinc-500">
            © {new Date().getFullYear()} DRIVEPOINT. Демонстрационный сайт: все цены, адреса и
            контакты — учебные и не являются публичной офертой.
          </p>
        </div>
      </div>
    </footer>
  );
}
