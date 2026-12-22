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
    langs = "".join(
        f'<a href="{root}{p}" hreflang="{c}" lang="{c}"{" aria-current=\"page\"" if c == code else ""}>{l}</a>'
        for c, l, p in LANGS)
    steps = "".join(f'<li><span class="st">{html.escape(a)}</span><span class="sd">{html.escape(b)}</span></li>' for a, b in t["steps"])
    e = html.escape
    strips = "".join(f'''
      <article class="strip"{" data-open" if i == 0 else ""}>
        <div class="tab"><h3>{e(s["name"])}</h3><b>{e(s["price"])}</b></div>
        <div class="ph"><picture><source type="image/webp" srcset="{root}img/context-{s["id"]}-600.webp 600w, {root}img/context-{s["id"]}-900.webp 900w" sizes="(min-width: 787px) 45vw, 96px"><img src="{root}img/context-{s["id"]}.jpg" width="900" height="1125" alt="" loading="lazy"></picture></div>
        <button type="button" class="hit" aria-expanded="{"true" if i == 0 else "false"}" aria-controls="s-{s["id"]}"><span class="sr">{e(s["name"])}, {e(s["price"])}</span></button>
        <div class="more" id="s-{s["id"]}"><div>
          <p>{e(s["desc"])}</p>
          <ul>{"".join(f"<li>{e(m)}</li>" for m in s["more"])}</ul>
          <a class="btn light" href="#kontakt" data-service="{s["id"]}">{e(t["cta"]["book"])}</a>
        </div></div>
      </article>''' for i, s in enumerate(t["list"]))
    options = "".join(f'<option value="{s["id"]}">{e(s["name"])}</option>' for s in t["list"])
    faq = "".join(f'<details><summary>{e(q)}<i aria-hidden="true"></i></summary><p>{e(a)}</p></details>' for q, a in t["faqList"])
    data = {"js": t["js"], "names": {s["id"]: s["name"] for s in t["list"]},
            "prices": {s["id"]: s["price"] for s in t["list"]}, "root": root}
    jsonld = {
        "@context": "https://schema.org", "@type": "HouseCleaningService", "name": "Perfekcyjna Czystość",
        "legalName": "PERFEKCYJNA CZYSTOŚĆ YULIIA VULKO", "url": SITE + path, "image": SITE + "img/og.jpg",
        "telephone": "+48577313847", "email": "perfekcyjnaczystoscz@gmail.com",
        "address": {"@type": "PostalAddress", "streetAddress": "ul. Paderewskiego 4C lok. 5", "postalCode": "56-400",
                    "addressLocality": "Oleśnica", "addressCountry": "PL"},
        "areaServed": "Oleśnica", "taxID": "6463015047", "knowsLanguage": ["pl", "uk", "en"],
        "sameAs": ["https://www.facebook.com/profile.php?id=61564933724421"],
        "makesOffer": [{"@type": "Offer", "name": s["name"], "description": s["price"]} for s in t["list"]],
    }
    extra = {"root": root, "site": SITE, "path": path, "lang": t["lang"], "ogLocale": t["ogLocale"],
             "langs": langs, "steps": steps, "strips": strips, "options": options, "faqItems": faq,
             "baBefore": BA[0], "baAfter": BA[1],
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
    print("ok", dest.relative_to(ROOT), "ba:", BA[0])

for c, l, p in LANGS:
    build(c, l, p)
