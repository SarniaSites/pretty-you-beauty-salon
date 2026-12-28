# Pretty You Beauty Salon

First-draft website for Ana's nail and beauty salon at 10 David Place, St Helier, Jersey.

**Pages:** Home, Nails, Massage and facials, Brows and waxing, Prices, Gallery, Contact (plus thanks and 404).

## Brand

| Name | Hex | Sampled from | Used for |
|---|---|---|---|
| brand | `#660636` | the magenta top behind the nails in img-050, the home photo | hero, footer, phone menu |
| action | `#ff8a1e` | the orange nails in the same photo | Book, Message and Send only |
| ink | `#1d0a15` | near black, tinted with the magenta | text |
| soft | `#fbeeed` | the pink nail bar chairs in img-041, lightened | one band on Home, the form, photo placeholders |
| white | `#ffffff` | the salon's walls and nail bar | everything else |

**Font:** Familjen Grotesk throughout, self-hosted, open licence, in `assets/fonts/`.

**Look:** big, sharp photos of their own nails, one typeface, white space. No drawn decoration or gadgets.

**Logo:** PRETTY YOU redrawn as a vector from the salon's posters (img-049). Same letters and spacing. The second line is set in the site font. Ask Ana for the original file. The favicon is the P from the logo.

## Editing

- Words: `src/pages.mjs`
- Prices: `src/prices.mjs` (every page that shows a price follows)
- Gallery photos: `images/gallery/`, descriptions in `ALTS` at the top of `src/pages.mjs`
- Phone, address, email, web address: top of `src/site.mjs`
- Colours: `tailwind.config.js` and the `:root` line in `src/input.css`
- Then run `npm install` once and `npm run build`

## Stock photos to swap

Everything else is the salon's own. These four are free Unsplash photos (sources in `images/stock/credits.json`):

| File | Where |
|---|---|
| `images/stock/oil-hands` | Massage and facials, beside lymphatic drainage |
| `images/stock/lashes-close` | Home (brows card), top of Brows and waxing |
| `images/stock/facial-mask` | Home (massage card), top of Massage and facials |
| `images/stock/feet-soaking` | Nails, pedicure section |

## Check with Ana

- **Prices.** The pack has no full price list. Every price comes from the summer, September, October, November and Christmas 2026 offer posters, with the latest used where they differ. The site says so. Swap in the real list.
- **Opening hours** were not in the pack, so the site says to message for them.
- **The photo of the woman at the nail bar** is taken to be Ana, as it is the page's profile picture and sits with her own posts. The layout treats her as Ana, though no caption or alt text names her.
- **Client messages** came with no names. Ask for a first name and initial for each. The three quotes are trimmed but not reworded.
- **Descriptions of what a treatment involves** (soaking off gel, how a pedicure goes, patch tests, asking about pregnancy or surgery, how a laser consultation goes, wooden tools in madeirotherapy) are normal practice for the trade, not from the pack. Get Ana to sign these off.
- The team is described as nail technicians and therapists who can be asked for by name. Their posts mention booking a preferred technician.
- WhatsApp is described as the quickest way to book. Their page leads with it.
- Gift vouchers lasting six months comes from their posts about offers.
- The two people in the Halloween photo should be happy to be on the website.

**Left out of the pack:** the Christmas team photo (they say AI was used to add two people), the festive and monthly offer posters, the Jersey Rewards deals, Christmas offers ending 31 December, joke posts, the personal part of Ana's mental health post, and all follower numbers.

## Going live: checklist

- [ ] Add names to the three client messages, or swap them for reviews with names
- [ ] Swap the stock photos for the salon's own, ideally a facial, a lash lift and a pedicure
- [ ] Replace the offer prices with the salon's full price list, and add opening hours
- [ ] Client buys their domain in their own name (roughly £10 a year for .com)
- [ ] Help them create a free Cloudflare account in their name, connect this repo to Cloudflare Pages (branch `main`, no build command, output = repo root) and add the domain
- [ ] Change `url` in `src/site.mjs` to the real domain and run `npm run build` (updates canonical, share tags, JSON-LD, sitemap and the form's return address)
- [ ] Switch the form on. No address is stored in this repo. Run `FORM_EMAIL=<address> npm run build`, push, send one test message and confirm it with FormSubmit. Use the team's address for the draft and the client's once they go ahead. Until then the form checks what's typed, says it isn't switched on and points to WhatsApp
- [ ] Confirm the phone number and email, and get Ana to sign off the wording of the treatments
- [ ] Go through "Check with Ana" above
- [ ] Optional: transfer this repo to the client's own GitHub

Source: built from the Facebook pack in `_fb-pack/`, which is not published on the live site.
