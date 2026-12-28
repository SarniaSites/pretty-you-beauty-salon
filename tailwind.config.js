/** Colours sampled from the salon's own photos and posters (see README). */
export default {
  content: ['./src/**/*.mjs', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        ink: '#2b0d17',      // text and dark grounds: the burgundy nails in img-015 (#4c1825), taken darker
        action: '#a01750',   // Book, Message, links: the berry leopard nails in img-031 and img-032 (#9a0f45 to #9d214d)
        brand: '#f7e6e0',    // blush ground: the pink chairs in img-041, lightened
        chair: '#e9c5b9',    // deeper blush for one band: the pink chairs in img-041
        shelf: '#c99a5a',    // gold, lines only: the triangle shelves in img-041
        surface: '#ffffff',  // page ground: the salon's white walls and nail bar
      },
      fontFamily: { display: ['Belleza', 'Optima', 'Candara', 'sans-serif'], sans: ['Jost', 'Century Gothic', 'Futura', 'sans-serif'] },
      maxWidth: { site: '80rem' },
    },
  },
};
