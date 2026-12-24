import type { Metadata } from 'next';
import localFont from 'next/font/local';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://control-center-seven-pi.vercel.app';

const outfit = localFont({
  src: '../../fonts/outfit-latin-var.woff2',
  variable: '--font-outfit',
  display: 'swap',
  weight: '100 900',
  style: 'normal',
  preload: true,
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
});

const instrumentSerif = localFont({
  src: [
    {
      path: '../../fonts/instrument-serif-italic-latin.woff2',
      weight: '400',
      style: 'italic',
    },
  ],
  variable: '--font-instrument-serif',
  display: 'swap',
  preload: true,
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'GrowthForge — Strategy, Design & Growth',
  description: 'GrowthForge helps ambitious teams sharpen their story, elevate their digital presence and make a more confident next move.',
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: 'GrowthForge — Strategy, Design & Growth',
    description: 'A strategy-led digital agency for ambitious teams.',
    type: 'website',
  },
};

export default function PreviewLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${outfit.variable} ${instrumentSerif.variable}`}>{children}</div>;
}
