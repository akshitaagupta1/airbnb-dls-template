module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'airbnb-red': '#FF5A5F',
        'airbnb-red-dark': '#E04848',
        'airbnb-gray': '#767676',
      },
      fontFamily: {
        sans: ['Circular', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        lg: '12px',
      },
    },
  },
  plugins: [],
};
