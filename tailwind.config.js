/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220, 25%, 95%)',
        'accent': 'hsl(170, 70%, 45%)',
        'primary': 'hsl(210, 80%, 50%)',
        'surface': 'hsl(0, 0%, 100%)',
        'textPrimary': 'hsl(210, 25%, 15%)',
        'textSecondary': 'hsl(210, 20%, 40%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(210, 25%, 10%, 0.12)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.22,1,0.36,1) infinite',
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}