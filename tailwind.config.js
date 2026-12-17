/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cipera: { blue: '#1769e8', navy: '#0b1c3d', pale: '#edf5ff' }
      },
      boxShadow: {
        soft: '0 14px 40px rgba(27, 92, 180, .10)',
        card: '0 8px 24px rgba(27, 92, 180, .07)'
      }
    }
  },
  plugins: []
}