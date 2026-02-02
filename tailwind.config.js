/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'inaas-blue': '#0D3A66',
        'inaas-orange': '#E5632A',
        'inaas-blue-light': '#154E8A',
        'inaas-green': '#2D5A27',
        'inaas-purple': '#4A1A5C',
        'inaas-teal': '#1A5C5A',
        'inaas-red': '#8B2635',
        'inaas-yellow': '#B8860B',
        'inaas-indigo': '#2E1065',
        'inaas-pink': '#7C2D5A',
        'inaas-green': '#2D5A27',
        'inaas-purple': '#4A1A5C',
        'inaas-teal': '#1A5C5A',
        'inaas-red': '#8B2635',
        'inaas-yellow': '#B8860B',
        'inaas-indigo': '#2E1065',
        'inaas-pink': '#7C2D5A',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'inaas': '28px',
        'inaas-lg': '32px',
      }
    },
  },
  plugins: [],
};