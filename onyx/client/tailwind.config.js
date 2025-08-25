/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        onyx: {
          black: '#0a0a0a',
          white: '#ffffff',
        },
      },
    },
  },
  plugins: [],
}

