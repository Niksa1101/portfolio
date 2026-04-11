/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg:      '#090E1A',
        surface: '#0F1629',
        border:  '#1A2540',
        cyan:    '#00D4FF',
        'cyan-dim': '#00A8CC',
        muted:   '#4A5A7A',
        body:    '#B0BECF',
        white:   '#E8EFF7',
      },
      fontFamily: {
        display: ['Outfit', 'sans-serif'],
        mono:    ['"DM Mono"', 'monospace'],
        body:    ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
}


