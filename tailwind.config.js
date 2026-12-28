/** Colours come from the salon's own photos (see README). */
export default {
  content: ['./src/**/*.mjs', './assets/js/*.js'],
  theme: { extend: {
    colors: {
      ink: '#1d0a15',     // text: near black, tinted with the magenta
      brand: '#660636',   // the magenta top behind the nails in img-050, the home photo
      action: '#ff8a1e',  // the orange of the nails in img-050. Book and Message only
      surface: '#ffffff', // the salon's white walls and nail bar
      soft: '#fbeeed',    // the pink nail bar chairs in img-041, lightened
    },
    fontFamily: { sans: ['Familjen Grotesk', 'Helvetica Neue', 'Arial', 'sans-serif'] },
    maxWidth: { site: '90rem' },
  } },
};
