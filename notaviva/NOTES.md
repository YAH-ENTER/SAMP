# Notaviva Farm Brewery & Winery — concept build notes

Internal. Excluded from the published site by `_config.yml` (`**/NOTES.md`).

---

## What this is

A redesign of notaviva.com (currently Squarespace). The brief: read the whole
site, keep every word of the original copy, match the colours and type to the
building, make it picture-heavy with photos in the background, add a reviews
page, keep a call-to-action banner on screen at all times, and leave out the
2026 Euro Xmas Cruise.

```
notaviva/
  *.html          22 pages (21 from the live nav + reviews.html)
  css/site.css    design system + every component
  js/site.js      header, mobile nav, parallax, reveals, lightbox,
                  click-to-load YouTube, forms
  img/photos/     90 of the client's own photos, WebP at 2400w and 1000w (-sm)
  img/brand/      wordmark in white / Notaviva blue / dark (transparent PNG),
                  star favicon + apple-touch icon
```

Static HTML, no build step. Header, footer and CTA bar are written into every
page, same as the other samples. Fonts come from Google Fonts.

## Pages

| Live nav | Page here | Closing CTA band? |
|---|---|---|
| Home | `index.html` | yes |
| Visit › Welcome, FAQs, Groups, Contact, Menu | `welcome`, `faqs`, `groups`, `contact`, `menu` | Welcome, Groups, Menu yes. FAQs (info) no. Contact is the form. |
| Clubs › Loyalty Program | `loyalty-program` | no, it has its own sign-up buttons |
| Venue › Corporate, Private Parties, Rehearsal Dinners, Non-Profits, Weddings | `corporate`, `private-parties`, `rehearsal-dinners`, `non-profits`, `weddings` | yes, all five |
| Our Story › What Is Notaviva?, Memoir, Speaking, Videos | `what-is-notaviva`, `memoir`, `speaking`, `videos` | no, these are story/info pages |
| News & Events › Calendar, Bluegrass Jam, Newsletter, Songwriter Showcase | `calendar`, `bluegrass-jam`, `newsletter`, `songwriter-showcase` | Calendar, Bluegrass, Songwriter yes. Newsletter is the form. |
| (linked from Private Parties) | `pavilion-gallery` | yes |
| new | `reviews` | yes |

**Left out on purpose**

- *2026 Euro Xmas Cruise* (nav link to app.tern.travel): excluded as asked.
- Squarespace template leftovers still live on the old site: `/about`,
  `/services`, `/case-studies`, `/blog` and its six posts, `/reviews` (lorem
  ipsum "Jenna Simpson"), `/old-home`, `/shop-old-template/*`, `/layouts`,
  `/theme-guide-read-me`, `/squarespace-templates-explained`, `/portfolio-single`,
  `/timeline` (a copy of What Is Notaviva?). None of them are about Notaviva.
  Worth telling the owner, since Google can still index them.
- `/shop`: a 2025 Thanksgiving pouch bundle with November 2025 pickup hours.
  Out of date and not in the nav.
- `/nafdma-tour-june-2026` and `/lcfr47-banquet`: unlinked one-off pages
  for a June 2026 tour group and a fire-and-rescue banquet. Not public pages.

## Palette

The blue is scraped, not guessed. Squarespace stores it as
`--accent-hsl: 220.54, 50.68%, 28.63%` in the site stylesheet, which is
**#243C6E**. It is also the colour of the farmhouse siding, the memoir cover
and the songwriter-night flyers, so the brand and the building already agree.

| Token | Hex | Source |
|---|---|---|
| `--blue` | `#243C6E` | live site accent (scraped) |
| `--blue-deep` / `--blue-night` | `#1A2C52` / `#111A2C` | darker steps of the same hue, for header, footer, dark bands |
| `--blue-sky` | `#5690B7` | the siding in full sun (sampled from the star-wall photo), reserved |
| `--walnut` / `--umber` | `#22160E` / `#3A2416` | shadowed timber, the CTA bar and wood bands |
| `--cherry` | `#8D411A` | tasting-room floor (sampled) |
| `--oak` | `#B66521` | beams in shadow (sampled) |
| `--honey` | `#D39864` | beams in light (sampled), the button colour |
| `--cream` | `#F6F2EE` | live site `--lightAccent` (scraped) |
| `--ink` | `#2B2B2B` | live site `--darkAccent` (scraped) |

Wood bands use a faint repeating vertical grain; blue bands add horizontal
lines at clapboard spacing, a nod to the siding.

## Type

The live site uses Adobe Typekit's Adorn Condensed Sans for headings,
Montserrat for body and Roboto Slab / Oswald for labels. Adorn needs a Typekit
licence, so it was replaced. The logo is a distressed slab wordmark between
two stars, so the new type follows the logo and the timber frame:

