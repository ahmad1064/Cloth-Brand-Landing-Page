export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          black: '#000000',
          white: '#ffffff',
          red: '#FF0000',
          gray: '#F5F5F5',
          dark: '#111111',
          muted: '#8A8A8A'
        }
      },
      boxShadow: {
        glow: '0 30px 80px rgba(255,0,0,0.14)',
      }
    }
  },
  plugins: []
};
