import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(255, 122, 24, 0.22), 0 0 70px rgba(129, 71, 255, 0.18)',
      },
      backgroundImage: {
        'aurora-gradient':
          'radial-gradient(circle at 20% 20%, rgba(255,122,24,0.18), transparent 24%), radial-gradient(circle at 80% 15%, rgba(139,92,246,0.2), transparent 22%), radial-gradient(circle at 60% 80%, rgba(34,211,238,0.14), transparent 24%), linear-gradient(135deg, rgba(0,0,0,0.96), rgba(8,10,20,0.94))',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(0, -14px, 0) scale(1.04)' },
        },
        drift: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(18px, -12px, 0)' },
          '100%': { transform: 'translate3d(0, 0, 0)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.48' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        floatSlow: 'floatSlow 8s ease-in-out infinite',
        drift: 'drift 13s ease-in-out infinite',
        shimmer: 'shimmer 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;