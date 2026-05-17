import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#171025',
        purpleBrand: '#6f2cff',
        purpleDeep: '#2a0d4e',
      },
      boxShadow: {
        glow: '0 30px 90px rgba(111, 44, 255, 0.22)',
      },
    },
  },
  plugins: [],
};

export default config;
