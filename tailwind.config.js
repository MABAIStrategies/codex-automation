/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#F6E7C1',
        ink: '#2B1B0E',
        gold: '#D4AF37',
      },
      fontFamily: {
        display: ['"IM Fell English"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        parchment: "url('https://images.unsplash.com/photo-1523419400524-1f785ab2ca4c?auto=format&fit=crop&w=1200&q=60')",
      },
    },
  },
  plugins: [],
};
