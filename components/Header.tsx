'use client';

import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Menu, ShoppingCart, Globe, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLocale = () => {
    const newLocale = locale === 'en' ? 'ur' : 'en';
    const path = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(path);
  };

  const navLinks = [
    { href: '/products', label: 'header.shop' },
    { href: '/orchard', label: 'header.orchard' },
    { href: '/recipes', label: 'header.recipes' },
    { href: '/blog', label: 'header.blog' },
    { href: '/dashboard/admin', label: 'header.admin' },
    { href: '/about', label: 'header.about' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2 shrink-0">
            <span className="text-3xl">🥭</span>
            <div className="hidden sm:block">
              <div className="font-bold text-gray-900 text-lg">
                Multani Special
              </div>
              <div className="text-xs text-yellow-600 font-semibold">Mango</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={`/${locale}${link.href}`}
                className="text-gray-700 hover:text-yellow-600 font-medium transition"
              >
                {t(link.label)}
              </Link>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Search - Desktop */}
            <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2">
              <Search size={16} className="text-gray-600" />
              <input
                type="search"
                placeholder={t('header.search')}
                className="bg-transparent outline-none w-40 text-sm"
              />
            </div>

            {/* Language Toggle */}
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition"
              title={t('header.language')}
            >
              <Globe size={16} />
              <span className="text-sm font-medium hidden sm:inline">
                {locale === 'en' ? 'اردو' : 'EN'}
              </span>
            </button>

            {/* Cart */}
            <Link
              href={`/${locale}/cart`}
              className="flex items-center gap-2 px-3 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition"
            >
              <ShoppingCart size={18} />
              <span className="hidden sm:inline text-sm">{t('header.cart')}</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t border-gray-200 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={`/${locale}${link.href}`}
                className="text-gray-700 hover:text-yellow-600 font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t(link.label)}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
