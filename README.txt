hundredmarks
============
Brand spelling: hundredmarks — one word, written out, no numeric substitute.

Content and routes
- site/: generated clean HTML pages and assets
- content/class-10-science/: supplied lesson HTML retained as migration input
- build/: original supplied lesson authoring source
- catalog.json: current board/class/subject availability and URL convention
- routes.json: page metadata and permanent redirect map
- .openai/hosting.json: existing Site identity, Worker deployment

Build (Node.js and Python 3):
  npm ci
  npm run build
  npm run check

Preview:
  node scripts/preview.mjs
  http://localhost:8873

Deployment artifact: dist/server/index.js, self-contained Cloudflare Worker ESM.
The Worker serves clean URLs, permanent redirects and proper missing-page statuses.
The site is currently private. Canonicals target the intended hundredmarks.com domain.
Do not change audience, domain or syllabus-coverage claims as part of an ordinary rebuild.

To add lessons, extend the catalog and authoring pipeline deliberately. Current content
coverage is CBSE Class 10 Science: Chemistry Chapters 1–4 and Physics Chapters 9–12, not the full Science syllabus.
ICSE, Maths, SST and other classes are planned rather than supplied lessons.

Equations use pinned KaTeX with the mhchem chemistry extension. Static equations
are pre-rendered as accessible HTML/MathML; live widgets use the same formatter.
KaTeX fonts and browser assets are hosted locally. Keep package-lock.json committed.
