# design.md — reguły dla strony Perfekcyjna Czystość

Źródło prawdy: `brandbook.config.json`. Ten plik mówi, jak tokeny zamieniają się w interfejs.

## 1. Zasada czytania (od Fabiana)
Ludzie patrzą na zdjęcia i czytają nagłówki. Dlatego:
- Każda sekcja = zdjęcie + duży nagłówek (Literata) + jedno zdanie. Nic więcej domyślnie.
- Szczegóły pod przyciskiem „Więcej” (akordeon lub panel boczny). Treść jest w HTML (SEO), tylko zwinięta.
- Ceny widać bez klikania. Zakres usługi jest w „Więcej”.
- Maks. 12 słów w zdaniu pod nagłówkiem.

## 2. Schemat sekcji
H2 bez etykiety nad nim i bez kropki → jedno zdanie → treść. Tytuł po lewej, zdanie po prawej (`.duo`).
„Ty” w przyciskach („Umów sprzątanie”), opisy bezosobowo lub „my”.
Bez: kart z cieniem, wersalików, strzałek w przyciskach, kropek środkowych, powtarzanych zdjęć, wjeżdżania każdej sekcji.

## 3. Motywy
1. Kontur domu z logo: znak, favicon, „Jak to działa” (dom rysuje się z krokami, na końcu zapalają się okna), stan „wysłano”.
2. Żółta ściereczka: sygnatura strony w „Przetrzyj ten salon”; zakreślone wielkie słowo „dokładnie” w opiniach.
Nie dokładamy innych dekoracji (bąbli, iskier, fal).

## 4. Ruch
| Element | Zachowanie |
|---|---|
| Hero | pokój jaśnieje, światło z okna przesuwa się po ścianie, raz; zdjęcie się nie przesuwa |
| Navbar | przezroczysty → Len z rozmyciem; nad ciemnymi sekcjami przechodzi w granat z żółtym przyciskiem; chowa się w dół, wraca w górę; jedno sunące podkreślenie |
| Usługi | siedem kadrów, jeden otwarty (hover, fokus, klik); wysokość stała, strona nie skacze. Telefon: lista rozwijana |
| Przetrzyj ten salon | kursor lub palec ściera zdjęcie „przed”; po 74% reszta sama się czyści. Przycisk robi to samo z klawiatury |
| Jak to działa | sekcja przypięta (270svh), `--p` 0–5 steruje rysunkiem domu |
| Opinie | wielkie słowo przeciera się z szarego na granat, żółte podkreślenie razem z nim, raz |
| O nas | zdjęcie otwiera się od środka jak drzwi, raz |
| Pytania | natywne `details` z płynną wysokością |
`prefers-reduced-motion`: bez przypięcia i pokazu, dom narysowany od razu.

## 5. Kolor w interfejsie
- Tło: Len #F7F6F2. Ciemne sekcje: Atrament #0F2338 („Jak to działa”, kontakt).
- Tekst: Atrament, drugorzędny Popiół #56636F.
- Przycisk główny: Głębia na jasnym, Słońce z tekstem Atrament na ciemnym.
- Słońce nigdy jako tekst na jasnym. Niebo tylko w ilustracjach. Róż tylko w oryginalnym logo.
- Promień: 0 na zdjęciach, 6 px na przyciskach.

## 6. Układ strony
1. Hero: zdjęcie na całą szerokość, tekst na pustej ścianie po prawej.
2. Usługi i ceny (jedna sekcja, dawny osobny cennik usunięty jako powtórzenie). „Umów” ustawia usługę w formularzu.
3. Przetrzyj ten salon (dawny suwak przed/po).
4. Jak to działa.
5. Opinie: jeden punkt ciężkości, wielkie „dokładnie” na szerokość sekcji; pod nim trzy krótkie, dosłowne fragmenty opinii (do ok. 6 słów) i średnia. Bez pełnych cytatów.
6. Kim jesteśmy.
7. Pytania.
8. Kontakt: formularz jak zdanie do uzupełnienia. Puste pole szare, wypełnione żółte. Lista usług i kalendarz są własne (kartka w kolorze Len rozwija się spod linii, żółty zakreślacz na wskazanej pozycji, kadr usługi obok); bez systemowych list. Domek przy przycisku dorysowuje się z usługą, telefonem i zgodą.
9. Stopka. Na telefonie pasek „Zadzwoń / Wycena”, chowa się przy formularzu.

## 7. Dostępność i wydajność
Kontrast AA, focus widoczny, cele dotyku ≥ 44 px, alt opisowe, obrazy AVIF/WebP z width/height, lazy poniżej pierwszego ekranu, fonty woff2 z subsetami latin/latin-ext/cyrillic, `font-display: swap`. Strona działa przy 200% zoomu.

## 8. Wersje językowe
PL domyślnie, UA i EN przełącznik w navbarze (krótkie kody PL · UA · EN). Fonty mają cyrylicę. Hasło UA do potwierdzenia z właścicielką.

## 9. Decyzje (D) z uzasadnieniem
- Literata + Onest zamiast kroju z logo: logo ma gruby szeryf w stylu Canvy, za ciężki do nagłówków. Literata daje ciepło Opiekuna, Onest czytelność; oba mają cyrylicę.
- Na stronie znak (dom) zamiast ilustracji kobiety: minimalizm i licencja ilustracji niepewna. Pełne logo zostaje w socialach.
- Głębia zamiast Nieba dla przycisków: Niebo z logo ma za mały kontrast z białym tekstem.
