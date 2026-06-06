import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      colors: {
        japanese: { DEFAULT: '#1e1b4b', accent: '#fb7185', light: '#f8f5ff', text: '#1e1b4b' },
        italian: { DEFAULT: '#7c2d12', accent: '#16a34a', light: '#fffbf5', text: '#7c2d12' },
        ethiopian: { DEFAULT: '#78350f', accent: '#d97706', light: '#fffbeb', text: '#78350f' },
        mexican: { DEFAULT: '#991b1b', accent: '#0f766e', light: '#fff7ed', text: '#991b1b' },
        indian: { DEFAULT: '#c2410c', accent: '#15803d', light: '#fef9f0', text: '#c2410c' },
        peruvian: { DEFAULT: '#92400e', accent: '#065f46', light: '#fffbeb', text: '#92400e' },
        moroccan: { DEFAULT: '#134e4a', accent: '#92400e', light: '#f0fdfa', text: '#134e4a' },
        georgian: { DEFAULT: '#7f1d1d', accent: '#78350f', light: '#fff1f2', text: '#7f1d1d' },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
      },
    },
  },
  plugins: [],
}

export default config
