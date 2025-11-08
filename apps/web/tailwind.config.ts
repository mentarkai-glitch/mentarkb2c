import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b1020',
        surface: '#0f172a',
        accent: '#7c3aed',
      },
      fontFamily: {
        sans: [
          'var(--font-space-grotesk)',
          'var(--font-geist-sans)',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        glass: '0 24px 64px rgba(15, 23, 42, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;

