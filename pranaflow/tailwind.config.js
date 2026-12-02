/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sand: '#F7F5F0',
        sandDark: '#EBE6DC',
        sage: '#3D5A45',
        sageDark: '#2A3F30',
        sageLight: '#E6EDE8',
        terracotta: '#C86D51',
        terracottaDark: '#B05A3F',
        charcoal: '#242926',
        muted: '#646E68',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Lora"', 'serif'],
      },
    },
  },
  plugins: [],
}