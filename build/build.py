"""Builds the Class 10 Science site.

Usage:  python3 build.py [OUTPUT_ROOT]
Each chapter lives in chapters/chN/ with a chapter.json and a pages/ folder.
Each page is pages/NN-slug.html (with a META JSON header) plus an optional pages/NN-slug-labs.js.
pages/hub.html is the chapter overview page.
"""
import json, re, os, html, glob, sys
HERE = os.path.dirname(os.path.abspath(__file__))
os.chdir(HERE)
ROOT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..")

DOMAIN = "https://hundredmarks.com"
SUBJ = "/class-10-science"

CSS = open("common.css").read()
ENGINE = open("engine.js").read()

def esc(s): return html.escape(s, quote=True)
def strip_tags(s): return re.sub(r"<[^>]+>", "", s)

def load(path):
    s = open(path).read()
    m = re.match(r"<!--META\n(.*?)\nMETA-->\n", s, re.S)
    meta = json.loads(m.group(1))
    meta["body"] = s[m.end():]
    js_path = path.replace(".html", "-labs.js")
    meta["js"] = open(js_path).read() if os.path.exists(js_path) else ""
    return meta

chapters = []
for d in sorted(glob.glob("chapters/ch*"), key=lambda x: int(re.search(r"\d+", os.path.basename(x)).group())):
    ch = json.load(open(d + "/chapter.json"))
    ch["path"] = SUBJ + "/" + ch["slug"]
    ch["pages"] = [load(p) for p in sorted(glob.glob(d + "/pages/[0-9][0-9]-*.html"))]
    ch["hub"] = load(d + "/pages/hub.html") if os.path.exists(d + "/pages/hub.html") else None
    if ch["pages"]:
        chapters.append(ch)

def faq_html(faqs):
    if not faqs: return ""
    out = ['<h2>Frequently asked questions</h2>', '<div class="faq">']
    for q, a in faqs:
        out.append(f'<details><summary>{q}</summary><div class="ans">{a}</div></details>')
    out.append("</div>")
    return "\n".join(out)

def aside(ch, active):
    items = []
    if ch:
        for p in ch["pages"]:
            cls = ' class="here" aria-current="page"' if p["slug"] == active else ""
            items.append(f'      <li><a{cls} href="{ch["path"]}/{p["slug"]}">{p["short"]}</a></li>')
    others = "".join(f'<li><a href="{c["path"]}">Ch {c["num"]}: {c["name"]}</a></li>' for c in chapters if c is not ch)
    head = f'<h2><a href="{ch["path"]}" style="color:inherit;text-decoration:none">Chapter {ch["num"]} · {ch["short"]}</a></h2>\n    <ol>\n' + "\n".join(items) + "\n    </ol>" if ch else ""
    other_html = f'\n    <h2 class="other-h">{"Other chapters" if ch else "Chapters"}</h2>\n    <ul class="other-ch">{others}</ul>' if others else ""
    return f'<aside>\n  <nav aria-label="Chapter sections">\n    {head}{other_html}\n  </nav>\n</aside>'

def shell(meta, url, crumbs, sub, aside_html, prevnext, crumbs_ld, course_name):
    graph = [
        {"@type": "LearningResource", "name": strip_tags(meta["h1"]), "description": meta["description"],
         "educationalLevel": "Class 10", "learningResourceType": "Study notes", "inLanguage": "en",
         "teaches": meta.get("teaches", []), "url": url,
         "isPartOf": {"@type": "Course", "name": course_name}},
        {"@type": "BreadcrumbList", "itemListElement": crumbs_ld},
    ]
    if meta.get("faqs"):
        graph.append({"@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": strip_tags(q), "acceptedAnswer": {"@type": "Answer", "text": strip_tags(a)}}
            for q, a in meta["faqs"]]})
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, indent=1)
    scripts = "<script>\n" + ENGINE + "\n" + meta["js"] + "\n</script>" if meta.get("js", "").strip() else ""
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(meta["title"])}</title>
<meta name="description" content="{esc(meta["description"])}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index, follow">
<meta property="og:type" content="article">
<meta property="og:title" content="{esc(meta["title"])}">
<meta property="og:description" content="{esc(meta["description"])}">
<meta property="og:url" content="{url}">
<meta property="og:site_name" content="Hundred Marks">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<script type="application/ld+json">
{ld}
</script>
<style>
{CSS}</style>
</head>
<body>

<header class="topbar">
  <a class="brand" href="/">Hundred <span>Marks</span></a> <a class="brand-sub" href="{SUBJ}">Class 10 Science</a>
</header>

<div class="wrap">

{aside_html}

<main>
<article>

{crumbs}

<h1>{meta["h1"]}</h1>
<p class="sub">{sub}</p>

{meta["body"]}

{faq_html(meta.get("faqs"))}

{prevnext}

