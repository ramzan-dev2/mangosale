'use client';

import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="relative px-4 py-20 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-accent via-accent-2 to-accent-3 bg-clip-text text-transparent">
              {t('title')}
            </h1>
            <p className="text-lg text-slate-400 mb-8">
              {t('subtitle')}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div>
                <div className="text-2xl font-bold text-accent">{t('stat1')}</div>
                <div className="text-sm text-slate-400">{t('stat1_label')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">{t('stat2')}</div>
                <div className="text-sm text-slate-400">{t('stat2_label')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">{t('stat3')}</div>
                <div className="text-sm text-slate-400">{t('stat3_label')}</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-accent to-accent-2 text-darker font-bold hover:opacity-90 transition flex items-center gap-2">
                {t('cta1')} <ArrowRight size={20} />
              </button>
              <button className="px-8 py-3 rounded-lg border border-slate-700 hover:bg-slate-800 transition">
                {t('cta2')}
              </button>
            </div>
          </div>

          {/* Image Grid */}
          <div className="hidden md:grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-accent/10 to-accent-2/5 rounded-lg p-6 border border-slate-700 hover:border-accent/50 transition">
              <div className="text-lg font-bold mb-2">🥭 Premium Quality</div>
              <p className="text-sm text-slate-400">Fresh, Organic & Certified</p>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-accent-2/5 rounded-lg p-6 border border-slate-700 hover:border-accent/50 transition">
              <div className="text-lg font-bold mb-2">🚚 Fast Delivery</div>
              <p className="text-sm text-slate-400">Nationwide shipping</p>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-accent-2/5 rounded-lg p-6 border border-slate-700 hover:border-accent/50 transition">
              <div className="text-lg font-bold mb-2">💳 Secure Payment</div>
              <p className="text-sm text-slate-400">COD, Stripe, PayPal</p>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-accent-2/5 rounded-lg p-6 border border-slate-700 hover:border-accent/50 transition">
              <div className="text-lg font-bold mb-2">🎧 24/7 Support</div>
              <p className="text-sm text-slate-400">Premium Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
