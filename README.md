# Digital Marketing Company — Kolkata

Responsive digital marketing and lead generation services website with an editorial layout, expandable service directory, responsive navigation, FAQ accordions, and SEO metadata.

## Live website

https://best-digital-marketing-agency-in-kolkata.vercel.app/

## Files

- `index.html`: page content, semantic H1/H2/H3 headings, and structured data.
- `styles.css`: responsive theme and semantic design tokens.
- `site.js`: mobile navigation and current-section highlighting.
- `robots.txt`: crawler rules and sitemap location.
- `sitemap.xml`: canonical page URL.
- `vercel.json`: static hosting configuration and response headers.

## Run locally

From this directory, run `python3 -m http.server 8000`, then open http://localhost:8000/.

No dependencies, API keys, or build step are required.

## Deploy

Import this repository into Vercel with Framework Preset **Other**, no build or install command, and the repository root as the output directory. Existing Vercel project settings may need to be reset if they still expect the old Python app.

The canonical URL, sitemap, and robots file point to the live website above. Update them together if the production hostname changes. Service and consultation links currently point to leadroipartner.in.

## Repository history

This repository now contains the digital marketing website. The former Ask AI application is preserved in earlier Git commits.

## Design references

The redesign draws on [Hallmark](https://github.com/Nutlope/hallmark)'s Studio direction, [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)'s accessibility and responsive guidance, and [Astryx](https://github.com/meta/astryx)'s semantic token conventions. This is an original static HTML/CSS/JavaScript implementation; the repositories are design references, not installed runtime dependencies. Astryx React components are not bundled.

Native disclosures expose all 28 services without JavaScript. The design includes keyboard focus styles, reduced-motion support, and a mobile menu. Existing consultation links continue to use leadroipartner.in.
