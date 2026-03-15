/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Noto Serif"', 'Georgia', 'serif'],
      },
      colors: {
        accent: {
          DEFAULT: '#4A7C59',
          dark: '#3A6347',
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
