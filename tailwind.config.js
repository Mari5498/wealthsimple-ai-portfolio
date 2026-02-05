/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ws: {
          // Backgrounds - WealthSimple uses dark charcoal, not pure black
          bg: '#0A0A0A',
          bgLight: '#121212',
          card: '#1C1C1E',
          cardLight: '#2C2C2E',
          cardLighter: '#3A3A3C',

          // Accent colors - WealthSimple's lime green
          green: '#57C84D',
          greenMuted: '#4AB844',
          red: '#FF3B30',

          // Text colors
          textPrimary: '#FFFFFF',
          textSecondary: '#98989F',
          textTertiary: '#636366',

          // Borders
          border: '#2C2C2E',
          borderLight: '#3A3A3C',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'SF Pro Text', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'ws-xl': ['32px', { lineHeight: '1.2', fontWeight: '600' }],
        'ws-lg': ['24px', { lineHeight: '1.3', fontWeight: '600' }],
        'ws-md': ['17px', { lineHeight: '1.4', fontWeight: '400' }],
        'ws-sm': ['15px', { lineHeight: '1.4', fontWeight: '400' }],
        'ws-xs': ['13px', { lineHeight: '1.4', fontWeight: '400' }],
      },
      borderRadius: {
        'ws': '16px',
        'ws-lg': '20px',
        'ws-sm': '12px',
        'ws-xs': '8px',
      },
    },
  },
  plugins: [],
}
