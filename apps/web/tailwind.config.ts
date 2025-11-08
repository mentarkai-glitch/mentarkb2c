import type { Config } from 'tailwindcss';
import { colors as mentarkColors, fonts, shadows } from '@mentark/config';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/{ui,lib,hooks,config}/src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: mentarkColors.background,
        surface: mentarkColors.surface,
        'surface-soft': mentarkColors.surfaceSoft,
        foreground: mentarkColors.foreground,
        accent: mentarkColors.accent,
        'accent-alt': mentarkColors.accentAlt,
        sky: mentarkColors.sky,
      },
      fontFamily: {
        sans: fonts.sans,
      },
      boxShadow: {
        glass: shadows.glass,
      },
    },
  },
  plugins: [],
};

export default config;

