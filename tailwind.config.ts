import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
    './formkit.theme.ts'
  ],
  theme: {
    extend: {},
  },
  darkMode: 'class',
} satisfies Config
