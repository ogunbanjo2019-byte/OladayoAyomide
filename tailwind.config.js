/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF6',
        ink: '#152137',
        muted: '#646C76',
        coral: '#3159C9',
        line: '#DCDDD8',
        mist: '#EEF0EB',
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 18px 50px rgba(21, 33, 55, 0.08)',
      },
    },
  },
  plugins: [],
};
