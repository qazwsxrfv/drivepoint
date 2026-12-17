/*
# Create services and leads tables for DRIVEPOINT

1. New Tables
- `services` — catalogue of auto-service offerings shown on the site:
  - `id` (uuid, primary key, auto-generated)
  - `title` (text, not null) — service name in Russian
  - `description` (text, not null) — short description shown on the card
  - `price` (text, not null) — human-readable price, e.g. "от 1 500 ₽"
  - `category` (text, not null, default 'Услуги') — grouping label
  - `sort_order` (integer, not null, default 0) — display order, ascending
  - `is_active` (boolean, not null, default true) — only active services are shown publicly
  - `created_at` (timestamptz, default now())
- `leads` — booking requests submitted through the site form:
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — customer name
  - `phone` (text, not null) — contact phone
  - `service` (text, not null) — chosen service
  - `comment` (text, nullable) — optional comment / car brand / date details
  - `created_at` (timestamptz, default now())

2. Seed Data
- `services` is filled with the 6 DRIVEPOINT services (диагностика, масло, тормоза, подвеска,
  шиномонтаж, ТО) using explicit stable slug ids so rebuilds keep the same rows.

3. Security
- RLS enabled on both tables.
- `services`: public (anon + authenticated) SELECT limited to `is_active = true`;
  full management (SELECT/INSERT/UPDATE/DELETE) for authenticated users (admin panel).
- `leads`: public (anon + authenticated) INSERT only (site form); SELECT restricted to
  authenticated users (admin panel). No public read of customer data.
- Grants: anon gets SELECT on services + INSERT on leads; authenticated gets full CRUD on
  services and SELECT/INSERT on leads. Sequence grants not needed (uuid keys).
*/

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  price text NOT NULL,
  category text NOT NULL DEFAULT 'Услуги',
  sort_order integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  comment text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON services TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON services TO authenticated;
GRANT INSERT ON leads TO anon, authenticated;
GRANT SELECT ON leads TO authenticated;

DROP POLICY IF EXISTS "Anyone can view active services" ON services;
CREATE POLICY "Anyone can view active services"
ON services FOR SELECT
TO anon, authenticated
USING (is_active = true);

DROP POLICY IF EXISTS "Admins can manage services" ON services;
CREATE POLICY "Admins can manage services"
ON services FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "Admins can insert services" ON services;
CREATE POLICY "Admins can insert services"
ON services FOR INSERT
TO authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can update services" ON services;
CREATE POLICY "Admins can update services"
ON services FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can delete services" ON services;
CREATE POLICY "Admins can delete services"
ON services FOR DELETE
TO authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can submit a lead" ON leads;
CREATE POLICY "Anyone can submit a lead"
ON leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view leads" ON leads;
CREATE POLICY "Admins can view leads"
ON leads FOR SELECT
TO authenticated
USING (true);

INSERT INTO services (id, title, description, price, category, sort_order, is_active) VALUES
  ('a1000000-0000-4000-8000-000000000001', 'Компьютерная диагностика',
   'Считываем ошибки всех систем и находим причину, а не симптом. Отчёт с понятными выводами — бесплатно при ремонте у нас.',
   'от 1 500 ₽', 'Диагностика', 1, true),
  ('a1000000-0000-4000-8000-000000000002', 'Замена масла',
   'Оригинальные и проверенные аналоги масел и фильтров. Подберём вязкость под ваш двигатель — работа займёт 30 минут.',
   'от 1 200 ₽', 'Обслуживание', 2, true),
  ('a1000000-0000-4000-8000-000000000003', 'Ремонт тормозной системы',
   'Диски, колодки, суппорты и жидкость. После ремонта — обязательная проверка эффективности торможения на стенде.',
   'от 2 500 ₽', 'Ремонт', 3, true),
  ('a1000000-0000-4000-8000-000000000004', 'Ремонт подвески',
   'Амортизаторы, рычаги, стойки и сайлентблоки. Вернём автомобилю плавность хода и уверенность в поворотах.',
   'от 3 000 ₽', 'Ремонт', 4, true),
  ('a1000000-0000-4000-8000-000000000005', 'Шиномонтаж',
   'Аккуратный монтаж и балансировка на современном станке — без повреждений дисков. Сезонное хранение колёс в наличии.',
   'от 2 000 ₽', 'Колёса', 5, true),
  ('a1000000-0000-4000-8000-000000000006', 'Техническое обслуживание',
   'Регламентное ТО по сервисной карте производителя. Сохраняем гарантию и ведём историю обслуживания вашего авто.',
   'от 4 500 ₽', 'Обслуживание', 6, true)
ON CONFLICT (id) DO NOTHING;
