# JAKT Professional Transportation Services — design philosophy

Internal. Excluded from the published site by `_config.yml`
(`*/DESIGN-PHILOSOPHY.md`).

The brief: a non-emergency transport company that works under government
contracts and with insurance companies. It should look like a major
organization with government ties: a government-style colour scheme, facts
only, no sales language. The company is veteran-owned, but the site should not
be about veterans.

## 1. Federal sites: the U.S. Web Design System (USWDS)

USWDS is the design system behind most federal websites, built so agencies can
make "trustworthy, accessible, and consistent" digital services. Its five
design principles are: start with real user needs, earn trust, embrace
accessibility, promote continuity, and listen. "Trust has to be earned every
time. Federal websites and digital services can't assume it." Agencies are told
to use the system's colour tokens rather than custom colours, and text has to
meet WCAG 2.1 AA contrast (4.5:1 for body text).

**Here:**
- **Type:** Public Sans, the typeface USWDS commissioned, for all body text.
  Source Serif 4, one of the USWDS serifs, for headings.
- **Colour:** a deep navy (`#0f2240`) close to the USWDS navy range, on white
  and a cool light grey. Links use a darker blue. Focus rings are the USWDS
  bright blue, `#2491ff`.
- **Layout cues:** a dark utility bar above the header, square-cornered
  buttons, 4px top rules on cards, and a plain table for company data. Federal
  sites use these patterns.
- **Accessibility:** a skip link, visible focus states, labelled form fields,
  `aria-current` on the nav, and alt text on every content image.

**Deliberately not borrowed:** the "An official website of the United States
government" banner, the .gov lock icon, any seal, and any eagle or flag. Those
would make a private company look like a federal agency, which is
impersonation. The site borrows the discipline of federal design, not its
identity marks.

## 2. Government contractors: Leidos, Booz Allen, GDIT

The large federal contractors present themselves conservatively. Leidos built
its identity on blue and grey, colours associated with trust and stability.
Booz Allen uses a plain wordmark with no icon. GDIT rebranded to stand out
among long-standing, traditional federal systems integrators. A trade-press
analysis of contractor slogans found the same words recurring for two decades:
"mission", "deliver", "trust", "serving". It also found contractors reluctant
to name specific capabilities in their branding.

**Here:**
- A wordmark-led logo: "JAKT" set in caps with the full name in small caps
  underneath. The square emblem is a plain road in perspective, with no shield
  or chevron, which would read as military.
- A **"JAKT at a glance"** panel modelled on a capability statement: legal
  entity, state, year established, ownership, services and contracting contact.
  Procurement officers and payers look for exactly this block. Commented slots
  are ready for UEI/CAGE, NPI, Medicaid provider number and NAICS once the
  owners confirm them.
