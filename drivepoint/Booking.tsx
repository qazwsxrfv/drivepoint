import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Send,
  AlertCircle,
  CalendarCheck,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { supabase } from '@/lib/supabase';
import { useServices } from '@/hooks/useServices';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '7d78279b-cdbf-480f-bebd-3c8d9b98aa79';
const TELEGRAM_BOT_TOKEN = '9063110656:AAG9n55hHEFRbAosS2GpYkYNd_sULI0v9fM';
const TELEGRAM_CHAT_ID = '880270882';

type Fields = {
  name: string;
  phone: string;
  carBrand: string;
  service: string;
  date: string;
};
type Errors = Partial<Record<keyof Fields, string>>;

const INITIAL: Fields = { name: '', phone: '', carBrand: '', service: '', date: '' };

const SERVICES = [
  'Компьютерная диагностика',
  'Замена масла',
  'Ремонт тормозной системы',
  'Ремонт подвески',
  'Шиномонтаж',
  'Техническое обслуживание',
];

function useServiceOptions(): string[] {
  const { services } = useServices();
  const titles = services.map((s) => s.title);
  return titles.length > 0 ? titles : SERVICES;
}

const PHONE_RE = /^\+?[0-9\s()-]{10,18}$/;

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = 'Пожалуйста, введите ваше имя.';
  else if (fields.name.trim().length < 2) errors.name = 'Имя должно содержать минимум 2 символа.';

  if (!fields.phone.trim()) errors.phone = 'Пожалуйста, введите номер телефона.';
  else if (!PHONE_RE.test(fields.phone.trim()))
    errors.phone = 'Введите корректный номер, например +7 (999) 123-45-67.';

  if (!fields.carBrand.trim()) errors.carBrand = 'Укажите марку автомобиля.';

  if (!fields.service) errors.service = 'Выберите услугу.';

  if (!fields.date) errors.date = 'Выберите желаемую дату визита.';
  else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (new Date(fields.date) < today) errors.date = 'Дата не может быть в прошлом.';
  }

  return errors;
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border bg-graphite-950/80 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors duration-200 focus:ring-2 focus:ring-brand-500/40 ${
    hasError
      ? 'border-red-500/60 focus:border-red-500'
      : 'border-white/10 hover:border-white/20 focus:border-brand-500'
  }`;

export function Booking() {
  const serviceOptions = useServiceOptions();
  const [fields, setFields] = useState<Fields>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const set = (key: keyof Fields, value: string) => {
    const updated = { ...fields, [key]: value };
    setFields(updated);
    if (touched[key]) {
      setErrors((e) => ({ ...e, [key]: validate(updated)[key] }));
    }
  };

  const blur = (key: keyof Fields) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((e) => ({ ...e, [key]: validate(fields)[key] }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validate(fields);
    setErrors(validation);
    setTouched({ name: true, phone: true, carBrand: true, service: true, date: true });
    if (Object.keys(validation).length > 0) {
      const first = ['name', 'phone', 'carBrand', 'service', 'date'].find(
        (k) => validation[k as keyof Errors]
      );
      document.getElementById(`booking-${first}`)?.focus();
      return;
    }
    setStatus('sending');
    setErrorMessage('');

    const name = fields.name.trim();
    const phone = fields.phone.trim();
    const carBrand = fields.carBrand.trim();
    const esc = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    const telegramText = [
      '🚗 <b>Новая заявка с сайта Drivepoint</b>',
      '',
      `<b>Имя:</b> ${esc(name)}`,
      `<b>Телефон:</b> ${esc(phone)}`,
      `<b>Марка авто:</b> ${esc(carBrand)}`,
      `<b>Услуга / Комментарий:</b> ${esc(fields.service)}`,
      `<b>Желаемая дата:</b> ${esc(fields.date)}`,
    ].join('\n');

    try {
      const telegramResponse = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: telegramText,
            parse_mode: 'HTML',
          }),
        }
      );
      const telegramResult = (await telegramResponse.json()) as {
        ok?: boolean;
        description?: string;
      };
      if (!telegramResponse.ok || !telegramResult.ok) {
        throw new Error(telegramResult.description || `Код ошибки: ${telegramResponse.status}`);
      }

      // Параллельное письмо через Web3Forms — не блокирует успех заявки.
      fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'Новая заявка с сайта Drivepoint',
          from_name: 'Сайт Drivepoint',
          'Имя клиента': name,
          'Телефон': phone,
          'Марка автомобиля': carBrand,
          'Услуга / Комментарий': fields.service,
          'Желаемая дата': fields.date,
        }),
      }).catch(() => undefined);

      // Параллельное сохранение заявки в базу — не блокирует успех заявки.
      supabase
        .from('leads')
        .insert({
          name,
          phone,
          service: fields.service,
          comment: `Марка: ${carBrand}. Дата: ${fields.date}`,
        })
        .then(({ error: leadError }) => {
          if (leadError) console.error('Не удалось сохранить заявку в базе:', leadError.message);
        });

      setStatus('sent');
      setFields(INITIAL);
      setTouched({});
      setErrors({});
    } catch (error) {
      setStatus('error');
      setErrorMessage(
        error instanceof Error && error.message
          ? `Не удалось отправить заявку. ${error.message}. Попробуйте ещё раз или позвоните нам.`
          : 'Не удалось отправить заявку. Проверьте подключение к интернету и попробуйте ещё раз.'
      );
    }
  };

  const err = (key: keyof Fields) => (touched[key] ? errors[key] : undefined);

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <section id="booking" className="scroll-mt-24 relative overflow-hidden py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/60 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-500/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2">
            <SectionHeading
              align="left"
              eyebrow="Онлайн-запись"
              title="Запишитесь на обслуживание"
              description="Оставьте заявку — администратор перезвонит в течение 15 минут в рабочее время, подтвердит дату и зафиксирует цену."
            />
            <ul className="mt-10 space-y-5">
              {[
                { icon: CalendarCheck, text: 'Выберите удобную дату и услугу — остальное сделаем мы.' },
                { icon: CheckCircle2, text: 'Бесплатная диагностика при первом визите.' },
                { icon: ShieldCheck, text: 'Гарантия до 24 месяцев на все виды работ.' },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-500">
                    <item.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <p className="pt-2 text-sm leading-relaxed text-zinc-300">{item.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <div className="rounded-3xl border border-white/5 bg-graphite-850 p-8 lg:p-10">
              {status === 'sent' ? (
                <div
                  className="flex h-full min-h-[440px] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-extrabold uppercase text-white">
                    Заявка отправлена!
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
                    Мы скоро свяжемся с вами. Администратор перезвонит в рабочее время, подтвердит
                    дату и зафиксирует стоимость.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-8 rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-brand-500 hover:text-brand-400"
                  >
                    Отправить ещё одну заявку
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Форма записи на обслуживание">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-name" className="mb-2 block text-sm font-semibold text-zinc-200">
                        Имя <span className="text-brand-500" aria-hidden>*</span>
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Иван Петров"
                        value={fields.name}
                        onChange={(e) => set('name', e.target.value)}
                        onBlur={() => blur('name')}
                        aria-invalid={Boolean(err('name'))}
                        aria-describedby={err('name') ? 'booking-name-error' : undefined}
                        className={inputClass(Boolean(err('name')))}
                      />
                      {err('name') && <FieldError id="booking-name-error" message={err('name')!} />}
                    </div>

                    <div>
                      <label htmlFor="booking-phone" className="mb-2 block text-sm font-semibold text-zinc-200">
                        Телефон <span className="text-brand-500" aria-hidden>*</span>
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+7 (999) 123-45-67"
                        value={fields.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        onBlur={() => blur('phone')}
                        aria-invalid={Boolean(err('phone'))}
                        aria-describedby={err('phone') ? 'booking-phone-error' : undefined}
                        className={inputClass(Boolean(err('phone')))}
                      />
                      {err('phone') && <FieldError id="booking-phone-error" message={err('phone')!} />}
                    </div>

                    <div>
                      <label htmlFor="booking-carBrand" className="mb-2 block text-sm font-semibold text-zinc-200">
                        Марка автомобиля <span className="text-brand-500" aria-hidden>*</span>
                      </label>
                      <input
                        id="booking-carBrand"
                        name="carBrand"
                        type="text"
                        placeholder="Toyota Camry"
                        value={fields.carBrand}
                        onChange={(e) => set('carBrand', e.target.value)}
                        onBlur={() => blur('carBrand')}
                        aria-invalid={Boolean(err('carBrand'))}
                        aria-describedby={err('carBrand') ? 'booking-carBrand-error' : undefined}
                        className={inputClass(Boolean(err('carBrand')))}
                      />
                      {err('carBrand') && (
                        <FieldError id="booking-carBrand-error" message={err('carBrand')!} />
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-service" className="mb-2 block text-sm font-semibold text-zinc-200">
                        Услуга <span className="text-brand-500" aria-hidden>*</span>
                      </label>
                      <select
                        id="booking-service"
                        name="service"
                        value={fields.service}
                        onChange={(e) => set('service', e.target.value)}
                        onBlur={() => blur('service')}
                        aria-invalid={Boolean(err('service'))}
                        aria-describedby={err('service') ? 'booking-service-error' : undefined}
                        className={`${inputClass(Boolean(err('service')))} ${fields.service ? 'text-white' : 'text-zinc-500'}`}
                      >
                        <option value="" disabled>
                          Выберите услугу
                        </option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s} className="bg-graphite-900 text-white">
                            {s}
                          </option>
                        ))}
                      </select>
                      {err('service') && (
                        <FieldError id="booking-service-error" message={err('service')!} />
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="booking-date" className="mb-2 block text-sm font-semibold text-zinc-200">
                        Желаемая дата <span className="text-brand-500" aria-hidden>*</span>
                      </label>
                      <input
                        id="booking-date"
                        name="date"
                        type="date"
                        min={minDate}
                        value={fields.date}
                        onChange={(e) => set('date', e.target.value)}
                        onBlur={() => blur('date')}
                        aria-invalid={Boolean(err('date'))}
                        aria-describedby={err('date') ? 'booking-date-error' : undefined}
                        className={`${inputClass(Boolean(err('date')))} [color-scheme:dark]`}
                      />
                      {err('date') && <FieldError id="booking-date-error" message={err('date')!} />}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-brand-600/30 transition-all duration-300 hover:bg-brand-600 hover:shadow-brand-600/50 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                        Отправка...
                      </>
                    ) : (
                      <>
                        Отправить заявку
                        <Send className="h-4 w-4" aria-hidden />
                      </>
                    )}
                  </button>

                  {status === 'error' && errorMessage && (
                    <p
                      role="alert"
                      className="mt-4 flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm leading-relaxed text-red-300"
                    >
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      {errorMessage}
                    </p>
                  )}

                  <p className="mt-4 text-center text-xs text-zinc-500">
                    Нажимая кнопку, вы соглашаетесь на обработку указанных данных. Заявка
                    отправляется на почту автосервиса.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {message}
    </p>
  );
}
