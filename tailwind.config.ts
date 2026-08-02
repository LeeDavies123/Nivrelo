import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'space-black':  '#0A0F1E',
        'space-deep':   '#0D1428',
        'cyan':         '#00D4FF',
        'purple':       '#7C3AED',
        'purple-mid':   '#9F67FF',
        'emerald-nq':   '#10B981',
        'slate-nq': {
          100: '#F4F6FB',
          300: '#CBD5E1',
          600: '#475569',
          800: '#1E293B',
        },
      },
      fontFamily: {
        syne:    ['var(--font-syne)', 'sans-serif'],
        inter:   ['var(--font-inter)', 'sans-serif'],
        space:   ['var(--font-space-grotesk)', 'sans-serif'],
        mono:    ['var(--font-mono)', 'monospace'],
        manrope: ['var(--font-manrope)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-cyan-purple': 'linear-gradient(135deg, #00D4FF 0%, #9F67FF 100%)',
        'gradient-purple-cyan': 'linear-gradient(135deg, #7C3AED 0%, #00D4FF 100%)',
      },
      animation: {
        'shimmer':    'shimmer 4s linear infinite',
        'fade-up':    'fadeUp 0.6s ease forwards',
        'spin-slow':  'spin 3s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      maxWidth: {
        content: '1200px',
      },
      borderRadius: {
        card: '12px',
      },
    },
  },
  plugins: [],
}

export default config
