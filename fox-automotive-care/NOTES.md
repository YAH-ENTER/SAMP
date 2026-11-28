# Fox Automotive Care — build notes

Internal. Excluded from the published site by `_config.yml` (`**/NOTES.md`).

---

## What this is

A one-page site for Fox Automotive Care, a full-service automotive repair shop.
The brief:

- SaaS style, with a tech feel even though it is a mechanic.
- Brutalist about colour: stark, nothing fancy. Orange and white only, no red.
- An orange that matches the red in the logo for contrast, tone and lightness.
- Professional language rather than mechanic slang. Short, plain sentences for
  statements ("Leave us a review.").

```
fox-automotive-care/
  index.html              one page: hero + inspection panel, strip, services,
                          process, standards, booking, review, visit, footer
  css/site.css            everything
  js/site.js              shop details (one block), content arrays, hours and
                          open-now badge, booking form
  DESIGN-PHILOSOPHY.md    the SaaS references this draws on, with sources (not published)
  img/brand/fox-logo.svg  full logo, vector (used on the page)
  img/brand/fox-mark.svg  fox and swoosh only, vector, for the header and footer
  img/brand/fox-logo.png  original raster logo, kept for og:image only
  img/brand/favicon-*.png 32 / 180 / 512, from the mark on white
```

No build step. Fonts are Geist and Geist Mono from Google Fonts.

## The orange

The logo red measures as pure `#FE0000`: hue 0°, 100% saturation, 50%
lightness. The orange keeps the same saturation and lightness and moves the
hue to 20°, which gives **`#FF5500`**. Same weight and brightness as the red,
different colour.

The logo was recoloured pixel by pixel. Each pixel was treated as a mix of
white, black and red, and the red share was swapped for `#FF5500`, so the
anti-aliased edges stay clean. The white ground was turned into transparency.

Black is used for type, rules and the fox itself. It is the logo's own black,
not an added colour.

`#FF5500` on white is about 3:1 contrast. That is fine for fills and large
type but not for small text, so the orange never carries small text: buttons
are black text on orange.

## The vector logo

The owner's logo only existed as a 325px raster, which looked soft when
scaled. `fox-logo.svg` and `fox-mark.svg` were traced from it with potrace: the
black and orange layers were split by colour, upscaled 8x and traced
separately. The small "AUTOMOTIVE CARE" line was too small to trace cleanly, so
it was rebuilt as outlines from Poppins Regular, spaced to the original width.
If the owner has the original vector file, swap it in.

## Colour balance (second pass)

The owner asked for more orange and less black outlining. Structural rules are
now 1px light grey; orange carries the accents: 3px header and footer rules,
2px orange tops on each grid, orange buttons and outlines, orange icons, the
orange inspection header, an orange "at a glance" strip and an orange
"Not sure what it needs?" tile. The second half of the headline is orange
(large type, so 3:1 is acceptable). The hours list highlights today as a full
orange row with a white TODAY tag (real elements, not a pseudo-element).

## Before it goes live

Only the owner can supply these.

1. **Contact details and hours.** In, from the owner's Google listing: phone
   (571) 717-4117, email mfox@foxautomotivecare.com, 9102 Industry Dr Ste A,
   Manassas Park, VA 20111. Mon–Fri 10am–7pm, Sat 11am–5pm, Sun closed. The
   open-now badge and today marker use Eastern time, whatever the visitor's zone. They live in the
   `SHOP` block at the top of `js/site.js` and fill in everywhere from there.
   The Google Maps link the owner sent
   (`https://maps.app.goo.gl/LHeb7ea3HoqrNjSS8`) could not be read at build
   time, and no listing under this name turned up in search.
2. **Review link.** "Write a review" currently opens the Maps listing. Swap in
   the direct review link from the Google Business Profile ("Ask for reviews"),
   which opens the review box straight away. Same `SHOP` block.
3. **Claims to confirm.** The copy says the shop works on all makes and models
   (domestic, Asian, European), gives written estimates, gets approval before
   work, sends digital inspection reports by text and email, road-tests every
   repair, and uses parts that meet or exceed OE spec. Confirm each, or cut it.
   No certifications, years in business, ratings or testimonials were invented.
4. **Services list.** Ten services in `js/site.js`. Remove any the shop does
   not offer (tires and alignment is the likeliest to check).
5. **Form delivery.** The booking form validates, then builds a summary and
   asks the customer to call to confirm. It does not send anything. Point it at
   a Web3Forms or Formspree endpoint before launch.
6. **Domain.** Once there is one, remove the `noindex` line and uncomment the
   `canonical` and `og:url` tags in `<head>`.

## The inspection panel

The hero shows a sample digital inspection (2021 Toyota Highlander, 48,210
mi). It is labelled as a sample directly under the panel. Status chips are
Pass (outlined) and Monitor (orange). There is deliberately no Fail state,
since that would want red.

The orange scan line is the page's one animation. It is turned off under
`prefers-reduced-motion` and below 820px.

## Verified at build time

Zero console errors. Zero horizontal overflow at 390px, 900px and 1360px.
Services grid fills every row at 4, 3, 2 and 1 columns (ten services plus one
two-wide "Not sure what it needs?" tile).
