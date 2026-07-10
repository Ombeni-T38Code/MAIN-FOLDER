import type { Config } from 'tailwindcss';

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1A56DB', // Represents "Springs" / Water / Hope
          green: '#16A34A', // Represents Climate Resilience / Agriculture
          dark: '#1F2937',
        }
      }
    },
  },
  plugins: [],
} satisfies Config;