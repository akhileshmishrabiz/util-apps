// Script of the finished page: countdown, currency by time zone, and pausing drawings that are off screen.
// The page works without it. This function is copied into the page as text, and WordPress changes the
// "&" and "<" signs and blank lines, so keep those three (and comments) out of the function.
CB.livePage = function () {
  'use strict';
  var d = document,
    b = d.getElementById('ldb');
  if (!b) {
    return;
  }
  function all(s, e) {
    return [].slice.call((e || b).querySelectorAll(s));
  }
  var calm = false;
  if (window.matchMedia) {
    calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  }
  b.classList.add('ld-js');
  var zone = '';
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch (e) {}
  var usd = d.getElementById('ld-usd');
  if (usd) {
    if (zone) {
      if (!/^Asia\/(Kolkata|Calcutta)$/.test(zone)) {
        usd.checked = true;
      }
    }
  }
  function two(n) {
    return n > 9 ? String(n) : '0' + n;
  }
  function flip(t, v) {
    var o = t.lastElementChild,
      i = d.createElement('i');
    if (o) {
      if (o.textContent === v) {
        return;
      }
    }
    i.textContent = v;
    if (!o || calm) {
      t.textContent = '';
      t.appendChild(i);
      return;
    }
    o.className = 'ld-out';
    i.className = 'ld-new';
    t.appendChild(i);
    setTimeout(function () {
      o.remove();
    }, 380);
  }
  function tick() {
    if (!d.contains(b)) {
      clearInterval(timer);
      return;
    }
    all('[data-end]').forEach(function (p) {
      var s = Math.floor((+p.getAttribute('data-end') - Date.now()) / 1000);
      if (0 >= s) {
        p.hidden = true;
        return;
      }
      var v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
      all('.ld-cd', p).forEach(function (c) {
        c.hidden = false;
      });
      all('[data-u]', p).forEach(function (t) {
        flip(t, two(v[t.getAttribute('data-u')]));
      });
    });
  }
  var timer = setInterval(tick, 1000);
  tick();
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(
      function (l) {
        l.forEach(function (e) {
          e.target.classList.toggle('ld-off', !e.isIntersecting);
        });
      },
      { rootMargin: '80px' },
    );
    all('.ld-anim,.ld-plat').forEach(function (s) {
      s.classList.add('ld-off');
      io.observe(s);
    });
    var bar = all('.ld-bar')[0],
      seen = [];
    if (bar) {
      var io2 = new IntersectionObserver(function (l) {
        l.forEach(function (e) {
          seen = seen.filter(function (x) {
            return x !== e.target;
          });
          if (e.isIntersecting) {
            seen.push(e.target);
          }
        });
        bar.classList.toggle('ld-hide', seen.length > 0);
      });
      all('.ld-card,.ld-intro .ld-row').forEach(function (c) {
        io2.observe(c);
      });
    }
  }
  if (window.matchMedia) {
    if (matchMedia('(max-width:700px)').matches) {
      all('details').forEach(function (e) {
        e.open = false;
      });
    }
  }
  all('.ld-tools').forEach(function (t) {
    t.hidden = false;
  });
  all('.ld-open').forEach(function (x) {
    x.addEventListener('click', function () {
      var o = x.getAttribute('aria-pressed') !== 'true';
      all('details').forEach(function (e) {
        e.open = o;
      });
      x.setAttribute('aria-pressed', String(o));
      x.textContent = o ? 'Hide all topics' : 'Show all topics';
    });
  });
  all('.ld-pause').forEach(function (x) {
    x.addEventListener('click', function () {
      var o = b.classList.toggle('ld-still');
      x.setAttribute('aria-pressed', String(o));
      x.textContent = o ? 'Play animations' : 'Pause animations';
    });
  });
};
