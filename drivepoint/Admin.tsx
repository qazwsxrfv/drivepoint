import { FormEvent, useEffect, useState } from 'react';
import {
  Wrench,
  LogIn,
  LogOut,
  Loader2,
  Plus,
  Pencil,
  Trash2,
  ClipboardList,
  LayoutGrid,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { supabase, type ServiceRow, type LeadRow } from '@/lib/supabase';

type Tab = 'leads' | 'services';

const inputClass =
  'w-full rounded-xl border border-white/10 bg-graphite-950/80 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors duration-200 hover:border-white/20 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40';

export function Admin() {
  const [session, setSession] = useState<boolean | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(Boolean(session)));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => setSession(Boolean(session)));
    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (e: FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError('Неверный email или пароль. Проверьте данные и попробуйте снова.');
    setAuthLoading(false);
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  if (session === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-graphite-900 px-6">
        <div className="w-full max-w-md">
          <a href="#top" className="mb-8 flex items-center justify-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500 text-white">
              <Wrench className="h-5 w-5" aria-hidden />
            </span>
            <span className="font-display text-xl font-extrabold uppercase tracking-[0.12em] text-white">
              Drive<span className="text-brand-500">Point</span>
            </span>
          </a>
          <form
            onSubmit={signIn}
            className="rounded-3xl border border-white/5 bg-graphite-850 p-8"
            aria-label="Вход в панель управления"
          >
            <h1 className="text-center font-display text-2xl font-extrabold uppercase text-white">
              Панель управления
            </h1>
            <p className="mt-2 text-center text-sm text-zinc-400">
              Войдите, чтобы управлять услугами и заявками.
            </p>

            <div className="mt-8 space-y-5">
              <div>
                <label htmlFor="admin-email" className="mb-2 block text-sm font-semibold text-zinc-200">
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                  placeholder="admin@drivepoint.ru"
                />
              </div>
              <div>
                <label htmlFor="admin-password" className="mb-2 block text-sm font-semibold text-zinc-200">
                  Пароль
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                  placeholder="••••••••"
                />
              </div>
            </div>

            {authError && (
              <p role="alert" className="mt-5 flex items-start gap-2 text-sm text-red-400">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-all hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {authLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  Входим…
                </>
              ) : (
                <>
                  Войти
                  <LogIn className="h-4 w-4" aria-hidden />
                </>
              )}
            </button>
            <a
              href="#top"
              className="mt-4 block text-center text-xs text-zinc-500 transition-colors hover:text-brand-400"
            >
              ← Вернуться на сайт
            </a>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-graphite-900">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-graphite-950/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <span className="flex items-center gap-3 font-display text-lg font-extrabold uppercase tracking-[0.12em] text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">
              <Wrench className="h-4 w-4" aria-hidden />
            </span>
            Панель DrivePoint
          </span>
          <div className="flex items-center gap-3">
            <a
              href="#top"
              className="hidden rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:border-brand-500 hover:text-brand-400 sm:inline-flex"
            >
              На сайт
            </a>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-zinc-300 transition-colors hover:border-red-500/50 hover:text-red-400"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden />
              Выйти
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">
        <AdminTabs />
      </main>
    </div>
  );
}

function AdminTabs() {
  const [tab, setTab] = useState<Tab>('leads');
  return (
    <div>
      <div className="flex gap-2 rounded-full border border-white/5 bg-graphite-850 p-1.5 sm:inline-flex">
        <TabButton active={tab === 'leads'} onClick={() => setTab('leads')} icon={ClipboardList}>
          Заявки
        </TabButton>
        <TabButton active={tab === 'services'} onClick={() => setTab('services')} icon={LayoutGrid}>
          Услуги и цены
        </TabButton>
      </div>
      <div className="mt-8">{tab === 'leads' ? <LeadsPanel /> : <ServicesPanel />}</div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon: Icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors sm:flex-none ${
        active ? 'bg-brand-500 text-white' : 'text-zinc-400 hover:text-white'
      }`}
    >
      <Icon className="h-4 w-4" aria-hidden />
      {children}
    </button>
  );
}

function LeadsPanel() {
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) setError('Не удалось загрузить заявки. Попробуйте обновить страницу.');
      else setLeads(data ?? []);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-zinc-400">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden />
        Загружаем заявки…
      </div>
    );
  }
  if (error) {
    return (
      <p className="flex items-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-300">
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
        {error}
      </p>
    );
  }
  if (leads.length === 0) {
    return (
      <p className="rounded-2xl border border-white/5 bg-graphite-850 px-5 py-10 text-center text-sm text-zinc-400">
        Заявок пока нет. Как только клиент отправит форму на сайте, она появится здесь.
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/5">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-graphite-850 text-xs uppercase tracking-wider text-zinc-400">
            <tr>
              <th className="px-5 py-4 font-semibold">Дата</th>
              <th className="px-5 py-4 font-semibold">Имя</th>
              <th className="px-5 py-4 font-semibold">Телефон</th>
              <th className="px-5 py-4 font-semibold">Услуга</th>
              <th className="px-5 py-4 font-semibold">Комментарий</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {leads.map((lead) => (
              <tr key={lead.id} className="bg-graphite-900/60 transition-colors hover:bg-graphite-850">
                <td className="whitespace-nowrap px-5 py-4 text-zinc-400">
                  {new Date(lead.created_at).toLocaleString('ru-RU', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </td>
                <td className="px-5 py-4 font-semibold text-white">{lead.name}</td>
                <td className="whitespace-nowrap px-5 py-4 text-zinc-300">{lead.phone}</td>
                <td className="px-5 py-4 text-zinc-300">{lead.service}</td>
                <td className="max-w-xs px-5 py-4 text-zinc-400">{lead.comment ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

interface DraftService {
  title: string;
  description: string;
  price: string;
  category: string;
  sort_order: string;
  is_active: boolean;
}

const EMPTY_DRAFT: DraftService = {
  title: '',
  description: '',
  price: '',
  category: 'Услуги',
  sort_order: '0',
  is_active: true,
};

function ServicesPanel() {
  const [rows, setRows] = useState<ServiceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [draft, setDraft] = useState<DraftService | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('sort_order', { ascending: true });
    if (error) setError('Не удалось загрузить услуги.');
    else {
      setRows(data ?? []);
      setError('');
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const flash = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2500);
  };

  const startCreate = () => {
    setEditingId(null);
    setDraft(EMPTY_DRAFT);
  };

  const startEdit = (row: ServiceRow) => {
    setEditingId(row.id);
    setDraft({
      title: row.title,
      description: row.description,
      price: row.price,
      category: row.category,
      sort_order: String(row.sort_order),
      is_active: row.is_active,
    });
  };

  const save = async () => {
    if (!draft) return;
    if (!draft.title.trim() || !draft.description.trim() || !draft.price.trim()) {
      setError('Заполните название, описание и цену услуги.');
      return;
    }
    setSaving(true);
    setError('');
    const payload = {
      title: draft.title.trim(),
      description: draft.description.trim(),
      price: draft.price.trim(),
      category: draft.category.trim() || 'Услуги',
      sort_order: Number(draft.sort_order) || 0,
      is_active: draft.is_active,
    };
    const { error: saveError } = editingId
      ? await supabase.from('services').update(payload).eq('id', editingId)
      : await supabase.from('services').insert(payload);
    setSaving(false);
    if (saveError) {
      setError('Не удалось сохранить услугу. Попробуйте ещё раз.');
      return;
    }
    setDraft(null);
    setEditingId(null);
    flash(editingId ? 'Услуга обновлена' : 'Услуга добавлена');
    load();
  };

  const remove = async (row: ServiceRow) => {
    if (!window.confirm(`Удалить услугу «${row.title}»? Действие необратимо.`)) return;
    const { error: deleteError } = await supabase.from('services').delete().eq('id', row.id);
    if (deleteError) {
      setError('Не удалось удалить услугу. Попробуйте ещё раз.');
      return;
    }
    flash('Услуга удалена');
    load();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-zinc-400">
        <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden />
        Загружаем услуги…
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-xl font-extrabold uppercase text-white">
          Услуги и цены
        </h2>
        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-600"
        >
          <Plus className="h-4 w-4" aria-hidden />
          Добавить услугу
        </button>
      </div>

      {notice && (
        <p className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
          {notice}
        </p>
      )}
      {error && (
        <p role="alert" className="mt-5 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}

      {draft && (
        <div className="mt-6 rounded-2xl border border-brand-500/30 bg-graphite-850 p-6">
          <h3 className="font-display text-base font-bold uppercase text-white">
            {editingId ? 'Редактирование услуги' : 'Новая услуга'}
          </h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <input
              className={inputClass}
              placeholder="Название услуги *"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            />
            <input
              className={inputClass}
              placeholder="Цена, например: от 1 500 ₽ *"
              value={draft.price}
              onChange={(e) => setDraft({ ...draft, price: e.target.value })}
            />
            <textarea
              className={`${inputClass} resize-none sm:col-span-2`}
              rows={3}
              placeholder="Описание услуги *"
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            />
            <input
              className={inputClass}
              placeholder="Категория"
              value={draft.category}
              onChange={(e) => setDraft({ ...draft, category: e.target.value })}
            />
            <div className="flex items-center gap-6">
              <input
                className={inputClass}
                type="number"
                placeholder="Порядок сортировки"
                value={draft.sort_order}
                onChange={(e) => setDraft({ ...draft, sort_order: e.target.value })}
              />
              <label className="flex shrink-0 items-center gap-2 text-sm text-zinc-300">
                <input
                  type="checkbox"
                  checked={draft.is_active}
                  onChange={(e) => setDraft({ ...draft, is_active: e.target.checked })}
                  className="h-4 w-4 accent-brand-500"
                />
                Показывать на сайте
              </label>
            </div>
          </div>
          <div className="mt-5 flex gap-3">
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
              Сохранить
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(null);
                setEditingId(null);
              }}
              className="rounded-full border border-white/15 px-6 py-2.5 text-xs font-semibold text-zinc-300 transition-colors hover:border-white/40"
            >
              Отмена
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 overflow-hidden rounded-2xl border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-graphite-850 text-xs uppercase tracking-wider text-zinc-400">
              <tr>
                <th className="px-5 py-4 font-semibold">Порядок</th>
                <th className="px-5 py-4 font-semibold">Название</th>
                <th className="px-5 py-4 font-semibold">Цена</th>
                <th className="px-5 py-4 font-semibold">Категория</th>
                <th className="px-5 py-4 font-semibold">На сайте</th>
                <th className="px-5 py-4 text-right font-semibold">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {rows.map((row) => (
                <tr key={row.id} className="bg-graphite-900/60 transition-colors hover:bg-graphite-850">
                  <td className="px-5 py-4 text-zinc-400">{row.sort_order}</td>
                  <td className="px-5 py-4 font-semibold text-white">{row.title}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-brand-400">{row.price}</td>
                  <td className="px-5 py-4 text-zinc-300">{row.category}</td>
                  <td className="px-5 py-4">
                    {row.is_active ? (
                      <span className="inline-flex items-center gap-1.5 text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" aria-hidden />
                        Да
                      </span>
                    ) : (
                      <span className="text-zinc-500">Нет</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(row)}
                        aria-label={`Редактировать услугу ${row.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:border-brand-500 hover:text-brand-400"
                      >
                        <Pencil className="h-4 w-4" aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(row)}
                        aria-label={`Удалить услугу ${row.title}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:border-red-500/60 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
