'use client';

import { useTranslations } from 'next-intl';

export default function ContentBoost() {
  const t = useTranslations('content_boost');

  const stats = [
    {
      key: 'users',
      value: t('users'),
      label: t('users_label'),
      icon: '👥',
    },
    {
      key: 'satisfaction',
      value: t('satisfaction'),
      label: t('satisfaction_label'),
      icon: '⭐',
    },
    {
      key: 'orders',
      value: t('orders'),
      label: t('orders_label'),
      icon: '📦',
    },
    {
      key: 'regions',
      value: t('regions'),
      label: t('regions_label'),
      icon: '🌍',
    },
  ];

  return (
    <section className="px-4 py-20 border-y border-slate-800 bg-gradient-to-r from-accent/5 via-transparent to-accent-2/5">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.key} className="text-center">
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-3xl font-bold bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
