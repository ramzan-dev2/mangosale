import type { Metadata } from 'next';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Mango Store - Premium E-Commerce Platform',
  description: 'Professional mango e-commerce platform with multi-tier system',
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html>
      <body className="bg-darker text-slate-100">
        {children}
      </body>
    </html>
  );
}
