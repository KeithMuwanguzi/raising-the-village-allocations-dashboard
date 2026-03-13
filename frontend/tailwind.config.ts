import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#fff5f0',
          100: '#ffe8db',
          200: '#ffc9ad',
          300: '#ffa07a',
          400: '#ff7043',
          500: '#e05428',
          600: '#c84820',
          700: '#a83b18',
          800: '#8a2f12',
          900: '#6b220c',
        },
      },
    },
  },
  plugins: [],
};

export default config;
