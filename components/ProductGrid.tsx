'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function ProductGrid() {
  const t = useTranslations('products');

  const products = [
    {
      name: t('chaunsa'),
      desc: t('chaunsa_desc'),
      image: 'https://images.unsplash.com/photo-1608234656967-3d81f9eed66b?w=400&q=80',
      price: '$12',
    },
    {
      name: t('sindhri'),
      desc: t('sindhri_desc'),
      image: 'https://images.unsplash.com/photo-1553279768-865a24cda92f?w=400&q=80',
      price: '$14',
    },
    {
      name: t('anwar'),
      desc: t('anwar_desc'),
      image: 'https://images.unsplash.com/photo-1599599810565-b8b3c5a5a8b8?w=400&q=80',
      price: '$8',
    },
    {
      name: t('langra'),
      desc: t('langra_desc'),
      image: 'https://images.unsplash.com/photo-1599599810463-b9e2e5e99b5e?w=400&q=80',
      price: '$10',
    },
  ];

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-3xl font-bold mb-12 text-center">
          Featured <span className="gradient-text">Products</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <div
              key={i}
              className="group card card-hover"
            >
              <div className="relative h-48 bg-slate-800 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
              </div>
              <div className="p-4">
                <h3 className="font-bold mb-2 group-hover:text-accent transition">{product.name}</h3>
                <p className="text-sm text-slate-400 mb-4">{product.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-accent">{product.price}</span>
                  <button className="px-3 py-2 bg-accent text-darker rounded hover:shadow-lg hover:shadow-accent/50 transition-all duration-300 font-semibold">
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
