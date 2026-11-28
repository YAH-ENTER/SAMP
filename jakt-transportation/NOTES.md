# JAKT Professional Transportation Services — build notes

Internal. Excluded from the published site by `_config.yml` (`**/NOTES.md`).

---

## What this is

A rebuild of <https://jakttransportation.weebly.com> for JAKT Professional
Transportation Services, a non-emergency transport company in Fredericksburg,
VA. The brief, from the owner of this repo:

- Government-style colour scheme. Should look like a major organization with
  government ties.
- The company works under government contracts and with insurance companies.
- Transports veterans, but the site must **not** be about veterans.
- Facts only, no sales language.
- Best available photos only; nothing that looks cheap.
- Research leading government-affiliated and transportation / medical
  transportation sites; try navy, army green and other schemes.

The research and the colour decision are in `DESIGN-PHILOSOPHY.md`.

```
jakt-transportation/
  index.html            hero, fact band, who we serve (3 audiences), services,
                        standards, how a trip works, company data panel
  services.html         full service list in four groups
  agencies.html         government / insurance / facilities, setting up service,
                        company data panel (#company)
  about.html            company, principles, contacts, company data panel
  contact.html          request form + contact card + map
  css/site.css          everything
  js/site.js            mobile menu, footer year, request form
  img/mark.svg          logo emblem (also the favicon)
  img/*.jpg             photos, see "Photos" below
  DESIGN-PHILOSOPHY.md  research, colour study, sources (not published)
```

No build step. Fonts: Public Sans and Source Serif 4 from Google Fonts. The five
pages share an identical header and footer. Edit all five when either changes.

## Where the content came from

Everything factual comes from the old Weebly site (Home, Services, About,
Contact), reworded into plain statements:

- Services: the ten-item list on the old Services page, grouped into medical,
  mobility, coordination and general transportation.
- "Trained, vetted drivers", "modern, well-maintained fleet", "routine care
  and urgent appointments", "door-to-door", "general public": old Home page.
- Founded 2024, Virginia LLC: old About page.
- Phones, names, mailing address: old Contact page. The email is the address
  behind the old site's Cloudflare-protected mailto link.
- "Government contracts and insurance companies": from the brief. **No
  agency, broker or insurer is named anywhere**, because none was confirmed.

## BEFORE LAUNCH — owner questions

1. **Virginia SCC status.** The old About page states that the LLC "is
   currently listed as Pendinact with the Virginia State Corporation
   Commission" (file no. 11691877). "Pending inactive" usually means an annual
   report or registration fee is overdue. Agencies and payers check this, so it
   should be resolved before the site goes to any of them. The SCC file number
   and status are deliberately **left off** the new site.
2. **Legal name.** The SCC record quoted on the old site reads "Jakt
   Professional *Transport* Services LLC". The site and van read
   "Professional *Transportation* Services". The site uses the
   Transportation form. Confirm which is the legal name, and whether the other
   is a registered trade name (DBA).
3. **Contracting identifiers.** The company-data table has commented-out rows
   for UEI/CAGE (SAM.gov), NPI, Virginia Medicaid provider number and NAICS.
   Fill in only what the company actually holds. The agencies page says
   "Registration and credentialing information is available on request". If
   none exists yet, change that line.
4. **Named contracts.** If the owners want specific agencies, brokers (e.g. a
   Medicaid NEMT broker) or insurers listed, they must confirm each one in
   writing. Do not add logos without permission.
5. **Titles.** Joey Wallace and Rooma Wallace appear as "Scheduling and
   inquiries" contacts. Add their titles (owner, operations manager, etc.) if
   wanted.
6. **Home address.** 9401 Braken Ct appears to be residential. It was public
   on the old site and is shown as a *mailing* address. The map shows
   Fredericksburg, not the street. Ask whether to keep it.
7. **Email.** A personal Yahoo address undercuts the "major organization"
   look more than anything else on the site. A domain email
   (`scheduling@<domain>`) is strongly recommended once the domain exists.
8. **Hours and service area.** Neither was on the old site, so both are left
   out. If they have defined counties (Stafford, Spotsylvania, King George,
   Caroline...), list them on Contact and in the company table.
9. **Form delivery.** The form opens the visitor's mail app. Paste a Web3Forms
   or Formspree endpoint into `data-endpoint` on `#requestForm` in
   `contact.html` to receive requests directly. The form tells people not to
   send medical records or member numbers. Keep that line, because a plain
   email form is not a HIPAA-compliant channel.
10. **Photos of their own fleet.** See below.
11. **Domain.** Remove `<meta name="robots" content="noindex, nofollow">` from
    all five pages at launch. Add canonical / og tags then.

## Photos

| File | Source | Licence |
|---|---|---|
| hero-highway.jpg | Unsplash photo-1473042904451 (city highway at dusk) | Unsplash licence |
| rider-clinician.jpg | Unsplash photo-1576765608535 | Unsplash licence |
| hospital-exterior.jpg | Unsplash photo-1586773860418 | Unsplash licence |
| case-manager.jpg | Unsplash photo-1576091160550 | Unsplash licence |
| driver.jpg | Unsplash photo-1449965408869 | Unsplash licence |
| hospital-entrance.jpg | Unsplash photo-1587351021759 | Unsplash licence |
| hospital-corridor.jpg | Unsplash photo-1516841273335 | Unsplash licence |
| care-hands.jpg | Unsplash photo-1584515933487 | Unsplash licence |
| fredericksburg.jpg | Wikimedia Commons, "View of Fredericksburg across Rappahannock from Chatham grounds at sunset", Mary O'Neill | Public domain (credited on About anyway) |

Note: the hero skyline is Atlanta, not Fredericksburg. It works as a generic
"transportation at scale" image and nothing on the page claims a location for
it. Swap it if the owners object.

**Not used:** the old site's only photo, a 206×206 phone shot of the maroon
JAKT van. A professional shoot of their own wheelchair-accessible vehicle
(ramp deployed, clean background, driver in uniform) would be the best
possible hero or "Standards" image. It would also show the fleet honestly
instead of with stock photos.

## Verified at build time

- Zero console errors on all five pages (the Google Maps iframe fails only
  inside the build sandbox).
- No horizontal overflow at 1440px or on iPhone 13. Mobile menu opens and
  closes, and Escape closes it.
- No duplicate IDs and no dead internal links or anchors on any page.
- Form: empty submit shows the error and focuses the first field. A bad email
  is flagged. A valid submit builds the mailto with every field, and the
  confirmation shows.
- Contrast: every text colour pair clears WCAG AA. The lowest is the olive
  eyebrow on the pale navy panel, at 5.26:1.
