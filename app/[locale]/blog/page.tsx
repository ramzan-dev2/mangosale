'use client';

import { useTranslations } from 'next-intl';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const articles = [
  {
    title: 'Multan Harvest Diary: Week 1',
    excerpt: 'Early-season updates from the orchards and the first pick notes.',
    category: 'Harvest',
    readTime: '4 min read',
  },
  {
    title: 'Chaunsa vs Anwar Ratol: Flavor Notes',
    excerpt: 'A side-by-side tasting of two legendary varieties.',
    category: 'Varieties',
    readTime: '6 min read',
  },
  {
    title: 'Brix Level Explained',
    excerpt: 'What sweetness numbers mean and how we measure them.',
    category: 'Quality',
    readTime: '5 min read',
  },
  {
    title: 'How Cold-Chain Shipping Works',
    excerpt: 'From orchard to doorstep, keeping mangoes at peak freshness.',
    category: 'Logistics',
    readTime: '5 min read',
  },
  {
    title: 'Orchard to Inbox: The Packing Line',
    excerpt: 'A look at sorting, grading, and careful packing steps.',
    category: 'Behind the Scenes',
    readTime: '4 min read',
  },
  {
    title: 'Mango Ripeness: 5 Visual Cues',
    excerpt: 'Easy ways to check if your mango is ready to enjoy.',
    category: 'Guides',
    readTime: '3 min read',
  },
  {
    title: 'Storing Mangoes for Peak Sweetness',
    excerpt: 'Simple storage tips for better flavor and texture.',
    category: 'Guides',
    readTime: '4 min read',
  },
  {
    title: 'Mango Nutrition Facts',
    excerpt: 'A quick breakdown of vitamins, fiber, and energy.',
    category: 'Nutrition',
    readTime: '4 min read',
  },
  {
    title: 'Eid Gift Boxes: Planning Guide',
    excerpt: 'When to pre-order and how to pick the right box size.',
    category: 'Gifting',
    readTime: '5 min read',
  },
  {
    title: 'Pre-Order Calendar 2026',
    excerpt: 'Key dates for harvest windows and delivery slots.',
    category: 'Updates',
    readTime: '4 min read',
  },
  {
    title: 'Meet the Growers: Salim\'s Orchard',
    excerpt: 'A family story behind one of our heritage orchards.',
    category: 'Growers',
    readTime: '6 min read',
  },
  {
    title: 'Watering & Soil in Punjab Orchards',
    excerpt: 'How soil health and irrigation shape flavor.',
    category: 'Farming',
    readTime: '6 min read',
  },
];

export default function BlogPage() {
  const t = useTranslations('blog');

  return (
    <div className="min-h-screen bg-gradient-to-b from-darker via-dark to-darker">
      <Header />

      <section className="px-4 py-16 border-b border-slate-800">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">
            {t('title')}
          </h1>
          <p className="text-slate-400 max-w-3xl">
            {t('subtitle')}
          </p>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-semibold text-slate-100">
              {t('recentPosts')}
            </h2>
            <span className="text-sm text-slate-400">{articles.length} articles</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <article
                key={`${article.title}-${index}`}
                className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 hover:border-accent/40 transition"
              >
                <span className="inline-flex items-center rounded-full bg-yellow-100/10 text-yellow-300 border border-yellow-400/30 px-3 py-1 text-xs font-semibold mb-4">
                  {article.category}
                </span>
                <h3 className="text-lg font-semibold text-slate-100 mb-2">
                  {article.title}
                </h3>
                <p className="text-sm text-slate-400 mb-4">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{article.readTime}</span>
                  <button className="text-yellow-300 hover:text-yellow-200 transition">
                    Read article
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
