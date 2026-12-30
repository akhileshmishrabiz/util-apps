// The course list, saving in this browser, and the dialogs.
(function (CB) {
  'use strict';
  const { h, clean, clone, num } = CB;
  const $ = (s, e) => (e || document).querySelector(s), $$ = (s, e) => [...(e || document).querySelectorAll(s)];
  $('#pagecss').textContent = CB.fonts + CB.pageStyle;

  let toastEnds;
  CB.toast = (t) => {
    const box = $('#toast'), open = $$('dialog[open]').pop();
    (open || document.body).appendChild(box); // a dialog covers everything outside it
    box.textContent = t;
    clearTimeout(toastEnds);
    toastEnds = setTimeout(() => { box.textContent = ''; }, 7000);
  };

  /* ---------- saving ---------- */
  const store = {
    get(k, none) { try { const v = JSON.parse(localStorage.getItem('course-builder.' + k)); return v == null ? none : v; } catch (e) { return none; } },
    set(k, v) {
      try { localStorage.setItem('course-builder.' + k, JSON.stringify(v)); return true; }
      catch (e) { CB.toast('This browser couldn’t save your change. Use “Download” or “Back up all” now so you don’t lose it.'); return false; }
    },
    drop(k) { try { localStorage.removeItem('course-builder.' + k); } catch (e) { /* nothing to drop */ } }
  };
  let list = []; // [{id, edited}], newest first
  const saveList = () => store.set('list', list);
  const newId = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const load = (id) => { const c = store.get('course.' + id, null); return c ? CB.normal(c) : null; };
  function save(id, course) {
    if (!store.set('course.' + id, course)) return false;
    list = [{ id, edited: Date.now() }, ...list.filter((x) => x.id !== id)];
    return saveList();
  }
  function addArts(arts) {
    (arts || []).forEach((a) => { if (!CB.findArt(a.id)) CB.myArts.push(a); });
    if ((arts || []).length) store.set('arts', CB.myArts);
  }

  function start() {
    CB.myArts = store.get('arts', []).filter((a) => a && a.id && typeof a.src === 'string' && !CB.readSvg(a.src).error);
    list = store.get('list', null);
    if (!Array.isArray(list)) { // first start: the ready-made courses
      list = [];
      CB.readyCourses.forEach((c) => save(newId(), CB.normal(c)));
    }
    route();
  }

  /* ---------- course list ---------- */
  const DATE = { day: 'numeric', month: 'long', year: 'numeric' };
  function edited(t) {
    const d = new Date(t), today = new Date();
    const time = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    return d.toDateString() === today.toDateString() ? 'Edited today at ' + time : 'Edited ' + d.toLocaleDateString('en-GB', DATE);
  }
  const plural = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
  function showList() {
    const all = list.map((x) => ({ ...x, c: load(x.id) })).filter((x) => x.c);
    const longest = Math.max(1, ...all.map((x) => CB.weekCount(x.c)));
    const rows = all.map(({ id, edited: when, c }) => {
      const weeks = c.course.mods.flatMap((m) => m.weeks.map(() => m.color)), projects = c.course.mods.reduce((n, m) => n + m.weeks.reduce((k, w) => k + w.projects.length, 0), 0);
      const strip = h('div', { class: 'strip', 'aria-hidden': 'true', style: `grid-template-columns:repeat(${Math.max(weeks.length, 1)},1fr);width:${(weeks.length / longest) * 100}%` }, weeks.map((x) => h('i', { style: 'background:' + x })));
      const btn = (label, fn) => { const b = h('button', { type: 'button', class: 'btn sm' }, label); b.addEventListener('click', fn); return b; };
      const name = clean(c.seo.name) || 'Untitled course';
      return h('article', { class: 'course' }, strip, h('h2', null, h('a', { href: '#course=' + id }, name)),
        h('p', { class: 'facts' }, h('span', null, `${plural(weeks.length, 'week')}, ${plural(c.course.mods.length, 'module')}, ${plural(projects, 'project')}`),
          c.batch.start ? h('span', null, 'Starts ' + CB.fillWords(c, '{date}').replace(/^\w+, /, '')) : null, num(c.price.inr) || num(c.price.usd) ? h('span', null, CB.fillWords(c, num(c.price.inr) ? '{price}' : '{price_usd}')) : null, h('span', null, edited(when))),
        h('div', { class: 'row' }, btn('Edit', () => { location.hash = 'course=' + id; }), btn('Copy HTML', () => copyHtml(c)), btn('Make a copy', () => duplicate(c)), btn('Back up', () => backup([c], slug(c))),
          btn('Delete', () => { if (confirm(`Delete “${name}”? You can only get it back from a backup.`)) { list = list.filter((x) => x.id !== id); saveList(); store.drop('course.' + id); showList(); } })));
    });
    $('#courses').replaceChildren(...(rows.length ? rows : [h('p', { class: 'none-yet' }, 'No courses yet. Start with “New course”, or import a page you already have.')]));
  }
  function duplicate(c) {
    const copy = clone(c);
    copy.seo.name = (clean(c.seo.name) || 'Untitled course') + ' (copy)';
    save(newId(), copy);
    showList();
    if (c.price.linkInr || c.price.linkUsd) CB.toast('Copied. It still uses the old payment links, so check them before you publish.');
  }

  /* ---------- files and the clipboard ---------- */
  const slug = (c) => (clean(c.seo.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'course');
  function file(name, type, text) {
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  function backup(courses, name) {
    const arts = new Map(courses.flatMap((c) => CB.artsOf(c)).map((a) => [a.id, a]));
    file(name + '.json', 'application/json', JSON.stringify({ app: 'course-builder', version: 1, courses, arts: courses.length > 1 ? CB.myArts : [...arts.values()] }, null, 1));
  }
  CB.copy = function (text, done) {
    const byHand = () => {
      const box = $('#copyText');
      box.value = text;
      $('#dlgCopy').showModal();
      box.focus(); box.select();
      try { if (document.execCommand('copy')) { $('#dlgCopy').close(); CB.toast(done); } } catch (e) { /* the dialog explains what to do */ }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(() => CB.toast(done), byHand); else byHand();
  };
  function copyHtml(c) { CB.copy(CB.pageHtml(c), 'Copied. In WordPress, replace everything in the HTML box with this, then update the page.'); }
  const readFile = (input, then) => { const f = input.files[0]; input.value = ''; if (f) f.text().then(then); };

  /* ---------- list or editor ---------- */
  let openId = '';
  function route() {
    const id = (/^#course=(c[a-z0-9]+)$/.exec(location.hash) || [])[1] || '', course = id && load(id);
    if (openId) CB.editor.close();
    preview(false, true);
    openId = course ? id : '';
    $('#home').hidden = !!course;
    $('#edit').hidden = !course;
    document.body.classList.toggle('editing', !!course);
    document.title = course ? (clean(course.seo.name) || 'Untitled course') + ' | Course Builder' : 'Course Builder';
    if (course) CB.editor.open(course, (m) => save(id, m));
    else { if (location.hash) history.replaceState(null, '', location.pathname + location.search); showList(); scrollTo(0, 0); }
  }
  addEventListener('hashchange', route);
  addEventListener('pagehide', () => { if (openId) CB.editor.flush(); });
  addEventListener('storage', (ev) => {
    if (openId && ev.key === 'course-builder.course.' + openId) CB.toast('This course was changed in another tab. Reload this page before you go on.');
    if (!openId && /^course-builder\./.test(ev.key || '')) { list = store.get('list', []); showList(); }
  });

  $('#toHome').addEventListener('click', () => { location.hash = ''; });
  $('#copyHtml').addEventListener('click', () => { if (CB.editor.ready()) copyHtml(CB.editor.course()); });
  $('#download').addEventListener('click', () => { if (CB.editor.ready()) file(slug(CB.editor.course()) + '.html', 'text/html', CB.pageHtml(CB.editor.course())); });
  $('#toPage').addEventListener('click', () => $('#stage').scrollIntoView({ behavior: 'smooth' }));
  const phone = (on) => { $('#stage').classList.toggle('phone', on); $('#phone').setAttribute('aria-pressed', String(on)); $('#wide').setAttribute('aria-pressed', String(!on)); };
  $('#phone').addEventListener('click', () => phone(true));
  $('#wide').addEventListener('click', () => phone(false));
  function preview(on, quiet) {
    if (on === document.body.classList.contains('previewing')) return;
    document.body.classList.toggle('previewing', on);
    if (!quiet) CB.editor.preview(on);
  }
  $('#preview').addEventListener('click', () => preview(true));
  $('#endPreview').addEventListener('click', () => preview(false));
  addEventListener('keydown', (ev) => { if (ev.key === 'Escape') preview(false); });

  $('#backupAll').addEventListener('click', () => {
    const courses = list.map((x) => load(x.id)).filter(Boolean);
    if (courses.length) backup(courses, 'course-builder-backup-' + new Date().toLocaleDateString('en-CA')); else CB.toast('There is nothing to back up yet.');
  });
  $$('[data-close]').forEach((b) => b.addEventListener('click', () => b.closest('dialog').close()));

  /* ---------- new course ---------- */
  const from = () => $('#newForm').elements.from.value;
  function newFields() { $$('[data-from]', $('#newForm')).forEach((x) => { x.hidden = x.dataset.from !== from(); }); $('#newError').textContent = ''; }
  $('#newCourse').addEventListener('click', () => {
    $('#newForm').reset();
    const mine = list.map((x) => ({ id: x.id, c: load(x.id) })).filter((x) => x.c);
    $('#newCopy').replaceChildren(...mine.map((x) => h('option', { value: x.id }, clean(x.c.seo.name) || 'Untitled course')), ...CB.readyCourses.map((c, i) => h('option', { value: 'ready-' + i }, 'Original: ' + c.seo.name)));
    newFields();
    $('#dlgNew').showModal();
  });
  $('#newForm').addEventListener('change', (ev) => { if (ev.target.name === 'from') newFields(); });
  $('#newForm').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const name = clean($('#newName').value), way = from();
    let c;
    if (way === 'copy') {
      const id = $('#newCopy').value;
      c = CB.normal(/^ready-/.test(id) ? CB.readyCourses[+id.slice(6)] : load(id));
      c.seo.name = name || clean(c.seo.name) + ' (copy)';
    } else {
      const o = way === 'outline' ? CB.readOutline($('#newOutline').value) : null;
      if (o && !o.weeks) { $('#newError').textContent = 'I couldn’t find any weeks. Start each one on its own line, such as “Week 1: AWS Networking”.'; return; }
      c = fromOutline(o, name, Math.min(60, Math.max(1, Math.round(num($('#newWeeks').value)) || 8)));
    }
    open(c);
    $('#dlgNew').close();
    CB.toast(way === 'copy' && (c.price.linkInr || c.price.linkUsd) ? 'Created. It still uses the old payment links, so check them before you publish.' : 'Created. Next: add the price, payment links and start date in the panel.');
  });
  function fromOutline(o, name, weeks) {
    const c = CB.blankCourse(name || (o && o.name) || 'New course');
    c.course.mods = o ? o.mods : CB.emptyWeeks(weeks);
    if (o) { c.course.bonus = { ...c.course.bonus, ...o.bonus }; CB.suggestAll(c.course.mods); if (o.bonus.on) c.course.bonus.art = CB.suggestArt(o.bonus, new Set()); }
    c.batch.weeks = String(CB.weekCount(c));
    c.batch.classes = String(CB.weekCount(c) * 2);
    const ai = c.course.mods.some((m) => m.weeks.some((w) => /^(mlops|gpu|llm|rag|agent)-/.test(w.art)));
    c.intro.art = ai ? 'platform-8' : 'platform-6';
    return CB.normal(c);
  }
  function open(c) { const id = newId(); if (save(id, c)) location.hash = 'course=' + id; }

  /* ---------- import ---------- */
  $('#openImport').addEventListener('click', () => { $('#importText').value = ''; $('#importError').textContent = ''; $('#dlgImport').showModal(); });
  $('#importFile').addEventListener('change', (ev) => readFile(ev.target, bringIn));
  $('#importGo').addEventListener('click', () => bringIn($('#importText').value));
  function bringIn(text) {
    const r = CB.readAny(text);
    if (r.error) { $('#importError').textContent = r.error; return; }
    addArts(r.arts);
    const courses = r.outline ? [fromOutline(r.outline, '', 0)] : r.courses;
    $('#dlgImport').close();
    if (courses.length === 1) { open(courses[0]); CB.toast('Imported. Check the price and payment links before you publish.'); return; }
    [...courses].reverse().forEach((c) => save(newId(), c));
    showList();
    CB.toast(`${plural(courses.length, 'course')} imported.`);
  }

  /* ---------- make a new animation ---------- */
  let madeFor = () => {}, made = null;
  $('#makeIdea').replaceChildren(h('option', { value: '' }, 'Choose an idea'), ...CB.animationIdeas.map((x, i) => h('option', { value: String(i) }, `${x[0]}: ${x[1]}`)));
  $('#makeIdea').addEventListener('change', (ev) => { if (ev.target.value) $('#makeStory').value = CB.animationIdeas[+ev.target.value][2]; });
  CB.newArt = function (then) {
    madeFor = then;
    ['#makeStory', '#makeSvg', '#makeName', '#makeIdea'].forEach((s) => { $(s).value = ''; });
    tryArt('');
    $('#dlgMake').showModal();
  };
  function tryArt(src) {
    made = src.trim() ? CB.readSvg(src) : null;
    const ok = made && !made.error, view = $('#makeView');
    view.replaceChildren(ok ? made.node() : h('p', null, 'Your animation shows here.'));
    if (ok) $('#gallerycss').textContent = made.css('#makeView');
    $('#makeNote').textContent = made ? made.error || made.notes.join(' ') : '';
    $('#makeSave').disabled = !ok;
    if (ok) $('#makeName').value = made.name || $('#makeName').value;
  }
  $('#makeSvg').addEventListener('input', (ev) => tryArt(ev.target.value));
  $('#makeFile').addEventListener('change', (ev) => readFile(ev.target, (t) => { $('#makeSvg').value = t; tryArt(t); }));
  $('#makeCopy').addEventListener('click', () => {
    const story = $('#makeStory').value.trim();
    if (!story) { CB.toast('First say what the animation should show.'); $('#makeStory').focus(); return; }
    CB.copy(CB.animationPrompt.replace('{SCENARIO}', () => story), 'Prompt copied. Paste it into Claude, then bring the SVG code back here.');
  });
  $('#makeSave').addEventListener('click', () => {
    if (!made || made.error) return;
    const id = 'my-' + made.key, name = clean($('#makeName').value).slice(0, 80) || 'My animation', had = CB.myArts.find((a) => a.id === id);
    if (had) had.name = name; else CB.myArts.unshift({ id, name, src: $('#makeSvg').value.trim() });
    if (!store.set('arts', CB.myArts)) return;
    $('#dlgMake').close();
    madeFor(id);
    CB.toast('Saved to your library. You can use it in every course.');
  });
  CB.removeArt = function (id, then) {
    const users = list.map((x) => load(x.id)).filter((c) => c && CB.artsOf(c).some((a) => a.id === id)).length;
    if (!confirm(users ? `Delete this animation? ${plural(users, 'course')} will lose it.` : 'Delete this animation?')) return;
    CB.myArts = CB.myArts.filter((a) => a.id !== id);
    store.set('arts', CB.myArts);
    then();
  };

  start();
})(CB);
