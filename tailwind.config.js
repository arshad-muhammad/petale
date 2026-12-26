/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bloom: {
          yellow: '#FFE347',
          butter: '#FFEA61',
          gold: '#F5C800',
          ink: '#0E0E0E',
          charcoal: '#1A1A1A',
          muted: '#6B6B6B',
          line: '#E6E6E6',
          soft: '#FAFAFA',
          sky: '#93B9DA',
        },
      },
      fontFamily: {
        display: ['"Anton"', '"Barlow Condensed"', 'Impact', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
      },
      animation: {
        'marquee-slow': 'marquee 28s linear infinite',
        'marquee-slower': 'marquee 85s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
