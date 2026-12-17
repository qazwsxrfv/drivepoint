import type { LucideIcon } from 'lucide-react';
import {
  Cpu,
  Droplets,
  CircleDot,
  Cog,
  Disc3,
  ClipboardCheck,
  ArrowRight,
} from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { useServices } from '@/hooks/useServices';

const ICONS = [Cpu, Droplets, CircleDot, Cog, Disc3, ClipboardCheck];

export function Services() {
  const { services } = useServices();

  return (
    <section id="services" className="scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Услуги"
            title="Всё для вашего авто в одном месте"
            description="Шесть направлений работ, единый стандарт качества и прозрачные расценки — вы всегда знаете, за что платите."
          />
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
            <Reveal key={service.title} delay={(i % 3) * 120}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-white/5 bg-graphite-850 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-600/10">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-graphite-850 via-graphite-850/30 to-transparent"
                  />
                  <span className="absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white shadow-lg shadow-brand-600/40">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                </div>
                <div className="p-6 pt-4">
                  <h3 className="font-display text-lg font-bold uppercase tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {service.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
                    <span className="font-display text-base font-extrabold text-brand-500">
                      {service.price}
                    </span>
                    <a
                      href="#booking"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-zinc-300 transition-colors hover:text-brand-400"
                      aria-label={`Записаться: ${service.title}`}
                    >
                      Записаться
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
