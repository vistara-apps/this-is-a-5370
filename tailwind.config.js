/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220, 20%, 98%)',
        text: 'hsl(220, 15%, 25%)',
        muted: 'hsl(220, 15%, 60%)',
        accent: 'hsl(170, 70%, 50%)',
        border: 'hsl(220, 15%, 90%)',
        primary: 'hsl(240, 70%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 20px hsla(220, 15%, 25%, 0.1)',
        'dialog': '0 12px 40px hsla(220, 15%, 25%, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.2, 0, 0.2, 1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.2, 0, 0.2, 1)',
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