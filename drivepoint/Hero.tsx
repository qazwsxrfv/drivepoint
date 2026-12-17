import { ArrowRight, Gauge, ShieldCheck, Wrench } from 'lucide-react';
import { Button } from '@/components/Button';

const STATS = [
  { icon: Gauge, value: '15 мин', label: 'быстрая запись' },
  { icon: ShieldCheck, value: '2 года', label: 'гарантия на работы' },
  { icon: Wrench, value: '10 000+', label: 'обслуженных авто' },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background accents */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-0 h-[560px] w-[760px] rounded-full bg-brand-500/15 blur-[160px]" />
        <div className="absolute bottom-0 -left-40 h-96 w-96 rounded-full bg-brand-600/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 pt-32 lg:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-400">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse" aria-hidden />
              Автосервис полного цикла
            </div>

            <h1
              className="animate-fade-in-up mt-6 font-display text-4xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl"
              style={{ animationDelay: '120ms' }}
            >
              Твой автомобиль <span className="text-gradient">заслуживает лучшего</span>
            </h1>

            <p
              className="animate-fade-in-up mx-auto mt-6 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg lg:mx-0"
              style={{ animationDelay: '240ms' }}
            >
              Профессиональное обслуживание любых марок: честная диагностика, прозрачные цены и
              гарантия на каждую работу. Приезжайте — вашей машине здесь рады.
            </p>

            <div
              className="animate-fade-in-up mt-9 flex flex-col items-center gap-4 sm:flex-row lg:items-start lg:justify-start sm:justify-center"
              style={{ animationDelay: '360ms' }}
            >
              <Button href="#booking" className="w-full sm:w-auto">
                Записаться на обслуживание
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
              <Button href="#services" variant="outline" className="w-full sm:w-auto">
                Наши услуги
              </Button>
            </div>

            <dl
              className="animate-fade-in-up mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8"
              style={{ animationDelay: '480ms' }}
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <dt className="order-2 mt-1 block text-xs sm:text-sm text-zinc-500">{stat.label}</dt>
                  <dd className="font-display text-xl sm:text-2xl font-extrabold text-brand-500">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-fade-in-up relative" style={{ animationDelay: '300ms' }}>
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-brand-600/30 via-transparent to-brand-500/20 blur-2xl"
            />
            <figure className="relative overflow-hidden rounded-[1.75rem] border border-white/10 shadow-2xl shadow-black/50">
              <img
                src="/images/hero-car.jpg"
                alt="Спортивный автомобиль премиум-класса на тёмном фоне"
                className="h-72 w-full object-cover sm:h-96 lg:h-[540px]"
                fetchPriority="high"
              />
              <div aria-hidden className="hero-stripes absolute inset-x-0 bottom-0 h-20" />
              <figcaption className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/10 bg-graphite-950/80 px-5 py-4 backdrop-blur-md">
                <div>
                  <p className="font-display text-sm font-bold uppercase text-white">
                    Диагностика в подарок
                  </p>
                  <p className="text-xs text-zinc-400">при первом обслуживании</p>
                </div>
                <a
                  href="#booking"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white transition-transform hover:scale-110"
                  aria-label="Записаться и получить диагностику в подарок"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
