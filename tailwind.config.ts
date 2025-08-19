import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: { brand: '#111111', accent: '#FF4D4D' }
    }
  },
  plugins: []
} satisfies Config
