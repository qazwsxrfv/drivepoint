import { Info } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';

interface PriceRow {
  name: string;
  note?: string;
  price: string;
}

interface PriceCard {
  title: string;
  image: string;
  rows: PriceRow[];
}

const CARDS: PriceCard[] = [
  {
    title: 'Двигатель и ТО',
    image: '/images/service-oil.jpg',
    rows: [
      { name: 'Замена масла и фильтра', price: '1 200 ₽' },
      { name: 'Компьютерная диагностика', price: '1 500 ₽' },
      { name: 'Техническое обслуживание (ТО)', price: 'от 4 500 ₽' },
      { name: 'Замена ремня ГРМ', note: 'с работой', price: 'от 8 000 ₽' },
    ],
  },
  {
    title: 'Ходовая и тормоза',
    image: '/images/service-brakes.jpg',
    rows: [
      { name: 'Замена колодок (пара)', note: 'без стоимости деталей', price: '2 500 ₽' },
      { name: 'Замена тормозных дисков', price: 'от 3 500 ₽' },
      { name: 'Ремонт подвески', note: 'за единицу работ', price: 'от 3 000 ₽' },
      { name: 'Развал-схождение 3D', price: '4 000 ₽' },
    ],
  },
  {
    title: 'Шины и колёса',
    image: '/images/service-tires.jpg',
    rows: [
      { name: 'Шиномонтаж (4 колеса)', note: 'R13–R17', price: '2 000 ₽' },
      { name: 'Балансировка', price: 'от 800 ₽' },
      { name: 'Ремонт прокола', price: 'от 600 ₽' },
      { name: 'Сезонное хранение', note: '6 месяцев', price: '3 500 ₽' },
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 relative overflow-hidden py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Цены"
            title="Прозрачные расценки"
            description="Фиксированная стоимость работ до начала ремонта — без «сюрпризов» в счёте. Запчасти оплачиваются отдельно по чеку."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {CARDS.map((card, i) => (
            <Reveal key={card.title} delay={i * 120}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-graphite-850 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-600/10">
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-graphite-850 via-graphite-850/40 to-transparent"
                  />
                  <h3 className="absolute bottom-3 left-6 font-display text-lg font-extrabold uppercase tracking-tight text-white">
                    {card.title}
                  </h3>
                </div>
                <ul className="flex flex-1 flex-col divide-y divide-white/5 px-6">
                  {card.rows.map((row) => (
                    <li key={row.name} className="flex items-baseline justify-between gap-4 py-4">
                      <span className="text-sm text-zinc-300">
                        {row.name}
                        {row.note && (
                          <span className="block text-xs text-zinc-500">({row.note})</span>
                        )}
                      </span>
                      <span className="shrink-0 font-display text-sm font-extrabold text-brand-500">
                        {row.price}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="px-6 pb-6">
                  <a
                    href="#booking"
                    className="flex w-full items-center justify-center rounded-full bg-brand-500/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-brand-400 transition-colors hover:bg-brand-500 hover:text-white"
                  >
                    Записаться по этой цене
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mx-auto mt-10 flex max-w-2xl items-start justify-center gap-2.5 rounded-2xl border border-brand-500/20 bg-brand-500/5 px-6 py-4 text-center text-sm leading-relaxed text-zinc-400">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden />
            Все цены на сайте — учебные и примерные, приведены для демонстрации и не являются
            публичной офертой. Точную стоимость уточняйте при записи.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
