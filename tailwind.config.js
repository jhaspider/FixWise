/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0F1F',
          soft: '#121A33',
          line: '#2C3760',
          muted: '#4A5168',
          mist: '#AEB6CF',
        },
        cream: {
          DEFAULT: '#FFF6E5',
          warm: '#FFFDF8',
        },
        amber: {
          brand: '#FFB800',
          soft: '#FFD666',
          deep: '#8A5A00',
        },
        leaf: {
          DEFAULT: '#3DDC84',
          soft: '#DCFCE7',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        display: [
          '"Bricolage Grotesque"',
          '"Arial Black"',
          'ui-sans-serif',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px rgba(10, 15, 31, 0.04), 0 8px 24px -8px rgba(10, 15, 31, 0.08)',
        cta: '0 10px 30px -10px rgba(255, 184, 0, 0.6)',
        pop: '8px 8px 0 #0A0F1F',
        'pop-sm': '4px 4px 0 #0A0F1F',
        'pop-white': '4px 4px 0 #FFFFFF',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
