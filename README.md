# CSUS Interdisciplinary AI Conference 2027

Website for the **CSUS Interdisciplinary AI Conference 2027**, organized by the
**Center for Business Analytics** at California State University, Sacramento (CSUS).

- **Proposed date:** Friday, April 9, 2027 (subject to confirmation)
- **Location:** California State University, Sacramento, 6000 J Street, Sacramento, CA 95819
- **Contact:** [cbaanalytics@csus.edu](mailto:cbaanalytics@csus.edu)
- **Center website:** <https://www.csus.edu/college/business-administration/centers-programs/business-analytics.html>

The site is a static website built with plain HTML, CSS and JavaScript. It has no build
step and no third-party dependencies, so it can be hosted directly on GitHub Pages.

---

## Project structure

```
.
├── index.html              # Main conference page (all primary sections)
├── accessibility.html      # Accessibility statement
├── assets/
│   ├── css/styles.css      # All styles (design tokens at the top)
│   ├── js/main.js          # Progressive enhancements (mobile menu, section highlighting)
│   └── img/
│       ├── favicon.svg          # Original conference mark (not a university logo)
│       └── network-pattern.svg  # Original decorative hero background
├── .nojekyll               # Tells GitHub Pages to serve files as-is
└── README.md
```

Sections on `index.html` (each has an `id` used by the navigation):
`#overview`, `#themes`, `#speakers`, `#program`, `#registration`, `#committee`,
`#sponsors`, `#venue`, `#contact`.

---

## Content policy

1. **Do not publish unconfirmed information as fact.** Anything not yet confirmed must
   carry the *Forthcoming* badge (or *Proposed* for the date).
2. **Do not use university logos, seals or wordmarks** unless approved through the
   appropriate CSUS brand/communications channels. Do not add copyrighted photos without
   a license; use your own photos or properly licensed images, and record the source.
3. **Only list sponsors, speakers and committee members** who have confirmed and agreed
   to be listed.

### Status badges

```html
<span class="badge badge-forthcoming">Forthcoming</span>   <!-- not yet confirmed -->
<span class="badge badge-proposed">Proposed</span>         <!-- tentative -->
```

Badges always include visible text so status is never conveyed by color alone.

---

## Common maintenance tasks

Search `index.html` for `UPDATE:` comments, which mark the places most likely to change.

### Confirming the conference date
1. Remove the `<span class="badge badge-proposed">Proposed</span>` badges next to the date
   (hero section and *Key dates* table).
2. Edit the status notice near the top of `index.html` (the `<aside class="status-notice">`).
   Remove the notice entirely once most details are confirmed.
3. Update the `<meta name="description">` and `og:description` text in the `<head>`.

### Adding keynote speakers
Replace the *Speaker announcements forthcoming* panel in `#speakers` with cards, e.g.:

```html
<ul class="theme-grid" role="list">
  <li class="theme-card">
    <h3>Speaker Name</h3>
    <p><strong>Title, Organization</strong></p>
    <p>Short biography or talk title.</p>
  </li>
</ul>
```

If you add a speaker photo, place it in `assets/img/`, use a **relative path**
(`assets/img/speaker-name.jpg`), include meaningful `alt` text, set `width`/`height`, and
make sure you have permission to use the image.

### Publishing the program
Replace the *Program details forthcoming* panel in `#program` with a schedule table:

```html
<table class="dates-table">
  <caption class="visually-hidden">Conference schedule</caption>
  <thead>
    <tr><th scope="col">Time</th><th scope="col">Session</th><th scope="col">Location</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">9:00 AM</th><td>Session title</td><td>Room</td></tr>
  </tbody>
</table>
```

Update the *Key dates* table at the same time.

### Opening registration
Replace the panel in `#registration` with the details and a link to the official
registration system, e.g. `<a class="button button-green" href="https://...">Register now</a>`.
Also update the *Registration* item in the hero and in *Key dates*.

### Committee, sponsors, venue and contact
- **Committee:** replace the forthcoming panel in `#committee` with a list of names and roles.
- **Sponsors:** list sponsors by name; add logos only with written permission, with `alt`
  text that names the sponsor.
- **Venue:** fill in building/room, parking, accommodations and accessibility services in
  `#venue`, replacing each *Forthcoming* badge.
- **Contact:** conference inquiries go to `cbaanalytics@csus.edu`, which appears in the
  `#contact` section, the sponsorship panel, the footer of both pages and on
  `accessibility.html`. If the address changes, search all `.html` files for
  `cbaanalytics@csus.edu` and replace every occurrence.
- **Center website:** the Center for Business Analytics links to
  `https://www.csus.edu/college/business-administration/centers-programs/business-analytics.html`
  (overview, contact section and footers). Update every occurrence if the URL changes.

### Navigation and shared elements
The header and footer are repeated in `index.html` and `accessibility.html`. If you change
navigation links or footer text, update **both** files. Links from `accessibility.html` to
the home page sections use the form `index.html#section-id`.

### After every update
- Change the **Last updated** date in the footer of each page.
- Run the checks described in [Testing](#testing).

---

## Design notes

- Colors are defined as CSS custom properties at the top of `assets/css/styles.css`:
  Sac State green `#043927` and gold `#c4b581`, plus a darker gold (`--gold-text`) for text
  on light backgrounds. **Do not use the light gold for text on white** — it fails contrast.
- Fonts use system font stacks; no external font or CDN requests are made.
- Decorative artwork (`favicon.svg`, `network-pattern.svg`) was created specifically for
  this site.

## Accessibility (WCAG 2.2 AA)

The site is built to meet WCAG 2.2 Level AA. When editing, preserve these features:

- One `<h1>` per page; sections use `<h2>`, cards use `<h3>` (do not skip levels).
- Keep the skip link, landmarks (`header`, `nav`, `main`, `footer`) and `lang="en"`.
- Text contrast of at least 4.5:1 (3:1 for large text and UI components).
- Interactive targets at least 24×24 CSS pixels (most are 44px tall).
- Meaningful `alt` text for informative images; `alt=""` for decorative images.
- Links that open a new tab include the hidden text “(opens in a new tab)”.
- Do not convey information by color alone.

---

## Local preview

From the repository root:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. (Any static file server works.)

## Testing

Recommended checks before publishing:

1. **Links:** confirm every internal link and asset path resolves, and that all internal
   paths are relative (no leading `/`).
2. **HTML validation:** e.g. `npx html-validate index.html accessibility.html`, or the
   [W3C Nu HTML Checker](https://validator.w3.org/nu/).
3. **Accessibility:** run an automated checker such as axe DevTools, WAVE or Lighthouse,
   then check manually with the keyboard only (Tab / Shift+Tab / Enter / Escape), at 200%
   and 400% zoom, and with a screen reader if available.
4. **Layout:** review at mobile (≈320–400px), tablet (≈768px) and desktop widths.

---

## Deployment (GitHub Pages)

The repository is
`https://github.com/COB-Center-for-Business-Analytics/ai-conference-2027`.

1. Commit and push changes to the `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Source: Deploy from a branch**, then select
   branch **`main`** and folder **`/ (root)`**, and click **Save**.
4. After a minute or two the site will be available at:
   `https://cob-center-for-business-analytics.github.io/ai-conference-2027/`

Because all internal links and assets use relative paths, the site works both at the
project URL above and at a custom domain.

### Custom domain (optional)
If a custom domain is approved, add it under **Settings → Pages → Custom domain**
(GitHub creates a `CNAME` file), configure DNS as described in the
[GitHub Pages documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site),
and enable **Enforce HTTPS**.
