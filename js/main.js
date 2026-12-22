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
    const a = e.target.closest('[data-service]'); if (a) { const u = $('#form').usluga; u.value = a.dataset.service; u.dispatchEvent(new Event('change')); }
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
  $$('.quotes figure, .about-img, #form').forEach(el => seen.observe(el));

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
  const lang = document.documentElement.lang;
  const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html) n.innerHTML = html; return n; };
  const CHEV = '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
  // pole otwierane: przycisk w zdaniu + panel; prawdziwe pole zostaje w formularzu i trzyma wartość
  const makePick = (field, label, pop) => {
    const id = field.id, ctl = el('span', 'ctl'), btn = el('button', 'pick empty', '<span></span>' + CHEV), txt = btn.firstChild;
    btn.type = 'button'; btn.setAttribute('aria-expanded', false); btn.setAttribute('aria-controls', pop.id);
    txt.id = 'v-' + id.slice(2); btn.setAttribute('aria-labelledby', `${label} ${txt.id}`);
    const d = field.getAttribute('aria-describedby'); if (d) btn.setAttribute('aria-describedby', d);
    field.before(ctl); field.id = id + '-n'; field.hidden = true; btn.id = id; ctl.append(btn, pop, field);
    const show = open => {
      if (open === pop.classList.contains('open')) return;
      if (open) {
        // panel nie wychodzi poza prawą krawędź formularza
        const c = ctl.getBoundingClientRect(), f = form.getBoundingClientRect();
        pop.style.setProperty('--dx', Math.max(f.left - c.left, Math.min(0, f.right - c.left - pop.offsetWidth)) + 'px');
      }
      pop.classList.toggle('open', open); btn.setAttribute('aria-expanded', open);
      if (open) requestAnimationFrame(() => {
        const over = pop.getBoundingClientRect().bottom + 16 - innerHeight;
        if (over > 0) scrollBy({ top: Math.min(over, btn.getBoundingClientRect().top - 90), behavior: reduce ? 'auto' : 'smooth' });
      });
    };
    const text = (t, empty) => {
      const set = () => { txt.textContent = t; btn.classList.toggle('empty', empty); btn.classList.remove('sw'); };
      if (reduce || !txt.textContent || txt.textContent === t) set(); else { btn.classList.add('sw'); setTimeout(set, 150); }
    };
    document.addEventListener('pointerdown', e => { if (!ctl.contains(e.target)) show(false); });
    ctl.addEventListener('focusout', e => { if (e.relatedTarget && !ctl.contains(e.relatedTarget)) show(false); });
    ctl.addEventListener('keydown', e => { if (e.key === 'Escape' && pop.classList.contains('open')) { e.preventDefault(); show(false); btn.focus(); } });
    return { btn, show, text, isOpen: () => pop.classList.contains('open') };
  };

  /* lista usług */
  const usl = form.usluga, ids = Object.keys(D.names), choose = usl.options[0].textContent;
  const opts = el('div', 'pop opts'), ul = el('ul'), pics = el('div', 'pics');
  opts.id = 'p-usl'; ul.id = 'lb-usl'; ul.setAttribute('role', 'listbox'); ul.setAttribute('aria-labelledby', 'l-usl'); pics.setAttribute('aria-hidden', 'true');
  const items = ids.map((k, i) => {
    const li = el('li', '', '<span></span><b></b>');
    li.id = 'o-' + k; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', false); li.style.setProperty('--i', i);
    li.firstChild.textContent = D.names[k]; li.lastChild.textContent = D.prices[k];
    ul.append(li); return li;
  });
  opts.append(ul, pics);
  const S = makePick(usl, 'l-usl', opts); let at = 0, shots;
  S.btn.setAttribute('role', 'combobox'); S.btn.setAttribute('aria-haspopup', 'listbox'); S.btn.setAttribute('aria-controls', 'lb-usl');
  const setAt = n => {
    at = (n + ids.length) % ids.length;
    items.forEach((li, i) => li.classList.toggle('at', i === at));
    if (S.isOpen()) S.btn.setAttribute('aria-activedescendant', items[at].id);
    if (shots) shots.forEach((im, i) => im.classList.toggle('on', i === at));
  };
  const openList = () => {
    if (!shots) { shots = ids.map(k => { const im = new Image(); im.alt = ''; im.src = `${D.root}img/context-${k}-600.webp`; return im; }); pics.append(...shots); pics.offsetWidth; }
    S.show(true); setAt(Math.max(0, ids.indexOf(usl.value)));
  };
  const closeList = () => { S.show(false); S.btn.removeAttribute('aria-activedescendant'); };
  const pickAt = n => { usl.value = ids[n]; usl.dispatchEvent(new Event('change')); closeList(); };
  S.btn.addEventListener('click', () => S.isOpen() ? closeList() : openList());
  items.forEach((li, i) => {
    li.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && at !== i) setAt(i); });
    li.addEventListener('pointerdown', e => e.preventDefault());
    li.addEventListener('click', () => { pickAt(i); S.btn.focus({ preventScroll: true }); });
  });
  let typed = '', typedT;
  S.btn.addEventListener('keydown', e => {
    const open = S.isOpen(), k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); open ? setAt(at + (k === 'ArrowDown' ? 1 : -1)) : openList(); }
    else if (open && (k === 'Home' || k === 'End')) { e.preventDefault(); setAt(k === 'Home' ? 0 : ids.length - 1); }
    else if (open && (k === 'Enter' || k === ' ')) { e.preventDefault(); pickAt(at); }
    else if (open && k === 'Tab') pickAt(at);
    else if (k.length === 1 && k !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      clearTimeout(typedT); typed += k.toLocaleLowerCase(lang); typedT = setTimeout(() => typed = '', 700);
      const n = ids.findIndex(d => D.names[d].toLocaleLowerCase(lang).startsWith(typed));
      if (n >= 0) { if (!open) openList(); setAt(n); }
    }
  });
  const syncUsl = () => {
    S.text(usl.value ? D.names[usl.value].toLocaleLowerCase(lang) : choose, !usl.value);
    items.forEach((li, i) => li.setAttribute('aria-selected', ids[i] === usl.value));
    if (usl.value) err('f-usl', '');
    house();
  };
  usl.addEventListener('change', syncUsl);

  /* kalendarz */
  const term = form.termin; term.type = 'text';
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const day = (y, m, d) => new Date(y, m, d, 12);
  const fmt = o => new Intl.DateTimeFormat(lang, o), fMonth = fmt({ month: 'long', year: 'numeric' }), fDay = fmt({ weekday: 'long', day: 'numeric', month: 'long' }), fShort = fmt({ weekday: 'short', day: 'numeric', month: 'long' }), fWk = fmt({ weekday: 'short' });
  const now = new Date(), today = day(now.getFullYear(), now.getMonth(), now.getDate());
  let view = day(today.getFullYear(), today.getMonth(), 1);
  const cal = el('div', 'pop cal', `<header><button type="button">${CHEV}</button><strong aria-live="polite"></strong><button type="button">${CHEV}</button></header><div class="wk" aria-hidden="true"></div><div class="days"></div><button type="button" class="clear"></button>`);
  cal.id = 'p-term'; cal.setAttribute('role', 'dialog'); cal.setAttribute('aria-labelledby', 'l-term');
  const [prev, next] = $$('header button', cal), days = $('.days', cal), clear = $('.clear', cal);
  prev.setAttribute('aria-label', T.prev); next.setAttribute('aria-label', T.next); clear.textContent = T.clear;
  $('.wk', cal).append(...[...Array(7)].map((_, i) => { const s = el('span'); s.textContent = fWk.format(day(2024, 0, 1 + i)).replace('.', ''); return s; }));
  const C = makePick(term, 'l-term', cal); C.btn.setAttribute('aria-haspopup', 'dialog');
  const draw = (dir, focus) => {
    const y = view.getFullYear(), m = view.getMonth(), n = new Date(y, m + 1, 0).getDate();
    $('strong', cal).textContent = fMonth.format(view).replace(/ (г|р|r)\.$/, '');
    prev.disabled = view <= today;
    days.replaceChildren(...[...Array(n)].map((_, i) => {
      const d = day(y, m, i + 1), b = el('button', +d === +today ? 'today' : '');
      b.type = 'button'; b.textContent = i + 1; b.dataset.d = iso(d); b.disabled = d < today; b.tabIndex = -1;
      b.setAttribute('aria-label', fDay.format(d)); b.setAttribute('aria-pressed', iso(d) === term.value);
      return b;
    }));
    days.firstChild.style.gridColumnStart = (view.getDay() + 6) % 7 + 1;
    const stop = $(`[data-d="${focus || term.value}"]`, days) || $('button:not(:disabled)', days);
    if (stop) { stop.tabIndex = 0; if (focus) stop.focus({ preventScroll: true }); }
    days.classList.remove('l', 'r'); if (dir) { days.offsetWidth; days.classList.add(dir < 0 ? 'l' : 'r'); }
  };
  const go = (dir, focus) => { view = day(view.getFullYear(), view.getMonth() + dir, 1); draw(dir, focus); };
  prev.addEventListener('click', () => { go(-1); if (prev.disabled) next.focus(); }); next.addEventListener('click', () => go(1));
  C.btn.addEventListener('click', () => {
    if (C.isOpen()) return C.show(false);
    const d = term.value ? new Date(term.value + 'T12:00') : today; view = day(d.getFullYear(), d.getMonth(), 1);
    draw(); C.show(true); $('[tabindex="0"]', days)?.focus({ preventScroll: true });
  });
  const setDate = v => { term.value = v; C.text(v ? fShort.format(new Date(v + 'T12:00')) : T.anyDate, !v); C.show(false); C.btn.focus({ preventScroll: true }); };
  days.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setDate(b.dataset.d); });
  clear.addEventListener('click', () => setDate(''));
  days.addEventListener('keydown', e => {
    const move = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]; if (!move || !e.target.dataset.d) return;
    e.preventDefault();
    const d = new Date(e.target.dataset.d + 'T12:00'); d.setDate(d.getDate() + move); if (d < today) return;
    const dm = (d.getFullYear() - view.getFullYear()) * 12 + d.getMonth() - view.getMonth();
    if (dm) go(dm, iso(d)); else { e.target.tabIndex = -1; const b = $(`[data-d="${iso(d)}"]`, days); b.tabIndex = 0; b.focus({ preventScroll: true }); }
  });
  C.text(T.pickDate, true);

  /* telefon w grupach po trzy cyfry, domek przy przycisku */
  const telOk = () => /^\+?\d{9,12}$/.test(form.telefon.value.replace(/[\s-]/g, ''));
  const mini = $('#mini'), parts = $$('.d path', mini);
  function house() {
    const ok = [!!usl.value, telOk(), $('#f-ok').checked];
    parts.forEach((p, i) => p.classList.toggle('on', ok[i])); mini.classList.toggle('lit', ok.every(Boolean));
  }
  form.telefon.addEventListener('input', e => {
    const f = e.target;
    if (f.selectionStart === f.value.length && !/^delete/.test(e.inputType || '') && /^[\d ]+$/.test(f.value)) f.value = f.value.replace(/ /g, '').replace(/(\d{3})(?=\d)/g, '$1 ');
    if (telOk()) err('f-tel', ''); house();
  });
  $('#f-ok').addEventListener('change', e => { if (e.target.checked) err('f-ok', ''); house(); });
  $('.say', form).addEventListener('transitionend', () => form.classList.add('set'), { once: true });
  syncUsl();

  function err(id, msg) { const f = $('#' + id), e = $('#e-' + id.slice(2)); if (f) f.setAttribute('aria-invalid', !!msg); if (e) e.textContent = msg || ''; return !msg; }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.firma.value) return;
    let ok = err('f-usl', form.usluga.value ? '' : T.errService);
    ok = err('f-tel', telOk() ? '' : T.errPhone) && ok;
    ok = err('f-ok', $('#f-ok').checked ? '' : T.errConsent) && ok;
    if (!ok) { form.querySelector('[aria-invalid=true]')?.focus(); return; }
    const data = Object.fromEntries(new FormData(form));
    const btn = $('button[type=submit]', form); btn.disabled = true;
    try {
      if (ENDPOINT) {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, lang: document.documentElement.lang }) });
        if (!r.ok) throw new Error();
      } else {
        const body = `${T.lService}: ${D.names[data.usluga]}\n${T.lArea}: ${data.metraz || '-'} m²\n${T.lDate}: ${data.termin ? fDay.format(new Date(data.termin + 'T12:00')) : T.anyDate}\n${T.lPhone}: ${data.telefon}\n${T.lNotes}: ${data.uwagi || '-'}`;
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
