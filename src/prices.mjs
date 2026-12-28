// Every price here was advertised by the salon between summer and December 2026 (see README). Edit here and every page follows.
// [name, price, time, a plain line about it]
export const PRICES = {
  nails: { title: 'Nails and pedicures', page: 'nails', rows: [
    ['Soft gel manicure', '£30', '', 'Colour that soaks off.'],
    ['Hard gel manicure', '£35', '', 'A firmer gel over your own nails.'],
    ['Hard gel extensions', '£45', '', 'Extra length, shaped how you like.'],
    ['Deluxe pedicure', '£30', '', 'Soak, hard skin, cuticles and colour.'],
    ['Express pedicure', '£25', '', 'Tidy up and colour.'] ] },
  massage: { title: 'Massage and body', page: 'massage-and-facials', rows: [
    ['Hot stone full body massage', '£45', '60 min', 'Warm, smooth stones worked over the whole body.'],
    ['Hot stone back, neck and shoulders', '£35', '', 'The same warm stones, upper body only.'],
    ['Back, neck, shoulder and scalp massage', '£40', '', 'Swedish massage that finishes at the top of your head.'],
    ['Indian head massage', '£30', '30 min', 'Head, neck and shoulders.'],
    ['Full body lymphatic drainage', '£50', '', 'Light, slow strokes along the body.'],
    ['Lymphatic drainage and madeirotherapy, 4 sessions', '£100', '30 to 40 min each', 'Four visits, using shaped wooden tools as well as hands.'] ] },
  facials: { title: 'Facials', page: 'massage-and-facials', rows: [
    ['Skin glow facial', '£35', '', 'Deep cleanse, then moisture.'],
    ['Microdermabrasion facial', '£30', '', 'Gently buffs away the dry top layer.'],
    ['Vacuum suction facial', '£35', '', 'Light suction to clear blocked pores.'],
    ['Back, neck and shoulder massage with microdermabrasion', '£55', '90 min', 'Both in one visit.'] ] },
  brows: { title: 'Brows and lashes', page: 'brows-and-waxing', rows: [
    ['Eyebrow wax and tint', '£20', '', 'Shaped, then tinted.'],
    ['Lash lift', '£30', '', 'Your own lashes, curled up from the root.'],
    ['Lash lift with eyebrow wax and tint', '£40', '', 'Both in one visit.'],
    ['Brow lamination with henna', '£30', '', 'Hairs brushed up and set, then coloured with henna.'] ] },
  waxing: { title: 'Waxing and tan', page: 'brows-and-waxing', rows: [
    ['Full leg and bikini wax', '£40', '', ''],
    ['Full leg, bikini and underarm wax', '£50', '', 'The full set before a holiday.'],
    ['Spray tan', '£20', '', ''] ] },
};
export const PRICE_NOTE = 'Prices are from our 2026 offers. We’ll confirm today’s price when you book.';
