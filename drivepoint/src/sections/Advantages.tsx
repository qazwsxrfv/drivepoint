import { BadgeCheck, MonitorSmartphone, ShieldCheck, ReceiptText } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';

const ADVANTAGES = [
  {
    icon: BadgeCheck,
    title: 'Опытные специалисты',
    text: 'Механики с профильным образованием и опытом от 8 лет. Регулярно обучаемся у представителей автопроизводителей.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Современное оборудование',
    text: 'Дилерские сканеры, 3D-стенд развал-схождения, подъёмники и динамометр — диагностируем точнее, чиним быстрее.',
  },
  {
    icon: ShieldCheck,
    title: 'Гарантия на работы',
    text: 'До 24 месяцев или 50 000 км на все виды ремонта. Гарантийный талон — в бумажном виде и в личном кабинете.',
  },
  {
    icon: ReceiptText,
    title: 'Прозрачная стоимость',
    text: 'Смета до начала работ и согласование каждого шага. Никаких «обнаружили ещё проблему» без вашего подтверждения.',
  },
];

export function Advantages() {
  return (
    <section id="advantages" className="scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-brand-600/25 via-transparent to-brand-500/15 blur-2xl"
              />
              <img
                src="/images/about-workshop.jpg"
                alt="Механик обслуживает автомобиль на подъёмнике в современном автосервисе"
                loading="lazy"
                className="relative h-80 w-full rounded-[1.75rem] border border-white/10 object-cover shadow-2xl shadow-black/50 sm:h-[460px]"
              />
              <div className="absolute -bottom-6 left-6 right-6 sm:left-8 sm:right-auto rounded-2xl border border-brand-500/30 bg-graphite-950/95 px-6 py-4 shadow-xl shadow-black/40 backdrop-blur">
                <p className="font-display text-2xl font-extrabold text-brand-500">12 лет</p>
                <p className="text-xs uppercase tracking-wider text-zinc-400">
                  на автомобильном рынке
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading
                align="left"
                eyebrow="Преимущества"
                title="Почему водители выбирают DRIVEPOINT"
                description="Мы построили сервис, в котором приятно обслуживаться самим: честно, технологично и с уважением к вашему времени."
              />
            </Reveal>
            <div className="mt-10 space-y-5">
              {ADVANTAGES.map((advantage, i) => (
                <Reveal key={advantage.title} delay={i * 100}>
                  <div className="flex gap-5 rounded-2xl border border-white/5 bg-graphite-850 p-6 transition-colors duration-300 hover:border-brand-500/30">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-500">
                      <advantage.icon className="h-5 w-5" aria-hidden />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold uppercase tracking-tight text-white">
                        {advantage.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{advantage.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
