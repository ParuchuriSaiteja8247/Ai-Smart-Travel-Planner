/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Signature palette — deep transit-map navy + a warm route-line amber accent.
        // Chosen to feel like a map/transit product, not a generic SaaS blue.
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#b3ccff',
          300: '#80a8ff',
          400: '#4d7fff',
          500: '#2557f2', // primary
          600: '#1a41c4',
          700: '#152f94',
          800: '#0f2168',
          900: '#0a1747', // deep navy (used for dark surfaces / nav)
        },
        route: {
          amber: '#f2a52c', // route-line / CTA accent
          teal: '#1fb6a6', // secondary accent (transit / eco)
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
