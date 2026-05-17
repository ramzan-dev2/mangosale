'use client';

import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import { Search, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const t = useTranslations('header');
  const locale = useLocale();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-darker/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full bg-gradient-to-r from-accent to-accent-2 flex items-center justify-center text-darker font-bold">
              M
            </div>
            <span className="text-xl font-bold hidden sm:inline">{t('brand')}</span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="hover:text-accent transition">{t('features')}</a>
            <a href="#dashboards" className="hover:text-accent transition">{t('dashboards')}</a>
            <a href="#varieties" className="hover:text-accent transition">{t('varieties')}</a>
            <a href="#pricing" className="hover:text-accent transition">{t('pricing')}</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="hidden lg:flex items-center gap-2 bg-slate-900 rounded-lg px-3 py-2">
              <Search size={16} className="text-slate-500" />
              <input
                type="search"
                placeholder={t('search')}
                className="bg-transparent outline-none w-32 text-sm"
              />
            </div>

            {/* Language Switch */}
            <div className="flex gap-2">
              <Link
                href={`/en${typeof window !== 'undefined' ? window.location.pathname.slice(3) : ''}`}
                className={`px-3 py-2 rounded transition ${locale === 'en' ? 'bg-accent text-darker font-bold' : 'hover:bg-slate-800'}`}
              >
                EN
              </Link>
              <Link
                href={`/ur${typeof window !== 'undefined' ? window.location.pathname.slice(3) : ''}`}
                className={`px-3 py-2 rounded transition ${locale === 'ur' ? 'bg-accent text-darker font-bold' : 'hover:bg-slate-800'}`}
              >
                اردو
              </Link>
            </div>

            {/* Auth & Cart */}
            <button className="hidden md:px-4 md:py-2 md:rounded-lg md:hover:bg-slate-800 md:transition md:inline">
              {t('signin')}
            </button>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-accent to-accent-2 text-darker font-bold hover:opacity-90 transition">
              {t('cart')} <span className="ml-2 bg-darker/50 px-2 py-1 rounded">3</span>
            </button>

            {/* Mobile Menu */}
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-800 bg-dark/80 backdrop-blur">
          <nav className="flex flex-col gap-4 px-4 py-4">
            <a href="#features" className="hover:text-accent transition">{t('features')}</a>
            <a href="#dashboards" className="hover:text-accent transition">{t('dashboards')}</a>
            <a href="#varieties" className="hover:text-accent transition">{t('varieties')}</a>
            <a href="#pricing" className="hover:text-accent transition">{t('pricing')}</a>
          </nav>
        </div>
      )}
    </header>
  );
}
