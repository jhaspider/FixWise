/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0F172A',
          soft: '#1E293B',
          muted: '#475569',
        },
        cream: {
          DEFAULT: '#FAF7F2',
          warm: '#F5EFE6',
        },
        amber: {
          brand: '#F59E0B',
          soft: '#FDE68A',
        },
        leaf: {
          DEFAULT: '#16A34A',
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
          '"Fraunces"',
          '"Playfair Display"',
          'Georgia',
          'serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -8px rgba(15, 23, 42, 0.08)',
        cta: '0 10px 30px -10px rgba(245, 158, 11, 0.6)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
