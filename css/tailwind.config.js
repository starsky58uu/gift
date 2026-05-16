/* Tailwind theme extension — gothic / phantom palette + typefaces */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08070a',
          900: '#0c0a0e',
          800: '#141117',
          700: '#1c181f',
        },
        gold: {
          DEFAULT: '#c9a961',
          light: '#e6cb86',
          dark: '#8a7038',
          deep: '#6b5526',
        },
        crimson: {
          DEFAULT: '#7a0f1a',
          light: '#a4202d',
          dark: '#4a0810',
        },
        parchment: '#e8dcc0',
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        serif: ['Cormorant Garamond', 'serif'],
        script: ['Italianno', 'cursive'],
      },
    },
  },
};
