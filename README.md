# hundredmarks

School learning organised by board, class, subject, chapter and topic.

Current library: CBSE Class 10 Science: Chemistry Chapters 1–4 and Physics Chapters 9–12. Maths Chapters 1–14 are also available. Political Science Chapters 1–5 and Economics Chapters 1–5 are available under Social Science. More SST chapters, ICSE and other classes are planned.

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
