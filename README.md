# Perfekcyjna Czystość · strona

Strona-wizytówka i lead page firmy sprzątającej z Oleśnicy. Statyczny HTML/CSS/JS, bez kroku budowania.

- `index.html`, `en/index.html`, `uk/index.html` · generowane, nie edytuj ręcznie
- `src/template.html` + `src/i18n/{pl,en,uk}.json` · źródło stron i tłumaczeń → `python3 tools/build.py`
- `tools/images.py <folder>` · przygotowanie zdjęć z Flow (hero-premium, przed/po-salon są wykrywane automatycznie)
- `css/style.css` · tokeny i style (źródło: `brand/brandbook.config.json`)
- `js/main.js` · animacje, „Przetrzyj ten salon”, formularz (usługi, ceny i FAQ są w HTML, z `src/i18n`)
- `img/` · zdjęcia z Google Flow (WebP + JPG), ikony
- `fonts/` · Literata, Onest (SIL OFL 1.1), podzbiory latin, latin-ext, cyrillic
- `brand/` · brand book, moodboard, design.md, prompty Flow

## Deploy
Dowolny hosting statyczny (Cloudflare Pages, Netlify, GitHub Pages): katalog główny repo, bez komendy build.

## Do uzupełnienia
- domena (canonical, og:url, sitemap, robots)
- endpoint formularza (`ENDPOINT` w `js/main.js`); bez niego formularz otwiera e-mail z danymi
- treść polityki prywatności
- potwierdzenia od właścicielki: hasło, jednostka „od 20 zł” przy oknach, obszar dojazdu
- tłumaczenia UA/EN do sprawdzenia przez właścicielkę
