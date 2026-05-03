/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        panel: '#f8fafc',
        accent: '#2563eb',
        mint: '#0f766e',
        border: '#dbe4f0'
      },
      boxShadow: {
        card: '0 12px 30px rgba(15, 23, 42, 0.08)'
      }
    }
  },
  plugins: []
};
