'use client';

import { useTranslations } from 'next-intl';

export default function VarietiesSection() {
  const t = useTranslations('varieties');

  const varieties = [
    {
      name: 'Alphonso',
      images: [
        'https://images.unsplash.com/photo-1553279768-865a24cda92f?w=300&q=80',
        'https://images.unsplash.com/photo-1599599810300-cf88b2f5e0d7?w=300&q=80',
        'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=300&q=80',
      ],
    },
    {
      name: 'Chaunsa',
      images: [
        'https://images.unsplash.com/photo-1608234656967-3d81f9eed66b?w=300&q=80',
        'https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=300&q=80',
        'https://images.unsplash.com/photo-1599599810463-b9e2e5e99b5e?w=300&q=80',
      ],
    },
    {
      name: 'Anwar Ratol',
      images: [
        'https://images.unsplash.com/photo-1599599810565-b8b3c5a5a8b8?w=300&q=80',
        'https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=300&q=80',
        'https://images.unsplash.com/photo-1599599810974-d55ecca63c0f?w=300&q=80',
      ],
    },
    {
      name: 'Langra',
      images: [
        'https://images.unsplash.com/photo-1506806732259-39c2d0268443?w=300&q=80',
        'https://images.unsplash.com/photo-1599599810974-d55ecca63c0f?w=300&q=80',
        'https://images.unsplash.com/photo-1599599810694-b5ac4dd27352?w=300&q=80',
      ],
    },
    {
      name: 'Dashehari',
      images: [
        'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=300&q=80',
        'https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=300&q=80',
        'https://images.unsplash.com/photo-1599599810565-b8b3c5a5a8b8?w=300&q=80',
      ],
    },
    {
      name: 'Kesar',
      images: [
        'https://images.unsplash.com/photo-1599599810300-cf88b2f5e0d7?w=300&q=80',
        'https://images.unsplash.com/photo-1599599810463-b9e2e5e99b5e?w=300&q=80',
        'https://images.unsplash.com/photo-1608234656967-3d81f9eed66b?w=300&q=80',
      ],
    },
    {
      name: 'Multani',
      images: [
        'https://images.unsplash.com/photo-1599599810974-d55ecca63c0f?w=300&q=80',
        'https://images.unsplash.com/photo-1599599810565-b8b3c5a5a8b8?w=300&q=80',
        'https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=300&q=80',
      ],
    },
  ];

  return (
    <section id="varieties" className="px-4 py-20 border-t border-slate-800">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">{t('title')}</h2>
          <p className="text-slate-400">{t('subtitle')}</p>
        </div>

        <div className="space-y-12">
          {varieties.map((variety, i) => (
            <div key={i} className="border border-slate-700 rounded-lg p-8 hover:border-accent/50 transition">
              <h3 className="text-2xl font-bold mb-6 text-accent">{variety.name}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {variety.images.map((img, j) => (
                  <div
                    key={j}
                    className="relative h-48 rounded-lg overflow-hidden border border-slate-700 group"
                  >
                    <img
                      src={img}
                      alt={`${variety.name} ${j + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
