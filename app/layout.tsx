import type { Metadata } from 'next';
import { Noto_Serif_JP, Inter } from 'next/font/google';
import './globals.css';

const serif = Noto_Serif_JP({ variable: '--font-serif', subsets: ['latin'], weight: ['400', '600', '700'] });
const sans = Inter({ variable: '--font-sans', subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://kokoro-japanese-study.oberkin33.chatgpt.site'),
  title: 'Kokoro — Personal Japanese Study',
  description: 'A calm, guided space for building practical Japanese one lesson at a time.',
  openGraph: {
    title: 'Kokoro — Personal Japanese Study',
    description: 'Small steps. Real Japanese. A calm, guided space for practical study.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Kokoro — Small steps. Real Japanese.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kokoro — Personal Japanese Study',
    description: 'Small steps. Real Japanese. A calm, guided space for practical study.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable}`}>{children}</body>
    </html>
  );
}
