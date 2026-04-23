/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bone: '#F7F5EF',
        bonewarm: '#EFEBE1',
        ink: '#0A0A0A',
        jungle: '#1F3A2E',
        jungledeep: '#142B21',
        terracotta: '#C85A3D',
        terracotta2: '#A6442A',
        gold: '#B8955E',
        mist: '#8A8579',
        line: 'rgba(10,10,10,0.08)',
        linedark: 'rgba(247,245,239,0.10)',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'serif'],
        display: ['"Inter Display"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"Space Grotesk"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        caps: '0.12em',
        tight2: '-0.02em',
        tight3: '-0.03em',
        tight4: '-0.04em',
      },
      animation: {
        'marquee': 'marquee 40s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4,0,0.6,1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.7' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
    },
  },
  plugins: [],
}
