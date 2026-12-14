/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './js/**/*.js'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        laravel: {
          DEFAULT: '#FF2D20',
          dark: '#E6291C',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            maxWidth: 'none',
            '--tw-prose-links': theme('colors.red.600'),
          },
        },
        invert: {
          css: {
            '--tw-prose-links': theme('colors.red.400'),
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