- Section heads are plain statements ("Transportation services", "From
  request to return trip"), not slogans.

## 3. Medical transportation: MTM, ModivCare, Veyo, AMR

MTM and ModivCare are the largest non-emergency medical transportation
brokers. They serve state Medicaid programs and health plans, and through
brokers like them a company such as JAKT gets government and insurance trips.
Their sites address several audiences separately: members (riders), healthcare
facilities, transportation providers, and the health plans and states that pay.
Veyo, now part of MTM, positions itself on technology "built specifically for
the management of an NEMT benefit". AMR's registered trademark claims red,
white, dark blue and grey. Dark blue recurs across medical transport.

**Here:**
- **Audience split:** the home page's "Who we serve" section gives riders and
  families, hospitals and clinics, and agencies and insurance providers their
  own path. Agencies & Payers is a top-level page, not a footnote.
- **Process, not promises:** "How a trip works" covers request, confirmation,
  pickup and return in plain steps.
- **Safety framing:** a 911 line is placed wherever service is described, as
  medical transport sites do. It is factual, and it heads off the most serious
  misunderstanding a rider could have.

## 4. Colour: four schemes tried

The same mock page was built in four schemes and compared side by side
(screenshot in the build session):

| Scheme | Verdict |
|---|---|
| **A. Federal navy** — navy and federal blue with a thin red rule | Reads most like a government body. The red rule is a flag cue, but red also signals emergency, which is the wrong message for a non-emergency service. |
| **B. Army green** — olive drab with a khaki button | Reads military-surplus and veteran-first, the emphasis the client asked to avoid. The khaki button looks dated. |
| **C. Navy with an olive accent** | Keeps the federal authority of A. The olive is a quiet nod to the green without turning the site into a military one. **Chosen.** |
| **D. Charcoal and federal blue** — contractor style | Corporate and competent, but cold and the least government-like. |

**The final system:** navy `#0f2240` carries the structure: utility bar,
hero, footer and main buttons. Olive `#5b6b3f` is used sparingly: the header
rule (last 28%), eyebrows, the active nav marker, one card border in three.
Light olive `#b9c79a` is used for eyebrows on navy. White is the main button
colour on dark backgrounds, the highest-contrast choice.

## 5. Language

Facts only, taken from the existing Weebly site: services, location, year
established, ownership, contacts. No superlatives, no "best", no "trusted by",
no counts or stats that cannot be verified. "Veteran-owned and operated"
appears once, in the About copy and the company-data table, stated as a fact
about the company rather than a selling point. VA facilities appear in the
service list as destinations, alongside all other medical facilities.

## 6. Photography

Rules: no cheap or amateur-looking photos. No photos of other companies' or
agencies' branded vehicles. Nothing that implies a fleet JAKT doesn't have.

- The only photo on the old site is a 206px phone shot of the company van. It
  is too small to use, and it was left out.
- Wikimedia Commons had many wheelchair-van and paratransit photos, but they
  were amateur shots or carried other transit agencies' branding, so they were
  all rejected. The one kept is a public-domain photograph of Fredericksburg
  across the Rappahannock at sunset, used on About.
- Everything else is from Unsplash: city highway at dusk, hospital exteriors
  and corridor, clinician with an older patient, case manager's desk, driver at
  dusk, hands. The Unsplash licence allows commercial use without attribution.

**The single biggest upgrade available:** professional photos of JAKT's own
vehicles, ideally a wheelchair-accessible van with the ramp deployed, and of
the drivers. See `NOTES.md`.

## Sources

- USWDS, Design principles — <https://designsystem.digital.gov/design-principles/>
- 18F, U.S. Web Design System — <https://18f.gsa.gov/our-work/us-web-design-system>
- CMS Design System, theme colours — <https://design.cms.gov/v/7.0.7/foundation/theme-colors/>
- NCI Design System, colour (USWDS-based navy scale) — <https://designsystem.cancer.gov/foundations/color>
- Section 508, Accessible design using USWDS — <https://www.section508.gov/develop/accessible-design-using-uswds/>
- Design Your Way, Leidos logo — <https://www.designyourway.net/blog/leidos-logo/>
- Interbrand, GDIT — <https://interbrand.com/?p=41543>
- Washington Technology, "Top 100: What slogans say about your company" — <https://washingtontechnology.com/opinion/2026/07/top-100-what-slogans-say-about-your-company/414866/>
- icabbi, Top NEMT brokers in 2026 — <https://icabbi.com/blog/5-major-nemt-brokers-in-2026/>
- Veyo — <https://veyo.com/>
- MTM completes acquisition of Veyo — <https://www.newswire.com/news/mtm-finalizes-acquisition-of-non-emergency-medical-transportation-21779303>
- Justia, AMR trademark (colours claimed) — <https://trademarks.justia.com/875/45/amr-american-medical-87545340.html>
- Virginia DMAS, NEMT fee-for-service and provider enrollment — <https://www.dmas.virginia.gov/media/3scoqpd4/dmas-nemt-ffs-and-provider-enrollment_07012025a.pdf>
