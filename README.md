# hundredmarks

School learning organised by board, class, subject, chapter and topic.

Current library: CBSE Class 10 Science: Chemistry Chapters 1–4 and Physics Chapters 9–12. Maths Chapters 1–14 are also available. Political Science Chapters 1–5 and Economics Chapters 1–5 are available under Social Science. Class 8 Science (Curiosity, 13 chapters), Class 9 Science (Exploration, 13 chapters), and Class 9 Social Science (Understanding Society: India and Beyond, Part 1: 9 chapters; Part 2: 6 chapters) are also available. More subjects and ICSE are planned.

## Run locally

Requires Node.js and Python 3.

```sh
npm ci
npm run build
npm run check
npm run preview
```

Open http://localhost:8873. The generated Cloudflare Worker is `dist/server/index.js`.
Equations use KaTeX and mhchem, including accessible HTML/MathML and locally hosted fonts.
See `README.txt` for source organisation and `SEO-AND-BRAND-PLAN.txt` for launch notes.

The brand is **hundredmarks**, always spelled out as one word.

Production uses Cloudflare Workers Static Assets from `site/`, configured explicitly in `wrangler.jsonc`. Canonical HTML URLs have no trailing slash; generated `site/_redirects` provides permanent redirects for alternate and legacy URLs. The generated one-file Worker is not the public serving entry point.

New Class 8 and 9 source chapters are in `content/new-grades/`. `scripts/add-grades.mjs` imports them after the Class 10 build. `scripts/section-grades.mjs` uses the actual Class 10 lesson template to create chapter overviews and separate section pages, links cross-references between them, adds practice controls, and refreshes metadata, search and sitemap. Run the full `npm run build`; the integration step expects the freshly generated base library. Study markers stay in browser local storage.

Class 8 and 9 now include 41 topic-specific interactive labs, hands-on embeds in relevant lesson sections, three explained practice questions per chapter and recall cards. Models are in `scripts/interactive-models.mjs`; activities are configured in `content/new-grades/interactive-plans.json` and integrated by `scripts/add-interactives.mjs`. `npm run check` includes model arithmetic, renderer coverage, scoring and link/SEO checks. The Wrangler account is explicitly pinned to the existing Hundredmarks production account to prevent publication in another account.
