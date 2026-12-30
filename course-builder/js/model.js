// What a course is made of, and the cleaning that everything typed, pasted or loaded goes through.
window.CB = window.CB || {};
(function (CB) {
  'use strict';
  CB.colors = ['#5db0f2', '#1de9e6', '#7ef0c4', '#2fc48f', '#ffba5c', '#f2694b', '#ff8fb8', '#b69cff'];
  CB.sections = {
    offer: 'Offer banner', parts: 'Course parts', intro: 'Subtitle and drawing', outcomes: 'Outcomes', details: 'Batch details and price',
    demo: 'Demo classes', contact: 'Contact', course: 'Curriculum', join: 'Second price box', about: 'Instructor'
  };

  // The shape of a course. Each list holds one sample item, which shows what its items look like.
  // The other values are what a new course starts with.
  const SHAPE = {
    v: 7,
    offer: { title: '', note: '', end: '', button: 'Get this price', color: '#ffba5c' },
    price: {
      title: 'Enroll in this batch', inr: '', inrFull: '', usd: '', usdFull: '', linkInr: '', linkUsd: '', button: 'Enroll now',
      fine: 'You pay on Razorpay.', ask: 'Ask about paying in parts', askLink: 'https://wa.me/919259681620'
    },
    batch: { start: '', days: 'Saturday and Sunday', t1: '14:00', t2: '17:30', weeks: '', classes: '', rec: '2 years' },
    look: { accent: '#1de9e6', head: '#f05d3e', bg: '#0e1527', wide: true, clean: true, cleanbar: false, bar: false },
    parts: { items: [{ big: '', n: '', text: '', link: '' }] },
    intro: { text: '', btn: 'See price and enroll', demo: 'Watch a demo class', art: '' },
    outcomes: { title: 'What you walk away with', items: [''] },
    details: { title: 'Batch details', items: [{ label: '', value: '', link: '' }] },
    demo: { title: 'Watch a real class before you pay', text: 'Two recordings, so you can see how the classes run.', items: [{ title: '', link: '' }] },
    contact: { title: 'Questions before you join?', text: 'Ask about the course, a discount or paying in parts.', items: [{ label: '', value: '', link: '', icon: 'chat' }] },
    course: {
      title: 'Curriculum', text: '', projects: 'Projects', platform: '',
      mods: [{ title: '', color: '#5db0f2', weeks: [{ title: '', projects: [''], topics: [''], art: '' }] }],
      bonus: { on: false, label: 'Bonus class', title: '', topics: [''], art: '', after: '' }
    },
    join: { title: 'Join the next batch', text: 'Live classes on {days}, {time}. Every recording for {recordings}. First class: {date}.' },
    about: { label: 'About the instructor', name: 'Akhilesh Mishra', items: [''], links: [{ title: '', link: '' }] },
    seo: { name: '', desc: '', org: 'Living Devops', site: 'https://livingdevops.com/' },
    order: [{ id: '', on: true }],
    own: {}
  };
  CB.ownShape = { title: '', text: '', items: [''], btn: '', link: '' };

  CB.clone = (o) => JSON.parse(JSON.stringify(o));
  CB.clean = (t) => String(t == null ? '' : t).replace(/[\u0000-\u001f\u007f\u200b\ufeff\u00a0]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 2000);
  CB.num = (t) => { const n = parseFloat(String(t).replace(/[^0-9.]/g, '')); return n > 0 && isFinite(n) ? n : 0; };
  const hex = (v, d) => (/^#[0-9a-f]{6}$/i.test(v) ? v : d);

  // Only https, mailto, tel and links inside the page. Payment links: https only.
  CB.link = function (url, pay) {
    url = CB.clean(url);
    if (!url) return '';
    if (!pay && /^#[\w-]+$/.test(url)) return url;
    try {
      const u = new URL(url);
      if (!pay && (u.protocol === 'mailto:' || u.protocol === 'tel:')) return u.href;
      return u.protocol === 'https:' && !u.username && !u.password && u.hostname.indexOf('.') > 0 ? u.href : '';
    } catch (e) { return ''; }
  };
  CB.knownPay = (url) => /(^|\.)(razorpay\.com|razorpay\.me|rzp\.io|stripe\.com|paypal\.com|paypal\.me)$/.test(new URL(url).hostname);

  // Copies only what the shape knows about. Anything else in the data is dropped.
  function fit(shape, val, blank) {
    if (typeof shape === 'string') return typeof val === 'string' || typeof val === 'number' ? CB.clean(val) : blank ? '' : shape;
    if (typeof shape === 'boolean') return typeof val === 'boolean' ? val : blank ? true : shape;
    if (typeof shape === 'number') return shape;
    if (Array.isArray(shape)) return Array.isArray(val) ? val.slice(0, 300).map((v) => fit(shape[0], v, true)) : [];
    const from = val && typeof val === 'object' && !Array.isArray(val) ? val : {}, out = {};
    Object.keys(shape).forEach((k) => { out[k] = fit(shape[k], Object.prototype.hasOwnProperty.call(from, k) ? from[k] : undefined, blank); });
    return out;
  }

  // Names the drawings had in the two earlier editors
  const OLD_ART = ('vpc-security-groups auto-scaling docker-layers terraform-plan cicd-approval terraform-modules aws-organizations s3-lambda-email ' +
    'lambda-private-rds database-migration kubernetes-scheduler rolling-upgrade argocd-sync postgres-failover canary-traffic alert-to-trace ' +
    'error-budget chaos-war-room runtime-security image-patching soc2-evidence resume-interview mlops-pipeline gpu-sharing llm-batching ' +
    'rag-search agent-tools agent-trace agent-fix').split(' ');

  CB.normal = function (data) {
    const m = fit(SHAPE, data, false);
    const isDate = (d) => /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d));
    m.own = {};
    const own = data && data.own && typeof data.own === 'object' ? data.own : {};
    Object.keys(own).slice(0, 30).forEach((k) => { if (/^own\d+$/.test(k)) m.own[k] = fit(CB.ownShape, own[k], true); });
    const seen = {};
    m.order = m.order.filter((x) => { const ok = (CB.sections[x.id] || m.own[x.id]) && !seen[x.id]; seen[x.id] = true; return ok; });
    Object.keys(CB.sections).forEach((k) => { if (!seen[k]) m.order.push({ id: k, on: false }); });
    Object.keys(m.own).forEach((k) => { if (!seen[k]) m.order.push({ id: k, on: true }); });
    ['accent', 'head', 'bg'].forEach((k) => { m.look[k] = hex(m.look[k], SHAPE.look[k]); });
    m.offer.color = hex(m.offer.color, SHAPE.offer.color);
    m.course.mods.forEach((x, i) => { x.color = hex(x.color, CB.colors[i % CB.colors.length]); });
    if (!isDate(m.batch.start)) m.batch.start = '';
    if (!isDate(m.offer.end)) m.offer.end = '';
    ['t1', 't2'].forEach((k) => { if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(m.batch[k])) m.batch[k] = ''; });
    // pages made with the two earlier editors
    if (data && data.v < 7) {
      const rename = (o) => { const n = /^w(\d+)$/.exec(o.art); if (n) o.art = OLD_ART[n[1] - 1] || ''; };
      m.course.mods.forEach((x) => x.weeks.forEach(rename));
      rename(m.course.bonus);
      m.intro.art = 'platform-' + (m.course.mods.length > 6 ? 8 : 6);
      m.course.platform = m.intro.art.slice(-1);
    }
    return m;
  };

  /* ---------- a new course ---------- */
  CB.blankCourse = function (name) {
    const m = CB.normal({
      parts: { items: [] },
      outcomes: { items: ['First thing students walk away with'] },
      details: {
        items: [
          { label: 'First class', value: '{date}' }, { label: 'Days', value: '{days}' }, { label: 'Time', value: '{time}' },
          { label: 'Length', value: '{weeks} weeks, {classes} live classes' }, { label: 'Format', value: 'Live online, in English' },
          { label: 'Recordings', value: 'Every class, for {recordings}' },
          { label: 'Instructor', value: 'Akhilesh Mishra', link: 'https://www.linkedin.com/in/akhilesh-mishra-0ab886124/' }
        ]
      },
      demo: { items: [] },
      contact: {
        items: [
          { label: 'WhatsApp', value: '+91 9259681620', link: 'https://wa.me/919259681620', icon: 'chat' },
          { label: 'Email', value: 'livingdevops@gmail.com', link: 'mailto:livingdevops@gmail.com', icon: 'mail' }
        ]
      },
      about: CB.readyCourses[0].about,
      order: Object.keys(CB.sections).map((id) => ({ id, on: id !== 'parts' && id !== 'outcomes' }))
    });
    m.seo.name = CB.clean(name);
    m.intro.text = 'Write one or two sentences that say what this course teaches and who it is for.';
    m.about.items[0] = m.about.items[0].replace('this AWS DevOps bootcamp', 'this course');
    return m;
  };
  CB.emptyWeeks = (n) => [{ title: 'Name this module', color: CB.colors[0], weeks: Array.from({ length: n }, () => ({ title: 'Name this week', projects: [], topics: [], art: '' })) }];
  CB.weekCount = (m) => m.course.mods.reduce((n, x) => n + x.weeks.length, 0);

  // Reads a plain outline: "Module 1: …", "Week 1: …", topics as lines, "Projects" before the projects.
  // It works with or without #, bullets and bold, so a syllabus copied from a chat or a doc is fine.
  CB.readOutline = function (text) {
    const mods = [], bonus = { on: false, label: 'Bonus class', title: '', topics: [], art: '', after: '' };
    let name = '', mod = null, week = null, list = null;
    const strip = (t) => t.replace(/^#+\s*/, '').replace(/^\s*(?:[-*\u2022\u25cf]|\d+[.)])\s+/, '').replace(/\*\*|__/g, '').replace(/\s+/g, ' ').trim();
    const addMod = (title) => { mod = { title, color: CB.colors[mods.length % CB.colors.length], weeks: [] }; mods.push(mod); week = null; list = null; };
    for (const raw of String(text || '').slice(0, 300000).split(/\r?\n/)) {
      const line = strip(raw);
      let m;
      if (!line || /^[-=_*\s]+$/.test(line)) continue;
      if ((m = /^module\s+\d+\s*(?:\([^)]*\))?\s*[:.\-\u2013\u2014]*\s*(.*)$/i.exec(line))) addMod(m[1].replace(/\s*\((?:\d+\s+weeks?|weeks?\s[^)]*)\)\s*$/i, '').replace(/^weeks?\s+[\d\s\u2013\u2014-]+(?:to\s+\d+)?\s*[:.)]\s*/i, '') || 'Name this module');
      else if ((m = /^week\s+\d+\s*[:.\-\u2013\u2014]*\s*(.*)$/i.exec(line))) {
        if (!mod) addMod('Curriculum');
        week = { title: m[1] || 'Name this week', projects: [], topics: [], art: '' };
        mod.weeks.push(week); list = week.topics;
      } else if ((m = /^(bonus(?:\s+(?:class|week))?)\b\s*[:\-\u2013\u2014]*\s*(.*)$/i.exec(line))) {
        bonus.on = true; bonus.title = m[2] || 'Bonus class'; week = null; list = bonus.topics;
        bonus.after = String(mods.length);
      } else if (week && /^(?:projects?|capstone(?:\s+project)?)\s*:?$/i.test(line)) list = week.projects;
      else if (week && (m = /^(?:projects?|capstone project)\s*:\s*(.+)$/i.exec(line))) week.projects.push(CB.clean(m[1]));
      else if (/^class(?:es)?\s+\d+\b/i.test(line) || /^topics(?:\s+covered)?\s*:?$/i.test(line)) { if (week) list = week.topics; }
      else if (list) list.push(CB.clean(line));
      else if (!name && /^\s*#\s/.test(raw)) name = line;
    }
    if (bonus.after === String(mods.length)) bonus.after = '';
    return { name, mods, bonus, weeks: mods.reduce((n, x) => n + x.weeks.length, 0) };
  };

  /* ---------- pages and backups ---------- */
  // Finds courses in whatever was pasted or opened: page HTML, a backup file, or an outline.
  CB.readAny = function (text) {
    text = String(text || '');
    if (/^\s*[{[]/.test(text)) {
      let j;
      try { j = JSON.parse(text); } catch (e) { return { error: 'This backup file is damaged, so it can’t be read.' }; }
      if (j && j.app === 'course-builder' && Array.isArray(j.courses)) return { courses: j.courses.slice(0, 200).map(CB.normal), arts: readArts(j.arts) };
      return { error: 'This isn’t a Course Builder backup.' };
    }
    const root = new DOMParser().parseFromString(text, 'text/html').getElementById('ldb'); // parsed only, never run
    if (root) {
      try {
        const j = JSON.parse(root.getAttribute('data-ld'));
        if (!j || typeof j !== 'object') throw 0;
        return { courses: [CB.normal(j)], arts: readArts(j.arts) };
      } catch (e) { return { error: 'This page was made with an older editor. Open it there, copy it again and try once more.' }; }
    }
    const o = CB.readOutline(text);
    return o.weeks ? { outline: o } : { error: 'I couldn’t find a course in this. Paste the full HTML box from WordPress, a backup file, or an outline with “Week 1: …” lines.' };
  };
  function readArts(list) {
    return (Array.isArray(list) ? list : []).slice(0, 300).filter((a) => a && typeof a.src === 'string' && /^my-[a-z0-9]+$/.test(a.id) && !CB.readSvg(a.src).error)
      .map((a) => ({ id: a.id, name: CB.clean(a.name).slice(0, 80) || 'My animation', src: a.src }));
  }
})(window.CB);
