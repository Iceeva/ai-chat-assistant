/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // ChatGPT-inspired palette
        'gpt-dark': '#0d0d0d',
        'gpt-sidebar': '#171717',
        'gpt-main': '#212121',
        'gpt-input': '#2f2f2f',
        'gpt-hover': '#2b2b2b',
        'gpt-border': '#3b3b3b',
        'gpt-text': '#ececec',
        'gpt-text-secondary': '#b4b4b4',
        'gpt-green': '#10a37f',
        'gpt-green-hover': '#1a7f64',
        'gpt-user-bg': '#2b2b2b',
        'gpt-assistant-bg': 'transparent',
        // Light mode
        'gpt-light': '#ffffff',
        'gpt-light-sidebar': '#f9f9f9',
        'gpt-light-hover': '#ececec',
        'gpt-light-border': '#e5e5e5',
        'gpt-light-input': '#f4f4f4',
      },
      fontFamily: {
        sans: [
          'Söhne', 'ui-sans-serif', 'system-ui', '-apple-system',
          'Segoe UI', 'Roboto', 'Ubuntu', 'Cantarell', 'Noto Sans',
          'sans-serif', 'Helvetica Neue', 'Arial',
        ],
        mono: ['Söhne Mono', 'Monaco', 'Andale Mono', 'Ubuntu Mono', 'monospace'],
      },
      fontSize: {
        'chat': ['1rem', '1.75rem'],
      },
      maxWidth: {
        'chat': '48rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-up': 'slideUp 0.2s ease-out',
        'pulse-dot': 'pulseDot 1.4s ease-in-out infinite',
        'bounce-dot': 'bounceDot 1.4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseDot: {
          '0%, 80%, 100%': { transform: 'scale(0)', opacity: '0.5' },
          '40%': { transform: 'scale(1)', opacity: '1' },
        },
        bounceDot: {
          '0%, 80%, 100%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};
