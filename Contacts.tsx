import { MapPin, Phone, Clock, Instagram, Youtube, Send, Info } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';

const HOURS = [
  { day: 'Понедельник — Пятница', time: '09:00 — 20:00' },
  { day: 'Суббота', time: '10:00 — 18:00' },
  { day: 'Воскресенье', time: 'выходной' },
];

const SOCIALS = [
  { label: 'Telegram', icon: Send, href: 'https://t.me/drivepoint' },
  { label: 'Instagram', icon: Instagram, href: 'https://instagram.com/drivepoint' },
  { label: 'YouTube', icon: Youtube, href: 'https://youtube.com/@drivepoint' },
];

export function Contacts() {
  return (
    <section id="contacts" className="scroll-mt-24 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Контакты"
            title="Как нас найти"
            description="Мы работаем на одной из центральных улиц города — заезжайте без предварительного звонка, примем и в живую очередь."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <Reveal>
            <div className="h-full rounded-2xl border border-white/5 bg-graphite-850 p-8 transition-colors duration-300 hover:border-brand-500/30">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-500">
                <MapPin className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold uppercase text-white">Адрес</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                г. Москва, ул. Автозаводская, д. 1, стр. 2
              </p>
              <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden />
                Тестовые данные — приведены для демонстрации сайта.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-2xl border border-white/5 bg-graphite-850 p-8 transition-colors duration-300 hover:border-brand-500/30">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-500">
                <Phone className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold uppercase text-white">Телефон</h3>
              <a
                href="tel:+74950000000"
                className="mt-3 block font-display text-xl font-extrabold text-brand-500 transition-colors hover:text-brand-400"
              >
                +7 (495) 000-00-00
              </a>
              <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" aria-hidden />
                Тестовые данные — номер не обслуживается.
              </p>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="h-full rounded-2xl border border-white/5 bg-graphite-850 p-8 transition-colors duration-300 hover:border-brand-500/30">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-500">
                <Clock className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold uppercase text-white">
                График работы
              </h3>
              <ul className="mt-3 space-y-2">
                {HOURS.map((row) => (
                  <li key={row.day} className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="text-zinc-400">{row.day}</span>
                    <span className="font-semibold text-zinc-200">{row.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/5 bg-graphite-850 px-8 py-6 sm:flex-row">
            <p className="text-sm text-zinc-400">
              Мы в социальных сетях — обзоры до/после, советы и акции для подписчиков.
            </p>
            <div className="flex gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} DRIVEPOINT (демо-ссылка)`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 hover:border-brand-500 hover:bg-brand-500/10 hover:text-brand-400 hover:-translate-y-0.5"
                >
                  <social.icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
