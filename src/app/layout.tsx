import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Control Center — RC Rush Pakistan',
  description: 'Team workspace, storefront management and control dashboard.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
