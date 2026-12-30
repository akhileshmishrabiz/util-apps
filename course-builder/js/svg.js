// Checks an animation (one <svg>) before the app uses it.
// Only drawing tags, safe attributes and CSS movement get through. Scripts, links and outside files never do.
// Every class, id and @keyframes name gets its own prefix, so two animations on one page can't clash.
(function (CB) {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const TAGS = new Set(
    'svg g path rect circle ellipse line polyline polygon text tspan defs linearGradient radialGradient stop clipPath mask use symbol'.split(' ')
  );
  const QUIET = new Set(['title', 'desc', 'style', 'metadata', '#comment']); // read or skipped, no warning
  const ATTRS = new Set(
    ('viewBox preserveAspectRatio d points x y x1 y1 x2 y2 cx cy r rx ry dx dy width height transform fill fill-opacity fill-rule clip-rule ' +
      'stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-dasharray stroke-dashoffset stroke-miterlimit opacity visibility ' +
      'font-size font-weight text-anchor dominant-baseline letter-spacing textLength lengthAdjust pathLength vector-effect paint-order ' +
      'offset stop-color stop-opacity gradientUnits gradientTransform spreadMethod fx fy clip-path mask clipPathUnits maskUnits maskContentUnits').split(' ')
  );
  const CSS_PROPS =
    /^(animation(-[a-z-]+)?|transform(-origin|-box)?|translate|rotate|scale|opacity|visibility|fill(-opacity|-rule)?|stroke(-[a-z]+)?|stop-color|stop-opacity|font-size|font-weight|letter-spacing|text-anchor|clip-path|offset(-[a-z]+)?|paint-order)$/;
  const VALUE = /^[\w\s.,%#()+\-*/"']*$/;
  const MAX = 300000;

  function hash(text) {
    let h = 5381;
    for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
    return 'a' + h.toString(36);
  }

  // url(#id) may point inside the drawing. Any other url() is refused.
  function safeValue(value, key) {
    if (!VALUE.test(value) || value.includes('/*')) return null;
    const v = value.replace(/url\(\s*["']?#([\w-]+)["']?\s*\)/g, `url(#${key}-$1)`);
    return /url\(/i.test(v.replace(/url\(#[\w-]+\)/g, '')) ? null : v;
  }

  function split(text, sep) {
    const out = [];
    let depth = 0, quote = '', from = 0;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quote) { if (c === quote) quote = ''; }
      else if (c === '"' || c === "'") quote = c;
      else if (c === '(') depth++;
      else if (c === ')') depth--;
      else if (c === sep && !depth) { out.push(text.slice(from, i)); from = i + 1; }
    }
    return out.concat(text.slice(from)).map((x) => x.trim()).filter(Boolean);
  }

  function declarations(text, key, names) {
    return split(text, ';').map((line) => {
      const at = line.indexOf(':');
      const prop = line.slice(0, at).trim().toLowerCase();
      let value = line.slice(at + 1).replace(/!important/gi, '').trim();
      if (at < 1 || !CSS_PROPS.test(prop)) return '';
      if (prop === 'animation' || prop === 'animation-name') {
        value = value.replace(/[A-Za-z_][\w-]*/g, (w) => (names.has(w) ? `${key}-${w}` : w));
      }
      value = safeValue(value, key);
      return value ? `${prop}:${value}` : '';
    }).filter(Boolean).join(';');
  }

  // ".box, #lid" becomes ".key .key-box, .key #key-lid"
  function selector(text, key) {
    const parts = split(text, ',').map((one) => {
      if (!/^[\w\s.#>+~:()-]+$/.test(one) || /^(svg|:root|\*)$/i.test(one)) return null;
      return `.${key} ` + one.replace(/([.#])([A-Za-z_][\w-]*)/g, `$1${key}-$2`);
    });
    return parts.every(Boolean) ? parts : null;
  }

  function readCss(text, key, names) {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(text.replace(/@import[^;]*;?/gi, '')); // parsed only, never added to the page
    const rules = [...sheet.cssRules];
    rules.forEach((r) => { if (r instanceof CSSKeyframesRule) names.add(r.name); });
    return rules.map((r) => {
      if (r instanceof CSSKeyframesRule) {
        if (!/^[\w-]+$/.test(r.name)) return null;
        const steps = [...r.cssRules].map((k) => `${k.keyText.replace(/\s/g, '')}{${declarations(k.style.cssText, key, names)}}`);
        return { text: `@keyframes ${key}-${r.name}{${steps.join('')}}` };
      }
      if (r instanceof CSSStyleRule) {
        const s = selector(r.selectorText, key), d = declarations(r.style.cssText, key, names);
        return s && d ? { selectors: s, body: d } : null;
      }
      return null; // @media and the rest: the page already handles reduced motion
    }).filter(Boolean);
  }

  function parse(source) {
    const start = source.search(/<svg[\s>]/i), end = source.toLowerCase().lastIndexOf('</svg>');
    if (start < 0 || end < start) return null;
    const code = source.slice(start, end + 6);
    const strict = new DOMParser().parseFromString(/xmlns=/.test(code) ? code : code.replace(/<svg/i, `<svg xmlns="${NS}"`), 'image/svg+xml');
    if (!strict.querySelector('parsererror') && strict.documentElement.localName === 'svg') return strict.documentElement;
    return new DOMParser().parseFromString(code, 'text/html').querySelector('svg'); // forgiving: a stray & and so on
  }

  const cache = new Map();

  // Returns {error} or {key, name, about, tags, notes, node(), css(scope)}
  CB.readSvg = function (source) {
    source = String(source || '');
    if (cache.has(source)) return cache.get(source);
    const done = (r) => { cache.set(source, r); return r; };
    if (source.length > MAX) return done({ error: 'This drawing is too big. Ask for one under 15 KB.' });
    const from = parse(source);
    if (!from) return done({ error: 'I can’t find a complete <svg>…</svg> here. Copy the whole code block and paste it again.' });

    const key = hash(source), names = new Set(), notes = new Set();
    const css = readCss([...from.querySelectorAll('style')].map((s) => s.textContent).join('\n'), key, names);
    const text = (sel) => ((from.querySelector(sel) || {}).textContent || '').replace(/\s+/g, ' ').trim();

    function copy(el) {
      const to = document.createElementNS(NS, el.localName);
      for (const a of [...el.attributes]) {
        const n = a.name, v = a.value;
        if (n === 'class') to.setAttribute('class', v.split(/\s+/).filter((c) => /^[\w-]+$/.test(c)).map((c) => `${key}-${c}`).join(' '));
        else if (n === 'id') { if (/^[\w-]+$/.test(v)) to.setAttribute('id', `${key}-${v}`); }
        else if (n === 'style') { const d = declarations(v, key, names); if (d) to.setAttribute('style', d); }
        else if (/^(xlink:)?href$/.test(n)) { if (el.localName === 'use' && /^#[\w-]+$/.test(v)) to.setAttribute('href', `#${key}-${v.slice(1)}`); }
        else if (ATTRS.has(n)) { const s = safeValue(v, key); if (s !== null) to.setAttribute(n, s); }
      }
      for (const c of [...el.childNodes]) {
        if (c.nodeType === 3) { if (/^(text|tspan)$/.test(el.localName)) to.appendChild(document.createTextNode(c.data.replace(/\s+/g, ' '))); }
        else if (c.nodeType === 1) {
          if (TAGS.has(c.localName) && c.localName !== 'svg') to.appendChild(copy(c));
          else if (!QUIET.has(c.localName)) notes.add(c.localName);
        }
      }
      return to;
    }

    const node = copy(from);
    if (!node.getAttribute('viewBox')) {
      const w = parseFloat(from.getAttribute('width')), h = parseFloat(from.getAttribute('height'));
      if (!(w > 0 && h > 0)) return done({ error: 'The <svg> has no viewBox. Ask for viewBox="0 0 480 300".' });
      node.setAttribute('viewBox', `0 0 ${w} ${h}`);
    }
    if (!node.querySelector('path,rect,circle,ellipse,line,polyline,polygon,text,use')) return done({ error: 'This <svg> has nothing drawn in it.' });
    const name = text('title').slice(0, 80), about = (from.getAttribute('aria-label') || name || 'Animation').slice(0, 300);
    ['width', 'height', 'style', 'x', 'y', 'id'].forEach((n) => node.removeAttribute(n));
    node.setAttribute('class', `ld-anim ${key}`);
    node.setAttribute('role', 'img');
    node.setAttribute('aria-label', about);

    const list = [...notes].map((n) => `Removed <${n}>, which isn’t allowed on the page.`);
    if (![...names].length) list.push(/animate/.test([...notes].join()) ? 'It moves with <animate>. Ask for CSS @keyframes instead.' : 'Nothing moves in this drawing. Ask for CSS @keyframes if you want it animated.');
    return done({
      key, name, about, tags: text('desc').toLowerCase().slice(0, 300), notes: list,
      node: () => node.cloneNode(true),
      css: (scope) => css.map((r) => r.text || `${r.selectors.map((s) => (scope ? scope + ' ' : '') + s).join(',')}{${r.body}}`).join('\n')
    });
  };
})(CB);
