import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://control-center-seven-pi.vercel.app';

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
  return children;
}
