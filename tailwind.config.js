/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        salon: {
          ink: '#0F172A',
          accent: '#F43F5E',
          paper: '#F8FAFC',
          gold: '#F8D49D',
          mist: '#CBD5E1',
          rose: '#FFE4E6',
          slate: '#1E293B',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at top, rgba(244,63,94,0.22), transparent 35%), linear-gradient(135deg, rgba(15,23,42,0.98), rgba(30,41,59,0.92))',
        'card-sheen':
          'linear-gradient(135deg, rgba(248,212,157,0.18), rgba(255,255,255,0.04))',
      },
      boxShadow: {
        luxe: '0 24px 80px rgba(15, 23, 42, 0.35)',
        soft: '0 20px 60px rgba(15, 23, 42, 0.16)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
