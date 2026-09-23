export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#12301E',
          900: '#0B2014',
          800: '#12301E',
          700: '#1A4128',
          600: '#235436',
        },
        botanical: {
          DEFAULT: '#2E7048',
          light: '#4A8C62',
        },
        olive: {
          DEFAULT: '#6E7A3C',
          light: '#8C9757',
        },
        sage: {
          DEFAULT: '#A9BFA5',
          100: '#E5EBE1',
          200: '#CBD8C5',
        },
        ivory: '#FBF8F1',
        offwhite: '#F4F1E9',
        mist: '#EDEFEA',
        beige: '#E6DDCB',
        sand: '#D6C7AA',
        earth: '#7A5A40',
        charcoal: '#1E211F',
        graphite: '#3B423E',
        warmgrey: '#86806F',
        gold: '#B08B3F',
        terracotta: '#BE6B4A',
        teal: '#2B6B70',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'sans-serif'],
      },
      letterSpacing: {
        overline: '0.16em',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
}
