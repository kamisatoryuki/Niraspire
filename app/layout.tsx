import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Manrope } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const appUrl = process.env.APP_URL || 'https://niraspire.labs';

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: 'Niraspire Labs — Creative Technology Studio',
  description:
    'Jasa pembuatan website, katalog digital UMKM, aplikasi web, desain UI/UX, dan integrasi AI dari Niraspire Labs. Explore. Create. Aspire.',
  openGraph: {
    title: 'Niraspire Labs — Creative Technology Studio',
    description:
      'Solusi website, katalog digital UMKM, aplikasi web, UI/UX, dan integrasi AI yang jelas dan terjangkau.',
    type: 'website',
    locale: 'id_ID',
    alternateLocale: 'en_US',
    siteName: 'Niraspire Labs',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Niraspire Labs — Creative Technology Studio',
    description:
      'Solusi website, katalog digital UMKM, aplikasi web, UI/UX, dan integrasi AI untuk bisnis yang terus berkembang.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${manrope.variable}`}
    >
      <body suppressHydrationWarning className="antialiased bg-white text-[#53657D]">
        {children}
      </body>
    </html>
  );
}
