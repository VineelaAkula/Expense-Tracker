module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          400: '#6c63ff',
          500: '#5a4bff',
          600: '#4a36ff'
        }
      },
      boxShadow: {
        soft: '0 6px 20px rgba(15, 23, 42, 0.08)'
      }
    },
  },
  plugins: [],
}
