/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F8F4EF',
        beige: '#E8DDD0',
        'deep-brown': '#3D2B1F',
        'muted-gold': '#B8A07A',
        'warm-black': '#1A1614',
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      letterSpacing: {
        'ultra': '0.3em',
        'widest': '0.25em',
      },
    },
  },
  plugins: [],
}
