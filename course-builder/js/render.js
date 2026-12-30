// Draws a course page and builds the finished HTML. Text only ever goes in as text, never as HTML.
(function (CB) {
  'use strict';
  const { clean, num, link } = CB;
  const DAYS = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' ');
  const MONTHS = 'January February March April May June July August September October November December'.split(' ');
  const COUNT = 'Zero One Two Three Four Five Six Seven Eight Nine Ten'.split(' ');

  let M = null;      // the course being drawn
  let FINAL = false; // true: the page for your site. false: the page you edit, with its buttons
  let W = {};        // what {date}, {price} and so on stand for
  let used = null;   // drawings on the page, so only their styles are exported

  /* ---------- small helpers ---------- */
  function put(el, kid) {
    if (kid == null || kid === false || kid === '') return;
    if (Array.isArray(kid)) kid.forEach((k) => put(el, k));
    else el.appendChild(typeof kid === 'object' ? kid : document.createTextNode(kid));
  }
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => { if (v != null && v !== false && v !== '') el.setAttribute(k, v === true ? '' : v); });
    kids.forEach((k) => put(el, k));
    return el;
  }
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), M);
  const day = (d) => { const p = d.split('-'); return new Date(Date.UTC(+p[0], p[1] - 1, +p[2])); };
  const clock = (t) => { const hr = +t.slice(0, 2), min = t.slice(3); return (hr % 12 || 12) + (min === '00' ? '' : '.' + min) + (hr < 12 ? ' AM' : ' PM'); };
  const money = (c, n) => (c === 'inr' ? '\u20b9' + n.toLocaleString('en-IN') : '$' + n.toLocaleString('en-US'));
  const discount = (c) => { const now = num(M.price[c]), full = num(M.price[c + 'Full']); return full > now && now ? Math.floor(((full - now) / full) * 100 + 1e-9) : 0; };
  const payLink = (c) => M.price[c === 'inr' ? 'linkInr' : 'linkUsd'];
  const shown = (c) => num(M.price[c]) > 0 && !!link(payLink(c), true);
  const both = () => shown('inr') && shown('usd');
  const on = (id) => M.order.some((o) => o.id === id && o.on);
  const endMs = () => (M.offer.end ? day(M.offer.end).getTime() + (24 * 60 - 330) * 6e4 - 1000 : 0); // 11.59 PM in India
  const endText = () => { const d = day(M.offer.end); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`; };
  const light = (c) => [1, 3, 5].map((i) => { const v = parseInt(c.substr(i, 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const dark = (c) => light(c) < 0.2;

  function words() {
    const b = M.batch, d = b.start ? day(b.start) : null, mods = M.course.mods.length;
    return {
      date: d ? `${DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}` : '',
      days: b.days,
      time: b.t1 ? (b.t2 ? `${clock(b.t1)} to ${clock(b.t2)}` : `From ${clock(b.t1)}`) + ' IST' : '',
      weeks: b.weeks || String(CB.weekCount(M) || ''),
      classes: b.classes, recordings: b.rec,
      price: num(M.price.inr) ? money('inr', num(M.price.inr)) : '', price_usd: num(M.price.usd) ? money('usd', num(M.price.usd)) : '',
      off: discount('inr') ? discount('inr') + '%' : '', offer_ends: M.offer.end ? endText() : '', modules: COUNT[mods] || String(mods)
    };
  }
  const T = (s) => clean(String(s || '').replace(/\{(\w+)\}/g, (a, k) => (Object.prototype.hasOwnProperty.call(W, k) ? W[k] : a)));

  /* ---------- pieces ---------- */
  function text(path, tag, cls) {
    const t = T(get(path));
    if (FINAL && !t) return null;
    const el = h(tag, { class: cls });
    el.textContent = t;
    if (!FINAL) el.setAttribute('data-p', path);
    return el;
  }
  function fillItem(li, t, bold) { // "RBAC: roles and bindings" gets its first part in bold
    li.textContent = '';
    const m = bold && /^([^:]{2,70}):\s(.+)$/.exec(t);
    if (m) { li.appendChild(h('b', null, m[1] + ':')); li.appendChild(document.createTextNode(' ' + m[2])); } else li.textContent = t;
  }
  function list(path, cls) {
    const items = (get(path) || []).filter((x) => !FINAL || T(x));
    if (FINAL && !items.length) return null;
    const ul = h('ul', { class: cls });
    if (!FINAL) ul.setAttribute('data-list', path);
    items.forEach((x) => { const li = h('li'); fillItem(li, T(x), cls === 'ld-topics'); ul.appendChild(li); });
    return ul;
  }
  function anchor(href, cls, kids, out) {
    const url = link(href), a = h('a', { class: cls });
    if (url) a.setAttribute('href', url);
    if (out && url.charAt(0) !== '#') { a.setAttribute('rel', 'noopener noreferrer'); if (out === 'tab' && /^https/.test(url)) a.setAttribute('target', '_blank'); }
    put(a, kids);
    return a;
  }
  const addButton = (label, act) => (FINAL ? null : h('button', { class: 'ed-on', type: 'button', 'data-act': act }, label));
  const tools = (buttons) => (FINAL ? null : h('div', { class: 'ed-bar' }, buttons.map((x) => (x.tagName ? x : h('button', { type: 'button', 'data-act': x[1] }, x[0])))));

  function art(id) {
    if (/^platform-[68]$/.test(id)) return CB.platform(+id.slice(-1));
    const a = CB.findArt(id);
    if (!a) return null;
    const d = CB.readSvg(a.src);
    if (d.error) return null;
    used.set(d.key, d);
    return d.node();
  }

  function price(c, small) {
    const now = num(M.price[c]), full = num(M.price[c + 'Full']), out = [h('strong', null, money(c, now))];
    if (full > now) {
      out.push(' ', h('del', null, h('span', { class: 'ld-sr' }, 'Full price '), money(c, full)));
      if (discount(c) && !small) out.push(' ', h('span', { class: 'ld-save' }, `${discount(c)}% off`));
    }
    return out;
  }
  function payCard(id) {
    const cs = ['inr', 'usd'].filter(shown);
    if (!cs.length) return null;
    const ask = link(M.price.askLink) || !FINAL ? text('price.ask', 'span') : null;
    return h('div', { class: 'ld-card', id }, text('price.title', 'h2'),
      both() ? h('div', { class: 'ld-tog', role: 'group', 'aria-label': 'Where are you paying from?' }, h('label', { for: 'ld-inr' }, 'India (\u20b9)'), h('label', { for: 'ld-usd' }, 'Outside India ($)')) : null,
      cs.map((c) => h('div', { class: both() ? 'ld-' + c : null }, h('p', { class: 'ld-price' }, price(c)), anchor(payLink(c), 'ld-cta', text('price.button', 'span') || 'Enroll now', true))),
      h('p', { class: 'ld-fine' }, text('price.fine', 'span'), ' ', ask && anchor(M.price.askLink, null, ask, 'tab')));
  }

  /* ---------- sections ---------- */
  const SECTION = {
    offer() {
      if (!T(M.offer.title)) return null;
      const a = shown('inr') ? discount('inr') : 0, b = shown('usd') ? discount('usd') : 0;
      const pct = (n, c) => h('p', { class: 'ld-pct' + (c ? ' ld-' + c : '') }, n + '% ', h('small', null, 'off'));
      const off = both() && a !== b ? [a ? pct(a, 'inr') : null, b ? pct(b, 'usd') : null] : a || b ? pct(a || b) : null;
      const clockBoxes = M.offer.end ? h('div', { class: 'ld-cd', hidden: true, role: 'timer', 'aria-label': 'Offer ends ' + endText() },
        [['d', 'days'], ['h', 'hours'], ['m', 'min'], ['s', 'sec']].map((u) => h('div', null, h('span', { class: 'ld-n', 'data-u': u[0], 'aria-hidden': 'true' }), h('small', null, u[1])))) : null;
      const small = T(M.offer.note) ? text('offer.note', 'p', 'ld-b2') : M.offer.end ? h('p', { class: 'ld-b2' }, 'Offer ends ' + endText()) : null;
      return h('div', { class: 'ld-promo', style: `--p:${M.offer.color}${dark(M.offer.color) ? ';--ink:#ffffff' : ''}`, 'data-end': endMs() || null },
        off, h('div', { class: 'ld-ptext' }, text('offer.title', 'p', 'ld-b1'), small), clockBoxes,
        M.offer.button || !FINAL ? h('a', { class: 'ld-get', href: '#ld-pay' }, text('offer.button', 'span')) : null);
    },
    parts() {
      const colors = [], items = M.parts.items;
      let at = 0;
      M.course.mods.forEach((m) => m.weeks.forEach(() => colors.push(m.color)));
      const blocks = items.map((x, i) => {
        if (FINAL && !T(x.big)) return null;
        const p = 'parts.items.' + i, n = Math.min(60, Math.round(num(x.n)));
        const ticks = Array.from({ length: n }, () => h('i', { style: '--c:' + (colors[at++] || M.look.accent) }));
        const box = link(x.link) ? anchor(x.link, 'ld-part', null, 'tab') : h('div', { class: 'ld-part' });
        put(box, [n ? h('span', { class: 'ld-ticks', 'aria-hidden': 'true', style: '--n:' + n }, ticks) : null, text(p + '.big', 'b'), ' ', text(p + '.text', 'span')]);
        return box;
      }).filter(Boolean);
      return blocks.length ? h('section', { class: 'ld-parts', style: blocks.length === 2 ? null : `--cols:repeat(${Math.min(blocks.length, 4)},minmax(0,1fr))` }, blocks) : null;
    },
    intro() {
      const cta = on('details') && (M.intro.btn || !FINAL) ? h('a', { class: 'ld-cta', href: '#ld-pay' }, text('intro.btn', 'span')) : null;
      const demo = on('demo') && M.demo.items.length && (M.intro.demo || !FINAL) ? h('a', { class: 'ld-ghost', href: '#ld-demo' }, CB.drawing('play'), text('intro.demo', 'span')) : null;
      const pic = art(M.intro.art);
      return h('section', { class: 'ld-s ld-intro', style: pic || !FINAL ? null : 'grid-template-columns:minmax(0,1fr)' },
        h('div', null, text('intro.text', 'p', 'ld-lead'), cta || demo ? h('div', { class: 'ld-row' }, cta, demo) : null),
        pic || !FINAL ? h('div', { class: 'ld-hero' }, tools([['Change drawing: ' + CB.artName(M.intro.art), 'art|intro']]), pic) : null);
    },
    outcomes() {
      if (!M.outcomes.items.length && FINAL) return null;
      return h('section', { class: 'ld-s' }, text('outcomes.title', 'h2', 'ld-big'), list('outcomes.items', 'ld-outs'), addButton('Add outcome', 'li|outcomes.items'));
    },
    details() {
      const rows = M.details.items.map((r, i) => {
        const p = 'details.items.' + i;
        if (FINAL && !T(r.value)) return null;
        const v = text(p + '.value', 'span');
        return h('tr', null, h('th', { scope: 'row' }, text(p + '.label', 'span')), h('td', null, link(r.link) ? anchor(r.link, null, v, 'tab') : v));
      }).filter(Boolean);
      const card = payCard('ld-pay') || (FINAL ? null : h('div', { class: 'ed-hint' }, 'Add a price and its payment link in the panel to show the Enroll box here.'));
      if (!rows.length && !card) return null;
      return h('section', { class: 'ld-s ld-deal' + (rows.length ? (card ? '' : ' ld-nocard') : ' ld-solo') },
        rows.length ? h('div', null, text('details.title', 'h2', 'ld-big'), h('table', { class: 'ld-tb' }, h('tbody', null, rows))) : null, card);
    },
    demo() {
      const videos = M.demo.items.map((x, i) => (FINAL && !link(x.link) ? null
        : anchor(x.link, 'ld-vid', [CB.drawing('v' + ((i % 2) + 1)), h('span', { class: 'ld-play' }, CB.drawing('play')), text(`demo.items.${i}.title`, 'b')], 'tab'))).filter(Boolean);
      return videos.length ? h('section', { class: 'ld-s ld-demo', id: 'ld-demo' }, h('div', null, text('demo.title', 'h2', 'ld-big'), text('demo.text', 'p', 'ld-sub')), videos) : null;
    },
    contact() {
      const ways = M.contact.items.map((x, i) => {
        const p = 'contact.items.' + i;
        if (FINAL && (!link(x.link) || !T(x.value))) return null;
        return anchor(x.link, 'ld-way', [CB.drawing(/^(chat|mail|form|call)$/.test(x.icon) ? x.icon : 'chat'), text(p + '.label', 'span'), text(p + '.value', 'b')], 'tab');
      }).filter(Boolean);
      return ways.length || !FINAL ? h('section', { class: 'ld-s ld-contact', id: 'ld-contact' }, h('div', null, text('contact.title', 'h2', 'ld-big'), text('contact.text', 'p', 'ld-sub')), h('div', { class: 'ld-ways' }, ways)) : null;
    },
    course() {
      const track = h('nav', { class: 'ld-track', 'aria-label': 'Jump to a week' }), layers = +M.course.platform;
      let n = 0;
      const mods = M.course.mods.map((m, mi) => {
        const mp = 'course.mods.' + mi, first = n + 1;
        const weeks = m.weeks.map((w, wi) => {
          n++;
          track.appendChild(h('a', { href: '#ld-week-' + n, style: '--c:' + m.color, 'aria-label': `Week ${n}: ${T(w.title)}` }, String(n)));
          return week(`${mp}.weeks.${wi}`, w, n);
        });
        const L = layers ? Math.max(1, Math.round(((mi + 1) / M.course.mods.length) * layers)) : 0;
        const colour = h('input', { type: 'color', value: m.color, 'data-act': 'color|' + mp, 'aria-label': 'Module colour' });
        return h('section', { class: 'ld-mod', style: '--c:' + m.color },
          tools([['Move module up', 'up|' + mp], ['Move module down', 'down|' + mp], ['Delete module', 'del|' + mp], colour]),
          h('div', { class: 'ld-mhead', style: L ? null : 'grid-template-columns:minmax(0,1fr)' },
            h('div', { class: 'ld-banner' }, h('h2', null, `Module ${mi + 1}: `, text(mp + '.title', 'span')),
              weeks.length ? h('p', null, first === n ? 'Week ' + first : `Weeks ${first}${n === first + 1 ? ' and ' : ' to '}${n}`) : null),
            L ? h('div', { class: 'ld-state', 'aria-hidden': 'true' }, platformUpTo(L)) : null),
          weeks, addButton('Add week', 'week|' + mp));
      });
      const after = Math.round(num(M.course.bonus.after)), extra = bonus();
      if (extra) mods.splice(after && after < mods.length ? after : mods.length, 0, extra);
      track.setAttribute('style', '--weeks:' + Math.max(n, 1));
      const pageTools = h('div', { class: 'ld-tools', hidden: true }, h('button', { class: 'ld-tool ld-open', type: 'button', 'aria-pressed': 'false' }, 'Show all topics'), h('button', { class: 'ld-tool ld-pause', type: 'button', 'aria-pressed': 'false' }, 'Pause animations'));
      return h('section', { class: 'ld-s', id: 'ld-curriculum' },
        h('div', { class: 'ld-head' }, h('div', null, text('course.title', 'h2', 'ld-big'), text('course.text', 'p', 'ld-sub')), n ? pageTools : null),
        n ? track : null, mods, addButton('Add module', 'mod|'));
    },
    join() {
      const card = payCard('ld-pay2');
      return card && h('section', { class: 'ld-s ld-join' }, h('div', null, text('join.title', 'h2', 'ld-big'), text('join.text', 'p', 'ld-sub')), card);
    },
    about() {
      const links = M.about.links.map((l, i) => (FINAL && !link(l.link) ? null : anchor(l.link, null, text(`about.links.${i}.title`, 'span'), 'tab')));
      return h('section', { class: 'ld-s ld-who', id: 'ld-instructor' }, h('h2', null, text('about.label', 'span'), ' ', text('about.name', 'b')),
        h('div', null, M.about.items.map((x, i) => text('about.items.' + i, 'p')), h('p', { class: 'ld-links' }, links)));
    }
  };

  function week(p, w, n) {
    const pic = art(w.art), topics = list(p + '.topics', 'ld-topics'), projects = list(p + '.projects', 'ld-proj');
    const filled = (a) => a.filter((x) => T(x)).length, count = filled(w.topics);
    return h('article', { class: 'ld-week' + (pic ? '' : ' ld-noart'), id: 'ld-week-' + n }, pic ? h('div', null, pic) : null,
      h('div', null,
        tools([['Move up', 'up|' + p], ['Move down', 'down|' + p], ['Copy', 'copy|' + p], ['Delete', 'del|' + p], ['Animation: ' + CB.artName(w.art), 'art|' + p]]),
        h('h3', null, h('span', { class: 'ld-no' }, `Week ${n} `), text(p + '.title', 'span')),
        projects ? h('h4', { class: !FINAL && !w.projects.length ? 'ed-dim' : null }, T(M.course.projects) || 'Projects') : null, projects, addButton('Add project', `li|${p}.projects`),
        topics ? h('details', { 'data-k': p, open: filled(w.projects) < 2 }, h('summary', null, `${count} ${count === 1 ? 'topic' : 'topics'} in week ${n}`), topics, addButton('Add topic', `li|${p}.topics`)) : null));
  }
  function bonus() {
    const b = M.course.bonus;
    if (!b.on) return null;
    const pic = art(b.art);
    return h('article', { class: 'ld-week' + (pic ? '' : ' ld-noart'), id: 'ld-bonus', style: '--c:' + M.look.accent }, pic ? h('div', null, pic) : null,
      h('div', null, tools([['Animation: ' + CB.artName(b.art), 'art|course.bonus']]), h('h3', null, text('course.bonus.label', 'span', 'ld-no'), ' ', text('course.bonus.title', 'span')),
        list('course.bonus.topics', 'ld-topics'), addButton('Add topic', 'li|course.bonus.topics')));
  }
  // The hero drawing holds the layers. Each module reuses the first L of them, and its newest layer moves.
  function platformUpTo(L) {
    const top = [-30, -30, -60, -150][L - 1] || -300, NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'ld-plat');
    svg.setAttribute('viewBox', `-480 ${top} ${L > 6 ? 980 : 860} ${426 - top}`);
    CB.drawing('platform').querySelectorAll('g[id^="ld-p"][data-ly]').forEach((g) => {
      if (+g.dataset.ly > L) return;
      const use = document.createElementNS(NS, 'use');
      use.setAttribute('href', '#' + g.id);
      if (+g.dataset.ly === L) use.setAttribute('class', 'ld-nl');
      svg.appendChild(use);
    });
    return svg;
  }
  function ownSection(id) {
    const p = 'own.' + id, o = M.own[id];
    const button = T(o.btn) && link(o.link) ? anchor(o.link, 'ld-cta', text(p + '.btn', 'span'), 'tab') : null;
    return h('section', { class: 'ld-s ld-own' }, text(p + '.title', 'h2', 'ld-big'), text(p + '.text', 'p', 'ld-sub'), list(p + '.items', 'ld-topics'), addButton('Add line', `li|${p}.items`), button);
  }

  /* ---------- the whole page ---------- */
  CB.sectionName = (course, id) => CB.sections[id] || clean(course.own[id] && course.own[id].title) || 'Your section';

  CB.render = function (course, final) {
    M = course; FINAL = final; W = words(); used = new Map();
    const look = M.look, inner = h('div', { class: 'ld-in' });
    const root = h('div', { id: 'ldb', class: look.wide ? 'ld-wide' : null, style: `--bg:${look.bg};--accent:${look.accent};--onaccent:${dark(look.accent) ? '#ffffff' : '#0e1527'};--head:${look.head}` });
    if (both()) {
      root.append(h('input', { type: 'radio', class: 'ld-cur', name: 'ld-cur', id: 'ld-inr', checked: true, 'aria-label': 'Pay from India in rupees' }),
        h('input', { type: 'radio', class: 'ld-cur', name: 'ld-cur', id: 'ld-usd', 'aria-label': 'Pay from outside India in dollars' }));
    }
    root.appendChild(inner);
    // The modules borrow the platform's layers, so a hidden copy is needed when the hero doesn't show enough of them.
    const hero = on('intro') && /^platform-/.test(M.intro.art) ? +M.intro.art.slice(-1) : 0;
    if (+M.course.platform > hero && on('course')) {
      const svg = CB.platform(+M.course.platform);
      if (hero) svg.querySelectorAll('[data-ly]').forEach((g) => { if (+g.dataset.ly <= hero) g.remove(); });
      svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
      inner.appendChild(svg);
    }
    M.order.forEach((o, i) => {
      if (!o.on) return;
      const section = (SECTION[o.id] || (() => ownSection(o.id)))();
      if (!FINAL) {
        const bar = tools([['Move up', 'sup|' + i], ['Move down', 'sdown|' + i], ['Hide', 'shide|' + i], ['Add a section below', 'sadd|' + i]]);
        bar.insertBefore(h('b', null, CB.sectionName(M, o.id)), bar.firstChild);
        put(inner, h('div', { class: 'ed-sec', 'data-sec': o.id }, bar, section ? null : h('p', { class: 'ed-hint' }, EMPTY[o.id] || 'This section is empty, so your site won’t show it.')));
      }
      put(inner, section);
    });
    if (look.bar && on('details') && (shown('inr') || shown('usd'))) {
      const cs = ['inr', 'usd'].filter(shown);
      inner.appendChild(h('div', { class: 'ld-bar' }, h('div', null, cs.map((c) => h('p', { class: both() ? 'ld-' + c : null }, price(c, true)))),
        cs.map((c) => anchor(payLink(c), 'ld-cta' + (both() ? ' ld-' + c : ''), T(M.price.button) || 'Enroll now', true))));
    }
    FINAL = false;
    return { root, arts: [...used.values()] };
  };
  const EMPTY = {
    offer: 'No offer yet. Type the banner text in the panel to show it.', parts: 'No parts yet. Add them in the panel, for example “21 weeks” and “7 weeks of AI/ML”.',
    demo: 'No demo videos yet. Add a video link in the panel.', join: 'Add a price and its payment link in the panel to show this box.'
  };

  /* ---------- the HTML for WordPress ---------- */
  const HIDE = 'body .elementor-element:has(~ .elementor-element #ldb):not(:has(h1)):not(:has(#ldb)):not(:has(a[href*="rzp.io"])){display:none!important}';
  const HIDE_BAR = 'body .elementor-element:has(a[href*="rzp.io"]):not(:has(.elementor-element)):not(:has(#ldb)){display:none!important}';
  const tight = (s) => s.split('\n').map((l) => l.trim()).filter(Boolean).join('\n'); // no blank lines: WordPress adds <p> there
  const ascii = (s) => s.replace(/[\u0080-\uffff]/g, (c, i, all) => { const n = c.charCodeAt(0); return n >= 0xd800 && n <= 0xdbff ? `&#${all.codePointAt(i)};` : n >= 0xdc00 && n <= 0xdfff ? '' : `&#${n};`; });
  const json = (o) => JSON.stringify(o).replace(/[<>&\u0080-\uffff]/g, (c) => '\\u' + ('000' + c.charCodeAt(0).toString(16)).slice(-4));

  CB.classMinutes = (b) => { const m = (t) => +t.slice(0, 2) * 60 + +t.slice(3); return b.t1 && b.t2 ? (m(b.t2) - m(b.t1) + 1440) % 1440 : 0; };

  // My own drawings used by a course, so they travel with the page and with backups
  CB.artsOf = function (course) {
    const ids = new Set([course.intro.art, course.course.bonus.art, ...course.course.mods.flatMap((m) => m.weeks.map((w) => w.art))]);
    return CB.myArts.filter((a) => ids.has(a.id));
  };

  CB.pageHtml = function (course) {
    const { root, arts } = CB.render(course, true);
    root.setAttribute('data-ld', json({ ...course, arts: CB.artsOf(course) }));
    const offers = ['inr', 'usd'].filter(shown).map((c) => ({
      '@type': 'Offer', category: 'Paid', price: String(num(course.price[c])), priceCurrency: c.toUpperCase(),
      ...(course.offer.title && course.offer.end && discount(c) ? { priceValidUntil: course.offer.end } : {})
    }));
    const linkedin = course.about.links.find((l) => /linkedin/.test(l.link)), minutes = CB.classMinutes(course.batch);
    const google = {
      '@context': 'https://schema.org', '@type': 'Course', name: T(course.seo.name), description: T(course.seo.desc) || T(course.intro.text),
      provider: { '@type': 'Organization', name: course.seo.org, ...(link(course.seo.site) ? { url: link(course.seo.site) } : {}) },
      ...(offers.length ? { offers } : {}),
      hasCourseInstance: {
        '@type': 'CourseInstance', courseMode: 'Online', inLanguage: 'en',
        instructor: { '@type': 'Person', name: course.about.name, ...(linkedin && link(linkedin.link) ? { url: link(linkedin.link) } : {}) },
        ...(course.batch.start ? { startDate: course.batch.start } : {}), ...(minutes ? { courseWorkload: `PT${minutes * 2}M` } : {})
      }
    };
    const css = [CB.fonts, CB.pageStyle, ...arts.map((a) => a.css('#ldb')), course.look.clean ? HIDE : '', course.look.cleanbar ? HIDE_BAR : ''].join('\n');
    const script = `(${CB.livePage.toString()})();`;
    if (/[&<]/.test(script) || /[&<]/.test(css)) throw new Error('The page styles or script contain & or <, which WordPress breaks.');
    return `<!-- Course page made with Course Builder. To change it, import this whole box into the app. -->\n<style>\n${tight(css)}\n</style>\n<script type="application/ld+json">${json(google)}</` +
      `script>\n${ascii(root.outerHTML)}\n<script>\n${tight(script)}\n</` + 'script>\n';
  };

  Object.assign(CB, { h, put, fillItem, discountOf: (course, c) => { M = course; return discount(c); }, fillWords: (course, t) => { M = course; W = words(); return T(t); }, endMsOf: (course) => { M = course; return endMs(); } });
})(CB);
