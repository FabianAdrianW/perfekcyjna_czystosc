# design.md — reguły dla strony Perfekcyjna Czystość

Źródło prawdy: `brandbook.config.json`. Ten plik mówi, jak tokeny zamieniają się w interfejs.

## 1. Zasada czytania (od Fabiana)
Ludzie patrzą na zdjęcia i czytają nagłówki. Dlatego:
- Każda sekcja = zdjęcie + duży nagłówek (Literata) + jedno zdanie. Nic więcej domyślnie.
- Szczegóły pod przyciskiem „Więcej” (akordeon lub panel boczny). Treść jest w HTML (SEO), tylko zwinięta.
- Ceny widać bez klikania. Zakres usługi jest w „Więcej”.
- Maks. 12 słów w zdaniu pod nagłówkiem.

## 2. Schemat sekcji
H2 → jedno zdanie → [Więcej ↓] → przycisk. Bez etykiet nad nagłówkami (małe wersaliki z ikoną).
Jedna forma zwracania się: „Ty” w przyciskach („Umów sprzątanie”), opisy bezosobowo lub „my”.

## 3. Motyw: kontur domu z logo
Linia 1,5–2 px, zaokrąglone końce, kolor Słońce (#FDD942) na Głębi/Atramencie, Głębia (#0B5A9E) na jasnym tle.
Gdzie wraca (min. 4 miejsca):
1. Znak w nagłówku strony i favicon (kafelek Głębia + dom Słońce).
2. Uchwyt suwaka przed/po (dom w kółku).
3. Hover kafla usługi: nad kaflem rysuje się dach domu (stroke-dashoffset 480 ms).
4. Przejście między sekcjami: cienka linia dachu jako separator.
5. Loader formularza i stan „Wysłano”: dom rysuje się, komin na końcu.
6. Ramka suwaka przed/po: uchwyt w kształcie domu.
Nie dokładamy innych dekoracji (bąbli, iskier, fal).

## 4. Ruch (dopracowany, cichy)
| Element | Zachowanie | Czas / krzywa |
|---|---|---|
| Navbar | przezroczysty nad hero → po 40 px scrolla tło Len 88% + blur 12 px, wysokość 88→64 px, napis logo chowa się, zostaje znak | 260 ms, ease_out |
| Wskaźnik w menu | podkreślenie przesuwa się między linkami (jeden element, nie wiele) | 260 ms, ease_in_out |
| Navbar przy scrollu w dół | chowa się; w górę wraca | 260 ms |
| Kafel usługi (hover) | uniesienie 4 px, zdjęcie scale 1.04, dach rysuje się nad kaflem, strzałka przesuwa się 4 px | 260/480 ms |
| Wejście sekcji | opacity 0→1, y 16→0, kolejne elementy co 60 ms | 700 ms, ease_out |
| Zdjęcie hero (moment marki) | „przecierka”: maska odsłania zdjęcie ruchem ściągaczki od lewej do prawej, raz, przy wejściu | 1100 ms, ease_in_out |
| Przed/Po | suwak przeciągany; przy pierwszym wejściu sam przesuwa się 50→35→50% | 900 ms |
| „Więcej” | grid-template-rows 0fr→1fr, ikona + obraca się w × | 320 ms |
| Przyciski | tło przesuwa się (fill od dołu), focus ring 3 px Słońce na Atramencie / Głębia na jasnym | 160 ms |
Zawsze: `prefers-reduced-motion: reduce` → bez przesunięć i przecierki, tylko fade 1 ms. Animujemy tylko transform i opacity.

## 5. Kolor w interfejsie
- Tło strony: Len #F7F6F2. Karty: biel. Sekcja wyróżniona: Mgła #EAF3FB lub Atrament #0F2338.
- Tekst: Atrament. Tekst drugorzędny: Popiół #56636F.
- Przycisk główny: Głębia #0B5A9E, tekst biały (7,07:1). Hover: Atrament.
- Niebo #42A7F5 tylko powierzchnie i ilustracje, nigdy tekst na jasnym (2,4:1). Na Niebie tekst Atrament (6,13:1).
- Słońce tylko motyw, rekwizyt, focus na ciemnym i małe akcenty. Nigdy tekst na jasnym.
- Róż z logo: wyłącznie w oryginalnym logo/socialach.

## 6. Układ strony (lead page)
1. Hero: H1 „Czysty dom, spokojna głowa.” + jedno zdanie + 2 przyciski (Umów / Zadzwoń) + pasek dowodów (5,0 ★ Google · 21 opinii · PL/UA/EN).
2. Usługi: 7 kafli ze zdjęciem 4:5, nazwa + cena „od”. Więcej = zakres.
3. Przed/Po: suwak, 1–3 pary.
4. Jak to działa: 5 kroków w linii (metoda).
5. Opinie: 3 cytaty z Google, link do wszystkich.
6. Cennik: tabela czytelna jednym spojrzeniem, dopłaty w „Więcej”.
7. Kim jesteśmy: zdjęcie 11, 2 zdania, języki.
8. Kontakt / formularz: 4 pola (usługa, metraż, termin, telefon), mapa Oleśnica i okolice.
9. Stopka: dane firmy, NIP, telefon, e-mail, FB.
Przycisk „Zadzwoń” przyklejony na mobile (dół ekranu, 56 px).

## 7. Dostępność i wydajność
Kontrast AA, focus widoczny, cele dotyku ≥ 44 px, alt opisowe, obrazy AVIF/WebP z width/height, lazy poniżej pierwszego ekranu, fonty woff2 z subsetami latin/latin-ext/cyrillic, `font-display: swap`. Strona działa przy 200% zoomu.

## 8. Wersje językowe
PL domyślnie, UA i EN przełącznik w navbarze (krótkie kody PL · UA · EN). Fonty mają cyrylicę. Hasło UA do potwierdzenia z właścicielką.

## 9. Decyzje (D) z uzasadnieniem
- Literata + Onest zamiast kroju z logo: logo ma gruby szeryf w stylu Canvy, za ciężki do nagłówków. Literata daje ciepło Opiekuna, Onest czytelność; oba mają cyrylicę.
- Na stronie znak (dom) zamiast ilustracji kobiety: minimalizm i licencja ilustracji niepewna. Pełne logo zostaje w socialach.
- Głębia zamiast Nieba dla przycisków: Niebo z logo ma za mały kontrast z białym tekstem.
