import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          light: '#e9d5ff',
          main: '#a855f7',
          dark: '#581c87',
          darker: '#3b0764',
        }
      },
      backgroundImage: {
        'gradient-purple': 'linear-gradient(135deg, #a855f7 0%, #581c87 50%, #1e1b4b 100%)',
      }
    }
  },
  darkMode: 'class',
} satisfies Config