- **Zilla Slab** (headings): a sturdy slab serif close to the logo's letters.
- **Oswald** (labels, nav, buttons): already on the live site; matches the
  logo's "FARM BREWERY & WINERY" line.
- **Lora** (body): a warm book serif, fitting a brand with a memoir.

The **star** from the logo and the farmhouse's star window is the one
ornament: on dividers, list bullets, the favicon and the CTA bar.

## Copy rules followed

Every heading, paragraph, FAQ, list and quote is verbatim from the live site,
including its spelling and capitalisation ("REdeem your points", "your in the
area", "voigner" in a Google review). New text is limited to button labels,
small section labels (e.g. "Indoor", "Book"), image alt text and the reviews
page framing.

Calls to action that repeated were consolidated:

- Bluegrass Jam had the same "Check our events calendar for upcoming jam
  dates !!!" link three times, plus "Check the calendar here". It is now one
  button in the closing band.
- Each venue page ended with an email link inside its "Book Your Event" /
  "Plan Your Event" / "Let's Talk" paragraph and then nothing else. The
  paragraph stays (with its link). The page's own "We know corporate / parties /
  dinners / WEDDINGS / giving back" block now closes the page with two buttons.
- The scattered "Contact us today" / "Contact us anytime" links that repeated
  the closing band's button were dropped where the band follows directly.
- The header has no CTA button; the fixed bar at the bottom carries
  Directions, Call and Book an Event on every page so it isn't duplicated.

## Reviews

- Six reviews are on the live home page already (J. MacNair, M. Hauser,
  J. Teeler, J. Wood, R. Murphy, Z. Roberts), all five stars. Used verbatim.
- Google Business Profile: **4.5 stars, 127 reviews** (checked 2026-11-28).
  Google only shows five reviews to logged-out visitors, and the same five
  whatever filter is chosen. The three 5-star ones (Bobbi H., Omer Z.,
  Allison F.) are used verbatim. Bobbi's ends at "We will stop in again"; the
  rest of that review explains the ornament trail and lists scores. Two 4-star
  reviews were left out (one mainly about the gravel road for motorcycles, one
  asking for more outdoor seating).
- Reviewer surnames are shortened to an initial, the way the live site does it.
- To add more: paste them into `reviews.html` using the same `<figure
  class="review">` block. Don't change the 4.5 / 127 figures unless they
  match the live profile.

## Things only the owner can answer

1. **Age policy conflicts on the live site.** The footer says "Notaviva is a
   21+ venue"; the Welcome page says "16+ venue"; the FAQ says "16 and over";
   the Google profile says "Ages 21+ only please". All are kept as written.
   They need to pick one.
2. **Town.** The site says Hillsboro, VA 20132; Google lists Purcellville,
   VA 20132. Kept as Hillsboro.
3. **Hours** are the current holiday hours from the live site (Black Friday
   week, jam dates through 12/18, closed 12/12–13). The home card includes
   11/6 and 11/20, as the live home page does; the footer has the shorter list
   the live footer has. Both need updating as the season changes.
4. **Forms.** Contact and newsletter open the visitor's mail app addressed to
   info@notavivavineyards.com. Put a Formspree / Web3Forms URL in
   `data-endpoint` on each `<form>` to deliver straight to an inbox. (The live
   Squarespace newsletter block isn't connected to storage either.)
5. **Private Parties email subject.** The live "Book Your Event" link used the
   subject "Rehearsal Dinner Inquiry" (a copy-paste slip). Changed to "Private
   Party Inquiry". The Corporate link still CCs stephen@meshomnimedia.com as
   on the live site; confirm that address is still wanted.
6. **Code of conduct PDF** still links to notaviva.com/s/codeofconduct.pdf.

## Embeds

- Menu: the live Pourwall tap list iframe (same settings as the live site).
- Calendar: the live Google Calendar embed, recoloured to the brand blue.
- Contact: Google Maps embed.
- Videos: the twelve YouTube videos from the live page, thumbnails only until
  clicked (youtube-nocookie).

These three external embeds are blocked by the build sandbox's network
policy, so they render blank in the screenshots taken here. They load normally
on a real connection.

## Verified at build time

- 22 pages, no missing local files or dead internal links; `#pavilion-floor-plans`
  anchor exists.
- No horizontal overflow at 390px or 1440px on any page.
- No console errors apart from the sandbox-blocked map embed.
- Mobile menu, desktop dropdowns, lightbox and FAQ accordion exercised in
  Chromium.
- All pages are `noindex` so the concept can't compete with notaviva.com.
