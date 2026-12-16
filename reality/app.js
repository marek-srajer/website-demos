/* Reality Kořínek: header menu, offers filter, detail, calculators, forms.
   All wording comes from window.REALITY (data.js of the page language). */
(() => {
  'use strict';
  const R = window.REALITY;
  const T = R.T, D = T.detail, LST = R.LISTINGS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const grp = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, T.sep);
  const money = (n) => T.pre + grp(n) + T.post;
  const priceText = (l) => money(l.price) + (l.deal === 'pronajem' ? T.perMonth : '');
  const NB = ' ';
  const imgSrc = (name) => (T.code === 'cs' ? '' : '../') + 'img/' + name + '.jpg';

  // ---- header: menu button, language links keep the query string ----
  const btn = $('.menu-btn');
  const head = $('.site-head');
  if (btn) {
    const set = (open) => {
      head.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', () => set(!head.classList.contains('is-open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && head.classList.contains('is-open')) { set(false); btn.focus(); } });
  }
  if (location.search) $$('.lang a').forEach((a) => { a.href += location.search; });

  // ---- shared helpers ----
  const kindLabel = (l) => T.kinds[l.type] + ' · ' + T.deals[l.deal];
  const facts = (l) => [l.area ? grp(l.area) + NB + 'm²' : null, l.layout, l.plot ? T.plotWord + ' ' + grp(l.plot) + NB + 'm²' : null].filter(Boolean).join(' · ');
  function card(l) {
    return `<li class="card panel"><img src="${imgSrc(l.photos[0])}" width="1200" height="800" alt="" loading="lazy">
<div class="card-body"><p class="muted small">${esc(kindLabel(l))}</p>
<h3><a href="nemovitost.html?id=${encodeURIComponent(l.id)}">${esc(l.title)}</a></h3>
<p class="place">${esc(l.place)}</p>
<p class="price">${esc(priceText(l))}</p>
<p class="facts">${esc(facts(l))}</p></div></li>`;
  }
  function fillPrice(select, deal) {
    const keep = select.value;
    const lim = deal === 'pronajem' ? T.rentLimits : T.saleLimits;
    select.innerHTML = `<option value="">${esc(T.anyPrice)}</option>` + lim.map((n) => `<option value="${n}">${esc(T.upTo(money(n)))}</option>`).join('');
    select.value = lim.includes(+keep) ? keep : '';
  }

  // ---- home ----
  const latest = $('[data-latest]');
  if (latest) latest.innerHTML = LST.slice().sort((a, b) => b.added.localeCompare(a.added)).slice(0, 3).map(card).join('');
  const quick = $('[data-quick]');
  if (quick) {
    const deal = $('[name=nabidka]', quick), price = $('[name=cena]', quick);
    deal.addEventListener('change', () => fillPrice(price, deal.value));
    quick.addEventListener('submit', () => { $$('select', quick).forEach((s) => { if (!s.value) s.disabled = true; }); }); // keep the URL short
    window.addEventListener('pageshow', () => $$('select', quick).forEach((s) => { s.disabled = false; }));
  }

  // ---- offers: filter and sort synced with the URL ----
  const filter = $('[data-filter]');
  if (filter) {
    const KEYS = ['druh', 'nabidka', 'cena', 'dispozice', 'razeni'];
    const f = (n) => $('[name=' + n + ']', filter);
    const out = $('#results'), count = $('#count'), empty = $('#empty');
    const sorters = {
      nejnovejsi: (a, b) => b.added.localeCompare(a.added),
      nejlevnejsi: (a, b) => (a.deal === b.deal ? a.price - b.price : a.deal === 'prodej' ? -1 : 1),
      nejdrazsi: (a, b) => (a.deal === b.deal ? b.price - a.price : a.deal === 'prodej' ? -1 : 1),
      nejvetsi: (a, b) => (b.area || b.plot) - (a.area || a.plot), // plots count by plot area
    };
    const fromURL = () => {
      const q = new URLSearchParams(location.search);
      const put = (k, v) => { f(k).value = v; if (f(k).selectedIndex < 0) f(k).value = k === 'razeni' ? 'nejnovejsi' : ''; };
      put('nabidka', q.get('nabidka') || '');
      fillPrice(f('cena'), f('nabidka').value); // price options depend on the deal
      ['druh', 'cena', 'dispozice', 'razeni'].forEach((k) => put(k, q.get(k) || ''));
    };
    const state = () => Object.fromEntries(KEYS.map((k) => [k, f(k).value]));
    const toURL = (s) => {
      const q = new URLSearchParams();
      KEYS.forEach((k) => { if (s[k] && !(k === 'razeni' && s[k] === 'nejnovejsi')) q.set(k, s[k]); });
      history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
      $$('.lang a').forEach((a) => { a.href = a.href.split('?')[0] + (q.toString() ? '?' + q : ''); });
    };
    const render = () => {
      const s = state();
      const list = LST.filter((l) => (!s.druh || l.type === s.druh) && (!s.nabidka || l.deal === s.nabidka) &&
        (!s.cena || ((s.nabidka || l.deal === 'prodej') && l.price <= +s.cena)) && (!s.dispozice || l.layout === s.dispozice)).sort(sorters[s.razeni] || sorters.nejnovejsi);
      out.innerHTML = list.map(card).join('');
      count.textContent = T.count(list.length);
      empty.hidden = list.length > 0;
      out.hidden = list.length === 0;
    };
    fromURL(); render();
    f('nabidka').addEventListener('change', () => fillPrice(f('cena'), f('nabidka').value));
    filter.addEventListener('change', () => { const s = state(); toURL(s); render(); });
    filter.addEventListener('submit', (e) => e.preventDefault());
    $('#reset').addEventListener('click', () => { filter.reset(); fillPrice(f('cena'), ''); toURL(state()); render(); f('druh').focus(); });
  }

  // ---- forms: validate, show thanks, send nothing ----
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const PHONE = /^(\+|00)?\d{9,14}$/;
  function check(el) {
    const v = el.value.trim();
    if (el.hasAttribute('data-req') && !v) return T.err.required;
    if (v && el.dataset.kind === 'email' && !EMAIL.test(v)) return T.err.email;
    if (v && el.dataset.kind === 'phone' && !PHONE.test(v.replace(/[\s()-]/g, ''))) return T.err.phone;
    if (el.dataset.kind === 'number' && !(Number(v) > 0)) return T.err.number;
    return '';
  }
  function validate(form) {
    let first = null;
    $$('.field', form).forEach((fld) => {
      const el = $('input, select, textarea', fld);
      if (!el) return;
      const old = $('.err', fld); if (old) old.remove();
      const msg = check(el);
      el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby');
      if (!msg) return;
      const p = document.createElement('p');
      p.className = 'err'; p.id = el.id + '-err'; p.textContent = T.err.errPrefix + msg;
      fld.appendChild(p);
      el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', p.id);
      first = first || el;
    });
    if (first) first.focus();
    return !first;
  }
  function bindForm(form) {
    form.addEventListener('input', (e) => {
      const fld = e.target.closest('.field'), err = fld && $('.err', fld);
      if (err) { err.remove(); e.target.removeAttribute('aria-invalid'); e.target.removeAttribute('aria-describedby'); }
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate(form)) return;
      if (form.matches('[data-estimate]')) return estimate(form);
      const name = ($('[name=name]', form).value || '').trim();
      const th = form.nextElementSibling;
      form.hidden = true;
      th.textContent = T.thanks(name);
      th.hidden = false;
      th.focus();
    });
  }
  $$('[data-form], [data-estimate]').forEach(bindForm);

  // ---- estimate (prodat.html): fixed constants, price per m² of floor (plot) area ----
  const EST = { base: { byt: 78000, dum: 52000, chalupa: 28000, pozemek: 1800 }, cond: { novy: 1.12, dobry: 1, puvodni: 0.86, oprava: 0.7 }, loc: { mesto: 1.18, okraj: 1, vesnice: 0.82 }, spread: 0.08 };
  const round10k = (n) => Math.round(n / 10000) * 10000;
  function estimate(form) {
    const v = (n) => $('[name=' + n + ']', form).value;
    const mid = Number(v('area')) * EST.base[v('kind')] * EST.cond[v('cond')] * EST.loc[v('loc')];
    const lo = round10k(mid * (1 - EST.spread)), hi = round10k(mid * (1 + EST.spread));
    const out = $('#est-result');
    out.innerHTML = `<h3>${esc(T.est.result)}</h3><p class="big">${esc(T.est.range(money(lo), money(hi)))}</p><p class="muted">${esc(T.est.note)}</p>`;
    out.hidden = false;
  }

  // ---- detail ----
  const root = $('[data-detail]');
  if (root) renderDetail();
  function renderDetail() {
    const id = new URLSearchParams(location.search).get('id');
    const l = LST.find((x) => x.id === id);
    if (!l) {
      document.title = D.notFoundTitle + ' | ' + T.brand;
      root.innerHTML = `<h1>${esc(D.notFoundTitle)}</h1><div class="kota" aria-hidden="true"></div><p class="lead">${esc(D.notFoundText)}</p><p><a class="btn" href="nabidka.html">${esc(D.notFoundLink)}</a></p>`;
      return;
    }
    document.title = l.title + ' | ' + T.brand;
    const rent = l.deal === 'pronajem';
    const rows = [[D.area, l.area && grp(l.area) + NB + 'm²'], [D.plot, l.plot && grp(l.plot) + NB + 'm²'], [D.layout, l.layout], [D.floor, l.floor], [D.cond, l.cond], [D.own, l.own], [D.added, T.date(l.added)]].filter((r) => r[1]);
    const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
    const penb = l.penb
      ? `<div class="penb" role="img" aria-label="${esc(D.penbLabel(l.penb))}">${letters.map((c) => `<span class="penb-${c}${c === l.penb ? ' is-on' : ''}">${c}</span>`).join('')}</div>`
      : `<p class="muted small">${esc(T.noPenb)}</p>`;
    const person = T.people[l.agent];
    root.innerHTML = `
<p><a class="back" href="nabidka.html">${esc(D.back)}</a></p>
<h1>${esc(l.title)}</h1>
<p class="place">${esc(l.place)} · ${esc(kindLabel(l))}</p>
<div class="detail-top">
  <div class="gallery" id="gallery" role="group" aria-label="${esc(D.gallery)}"></div>
  <aside class="panel buy">
    <p class="muted small">${esc(D.price)}</p>
    <p class="price-big">${esc(priceText(l))}</p>
    <div class="kota" aria-hidden="true"></div>
    <h2 class="h3">${esc(D.params)}</h2>
    <dl class="params">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    <h2 class="h3">${esc(D.penb)}</h2>
    ${penb}
  </aside>
</div>
<div class="two block">
  <section aria-labelledby="likes-h"><div class="sec-head"><h2 id="likes-h">${esc(D.likes)}</h2><div class="kota" aria-hidden="true"></div></div><ul class="tick">${l.likes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
  <section aria-labelledby="watch-h"><div class="sec-head"><h2 id="watch-h">${esc(D.watch)}</h2><div class="kota" aria-hidden="true"></div></div><ul class="warn">${l.watch.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
</div>
<section class="block" aria-labelledby="desc-h"><div class="sec-head"><h2 id="desc-h">${esc(D.desc)}</h2><div class="kota" aria-hidden="true"></div></div><p class="measure">${esc(l.desc)}</p></section>
<section class="block" aria-labelledby="calc-h">${rent ? rentBlock(l) : mortBlock(l)}</section>
<section class="block two" aria-labelledby="view-h">
  <div class="panel agent"><h2 class="h3">${esc(D.agent)}</h2>
    <div class="person"><span class="avatar" aria-hidden="true">${esc(person.ini)}</span><div><p class="name">${esc(person.name)}</p><p><a href="tel:${T.phoneHref}">${esc(T.phone)}</a><br><a href="mailto:${T.email}">${esc(T.email)}</a></p></div></div></div>
  <div><div class="sec-head"><h2 id="view-h">${esc(D.viewing)}</h2><div class="kota" aria-hidden="true"></div></div><p>${esc(D.viewingLead)}</p>${viewForm()}</div>
</section>`;
    gallery(l);
    bindForm($('#view-form'));
    if (!rent) mortgage();
  }

  function rentBlock(l) {
    const total = l.extra ? money(l.price + l.extra) + T.perMonth : D.totalFrom(money(l.price));
    return `<div class="sec-head"><h2 id="calc-h">${esc(D.rentTitle)}</h2><div class="kota" aria-hidden="true"></div></div>
<dl class="panel costs"><div><dt>${esc(D.rent)}</dt><dd>${esc(money(l.price))}</dd></div>
<div><dt>${esc(D.extra)}</dt><dd>${esc(l.extra ? money(l.extra) : l.extraNote)}</dd></div>
<div class="total"><dt>${esc(D.total)}</dt><dd>${esc(total)}</dd></div></dl>
<p class="muted">${esc(D.rentNote)}</p>`;
  }
  function mortBlock(l) {
    const M = T.mort;
    const num = (id, label, val, min, max, step) => `<div class="field"><label for="${id}">${esc(label)}</label><input id="${id}" type="number" inputmode="decimal" min="${min}" max="${max}" step="${step}" value="${val}"></div>`;
    return `<div class="sec-head"><h2 id="calc-h">${esc(M.title)}</h2><div class="kota" aria-hidden="true"></div></div>
<p>${esc(M.lead)}</p>
<div class="panel mort">
  <div class="mort-in">${num('m-price', M.price, l.price, 100000, 100000000, 10000)}${num('m-down', M.down, 20, 0, 90, 1)}${num('m-rate', M.rate, 4.9, 0, 20, 0.1)}${num('m-years', M.years, 30, 1, 40, 1)}</div>
  <div class="mort-out" aria-live="polite"><p class="muted small">${esc(M.monthly)}</p><p class="big" id="m-monthly"></p><p class="muted" id="m-detail"></p></div>
</div>
<p class="muted">${esc(M.note)}</p>`;
  }
  function mortgage() {
    const g = (id) => $('#' + id);
    const calc = () => {
      const price = +g('m-price').value, down = +g('m-down').value, rate = +g('m-rate').value, years = +g('m-years').value;
      const ok = price > 0 && down >= 0 && down < 100 && rate >= 0 && rate <= 30 && years >= 1 && years <= 50;
      if (!ok) { g('m-monthly').textContent = '–'; g('m-detail').textContent = T.mort.invalid; return; }
      const P = price - price * down / 100, r = rate / 100 / 12, n = years * 12;
      const pay = r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n));
      g('m-monthly').textContent = money(pay) + T.perMonth;
      g('m-detail').textContent = `${T.mort.loan}: ${money(P)} · ${T.mort.downAmt}: ${money(price * down / 100)}`;
    };
    $$('.mort input').forEach((i) => i.addEventListener('input', calc));
    calc();
  }

  function viewForm() {
    const F = T.form;
    const f = (id, key, type, o = '') => `<div class="field"><label for="${id}">${esc(F[key])}${o.includes('req') ? ` <span class="req">${esc(F.req)}</span>` : ''}</label><input id="${id}" name="${key}" type="${type}"${o.includes('req') ? ' data-req' : ''}${type === 'email' ? ' data-kind="email" autocomplete="email" inputmode="email"' : ''}${type === 'tel' ? ' data-kind="phone" autocomplete="tel" inputmode="tel"' : ''}${key === 'name' ? ' autocomplete="name"' : ''}></div>`;
    return `<form class="panel form" id="view-form" data-form novalidate>${f('v-name', 'name', 'text', 'req')}${f('v-email', 'email', 'email', 'req')}${f('v-phone', 'phone', 'tel')}${f('v-time', 'time', 'text')}
<div class="form-foot"><button class="btn" type="submit">${esc(F.send)}</button><p class="muted">${esc(F.demo)}</p></div></form><div class="panel thanks" data-thanks hidden role="status" tabindex="-1"></div>`;
  }

  function gallery(l) {
    const box = $('#gallery'), n = l.photos.length;
    let i = 0;
    const alt = (k) => R.ALT[l.photos[k]];
    box.innerHTML = `<div class="g-main"><img id="g-img" src="${imgSrc(l.photos[0])}" width="1200" height="800" alt="${esc(alt(0))}">
${n > 1 ? `<button type="button" class="g-btn g-prev" aria-label="${esc(D.prev)}"><span aria-hidden="true">&lsaquo;</span></button><button type="button" class="g-btn g-next" aria-label="${esc(D.next)}"><span aria-hidden="true">&rsaquo;</span></button><p class="g-count" id="g-count" aria-live="polite">${esc(D.of(1, n))}</p>` : ''}</div>
${n > 1 ? `<ul class="g-thumbs">${l.photos.map((p, k) => `<li><button type="button" data-i="${k}" aria-label="${esc(D.thumb(k + 1, n))}"><img src="${imgSrc(p)}" width="1200" height="800" alt=""></button></li>`).join('')}</ul>` : ''}`;
    if (n < 2) return;
    const go = (k) => {
      i = (k + n) % n;
      const im = $('#g-img'); im.src = imgSrc(l.photos[i]); im.alt = alt(i);
      $('#g-count').textContent = D.of(i + 1, n);
      $$('.g-thumbs button', box).forEach((b, j) => { if (j === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    };
    $('.g-prev', box).addEventListener('click', () => go(i - 1));
    $('.g-next', box).addEventListener('click', () => go(i + 1));
    $$('.g-thumbs button', box).forEach((b) => b.addEventListener('click', () => go(+b.dataset.i)));
    document.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); } else if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    });
    go(0);
  }
})();
