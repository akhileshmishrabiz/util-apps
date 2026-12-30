// The course editor: typing on the page, the side panel, undo, and the animation gallery.
(function (CB) {
  'use strict';
  const { h, put, clean, clone, num, link } = CB;
  const $ = (s, e) => (e || document).querySelector(s), $$ = (s, e) => [...(e || document).querySelectorAll(s)];
  const stage = $('#stage'), panel = $('#panel'), artCss = $('#artcss');

  let M = null, onSave = () => {}, drawn = false;
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), M);
  const set = (path, v) => { const a = path.split('.'), last = a.pop(); a.reduce((o, k) => o[k], M)[last] = v; };
  const filled = (t) => CB.fillWords(M, t);

  /* ---------- the page you type in ---------- */
  function editable(el) { el.setAttribute('contenteditable', 'plaintext-only'); if (el.contentEditable !== 'plaintext-only') el.setAttribute('contenteditable', 'true'); }

  function draw() {
    const y = scrollY, open = $$('details[open]', stage).map((x) => x.dataset.k), usd = $('#ld-usd', stage), dollars = usd && usd.checked;
    const { root, arts } = CB.render(M, false);
    artCss.textContent = arts.map((a) => a.css('')).join('\n');
    stage.replaceChildren(root);
    $$('[data-p],[data-list] li', stage).forEach(editable);
    if (drawn) $$('details', stage).forEach((x) => { x.open = open.includes(x.dataset.k); });
    drawn = true;
    CB.livePage();
    if (usd && $('#ld-usd', stage)) $(dollars ? '#ld-usd' : '#ld-inr', stage).checked = true;
    scrollTo(0, y);
  }

  // Where a piece of text on the page lives in the course
  function where(el) {
    const one = el.closest('[data-p]');
    if (one) return { el: one, path: one.dataset.p };
    const li = el.closest('[data-list] li');
    if (!li) return null;
    const ul = li.parentNode, i = [...ul.children].indexOf(li);
    return { el: li, ul, list: ul.dataset.list, i, path: `${ul.dataset.list}.${i}` };
  }
  const isTopic = (ul) => ul.classList.contains('ld-topics');
  function newLine(ul, i, t) {
    get(ul.dataset.list).splice(i, 0, t || '');
    const li = h('li');
    CB.fillItem(li, filled(t || ''), isTopic(ul));
    editable(li);
    ul.insertBefore(li, ul.children[i] || null);
    return li;
  }
  function caretToEnd(el) { el.focus(); const r = document.createRange(), s = getSelection(); r.selectNodeContents(el); r.collapse(false); s.removeAllRanges(); s.addRange(r); }

  stage.addEventListener('focusin', (ev) => {
    const w = ev.target.closest && where(ev.target);
    if (!w || w.el !== ev.target) return;
    const raw = get(w.path) || '';
    if (clean(w.el.textContent) !== raw) { w.el.textContent = raw; caretToEnd(w.el); } // show {date} and so on while typing
  });
  stage.addEventListener('input', (ev) => {
    if (ev.target.dataset && ev.target.dataset.act) return;
    const w = where(ev.target);
    if (!w) return;
    const t = clean(w.el.textContent);
    if (!t) w.el.textContent = '';
    set(w.path, t);
    keep();
  });
  stage.addEventListener('focusout', (ev) => {
    const w = ev.target.closest && where(ev.target);
    if (!w || !stage.contains(w.el)) return;
    const raw = clean(get(w.path));
    if (!w.ul) { $$(`[data-p="${w.path}"]`, stage).forEach((o) => { o.textContent = filled(raw); }); fillPanel(); return; }
    if (raw) { CB.fillItem(w.el, filled(raw), isTopic(w.ul)); return; }
    setTimeout(() => { // an empty line goes away
      const z = stage.contains(w.el) && document.activeElement !== w.el && !clean(w.el.textContent) && where(w.el);
      if (z) { get(z.list).splice(z.i, 1); w.el.remove(); keep(); }
    }, 0);
  });
  stage.addEventListener('keydown', (ev) => {
    if (!ev.target.isContentEditable) return;
    const w = where(ev.target);
    if (!w) return;
    if (ev.key === 'Enter') { ev.preventDefault(); if (w.ul) newLine(w.ul, w.i + 1).focus(); else w.el.blur(); }
    if (ev.key === 'Backspace' && w.ul && !clean(w.el.textContent)) {
      ev.preventDefault();
      get(w.list).splice(w.i, 1);
      const before = w.el.previousElementSibling;
      w.el.remove(); keep();
      if (before) caretToEnd(before);
    }
  });
  stage.addEventListener('paste', (ev) => { // several lines pasted in a list become several items
    if (!ev.target.closest('[contenteditable]')) return;
    ev.preventDefault();
    const w = where(ev.target), lines = (ev.clipboardData.getData('text/plain') || '').split(/\r?\n/).map((x) => clean(x).replace(/^[-*\u2022]\s+/, '')).filter(Boolean);
    if (!w || !lines.length) return;
    if (!w.ul) { document.execCommand('insertText', false, lines.join(' ')); return; }
    document.execCommand('insertText', false, lines[0]);
    let last = w.el;
    lines.slice(1).forEach((x, k) => { last = newLine(w.ul, w.i + 1 + k, x); });
    keep(); caretToEnd(last);
  });
  stage.addEventListener('drop', (ev) => ev.preventDefault());
  stage.addEventListener('change', (ev) => {
    const a = (ev.target.dataset.act || '').split('|');
    if (a[0] === 'color') { set(a[1] + '.color', ev.target.value); all(); }
  });
  stage.addEventListener('click', (ev) => {
    const b = ev.target.closest('button[data-act]');
    if (b) { act(b.dataset.act.split('|')); return; }
    const a = ev.target.closest('a');
    if (!a) return;
    ev.preventDefault();
    const to = a.getAttribute('href') || '';
    if (to.charAt(0) === '#' && !ev.target.isContentEditable && $(to, stage)) $(to, stage).scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- buttons ---------- */
  function move(path, by) {
    const a = path.split('.'), i = +a.pop(), arr = get(a.join('.')), j = i + by;
    if (a[a.length - 1] === 'weeks' && (j < 0 || j >= arr.length)) { // a week leaves its module
      const mod = M.course.mods[+a[2] + by];
      if (mod) mod.weeks.splice(by < 0 ? mod.weeks.length : 0, 0, arr.splice(i, 1)[0]);
      return;
    }
    if (j >= 0 && j < arr.length) arr.splice(j, 0, arr.splice(i, 1)[0]);
  }
  function addSection(i) {
    let n = 1;
    while (M.own['own' + n]) n++;
    const id = 'own' + n;
    M.own[id] = { title: 'New section', text: 'Write something here.', items: [], btn: '', link: '' };
    M.order.splice(i, 0, { id, on: true });
    all();
    const group = $('[data-g=own]', panel), title = $(`[data-p="own.${id}.title"]`, stage);
    if (group) group.open = true;
    if (title) title.scrollIntoView({ block: 'center' });
    CB.toast('Section added. Click its text to change it.');
  }
  function moveSection(i, by) {
    let j = i + by;
    while (M.order[j] && !M.order[j].on) j += by; // hop over hidden ones
    if (!M.order[j]) return;
    M.order.splice(j, 0, M.order.splice(i, 1)[0]);
    all();
    const el = $(`[data-sec="${M.order[j].id}"]`, stage);
    if (el) el.scrollIntoView({ block: 'start' });
  }
  function act([what, path]) {
    if (what === 'sup' || what === 'sdown') return moveSection(+path, what === 'sup' ? -1 : 1);
    if (what === 'sadd') return addSection(+path + 1);
    if (what === 'shide') { M.order[+path].on = false; all(); return CB.toast('Section hidden. Turn it back on under “Sections”, or press Undo.'); }
    if (what === 'art') return openGallery(path);
    if (what === 'li') { const ul = $(`[data-list="${path}"]`, stage); newLine(ul, ul.children.length).focus(); return; }
    if (what === 'week') get(path).weeks.push({ title: 'New week', projects: [], topics: [], art: '' });
    if (what === 'mod') M.course.mods.push({ title: 'New module', color: CB.colors[M.course.mods.length % CB.colors.length], weeks: [] });
    if (what === 'up') move(path, -1);
    if (what === 'down') move(path, 1);
    if (what === 'copy' || what === 'del') {
      const a = path.split('.'), i = +a.pop(), arr = get(a.join('.'));
      if (what === 'copy') arr.splice(i + 1, 0, clone(arr[i])); else arr.splice(i, 1);
    }
    all();
    if (what === 'del') CB.toast('Deleted. Press Undo to bring it back.');
  }

  /* ---------- side panel ---------- */
  let checks = [];
  function field(label, path, type, hint, placeholder) {
    type = type || 'text';
    const input = type === 'area' ? h('textarea') : type === 'select' ? h('select') : h('input', { type });
    input.dataset.m = path;
    if (placeholder) input.placeholder = placeholder;
    if (type === 'select') hint.forEach((o) => input.appendChild(h('option', { value: o[0] }, o[1])));
    const box = h('div', null, h('label', null, label, hint && type !== 'select' ? h('small', null, hint) : null, input), h('p', { class: 'warn' }));
    box.warn = box.lastChild;
    return box;
  }
  function linkField(label, path, pay, hint) {
    const box = field(label, path, 'text', hint, 'https://');
    $('input', box).spellcheck = false;
    checks.push(() => {
      const v = clean(get(path)), url = link(v, pay);
      box.warn.textContent = v && !url ? 'This link won’t work. It must start with https://' + (pay ? '' : ', mailto: or tel:')
        : pay && !v ? 'No link yet, so this price is hidden.' : pay && !CB.knownPay(url) ? 'This isn’t a Razorpay, Stripe or PayPal address. Make sure it is yours.' : '';
      return v && !url ? $('input', box) : null;
    });
    return box;
  }
  function tick(label, path, hint) { const i = h('input', { type: 'checkbox' }); i.dataset.m = path; return h('label', { class: 'chk' }, i, h('span', null, label, hint ? h('small', null, hint) : null)); }
  const two = (...kids) => h('div', { class: 'two' }, kids);
  const group = (key, title, ...kids) => h('details', { 'data-g': key }, h('summary', null, title), h('div', { class: 'grp' }, kids));
  const small = (label, act) => h('button', { type: 'button', class: 'btn sm', 'data-r': act }, label);
  function button(label, fn, cls) { const b = h('button', { type: 'button', class: 'btn ' + (cls || '') }, label); b.addEventListener('click', fn); return b; }
  function rows(path, fields, addText, blank) {
    const out = (get(path) || []).map((x, i) => {
      const p = `${path}.${i}`;
      return h('div', { class: 'item' }, fields.map((f) => { const at = p + (f[0] ? '.' + f[0] : ''); return f[2] === 'link' ? linkField(f[1], at) : field(f[1], at, f[2], f[3]); }),
        h('div', { class: 'itools' }, small('Up', 'up|' + p), small('Down', 'down|' + p), small('Delete', 'del|' + p)));
    });
    return out.concat(button(addText, () => { get(path).push(clone(blank)); all(); }));
  }

  function buildPanel() {
    const open = $$('details[open]', panel).map((x) => x.dataset.g), had = $$('details', panel).map((x) => x.dataset.g), first = !had.length;
    checks = [];
    const offerNote = h('p', { class: 'warn' }), priceNote = h('p', { class: 'warn' }), timeNote = h('p', { class: 'soft' });
    checks.push(() => {
      const o = M.offer, off = CB.discountOf(M, 'inr') || CB.discountOf(M, 'usd');
      offerNote.textContent = !o.title ? '' : o.end && CB.endMsOf(M) < Date.now() ? 'This end date has passed, so the banner is hidden.' : !off ? 'Add a full price to show the discount %.' : !o.end ? 'Add an end date to show the countdown.' : '';
    });
    checks.push(() => { const m = CB.classMinutes(M.batch); timeNote.textContent = m ? `Each class is ${Math.floor(m / 60)} hours${m % 60 ? ` ${m % 60} minutes` : ''}.` : ''; });
    checks.push(() => {
      priceNote.textContent = [['inr', 'rupee'], ['usd', 'dollar']].map(([c, name]) => {
        const now = num(M.price[c]), full = num(M.price[c + 'Full']);
        return !now ? `The ${name} price is empty, so it is hidden.` : full && full <= now ? `The full ${name} price must be higher than the price now.` : '';
      }).filter(Boolean).join(' ');
    });
    const orderRows = M.order.map((o, i) => { const c = h('input', { type: 'checkbox' }); c.dataset.m = `order.${i}.on`; return h('div', { class: 'ord' }, h('label', null, c, CB.sectionName(M, o.id)), small('Up', 'up|order.' + i), small('Down', 'down|order.' + i)); });
    const own = Object.keys(M.own).map((k) => {
      const p = 'own.' + k;
      return h('div', { class: 'item' }, field('Heading', p + '.title'), field('Text', p + '.text', 'area'), field('Button text', p + '.btn', 'text', 'Optional.'), linkField('Button link', p + '.link'),
        h('div', { class: 'itools' }, button('Delete section', () => { delete M.own[k]; M.order = M.order.filter((o) => o.id !== k); all(); CB.toast('Deleted. Press Undo to bring it back.'); }, 'sm')));
    });
    const groups = [
      group('name', 'Course name', field('Name', 'seo.name', 'text', 'Shown in your course list and to Google. The big heading on the page comes from your site.'), field('Short description', 'seo.desc', 'area', 'For Google. One or two sentences.')),
      group('offer', 'Offer banner', field('Banner text', 'offer.title', 'text', 'Leave empty to hide the banner.', 'New Year offer'), field('Offer ends on', 'offer.end', 'date', 'Starts the countdown. The banner hides after 11.59 PM IST that day.'), field('Smaller line', 'offer.note', 'text', 'Optional. If empty, it shows the end date.'), two(field('Button', 'offer.button'), field('Colour', 'offer.color', 'color')), offerNote),
      group('price', 'Prices and payment links', two(field('Price now (\u20b9)', 'price.inr'), field('Full price (\u20b9)', 'price.inrFull', 'text', null, 'Empty = none'), field('Price now ($)', 'price.usd'), field('Full price ($)', 'price.usdFull', 'text', null, 'Empty = none')), priceNote,
        h('p', { class: 'note' }, 'This changes the price people see. The amount they pay is set on your Razorpay page, so change it there too.'),
        linkField('Rupee payment page', 'price.linkInr', true, 'Used by every rupee button.'), linkField('Dollar payment page', 'price.linkUsd', true, 'Used by every dollar button.'), field('Button text', 'price.button'), linkField('“Paying in parts” link', 'price.askLink')),
      group('batch', 'Dates and times', two(field('First class', 'batch.start', 'date'), field('Class days', 'batch.days'), field('Starts at (IST)', 'batch.t1', 'time'), field('Ends at (IST)', 'batch.t2', 'time')), timeNote,
        two(field('Weeks', 'batch.weeks', 'text', null, String(CB.weekCount(M))), field('Live classes', 'batch.classes')), field('Recording access', 'batch.rec'),
        h('p', { class: 'soft' }, 'These fill in by themselves wherever the text says {date}, {days}, {time}, {weeks}, {classes}, {recordings}, {price}, {price_usd}, {off} or {offer_ends}. You can use them in any text.')),
      group('order', 'Sections: show, hide, move', orderRows, h('p', { class: 'soft' }, 'Turned-off sections keep their text.'), button('Add your own section', () => addSection(M.order.length))),
      group('course', 'Curriculum', field('AWS platform drawing beside each module', 'course.platform', 'select', [['', 'Don’t show it'], ['6', 'AWS and DevOps, 6 layers'], ['8', 'AWS, DevOps and AI, 8 layers']]), tick('Show the bonus class', 'course.bonus.on'), field('Show it after module', 'course.bonus.after', 'text', 'The module number. Empty shows it at the end.'),
        button('Choose animations for weeks without one', () => { CB.suggestAll(M.course.mods); all(); CB.toast('Done. Check them on the page. You can change any of them there.'); }), h('p', { class: 'soft gap' }, 'Move, copy, add or delete weeks and modules with the buttons on the page.')),
      group('outcomes', 'Outcomes', rows('outcomes.items', [['', 'Text']], 'Add outcome', 'New outcome')),
      group('parts', 'Course parts', h('p', { class: 'soft' }, 'For courses made of parts, such as “21 weeks” and “7 weeks of AI/ML”.'), rows('parts.items', [['big', 'Big text'], ['n', 'Weeks (number of blocks)'], ['text', 'Text', 'area'], ['link', 'Link (optional)', 'link']], 'Add part', { big: 'New part', n: '1', text: '', link: '' })),
      group('rows', 'Batch details table', rows('details.items', [['label', 'Label'], ['value', 'Text'], ['link', 'Link (optional)', 'link']], 'Add row', { label: 'Label', value: 'Text', link: '' })),
      group('demos', 'Demo videos', rows('demo.items', [['title', 'Title'], ['link', 'Video link', 'link']], 'Add video', { title: 'Demo class', link: '' })),
      group('contacts', 'Contact', rows('contact.items', [['label', 'Label'], ['value', 'Text'], ['link', 'Link', 'link'], ['icon', 'Icon', 'select', [['chat', 'Chat'], ['mail', 'Email'], ['form', 'Form'], ['call', 'Phone']]]], 'Add contact', { label: 'Phone', value: '', link: '', icon: 'call' })),
      group('about', 'Instructor', h('p', { class: 'soft' }, 'Links'), rows('about.links', [['title', 'Name'], ['link', 'Link', 'link']], 'Add link', { title: 'Link', link: '' }), h('p', { class: 'soft gap' }, 'Paragraphs'), rows('about.items', [['', 'Text', 'area']], 'Add paragraph', 'New paragraph')),
      own.length ? group('own', 'Your own sections', own) : null,
      group('look', 'Colours and layout', h('div', { class: 'three' }, field('Buttons', 'look.accent', 'color'), field('Headings', 'look.head', 'color'), field('Background', 'look.bg', 'color')), tick('Wider page', 'look.wide', 'Uses more of the screen than your site’s content column.'),
        tick('Hide the old parts of my site page', 'look.clean', 'Hides the old Batch Details, Demo Classes and contact button above the HTML box, on this page only.'), tick('Hide my site’s own Enroll bar', 'look.cleanbar'), tick('Show an Enroll bar at the bottom of this page', 'look.bar'))
    ];
    panel.replaceChildren();
    put(panel, groups);
    $$('details', panel).forEach((x) => { x.open = first ? x.dataset.g === 'name' : open.includes(x.dataset.g) || !had.includes(x.dataset.g); });
    fillPanel();
  }
  function fillPanel() {
    $$('[data-m]', panel).forEach((i) => { if (i === document.activeElement) return; const v = get(i.dataset.m); if (i.type === 'checkbox') i.checked = !!v; else i.value = v == null ? '' : v; });
    return checks.map((c) => c()).filter(Boolean); // the fields that stop you from exporting
  }
  let drawSoon;
  panel.addEventListener('input', (ev) => {
    const i = ev.target, path = i.dataset.m;
    if (!path) return;
    set(path, i.type === 'checkbox' ? i.checked : i.value.slice(0, 2000));
    clearTimeout(drawSoon);
    drawSoon = setTimeout(() => { draw(); fillPanel(); }, 140);
    keep();
  });
  panel.addEventListener('click', (ev) => { const b = ev.target.closest('[data-r]'); if (b) act(b.dataset.r.split('|')); });

  function all() { draw(); buildPanel(); keep(true); }

  /* ---------- undo and saving ---------- */
  let history = [], at = -1, saveSoon;
  function snap() {
    if (!M) return;
    const s = JSON.stringify(M);
    if (s === history[at]) return;
    history = history.slice(Math.max(0, at - 79), at + 1).concat(s);
    at = history.length - 1;
    if (at > 0) onSave(M);
    undoButtons();
  }
  function keep(now) { clearTimeout(saveSoon); if (now) snap(); else saveSoon = setTimeout(snap, 350); }
  function undoButtons() { $('#undo').disabled = at < 1; $('#redo').disabled = at >= history.length - 1; }
  function step(by) {
    clearTimeout(saveSoon); snap();
    if (!history[at + by]) return;
    at += by; M = JSON.parse(history[at]);
    onSave(M); draw(); buildPanel(); undoButtons();
  }
  $('#undo').addEventListener('click', () => step(-1));
  $('#redo').addEventListener('click', () => step(1));

  /* ---------- animation gallery ---------- */
  const gallery = $('#dlgArt'), grid = $('#artGrid'), find = $('#artFind'), galleryCss = $('#gallerycss');
  let artFor = '';
  const pauser = new IntersectionObserver((l) => l.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting)), { root: grid });

  function openGallery(path) { artFor = path; find.value = ''; showArts(); gallery.showModal(); }
  function useArt(id) { set(artFor + '.art', id); gallery.close(); all(); }
  function card(id, name, node, extra) {
    const chosen = (get(artFor + '.art') || '') === id;
    const pick = h('button', { type: 'button', class: 'pick', 'aria-pressed': String(chosen) }, h('span', { class: 'pic' }, node), h('b', null, name));
    pick.addEventListener('click', () => useArt(id));
    return h('div', { class: 'art' }, pick, extra ? h('div', { class: 'itools' }, extra) : null);
  }
  function showArts() {
    const words = find.value.toLowerCase().split(/\s+/).filter(Boolean), css = [], cards = [];
    const fits = (t) => words.every((w) => t.toLowerCase().includes(w));
    if (artFor === 'intro') [['platform-6', 'AWS platform'], ['platform-8', 'AWS platform with AI']].forEach(([id, name]) => { if (fits(name)) cards.push(card(id, name, CB.platform(+id.slice(-1)))); });
    const arts = CB.allArts(), week = artFor === 'intro' ? null : get(artFor);
    if (week && !words.length) { const score = CB.artScore(week); arts.sort((a, b) => score(b) - score(a)); } // best matches first
    arts.forEach((a) => {
      const d = CB.readSvg(a.src);
      if (d.error || !fits(`${a.name} ${a.tags || d.tags} ${d.about}`)) return;
      css.push(d.css('#artGrid'));
      const extra = [button('Copy code', () => CB.copy(a.src, 'Copied. Paste it into Claude to ask for a change, or as an example of the style.'), 'sm')];
      if (a.mine) extra.push(button('Delete', () => CB.removeArt(a.id, () => { showArts(); draw(); }), 'sm'));
      cards.push(card(a.id, a.name, d.node(), extra));
    });
    if (!words.length) cards.push(card('', 'No animation', h('i', { class: 'none' }, 'None')));
    galleryCss.textContent = css.join('\n');
    pauser.disconnect();
    grid.replaceChildren(...cards);
    if (!cards.length) grid.append(h('p', { class: 'soft' }, 'Nothing fits. Try another word, or add your own.'));
    $$('.art', grid).forEach((x) => { x.classList.add('off'); pauser.observe(x); });
  }
  find.addEventListener('input', showArts);
  $('#artNew').addEventListener('click', () => { gallery.close(); CB.newArt((id) => useArt(id)); });

  /* ---------- open, close, export ---------- */
  CB.editor = {
    open(course, save) {
      M = course; onSave = save; drawn = false; history = []; at = -1;
      panel.replaceChildren(); stage.replaceChildren();
      draw(); buildPanel(); snap(); scrollTo(0, 0);
    },
    flush() { clearTimeout(saveSoon); snap(); },
    close() { clearTimeout(saveSoon); snap(); M = null; stage.replaceChildren(); panel.replaceChildren(); artCss.textContent = ''; },
    ready() { // false when a link is wrong
      clearTimeout(saveSoon); snap();
      const bad = fillPanel();
      if (!bad.length) return true;
      CB.toast('Fix the link marked in red first.');
      bad[0].closest('details').open = true;
      bad[0].focus();
      return false;
    },
    preview(on) {
      if (!on) { draw(); return; }
      const { root } = CB.render(M, true);
      stage.replaceChildren(root);
      CB.livePage();
      scrollTo(0, 0);
    },
    course: () => M
  };
})(CB);
