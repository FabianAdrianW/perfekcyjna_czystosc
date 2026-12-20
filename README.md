# Perfekcyjna Czystość · strona

Strona-wizytówka i lead page firmy sprzątającej z Oleśnicy. Statyczny HTML/CSS/JS, bez kroku budowania.

- `index.html` · strona główna
- `css/style.css` · tokeny i style (źródło: `brand/brandbook.config.json`)
- `js/main.js` · dane usług/cennika/FAQ, animacje, formularz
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
- wersje UA/EN
