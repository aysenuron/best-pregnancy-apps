# Editorial homepage design

Reference requested: https://bestbabytrackerapp.com/homepage

## Observed reference

The requested URL redirects through WordPress to the site's root. The reference
also runs its own A/B test. A controlled REA capture reached the other variant
at `/?nab=1` (Evidence
`ev_48f078605374f9fe78a4a9b993aaf04034608bb7352018ab056ceba93a922cac`).
That capture establishes the alternative being served; it does not establish
which version every visitor sees. Browser inspection also reached `/?nab=0`.
The user explicitly selected the latter: the large serif headline over a
full-width baby photo.

Observed design elements used in the reconstruction:

- Lora serif typography, dark purple headline (`#20124d`), faded full-width hero
  image, and navigation over the image.
- Approximately 484px desktop hero, centered heading around 82px, white content
  area, and roughly 1160px article width.
- Large, underlined, numbered review headings; screenshot on the left and
  review text on the right; purple rectangular download buttons.
- A long editorial page leading to comparison data and frequently asked questions.

## Implementation decisions

The winning design is served at `/` from
`app/components/EditorialLanding.tsx`. The homepage uses the site's
`/hero.png`, app screenshots, and review copy. Lora is self-hosted with its
SIL Open Font License in `public/fonts/lora`.

Review claims, methodology, chart data, FAQs, scores, and links come from existing
project sources. The English and Spanish review copy is stored under
`editorialLanding` in `app/lib/translations.ts`. It uses a personal editorial voice:
one enthusiastic Cubtale paragraph and four highlights, followed by short reviews
of the other five apps, each with a positive point and a comparison to Cubtale.
Shared review metadata lives in `app/lib/pregnancy-app-meta.ts`.

The headline is “Best Pregnancy Apps in 2026”. The page uses a November 1, 2026
update date and includes a “Download Cubtale” button alongside copy about
continuing to track feeds, diapers, and sleep after birth.

The supplied App Store and Google Play badges appear beneath Cubtale's image.
Both receive the same generated AppsFlyer URL as the review's download button,
including ad attribution. The badges use the same fallback URL as that button
while the Smart Script initializes or if it is unavailable.

## Homepage routing

`/` is the canonical URL and serves the homepage structured data.
`/homepage` permanently redirects there and carries through query parameters.
See [the cutover guide](landing-experiment.md) for Vercel cleanup and GA reporting.
