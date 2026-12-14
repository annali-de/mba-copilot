import type { Config } from 'tailwindcss';

// Dark red theme. The components keep their original class names (slate, columbia,
// white), and the colours behind those names are changed here.
const rose = '#e8808f';
const blush = '#f2c9cf';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Low numbers are dark backgrounds and lines, high numbers are light text.
        slate: {
          50: '#140509',
          100: '#310c14',
          200: '#4a1520',
          300: '#6e2632',
          400: '#a88a8d',
          500: '#b89c9e',
          600: '#c3a7a8',
          700: '#ead9d7',
          800: '#f4e9e7',
          900: '#fbf4f3',
        },
        columbia: {
          50: '#3d0f19',
          100: '#4a1520',
          200: '#5c0f1c',
          300: '#8f1a2c',
          400: '#c42b42',
          500: '#c42b42',
          600: '#a8223a',
          700: '#8f1a2c',
          800: '#5c0f1c',
          900: '#3d0f19',
        },
      },
      // "bg-white" means a raised panel; "text-white" stays white.
      backgroundColor: {
        white: '#26090f',
        blue: { 50: '#3d0f19' },
        red: { 50: '#3b120f', 100: '#4d1813' },
        amber: { 50: '#2e1f08' },
      },
      // Coloured text is lightened so it can be read on the dark background.
      textColor: {
        columbia: { 500: rose, 600: rose, 700: blush, 800: blush },
        red: { 500: '#ff9b90', 600: '#ff9b90', 700: '#ffb4ab' },
        amber: { 500: '#fbbf24', 600: '#fbbf24', 700: '#fcd34d', 800: '#fde68a', 900: '#fef3c7' },
        green: { 600: '#81c995' },
        yellow: { 600: '#fcd34d' },
      },
      borderColor: {
        red: { 200: '#8a3a30' },
        amber: { 200: '#6b4a14', 300: '#8a6116' },
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'system-ui', '-apple-system', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        serif: ['Georgia', '"Times New Roman"', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
