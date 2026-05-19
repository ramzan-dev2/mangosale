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
    <section className="px-4 py-20 border-y border-slate-800 bg-gradient-accent">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div 
              key={stat.key} 
              className="text-center glass p-6 rounded-lg hover:shadow-glow transition"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="text-4xl mb-4 animate-float">{stat.icon}</div>
              <div className="text-3xl font-bold gradient-text mb-2">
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
