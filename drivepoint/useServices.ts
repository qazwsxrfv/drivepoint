import { useEffect, useState } from 'react';
import { supabase, type ServiceRow } from '@/lib/supabase';

export interface ServiceData {
  title: string;
  description: string;
  price: string;
  image: string;
}

export const SERVICE_IMAGES: Record<string, string> = {
  'Компьютерная диагностика': '/images/service-diagnostics.jpg',
  'Замена масла': '/images/service-oil.jpg',
  'Ремонт тормозной системы': '/images/service-brakes.jpg',
  'Ремонт подвески': '/images/service-suspension.jpg',
  'Шиномонтаж': '/images/service-tires.jpg',
  'Техническое обслуживание': '/images/service-maintenance.jpg',
};

const FALLBACK_SERVICES: ServiceData[] = [
  {
    title: 'Компьютерная диагностика',
    description:
      'Считываем ошибки всех систем и находим причину, а не симптом. Отчёт с понятными выводами — бесплатно при ремонте у нас.',
    price: 'от 1 500 ₽',
    image: '/images/service-diagnostics.jpg',
  },
  {
    title: 'Замена масла',
    description:
      'Оригинальные и проверенные аналоги масел и фильтров. Подберём вязкость под ваш двигатель — работа займёт 30 минут.',
    price: 'от 1 200 ₽',
    image: '/images/service-oil.jpg',
  },
  {
    title: 'Ремонт тормозной системы',
    description:
      'Диски, колодки, суппорты и жидкость. После ремонта — обязательная проверка эффективности торможения на стенде.',
    price: 'от 2 500 ₽',
    image: '/images/service-brakes.jpg',
  },
  {
    title: 'Ремонт подвески',
    description:
      'Амортизаторы, рычаги, стойки и сайлентблоки. Вернём автомобилю плавность хода и уверенность в поворотах.',
    price: 'от 3 000 ₽',
    image: '/images/service-suspension.jpg',
  },
  {
    title: 'Шиномонтаж',
    description:
      'Аккуратный монтаж и балансировка на современном станке — без повреждений дисков. Сезонное хранение колёс в наличии.',
    price: 'от 2 000 ₽',
    image: '/images/service-tires.jpg',
  },
  {
    title: 'Техническое обслуживание',
    description:
      'Регламентное ТО по сервисной карте производителя. Сохраняем гарантию и ведём историю обслуживания вашего авто.',
    price: 'от 4 500 ₽',
    image: '/images/service-maintenance.jpg',
  },
];

export function useServices() {
  const [services, setServices] = useState<ServiceData[]>(FALLBACK_SERVICES);
  const [fromDatabase, setFromDatabase] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const { data, error } = await supabase
          .from('services')
          .select('title, description, price')
          .eq('is_active', true)
          .order('sort_order', { ascending: true });

        if (cancelled) return;
        if (error || !data || data.length === 0) return; // keep fallback

        const mapped: ServiceData[] = data.map((row) => ({
          title: row.title,
          description: row.description,
          price: row.price,
          image: SERVICE_IMAGES[row.title] ?? '/images/service-hero.jpg',
        }));
        setServices(mapped);
        setFromDatabase(true);
      } catch {
        // keep fallback on network failure
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { services, fromDatabase };
}
