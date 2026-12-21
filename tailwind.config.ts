import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#2f6fed', soft: '#eaf1ff', dark: '#1a4fb8' },
        ink: '#101828',
        muted: '#667085',
        panel: '#ffffff',
        bg: '#f6f8fb',
        side: '#0f172a'
      },
      boxShadow: { card: '0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.1)' }
    }
  },
  plugins: []
};
export default config;
