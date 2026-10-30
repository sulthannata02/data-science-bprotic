import type { Metadata, Viewport } from 'next';
import { Figtree, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { ProgressProvider } from '@/context/ProgressContext';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#02050c',
};

const figtree = Figtree({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BPROTIC - Portal Silabus & Materi Data Science & AI',
  description:
    'Kurikulum resmi BPROTIC 2026 untuk Data Science, Machine Learning, dan Artificial Intelligence. 3 Fase, 9 Pertemuan intensif dengan kode praktikum, kuis interaktif, dan studi kasus.',
  keywords: [
    'Data Science',
    'Machine Learning',
    'Artificial Intelligence',
    'BPROTIC',
    'Python',
    'NumPy',
    'Pandas',
    'Scikit-Learn',
    'Deep Learning',
    'Silabus Kursus',
  ],
  authors: [{ name: 'BPROTIC Learning Portal' }],
  openGraph: {
    title: 'BPROTIC - Portal Silabus Data Science & AI 2026',
    description:
      'Kuasai 3 Fase Data Science: Fondasi Data, Machine Learning prediktif, hingga implementasi Modern AI.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${figtree.variable} ${jetbrainsMono.variable}`} data-theme="dark">
      <head>
        <meta name="theme-color" content="#0a0f1d" />
      </head>
      <body>
        <ThemeProvider>
          <ProgressProvider>{children}</ProgressProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
