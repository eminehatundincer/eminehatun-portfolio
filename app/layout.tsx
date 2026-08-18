import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';

// Load Inter font from Google Fonts dynamically
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Emine Hatun Dinçer | Kişisel Blog & Portfolyo',
    template: '%s | Emine Hatun Dinçer',
  },
  description: 'Bilgisayar mühendisliği öğrencisi olarak yazılım, yapay zekâ ve teknoloji alanlarında öğreniyor, geliştiriyor ve üretiyorum.',
  keywords: ['Emine Hatun Dinçer', 'Bilgisayar Mühendisliği', 'Yazılım Geliştirme', 'Yapay Zekâ', 'Makine Öğrenmesi', 'Optimizasyon', 'OpenCV', 'YOLO'],
  authors: [{ name: 'Emine Hatun Dinçer' }],
  creator: 'Emine Hatun Dinçer',
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://eminehatundincer.com',
    title: 'Emine Hatun Dinçer | Kişisel Blog & Portfolyo',
    description: 'Bilgisayar mühendisliği öğrencisi olarak yazılım, yapay zekâ ve teknoloji alanlarında öğreniyor, geliştiriyor ve üretiyorum.',
    siteName: 'Emine Hatun Dinçer',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Emine Hatun Dinçer | Kişisel Blog & Portfolyo',
    description: 'Bilgisayar mühendisliği öğrencisi olarak yazılım, yapay zekâ ve teknoloji alanlarında öğreniyor, geliştiriyor ve üretiyorum.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" suppressHydrationWarning className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300 font-sans antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="flex-grow flex flex-col">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
