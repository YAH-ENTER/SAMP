# Marenco Cleaning Services LLC: build notes

Internal. Excluded from the published site by `_config.yml` (`**/NOTES.md`).

One-page service site for Marenco Cleaning Services LLC, a house cleaning
company at 3917 Elbert Ave, Suite 202, Alexandria, VA 22305. Owner and
founder: María Marenco. Phones: 571-327-9151 (María, primary) and
703-402-0560 (Helen). Email: marencocleaning@gmail.com. Domain on their card:
www.marencocleaning.com.

```
marenco-cleaning/
  index.html          the whole site, CSS and JS inline
  mark.svg            logo mark, traced from the business card (also the favicon)
  images/README.txt   photo file names the page looks for
```

## Brief

- Colors from the logo: navy #2E3192, orange #F15A29, lime #A6CE39, sky #CDEBF3.
- Use the slogan "More time for what matters." but not its handwritten font.
- Business name first, in its own space: the white band at the very top, with
  the four logo color squares top right as on the original logo.
- An awning banner with a CTA on screen at all times: "Book an appointment"
  plus a button with the primary number. It is the sticky navy bar with the
  scalloped edge. On phones it shrinks to "Book" + the number, and a floating
  Call / Book bar sits at the bottom of the screen as well.
- Top 5 things people look for in a house cleaner, as the mid-page feature
  (`#why`). Sources: Housecall Pro survey of 1,000+ U.S. homeowners; Merry
  Maids, Checkbook, Yelp and Angi hiring guides.
- Service page layout: service cards with what's included, a room-by-room
  checklist, how booking works, service area with map, FAQ.
- Second round: no italics anywhere, copy run through Humanizer, logo redrawn.

## Logo

The wordmark is built the way the real logo is: the house mark stands in for
the M, followed by ARENCO in Montserrat, with CLEANING SERVICES LLC in orange
underneath. `mark.svg` is a vector trace of the icon on María's business card
(one house shape cut by a white M, diamond in the roof, two orange sparkles).
If the owner has the original vector file, swap it in.

## Before launch: only the owner can answer

Every one of these is written on the page as a claim. Confirm or remove.

1. **Insured.** Trust bar says "Insured LLC" and the Top 5 says "We're an
   insured LLC."
2. **Vetting.** "María vets and trains every cleaner."
3. **Same team.** "Same team each visit" / "whenever we can manage it."
4. **Re-clean promise.** "Call us within 24 hours and we'll send someone back."
5. **Spanish.** "Hablamos español" and Helen's line marked "en español".
6. **No contracts** for recurring clients.
7. **Service area.** Alexandria, Del Ray, Old Town, Potomac Yard, Arlington,
   Fairfax, Springfield, Falls Church, Washington, DC.
8. **Services.** Apartments, condos and small offices are mentioned. The
   checklist and add-ons (fridge, oven, cabinets, windows, laundry, linens)
   are typical for the trade and need the owner's sign-off.

## Still open

- **Photos.** The brief asked for the photos on their Yelp page
  (yelp.to/H69c3Cllvq, Maria Marenco Cleaning). Yelp refused automated access,
  so none are in yet. See `images/README.txt`. Use the business's own uploads
  only; customer photos on Yelp belong to the customer.
- **Reviews.** None on the page and no star rating. Add real Google or Yelp
  reviews with the reviewer's first name only, and only real numbers.
- **Form.** Opens the visitor's email app addressed to marencocleaning@gmail.com.
  A Formspree or Web3Forms endpoint (or Jobber / Housecall Pro booking) would
  deliver requests straight to the inbox.
- **Domain.** Remove the `noindex` line and add a canonical tag when it moves
  to marencocleaning.com.
