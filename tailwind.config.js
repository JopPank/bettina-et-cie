/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        cream:    '#F7F1E6',
        parch:    '#EFE6D3',
        ink:      '#3A2E28',
        wine:     '#6E1F2C',
        winedeep: '#54101B',
        gold:     '#B99550',
        goldlt:   '#D9C08C',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Jost', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
