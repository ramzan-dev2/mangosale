import type { Metadata } from 'next';
import { ReactNode } from 'react';
import './globals.css';

const locales = ['en', 'ur'];

export const metadata: Metadata = {
  title: 'From Orchard to Inbox - Premium Multani Mangoes',
  description: 'Direct from Multan orchards. Premium Multani mangoes delivered to your door with full traceability. Chaunsa, Anwar Ratol, Sindhri varieties.',
  keywords: 'Multani mangoes, Pakistani mangoes, pre-order mangoes, organic mangoes, Chaunsa, Anwar Ratol, Sindhri',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default function RootLayout({
  children,
  params: { locale },
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  return (
    <html lang={locale} dir={locale === 'ur' ? 'rtl' : 'ltr'}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-white text-gray-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