</article>
</main>
</div>
{scripts}
</body>
</html>
'''

def build_page(ch, meta, idx):
    pages, N, P = ch["pages"], len(ch["pages"]), ch["path"]
    url = DOMAIN + P + "/" + meta["slug"]
    crumbs_ld = [{"@type": "ListItem", "position": 1, "name": "Class 10 Science", "item": DOMAIN + SUBJ},
                 {"@type": "ListItem", "position": 2, "name": ch["name"], "item": DOMAIN + P},
                 {"@type": "ListItem", "position": 3, "name": strip_tags(meta["short"])}]
    crumbs = f'<div class="crumbs"><a href="{SUBJ}">Class 10 Science</a> › <a href="{P}">Chapter {ch["num"]}: {ch["name"]}</a> › {meta["short"]}</div>'
    sub = f'Class 10 Science · Chapter {ch["num"]} · Section {idx+1} of {N} · about {meta["minutes"]} minutes to read'
    prev = (P, "Back to", f'Chapter {ch["num"]} overview') if idx == 0 else (P + "/" + pages[idx-1]["slug"], "Previous", "← " + pages[idx-1]["short"])
    a1 = f'<a href="{prev[0]}"><small>{prev[1]}</small><b>{prev[2]}</b></a>'
    if idx < N-1:
        a2 = f'<a class="right" href="{P}/{pages[idx+1]["slug"]}"><small>Next section</small><b>{pages[idx+1]["short"]} →</b></a>'
    else:
        nxt_ch = next((c for c in chapters if c["num"] == ch["num"] + 1), None)
        a2 = (f'<a class="right" href="{nxt_ch["path"]}"><small>Next chapter</small><b>Chapter {nxt_ch["num"]}: {nxt_ch["name"]} →</b></a>' if nxt_ch
              else f'<a class="right" href="{P}"><small>Finished!</small><b>Back to chapter overview</b></a>')
    prevnext = f'<nav class="next" aria-label="Section navigation">\n  {a1}\n  {a2}\n</nav>'
    return shell(meta, url, crumbs, sub, aside(ch, meta["slug"]), prevnext, crumbs_ld, f'Class 10 Science – {ch["name"]}')

def build_hub(ch):
    meta, P = ch["hub"], ch["path"]
    url = DOMAIN + P
    crumbs_ld = [{"@type": "ListItem", "position": 1, "name": "Class 10 Science", "item": DOMAIN + SUBJ},
                 {"@type": "ListItem", "position": 2, "name": ch["name"]}]
    crumbs = f'<div class="crumbs"><a href="{SUBJ}">Class 10 Science</a> › Chapter {ch["num"]}</div>'
    first = ch["pages"][0]
    prevnext = f'<nav class="next" aria-label="Section navigation"><span></span><a class="right" href="{P}/{first["slug"]}"><small>Start with</small><b>{first["short"]} →</b></a></nav>'
    return shell(meta, url, crumbs, meta.get("sub", ""), aside(ch, None), prevnext, crumbs_ld, f'Class 10 Science – {ch["name"]}')

def build_subject():
    cards = "\n".join(
        f'  <a class="card" href="{c["path"]}"><small>Chapter {c["num"]}</small><b>{c["name"]}</b><span>{len(c["pages"])} sections with virtual labs and NCERT solutions.</span></a>'
        for c in chapters)
    meta = {"title": "Class 10 Science Notes in Simple English with Virtual Labs (NCERT)",
            "description": "Class 10 Science (NCERT) explained in very simple English, chapter by chapter, with diagrams, virtual labs for every activity, practice questions and full NCERT solutions.",
            "h1": "Class 10 Science, Made Simple", "teaches": ["Class 10 Science"], "js": "",
            "body": f'<p>Every NCERT Class 10 Science chapter, explained in simple English. Each chapter is split into short sections. Every NCERT activity can be tried in a virtual lab, and every question is answered step by step.</p>\n<h2>Chapters</h2>\n<div class="cards">\n{cards}\n</div>'}
    crumbs_ld = [{"@type": "ListItem", "position": 1, "name": "Class 10 Science"}]
    return shell(meta, DOMAIN + SUBJ, '<div class="crumbs">Class 10 Science</div>', "Simple notes · virtual labs · NCERT solutions",
                 aside(None, None), "", crumbs_ld, "Class 10 Science")

urls = [DOMAIN + SUBJ]
for ch in chapters:
    out = ROOT + ch["path"]
    os.makedirs(out, exist_ok=True)
    for i, p in enumerate(ch["pages"]):
        open(f'{out}/{p["slug"]}.html', "w").write(build_page(ch, p, i))
        urls.append(DOMAIN + ch["path"] + "/" + p["slug"])
    if ch["hub"]:
        open(f"{out}/index.html", "w").write(build_hub(ch))
        urls.append(DOMAIN + ch["path"])
    print(f'Chapter {ch["num"]}: {len(ch["pages"])} pages' + (" + overview" if ch["hub"] else ""))
os.makedirs(ROOT + SUBJ, exist_ok=True)
open(ROOT + SUBJ + "/index.html", "w").write(build_subject())

sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + \
     "\n".join(f"  <url><loc>{u}</loc></url>" for u in urls) + "\n</urlset>\n"
open(ROOT + "/sitemap.xml", "w").write(sm)
open(ROOT + "/robots.txt", "w").write(f"User-agent: *\nAllow: /\nSitemap: {DOMAIN}/sitemap.xml\n")
print("sitemap:", len(urls), "URLs")
