// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          deep:    '#04070F',
          DEFAULT: '#060B18',
          mid:     '#0C1628',
          light:   '#132038',
          card:    '#172542',
          alt:     '#1C2D4F',
        },
        gold: {
          DEFAULT: '#FFD700',
          bright:  '#FFE566',
          mid:     '#E6C200',
          deep:    '#B8860B',
        },
        uae: {
          red:   '#E8334A',
          green: '#05D08A',
        },
      },
      fontFamily: {
        display: ['var(--font-bebas)', 'sans-serif'],
        ui:      ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
