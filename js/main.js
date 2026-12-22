{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = matchMedia('(min-width: 61.5em)');
  const D = JSON.parse($('#data').textContent), T = D.js;
  $('#y').textContent = new Date().getFullYear();

  /* ---------- usługi: na komputerze zawsze jeden otwarty kadr, na telefonie lista ---------- */
  const strips = $$('.strip');
  const setStrip = (s, open) => { s.toggleAttribute('data-open', open); $('.hit', s).setAttribute('aria-expanded', open); };
  const openOnly = s => strips.forEach(o => setStrip(o, o === s));
  let stripTimer;
  strips.forEach(s => {
    const hit = $('.hit', s);
    s.addEventListener('pointerenter', e => {
      if (!wide.matches || e.pointerType !== 'mouse') return;
      clearTimeout(stripTimer); stripTimer = setTimeout(() => openOnly(s), 90);
    });
    s.addEventListener('pointerleave', () => clearTimeout(stripTimer));
    hit.addEventListener('focus', () => { if (wide.matches && hit.matches(':focus-visible')) openOnly(s); });
    hit.addEventListener('click', () => wide.matches ? openOnly(s) : setStrip(s, !s.hasAttribute('data-open')));
  });
  const fitStrips = () => wide.matches ? openOnly($('.strip[data-open]') || strips[0]) : strips.forEach(s => setStrip(s, false));
  wide.addEventListener('change', fitStrips); fitStrips();
  $('#strips').addEventListener('click', e => {
    const a = e.target.closest('[data-service]'); if (a) $('#f-usl').value = a.dataset.service;
  });

  /* ---------- nagłówek ---------- */
  const hdr = $('#hdr'), callbar = $('#callbar'), steps = $('#steps'), stepItems = $$('li', steps);
  let hoverStep = false, noteIdx = -1, noteTimer;
  const note = document.createElement('p'); note.className = 'flow-note'; note.setAttribute('aria-hidden', 'true');
  steps.after(note);
  const setNote = k => {
    if (k === noteIdx) return; noteIdx = k;
    const txt = $('.sd', stepItems[k]).textContent;
    if (!note.textContent || reduce) { note.textContent = txt; return; }
    clearTimeout(noteTimer); note.classList.add('sw');
    noteTimer = setTimeout(() => { note.textContent = txt; note.classList.remove('sw'); }, 180);
  };
  const setStep = n => { stepItems.forEach((li, k) => { li.classList.toggle('on', reduce || k <= n); li.classList.toggle('now', k === Math.max(n, 0)); }); setNote(Math.max(n, 0)); };
  stepItems.forEach((li, k) => li.addEventListener('mouseenter', () => { hoverStep = true; setStep(k); }));
  steps.addEventListener('mouseleave', () => { hoverStep = false; onScroll(); });
  const how = $('#jak'), dark = $$('[data-dark]'), contact = $('#kontakt');
  let lastY = scrollY, ticking = false;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('solid', y > 40);
    if (y > 400 && y > lastY + 4 && !document.body.classList.contains('menu-open')) hdr.classList.add('hide');
    if (y < lastY - 4) hdr.classList.remove('hide');
    callbar.classList.toggle('show', y > innerHeight * .6 && contact.getBoundingClientRect().top > innerHeight * .7);
    hdr.classList.toggle('night', dark.some(d => { const r = d.getBoundingClientRect(); return r.top <= 32 && r.bottom > 32; }));
    // „Jak to działa”: kontur domu rysuje się razem z krokami
    const r = how.getBoundingClientRect(), run = r.height - innerHeight;
    const p = reduce || run < innerHeight * .5 ? 5 : Math.min(5, .35 + Math.max(0, -r.top / run) * 5.3);
    how.style.setProperty('--p', p.toFixed(3));
    if (!hoverStep) setStep(Math.min(4, Math.floor(p)));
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
    document.body.classList.toggle('menu-open', open); hdr.classList.toggle('menu-on', open); document.body.style.overflow = open ? 'hidden' : '';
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

  /* ---------- elementy, które reagują raz, gdy je widać ---------- */
  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('seen'); seen.unobserve(e.target); }
  }), { threshold: .35 });
  $$('.quotes figure, .about-img').forEach(el => seen.observe(el));

  /* ---------- przetrzyj salon: ściereczka ściera zdjęcie „przed” z płótna ---------- */
  const box = $('#wipe'), cv = $('canvas', box), cx = cv.getContext('2d'), cloth = $('.cloth', box);
  const mess = $('.mess img', box), wbtn = $('#wipe-btn'), done = $('.wipe-done', box);
  const GX = 24, GY = 14;
  let W = 0, H = 0, R = 0, cells, hits = 0, last = null, brush, raf = 0, demoed = false, tilt = 0;
  const paint = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = box.clientWidth; H = box.clientHeight; R = Math.max(44, Math.min(W * .075, 110));
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // to samo kadrowanie co object-fit: cover; object-position: 50% 72%
    const k = Math.max(W / mess.naturalWidth, H / mess.naturalHeight), w = mess.naturalWidth * k, h = mess.naturalHeight * k;
    cx.globalCompositeOperation = 'source-over';
    cx.drawImage(mess, (W - w) * .5, (H - h) * .72, w, h);
    brush = document.createElement('canvas'); brush.width = brush.height = R * 2;
    const b = brush.getContext('2d'), g = b.createRadialGradient(R, R, R * .55, R, R, R);
    g.addColorStop(0, '#000'); g.addColorStop(1, 'transparent'); b.fillStyle = g; b.fillRect(0, 0, R * 2, R * 2);
    cx.globalCompositeOperation = 'destination-out';
    cells = new Uint8Array(GX * GY); hits = 0; last = null;
  };
  const setClean = on => {
    box.classList.toggle('clean', on); if (on) box.classList.remove('on');
    done.textContent = on ? box.dataset.done : '';
    wbtn.textContent = on ? wbtn.dataset.reset : wbtn.dataset.auto;
  };
  const wipeTo = (x, y) => {
    const from = last || { x, y }, dx = x - from.x, dy = y - from.y, n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / (R * .22)));
    for (let i = 1; i <= n; i++) cx.drawImage(brush, from.x + dx * i / n - R, from.y + dy * i / n - R);
    for (let c = 0; c < cells.length; c++) {
      if (cells[c]) continue;
      const px = (c % GX + .5) * W / GX, py = ((c / GX | 0) + .5) * H / GY;
      const t = Math.max(0, Math.min(1, ((px - from.x) * dx + (py - from.y) * dy) / (dx * dx + dy * dy || 1)));
      if (Math.hypot(px - from.x - dx * t, py - from.y - dy * t) < R * .85) { cells[c] = 1; hits++; }
    }
    tilt += (Math.max(-28, Math.min(28, dx * .9)) - tilt) * .25;
    cloth.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) rotate(${tilt.toFixed(1)}deg)`;
    last = { x, y };
    if (hits > cells.length * .74) { stop(); setClean(true); }
  };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  // zygzak: rows przejść, tylko część wysokości w pokazie
  const auto = (x0, x1, y0, y1, rows, ms) => {
    stop(); last = null; box.classList.add('on');
    const t0 = performance.now();
    const step = now => {
      const t = Math.min(1, (now - t0) / ms), k = t * rows, i = Math.min(rows - 1, Math.floor(k)), f = k - i;
      const e = .5 - Math.cos(Math.PI * f) / 2, u = i % 2 ? 1 - e : e;
      raf = requestAnimationFrame(step);
      wipeTo((x0 + (x1 - x0) * u) * W, (y0 + (y1 - y0) * (i + f) / rows) * H);
      if (t === 1 && raf) { stop(); box.classList.remove('on'); last = null; }
    };
    raf = requestAnimationFrame(step);
  };
  const startWipe = () => {
    paint(); box.classList.add('live');
    const at = e => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const off = () => { if (!raf) { box.classList.remove('on'); last = null; } };
    box.addEventListener('pointermove', e => {
      if (box.classList.contains('clean')) return;
      if (raf) { stop(); last = null; }
      demoed = true; box.classList.add('on'); wipeTo(...at(e));
    });
    box.addEventListener('pointerleave', off); box.addEventListener('pointercancel', off); box.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') off(); });
    wbtn.addEventListener('click', () => {
      demoed = true;
      if (box.classList.contains('clean')) { paint(); setClean(false); return; }
      if (reduce) { setClean(true); return; }
      auto(-.02, 1.02, .02, 1, Math.max(4, Math.ceil(H / (R * 1.35))), 2600);
    });
    let ww = W;
    new ResizeObserver(() => {
      if (box.clientWidth === ww && Math.abs(box.clientHeight - H) < 120) return;
      ww = box.clientWidth; stop(); box.classList.remove('on'); paint();
    }).observe(box);
    if (!reduce) {
      const demo = new IntersectionObserver(es => {
        if (!es[0].isIntersecting) return; demo.disconnect();
        if (!demoed) auto(.36, .72, .5, .86, 3, 1700);
      }, { threshold: .6 });
      demo.observe(box);
    }
  };
  const near = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return; near.disconnect();
    mess.loading = 'eager'; mess.decode().then(startWipe).catch(() => { wbtn.hidden = true; });
  }, { rootMargin: '600px' });
  near.observe(box);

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
        const body = `${T.lService}: ${D.names[data.usluga]}\n${T.lArea}: ${data.metraz || '-'} m²\n${T.lDate}: ${data.termin || '-'}\n${T.lPhone}: ${data.telefon}\n${T.lNotes}: ${data.uwagi || '-'}`;
        location.href = 'mailto:perfekcyjnaczystoscz@gmail.com?subject=' + encodeURIComponent(T.mailSubject) + '&body=' + encodeURIComponent(body);
        $('#ok-h').textContent = T.mailTitle; $('#ok-txt').textContent = T.mailOk;
      }
      form.classList.add('sent');
    } catch {
      btn.disabled = false;
      err('f-ok', T.errSend);
    }
  });
}
