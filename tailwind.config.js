/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: {
          50: '#fdf8f3',
          100: '#f5e9d8',
          200: '#e8ceae',
          300: '#d9ad7e',
          400: '#c98b52',
          500: '#b8722e',
          600: '#9a5a22',
          700: '#7c451b',
          800: '#5e3316',
          900: '#3d2010',
          950: '#1e0e06',
        },
        caramel: {
          50: '#fff9f0',
          100: '#feefd6',
          200: '#fcd9a0',
          300: '#f9be60',
          400: '#f5a020',
          500: '#e08510',
          600: '#b8670c',
          700: '#8f4e0a',
          800: '#6b3908',
          900: '#472506',
        },
        cream: {
          50: '#fffdf7',
          100: '#fef9ec',
          200: '#fdf0cc',
          300: '#fae3a0',
          400: '#f5cf6a',
          500: '#edb830',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
