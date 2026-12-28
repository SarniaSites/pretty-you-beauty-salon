// Every price here was advertised by the salon between summer and December 2026 (see README). Edit here and every page follows.
// [name, price, time, a plain line about it]
export const PRICES = {
  nails: { title: 'Nails and pedicures', page: 'nails', rows: [
    ['Soft gel manicure', '£30', '', 'Colour that soaks off when you want a change.'],
    ['Hard gel manicure', '£35', '', 'A firmer gel over your own nails, filed to shape.'],
    ['Hard gel extensions', '£45', '', 'Extra length, built on and shaped.'],
    ['Deluxe pedicure', '£30', '', 'The longer one, for feet that need some work.'],
    ['Express pedicure', '£25', '', 'A quicker tidy up and colour.'] ] },
  massage: { title: 'Massage and body', page: 'massage-and-facials', rows: [
    ['Hot stone full body massage', '£45', '60 min', 'Warm, smooth stones worked over the whole body.'],
    ['Hot stone back, neck and shoulders', '£35', '', 'The same warm stones, kept to where most people hold their tension.'],
    ['Back, neck, shoulder and scalp massage', '£40', '', 'Swedish massage that finishes at the top of your head.'],
    ['Indian head massage', '£30', '30 min', 'Head, neck and shoulders. A good one for a lunch hour.'],
    ['Full body lymphatic drainage', '£50', '', 'Light, slow strokes along the body.'],
    ['Lymphatic drainage and madeirotherapy, 4 sessions', '£100', '30 to 40 min each', 'Four visits, using shaped wooden tools as well as hands.'] ] },
  facials: { title: 'Facials', page: 'massage-and-facials', rows: [
    ['Skin glow facial', '£35', '', 'A deep cleanse, then moisture. For skin that looks tired.'],
    ['Microdermabrasion facial', '£30', '', 'Gently buffs away the dry top layer.'],
    ['Vacuum suction facial', '£35', '', 'Light suction to clear blocked pores.'],
    ['Back, neck and shoulder massage with microdermabrasion', '£55', '90 min', 'An hour and a half, with the massage and the facial in one visit.'] ] },
  brows: { title: 'Brows and lashes', page: 'brows-and-waxing', rows: [
    ['Eyebrow wax and tint', '£20', '', 'Shaped, then tinted so they show.'],
    ['Lash lift', '£30', '', 'Your own lashes, curled up from the root.'],
    ['Lash lift with eyebrow wax and tint', '£40', '', 'Both in one visit.'],
    ['Brow lamination with henna', '£30', '', 'Hairs brushed up and set, then coloured with henna.'] ] },
  waxing: { title: 'Waxing and tan', page: 'brows-and-waxing', rows: [
    ['Full leg and bikini wax', '£40', '', 'Ankle to hip, plus bikini line.'],
    ['Full leg, bikini and underarm wax', '£50', '', 'The one to book the week before a holiday.'],
    ['Spray tan', '£20', '', 'Colour without the sun.'] ] },
};
export const PRICE_NOTE = 'These are prices from our recent monthly offers. Some were with selected technicians, so check today’s price when you message.';
