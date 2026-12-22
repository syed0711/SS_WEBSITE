/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#12361f',
        leaf: { DEFAULT: '#2e7d32', dark: '#1f5c26', pale: '#eaf3e2', mid: '#cfe3c0' },
        sun: { DEFAULT: '#ff9500', light: '#ffb347' },
        ink: '#1b2a20',
        muted: '#52635a',
        line: '#d8e2d2',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
