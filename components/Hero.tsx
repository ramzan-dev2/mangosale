'use client';

import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="relative px-4 py-20 md:py-32 overflow-hidden bg-gradient-to-br from-yellow-50 via-white to-amber-50">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-slide-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900">
              {t('title')}
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {t('subtitle')}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition">
                <div className="text-2xl font-bold text-yellow-600">{t('stat1')}</div>
                <div className="text-sm text-gray-600">{t('stat1_label')}</div>
              </div>
              <div className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition">
                <div className="text-2xl font-bold text-yellow-600">{t('stat2')}</div>
                <div className="text-sm text-gray-600">{t('stat2_label')}</div>
              </div>
              <div className="p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition">
                <div className="text-2xl font-bold text-yellow-600">{t('stat3')}</div>
                <div className="text-sm text-gray-600">{t('stat3_label')}</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-accent to-accent-2 text-darker font-bold hover:shadow-lg hover:shadow-accent/50 transition-all duration-300 hover:scale-105 flex items-center gap-2 justify-center">
                {t('cta1')} <ArrowRight size={20} />
              </button>
              <button className="px-8 py-3 rounded-lg border border-slate-700 hover:border-accent/50 hover:bg-slate-800/50 transition-all duration-300">
                {t('cta2')}
              </button>
            </div>
          </div>

          {/* Image Grid */}
          <div className="hidden md:grid grid-cols-2 gap-4 animate-slide-right">
            <div className="bg-gradient-to-br from-accent/10 to-accent-2/5 rounded-lg p-6 border border-slate-700 hover:border-accent/50 transition hover:shadow-glow hover:-translate-y-1 delay-100">
              <div className="text-lg font-bold mb-2">🥭 Premium Quality</div>
              <p className="text-sm text-slate-400">Fresh, Organic & Certified</p>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-accent-2/5 rounded-lg p-6 border border-slate-700 hover:border-accent/50 transition hover:shadow-glow hover:-translate-y-1 delay-200">
              <div className="text-lg font-bold mb-2">🚚 Fast Delivery</div>
              <p className="text-sm text-slate-400">Nationwide shipping</p>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-accent-2/5 rounded-lg p-6 border border-slate-700 hover:border-accent/50 transition hover:shadow-glow hover:-translate-y-1 delay-300">
              <div className="text-lg font-bold mb-2">💳 Secure Payment</div>
              <p className="text-sm text-slate-400">COD, Stripe, PayPal</p>
            </div>
            <div className="bg-gradient-to-br from-accent/10 to-accent-2/5 rounded-lg p-6 border border-slate-700 hover:border-accent/50 transition hover:shadow-glow hover:-translate-y-1 delay-400">
              <div className="text-lg font-bold mb-2">🎧 24/7 Support</div>
              <p className="text-sm text-slate-400">Premium Support</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
