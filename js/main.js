{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- dane (źródło: brand/brandbook.config.json, cennik z FB) ---------- */
  const services = [
    { id: 'mieszkanie', name: 'Mieszkanie', price: 'od 120 zł', desc: 'Regularnie albo jednorazowo, bez zabierania weekendu.', feat: true,
      more: ['Kuchnia: blaty, fronty, zlew, płyta', 'Łazienka: kabina, armatura, WC, lustra', 'Kurze, odkurzanie, mycie podłóg', 'Sprzątanie przed i po wynajmie'] },
    { id: 'dom', name: 'Dom', price: 'od 250 zł', desc: 'Duża przestrzeń ogarnięta w jeden dzień.',
      more: ['Wszystkie kondygnacje i schody', 'Kuchnia, łazienki, pokoje', 'Sprzątanie generalne i przedświąteczne'] },
    { id: 'po-remoncie', name: 'Po remoncie', price: 'od 50 zł/godz.', desc: 'Pył znika, można się wprowadzać.',
      more: ['Pył budowlany ze ścian, parapetów i podłóg', 'Resztki farby i fug', 'Mycie okien i drzwi po remoncie'] },
    { id: 'biuro', name: 'Biuro', price: 'od 100 zł', desc: 'Rano wszystko jest na swoim miejscu.',
      more: ['Biurka, aneks kuchenny, łazienka', 'Podłogi i przeszklenia', 'Termin poza godzinami pracy'] },
    { id: 'okna', name: 'Mycie okien', price: 'od 20 zł', desc: 'Szyby bez smug, więcej światła w domu.',
      more: ['Szyby z obu stron', 'Ramy i parapety', 'Także samo mycie okien, bez sprzątania'] },
    { id: 'ogrod', name: 'Ogród i podwórko', price: 'od 50 zł', desc: 'Podwórko gotowe na gości.',
      more: ['Zamiatanie kostki i tarasu', 'Grabienie i zbieranie liści', 'Porządek przy wejściu'] },
    { id: 'prasowanie', name: 'Prasowanie', price: 'od 45 zł', desc: 'Szafa gotowa na cały tydzień.',
      more: ['Pościel i bielizna pościelowa', 'Odzież', 'Zasłony i inne tekstylia'] }
  ];
  const faq = [
    ['Ile kosztuje sprzątanie mieszkania?', 'Od 120 zł. Dokładną cenę podajemy po rozmowie o metrażu, liczbie łazienek i zakresie prac. Cennik wszystkich usług jest wyżej.'],
    ['Czy macie własne środki czystości?', 'Tak. Przywozimy sprawdzone środki i sprzęt. Jeśli wolisz, żebyśmy użyli Twoich, powiedz o tym przy umawianiu.'],
    ['Gdzie dojeżdżacie?', 'Sprzątamy w Oleśnicy i okolicach. Zadzwoń, jeśli nie masz pewności, czy dojedziemy do Twojej miejscowości.'],
    ['W jakim języku mogę się z Wami umówić?', 'Po polsku, ukraińsku albo angielsku.'],
    ['Czy można zamówić samo mycie okien albo prasowanie?', 'Tak. Mycie okien zaczyna się od 20 zł, prasowanie od 45 zł. Nie trzeba zamawiać sprzątania całego mieszkania.'],
    ['Jak zamówić sprzątanie?', 'Zadzwoń pod 577 313 847, napisz na Messengerze lub Instagramie albo zostaw numer w formularzu. Ustalimy zakres, cenę i termin.']
  ];
  const house = '<svg viewBox="0 0 100 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 36 50 6 85 36"/><path d="M24 40V72H76V40"/><path d="M68.5 17.5V11.5H77V26"/></g></svg>';
  const more = (id, label, html) => `<div class="more"><button type="button" aria-expanded="false" aria-controls="m-${id}">${label}<span class="pm" aria-hidden="true"></span></button><div class="bd" id="m-${id}"><div>${html}</div></div></div>`;

  $('#tiles').innerHTML = services.map((s, i) => `
    <article class="tile rv${s.feat ? ' feat' : ''}">
      <div class="ph">
        <picture><source type="image/webp" srcset="img/context-${s.id}-600.webp 600w, img/context-${s.id}-900.webp 900w" sizes="(min-width: 984px) ${s.feat ? '50vw' : '25vw'}, (min-width: 600px) 50vw, 100vw">
        <img src="img/context-${s.id}.jpg" width="900" height="1125" alt="${esc(s.name)}: scena ilustracyjna" loading="lazy"></picture>
        <span class="roof">${house}</span>
      </div>
      <div class="body"><h3>${esc(s.name)}</h3><span class="price">${esc(s.price)}</span><p class="desc">${esc(s.desc)}</p></div>
      ${more('s' + i, 'Co obejmuje', '<ul>' + s.more.map(m => `<li>${esc(m)}</li>`).join('') + '</ul>')}
    </article>`).join('');

  $('#prices').innerHTML = services.map(s => `<div class="prow"><h3>${esc(s.name)}</h3><span class="dots" aria-hidden="true"></span><b>${esc(s.price)}</b></div>`).join('');
  $('#faqlist').innerHTML = faq.map((q, i) => more('f' + i, esc(q[0]), `<p>${esc(q[1])}</p>`)).join('');
  $('#f-usl').insertAdjacentHTML('beforeend', services.map(s => `<option value="${s.id}">${esc(s.name)} (${esc(s.price)})</option>`).join(''));
  $('#y').textContent = new Date().getFullYear();

  /* ---------- „Więcej” ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('.more>button'); if (!b) return;
    const m = b.parentElement, open = m.toggleAttribute('data-open');
    b.setAttribute('aria-expanded', open);
  });

  /* ---------- nagłówek ---------- */
  const hdr = $('#hdr'), callbar = $('#callbar');
  let lastY = scrollY, ticking = false;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('solid', y > 40);
    hdr.classList.toggle('hide', y > 400 && y > lastY + 4 && !document.body.classList.contains('menu-open'));
    if (y < lastY - 4) hdr.classList.remove('hide');
    callbar.classList.toggle('show', y > innerHeight * .6);
    lastY = y; ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* wskaźnik w menu */
  const nav = $('#nav'), ind = $('.ind', nav), links = $$('a', nav);
  let current = null;
  const moveInd = a => {
    if (!a) { ind.style.opacity = 0; return; }
    ind.style.opacity = 1; ind.style.width = (a.offsetWidth - 28) + 'px';
    ind.style.transform = `translateX(${a.offsetLeft + 14}px)`;
  };
  links.forEach(a => { a.addEventListener('mouseenter', () => moveInd(a)); a.addEventListener('focus', () => moveInd(a)); });
  nav.addEventListener('mouseleave', () => moveInd(current));
  const secs = links.map(a => $(a.getAttribute('href')));
  const navObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    current = links[secs.indexOf(e.target)];
    links.forEach(l => l.classList.toggle('on', l === current));
    if (!nav.matches(':hover')) moveInd(current);
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => s && navObs.observe(s));

  /* ---------- menu mobilne ---------- */
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = open => {
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    menu.classList.toggle('open', open); menu.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('menu-open', open); document.body.style.overflow = open ? 'hidden' : '';
    $$('a', menu).forEach((a, i) => { a.style.transitionDelay = open ? (60 + i * 50) + 'ms' : '0ms'; a.tabIndex = open ? 0 : -1; });
    if (open) $('a', menu).focus();
  };
  $$('a', menu).forEach(a => { a.tabIndex = -1; a.addEventListener('click', () => setMenu(false)); });
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', e => {
    if (!menu.classList.contains('open')) return;
    if (e.key === 'Escape') { setMenu(false); burger.focus(); }
    if (e.key === 'Tab') {
      const f = [burger, ...$$('a', menu)], i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- wejścia sekcji ---------- */
  const rv = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); rv.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => {
    const sib = [...el.parentElement.children].filter(c => c.classList.contains('rv'));
    el.style.transitionDelay = (Math.min(sib.indexOf(el), 6) * 60) + 'ms';
    rv.observe(el);
  });
  const track = $('#track');
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { track.classList.add('in'); o.disconnect(); } }, { threshold: 1 }).observe(track);

  /* przecierka hero: szerokość ostrza */
  const hi = $('.hero-img'); hi.style.setProperty('--w', hi.offsetWidth + 'px');

  /* ---------- przed / po ---------- */
  const ba = $('#ba'), range = $('input', ba);
  const setP = v => ba.style.setProperty('--p', v + '%');
  range.addEventListener('input', () => setP(range.value));
  if (!reduce) {
    new IntersectionObserver((es, o) => {
      if (!es[0].isIntersecting) return; o.disconnect();
      const pts = [[0, 50], [450, 30], [1000, 70], [1500, 50]], t0 = performance.now();
      const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      const step = now => {
        const t = now - t0; let i = pts.findIndex(p => p[0] > t);
        if (i === -1) { setP(50); range.value = 50; return; }
        const [a, b] = [pts[i - 1], pts[i]], k = ease((t - a[0]) / (b[0] - a[0]));
        setP(a[1] + (b[1] - a[1]) * k); requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: .6 }).observe(ba);
  }

  /* ---------- formularz ---------- */
  // DO UZUPEŁNIENIA: endpoint (np. Cloudflare Worker / Formspree). Bez niego otwiera się e-mail z danymi.
  const ENDPOINT = '';
  const form = $('#form');
  const err = (id, msg) => { const f = $('#' + id); const e = $('#e-' + id.slice(2)); if (f) f.setAttribute('aria-invalid', !!msg); if (e) e.textContent = msg || ''; return !msg; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.firma.value) return;
    const tel = form.telefon.value.replace(/\s/g, '');
    let ok = err('f-usl', form.usluga.value ? '' : 'Wybierz usługę.');
    ok = err('f-tel', /^\+?\d{9,12}$/.test(tel) ? '' : 'Podaj numer telefonu, np. 500 600 700.') && ok;
    ok = err('f-ok', $('#f-ok').checked ? '' : 'Zaznacz zgodę na kontakt.') && ok;
    if (!ok) { form.querySelector('[aria-invalid=true]')?.focus(); return; }
    const data = Object.fromEntries(new FormData(form));
    const btn = $('button[type=submit]', form); btn.disabled = true;
    try {
      if (ENDPOINT) {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error();
      } else {
        const s = services.find(x => x.id === data.usluga);
        const body = `Usługa: ${s ? s.name : ''}\nMetraż: ${data.metraz || '-'} m²\nTermin: ${data.termin || '-'}\nTelefon: ${data.telefon}\nUwagi: ${data.uwagi || '-'}`;
        location.href = 'mailto:perfekcyjnaczystoscz@gmail.com?subject=' + encodeURIComponent('Wycena sprzątania') + '&body=' + encodeURIComponent(body);
        $('#ok-txt').textContent = 'Otworzyliśmy Twoją pocztę z gotową wiadomością. Wyślij ją albo zadzwoń: 577 313 847.';
      }
      form.classList.add('sent');
    } catch {
      btn.disabled = false;
      err('f-ok', 'Nie udało się wysłać. Spróbuj ponownie albo zadzwoń: 577 313 847.');
    }
  });
}
