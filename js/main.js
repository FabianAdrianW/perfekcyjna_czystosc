{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const D = JSON.parse($('#data').textContent);
  const T = D.js, R = D.root, services = D.list;
  const pic = (id, sizes, w, h, alt, cls = '') => `<picture><source type="image/webp" srcset="${R}img/context-${id}-600.webp 600w, ${R}img/context-${id}-900.webp 900w" sizes="${sizes}"><img${cls} src="${R}img/context-${id}.jpg" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy"></picture>`;
  const house = '<svg viewBox="0 0 100 80" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 36 50 6 85 36"/><path d="M24 40V72H76V40"/><path d="M68.5 17.5V11.5H77V26"/></g></svg>';
  const ico = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

  /* ---------- usługi: zakres wysuwa się na zdjęciu, karta nie zmienia wysokości ---------- */
  $('#tiles').innerHTML = services.map((s, i) => `
    <article class="tile rv${i === 0 ? ' feat' : ''}">
      <div class="ph">
        ${pic(s.id, i === 0 ? '(min-width: 984px) 50vw, 100vw' : '(min-width: 984px) 25vw, (min-width: 600px) 50vw, 100vw', 900, 1125, s.name)}
        <span class="roof">${house}</span>
        <div class="panel" id="p${i}" role="region" aria-label="${esc(s.name)}: ${esc(T.scopeTitle)}" inert>
          <h4>${esc(T.scopeTitle)}</h4>
          <ul>${s.more.map(m => `<li>${ico('check')}${esc(m)}</li>`).join('')}</ul>
          <p>${esc(T.scopeNote)}</p>
          <button type="button" class="close" aria-label="${esc(T.close)}">${ico('x')}</button>
        </div>
      </div>
      <div class="body">
        <h3>${esc(s.name)}</h3><span class="price">${esc(s.price)}</span>
        <button type="button" class="scope-btn" aria-expanded="false" aria-controls="p${i}">${ico('list')}${esc(T.scope)}</button>
        <p class="desc">${esc(s.desc)}</p>
      </div>
    </article>`).join('');
  const setTile = (t, open) => {
    t.toggleAttribute('data-open', open);
    $('.scope-btn', t).setAttribute('aria-expanded', open);
    $('.panel', t).inert = !open;
  };
  $('#tiles').addEventListener('click', e => {
    const b = e.target.closest('.scope-btn, .close'); if (!b) return;
    const t = b.closest('.tile'), open = b.classList.contains('scope-btn') && !t.hasAttribute('data-open');
    $$('.tile[data-open]').forEach(o => o !== t && setTile(o, false));
    setTile(t, open);
    (open ? $('.close', t) : $('.scope-btn', t)).focus({ preventScroll: true });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { const t = $('.tile[data-open]'); if (t) { setTile(t, false); $('.scope-btn', t).focus(); } } });

  /* ---------- cennik: lista ze zdjęciami + podgląd ---------- */
  $('#plist').innerHTML = services.map((s, i) => `
    <div class="prow${i === 0 ? ' on' : ''}" data-i="${i}" tabindex="0">
      <span class="th">${pic(s.id, '72px', 600, 750, '')}</span>
      <div><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p></div>
      <b>${esc(s.price)}</b>
    </div>`).join('');
  const prev = $('#preview');
  prev.innerHTML = services.map((s, i) => pic(s.id, '40vw', 900, 1125, '', ` class="${i === 0 ? 'on' : ''}"`)).join('') + `<span>${esc(services[0].name)} · ${esc(services[0].price)}</span>`;
  const rows = $$('.prow'), pimgs = $$('img', prev), plabel = $('span', prev);
  const setRow = i => {
    rows.forEach((r, k) => r.classList.toggle('on', k === i));
    pimgs.forEach((im, k) => im.classList.toggle('on', k === i));
    plabel.textContent = `${services[i].name} · ${services[i].price}`;
  };
  rows.forEach((r, i) => { r.addEventListener('mouseenter', () => setRow(i)); r.addEventListener('focus', () => setRow(i)); });

  /* ---------- FAQ ---------- */
  $('#faqlist').innerHTML = D.faq.map((q, i) => `<div class="more"><button type="button" aria-expanded="false" aria-controls="f${i}">${esc(q[0])}<span class="pm" aria-hidden="true"></span></button><div class="bd" id="f${i}"><div><p>${esc(q[1])}</p></div></div></div>`).join('');
  $('#faqlist').addEventListener('click', e => {
    const b = e.target.closest('.more>button'); if (!b) return;
    b.setAttribute('aria-expanded', b.parentElement.toggleAttribute('data-open'));
  });
  $('#f-usl').insertAdjacentHTML('beforeend', services.map(s => `<option value="${s.id}">${esc(s.name)} (${esc(s.price)})</option>`).join(''));
  $('#y').textContent = new Date().getFullYear();

  /* ---------- nagłówek ---------- */
  const hdr = $('#hdr'), callbar = $('#callbar'), steps = $('#steps');
  let lastY = scrollY, ticking = false;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('solid', y > 40);
    if (y > 400 && y > lastY + 4 && !document.body.classList.contains('menu-open')) hdr.classList.add('hide');
    if (y < lastY - 4) hdr.classList.remove('hide');
    callbar.classList.toggle('show', y > innerHeight * .6);
    // oś „Jak to działa” wypełnia się przy przewijaniu
    const r = steps.getBoundingClientRect(), p = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height));
    steps.style.setProperty('--prog', reduce ? 1 : p);
    $$('li', steps).forEach(li => li.classList.toggle('on', li.getBoundingClientRect().top < innerHeight * .6));
    lastY = y; ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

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
  const burger = $('#burger'), menu = $('#menu'), mlinks = $$('a', menu);
  const setMenu = open => {
    burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? burger.dataset.close : burger.dataset.open);
    menu.classList.toggle('open', open); menu.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('menu-open', open); document.body.style.overflow = open ? 'hidden' : '';
    mlinks.forEach((a, i) => { a.style.transitionDelay = open ? (60 + i * 45) + 'ms' : '0ms'; a.tabIndex = open ? 0 : -1; });
    if (open) mlinks[0].focus();
  };
  mlinks.forEach(a => { a.tabIndex = -1; a.addEventListener('click', () => setMenu(false)); });
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', e => {
    if (!menu.classList.contains('open')) return;
    if (e.key === 'Escape') { setMenu(false); burger.focus(); }
    if (e.key === 'Tab') {
      const f = [burger, ...mlinks], i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ---------- wejścia ---------- */
  const rv = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); rv.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach(el => {
    const sib = [...el.parentElement.children].filter(c => c.classList.contains('rv'));
    el.style.transitionDelay = (Math.min(sib.indexOf(el), 6) * 60) + 'ms';
    rv.observe(el);
  });
  const hi = $('.hero-img'); hi.style.setProperty('--w', hi.offsetWidth + 'px');

  /* ---------- przed / po ---------- */
  const ba = $('#ba'), range = $('input', ba);
  const setP = v => ba.style.setProperty('--p', v + '%');
  range.addEventListener('input', () => setP(range.value));
  if (!reduce) {
    const baObs = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return; baObs.disconnect();
      const pts = [[0, 50], [500, 22], [1150, 78], [1700, 50]], t0 = performance.now();
      const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      const step = now => {
        const t = now - t0, i = pts.findIndex(p => p[0] > t);
        if (i === -1) { setP(50); range.value = 50; return; }
        const a = pts[i - 1], b = pts[i], k = ease((t - a[0]) / (b[0] - a[0]));
        setP(a[1] + (b[1] - a[1]) * k); requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: .55 });
    baObs.observe(ba);
  }

  /* ---------- formularz ---------- */
  // DO UZUPEŁNIENIA: endpoint (np. Cloudflare Worker / Formspree). Bez niego otwiera się e-mail z danymi.
  const ENDPOINT = '';
  const form = $('#form');
  const err = (id, msg) => { const f = $('#' + id), e = $('#e-' + id.slice(2)); if (f) f.setAttribute('aria-invalid', !!msg); if (e) e.textContent = msg || ''; return !msg; };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.firma.value) return;
    const tel = form.telefon.value.replace(/[\s-]/g, '');
    let ok = err('f-usl', form.usluga.value ? '' : T.errService);
    ok = err('f-tel', /^\+?\d{9,12}$/.test(tel) ? '' : T.errPhone) && ok;
    ok = err('f-ok', $('#f-ok').checked ? '' : T.errConsent) && ok;
    if (!ok) { form.querySelector('[aria-invalid=true]')?.focus(); return; }
    const data = Object.fromEntries(new FormData(form));
    const btn = $('button[type=submit]', form); btn.disabled = true;
    try {
      if (ENDPOINT) {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, lang: document.documentElement.lang }) });
        if (!r.ok) throw new Error();
      } else {
        const s = services.find(x => x.id === data.usluga);
        const body = `${T.lService}: ${s ? s.name : ''}\n${T.lArea}: ${data.metraz || '-'} m²\n${T.lDate}: ${data.termin || '-'}\n${T.lPhone}: ${data.telefon}\n${T.lNotes}: ${data.uwagi || '-'}`;
        location.href = 'mailto:perfekcyjnaczystoscz@gmail.com?subject=' + encodeURIComponent(T.mailSubject) + '&body=' + encodeURIComponent(body);
        $('#ok-txt').textContent = T.mailOk;
      }
      form.classList.add('sent');
    } catch {
      btn.disabled = false;
      err('f-ok', T.errSend);
    }
  });
}
