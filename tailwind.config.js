/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'tmnt-green': '#2D5016',
        'tmnt-dark-green': '#1a3010',
        'tmnt-orange': '#FF6B35',
        'tmnt-dark-orange': '#E55A2B',
        'tmnt-yellow': '#FFD23F',
        'tmnt-cream': '#FFF9F0',
        'tmnt-beige': '#F4E9DC',
      },
      fontFamily: {
        'display': ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
