// The animation library: the built-in drawings plus the ones you add.
(function (CB) {
  'use strict';
  CB.myArts = []; // [{id, name, src}], filled by app.js

  CB.findArt = (id) => CB.myArts.find((a) => a.id === id) || CB.animations.find((a) => a.id === id) || null;
  CB.allArts = () => [...CB.myArts.map((a) => ({ ...a, mine: true })), ...CB.animations];
  CB.artName = (id) => {
    if (/^platform-/.test(id)) return id === 'platform-8' ? 'AWS platform with AI' : 'AWS platform';
    const a = CB.findArt(id);
    return a ? a.name : 'None';
  };

  // Fixed drawings (icons, platform, video covers)
  CB.drawing = function (key) {
    const svg = CB.drawings[key];
    return svg ? document.importNode(new DOMParser().parseFromString(svg, 'text/html').querySelector('svg'), true) : null;
  };

  // The platform with only its first layers. 6 layers = AWS and DevOps, 8 = with GPUs and an AI agent.
  CB.platform = function (layers) {
    const svg = CB.drawing('platform');
    svg.querySelectorAll('[data-ly]').forEach((g) => { if (+g.dataset.ly > layers) g.remove(); });
    if (layers < 7) svg.setAttribute('viewBox', '-480 -300 860 726');
    return svg;
  };

  // How well a drawing fits a week: words from the title count more than words from the topics.
  const COMMON = /^(and|the|to|a|with|of|in|one|two|three|for|aws|its|from|foundations|fundamentals|production|running|advanced|data|free|high|image|test|cluster|python|api)$/;
  const words = (t) => String(t).toLowerCase().match(/[a-z0-9]+/g) || [];
  CB.artScore = function (week) {
    const title = new Set(words(week.title)), topics = new Set(words((week.topics || []).join(' ')));
    return (art) => [...new Set(words(`${art.tags || CB.readSvg(art.src).tags} ${art.name}`))].reduce((n, t) => n + (t.length < 2 || COMMON.test(t) ? 0 : title.has(t) ? 3 : topics.has(t) ? 0.5 : 0), 0);
  };
  // The best drawing that isn't on the page yet. Returns '' when nothing fits.
  CB.suggestArt = function (week, used) {
    const score = CB.artScore(week), best = CB.allArts().filter((a) => !used.has(a.id)).map((a) => [score(a), a.id]).sort((a, b) => b[0] - a[0])[0];
    return best && best[0] >= 3 ? best[1] : '';
  };
  CB.suggestAll = function (mods) {
    const used = new Set();
    mods.forEach((m) => m.weeks.forEach((w) => { if (!w.art) w.art = CB.suggestArt(w, used); if (w.art) used.add(w.art); }));
  };
})(CB);
