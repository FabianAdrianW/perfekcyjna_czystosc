"""Buduje index.html (PL), en/index.html, uk/index.html z src/template.html i src/i18n/*.json.

Użycie: python3 tools/build.py
"""
import json, re, html, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://perfekcyjnaczystosc-olesnica.pl/"  # DO UZUPEŁNIENIA: docelowa domena
LANGS = [("pl", "PL", ""), ("en", "EN", "en/"), ("uk", "UA", "uk/")]

def pick(*names):
    for n in names:
        if (ROOT / f"img/{n}-900.webp").exists():
            return n
    raise SystemExit(f"brak zdjęć: {names}")

HERO = pick("hero-premium", "hero-salon")
if (ROOT / "img/przed-salon-900.webp").exists() and (ROOT / "img/po-salon-900.webp").exists():
    BA = ("przed-salon", "po-salon")
else:
    BA = ("przed-lazienka", "po-lazienka")

def get(d, path):
    for k in path.split("."):
        d = d[k]
    return d

def build(code, label, path):
    t = json.loads((ROOT / f"src/i18n/{code}.json").read_text())
    root = "../" if path else ""
    star = '<svg><use href="#star"/></svg>'
    langs = "".join(
        f'<a href="{root}{p}" hreflang="{c}" lang="{c}"{" aria-current=\"page\"" if c == code else ""}>{l}</a>'
        for c, l, p in LANGS)
    steps = "".join(f'<li class="rv"><h3>{html.escape(a)}</h3><p>{html.escape(b)}</p></li>' for a, b in t["steps"])
    facts = "".join(f'<li class="rv"><svg aria-hidden="true"><use href="#check"/></svg>{html.escape(f)}</li>' for f in t["facts"])
    data = {"js": t["js"], "list": t["list"], "faq": t["faqList"], "root": root}
    jsonld = {
        "@context": "https://schema.org", "@type": "HouseCleaningService", "name": "Perfekcyjna Czystość",
        "legalName": "PERFEKCYJNA CZYSTOŚĆ YULIIA VULKO", "url": SITE + path, "image": SITE + "img/og.jpg",
        "telephone": "+48577313847", "email": "perfekcyjnaczystoscz@gmail.com",
        "address": {"@type": "PostalAddress", "streetAddress": "ul. Paderewskiego 4C lok. 5", "postalCode": "56-400",
                    "addressLocality": "Oleśnica", "addressCountry": "PL"},
        "areaServed": "Oleśnica", "taxID": "6463015047", "knowsLanguage": ["pl", "uk", "en"],
        "sameAs": ["https://www.facebook.com/profile.php?id=61564933724421"],
        "aggregateRating": {"@type": "AggregateRating", "ratingValue": "5.0", "reviewCount": "21"},
        "makesOffer": [{"@type": "Offer", "name": s["name"], "description": s["price"]} for s in t["list"]],
    }
    extra = {"root": root, "site": SITE, "path": path, "lang": t["lang"], "ogLocale": t["ogLocale"],
             "langs": langs, "steps": steps, "facts": facts, "stars": star * 5,
             "heroImg": HERO, "baBefore": BA[0], "baAfter": BA[1],
             "data": json.dumps(data, ensure_ascii=False).replace("</", "<\\/"),
             "jsonld": json.dumps(jsonld, ensure_ascii=False)}
    src = (ROOT / "src/template.html").read_text()

    def rep(m):
        k = m.group(1)
        v = extra[k] if k in extra else get(t, k)
        return str(v)
    out = re.sub(r"\{\{([\w.]+)\}\}", rep, src)
    out = out.replace("{{root}}", root)  # wartości z JSON zawierające {{root}}
    dest = ROOT / path / "index.html"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(out)
    print("ok", dest.relative_to(ROOT), "hero:", HERO, "ba:", BA[0])

for c, l, p in LANGS:
    build(c, l, p)
