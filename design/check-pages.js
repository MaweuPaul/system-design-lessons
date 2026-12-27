// Opens every lesson and exercise in small frames and lists labels that collide or leave the picture, wide pages and errors.
export default async (w, h, only, settle = 900) => {
  const {lessons} = await import('/src/lessons/index.js'), {exercises} = await import('/src/build/exercises.js'), keep = {...localStorage}, bad = [];
  const jobs = ['home', ...lessons.flatMap(l => [`${l.id}-2`, `${l.id}-${l.steps.length}`]), ...exercises.map((_, i) => `build-${i + 1}`)].filter(j => !only || only.includes(j)), total = jobs.length;
  window.report = {bad, total, left: total};
  const r = e => e.getBoundingClientRect(), hit = (a, b, m) => a.left < b.right - m && b.left < a.right - m && a.top < b.bottom - m && b.top < a.bottom - m;
  await Promise.all([1, 2, 3, 4, 5].map(async () => {
    const f = document.createElement('iframe'); f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;z-index:99;border:0;background:#fff`; f.src = '/?check#home'; document.body.append(f);
    await new Promise(k => { f.onload = k; }); const win = f.contentWindow, d = f.contentDocument; win.addEventListener('error', e => bad.push([win.location.hash, 'error', e.message]));
    for (let at; (at = jobs.shift());) {
      win.location.hash = at; await new Promise(k => setTimeout(k, settle));
      const svg = d.querySelector('#stage svg:not(.icon), .city'), S = svg && r(svg); if (!svg) { bad.push([at, 'no picture']); continue; }
      const L = [...svg.querySelectorAll('.label')].filter(e => r(e).width), solid = [...svg.querySelectorAll('.lift')];
      L.forEach((a, i) => { if (r(a).left < S.left - 1 || r(a).right > S.right + 1 || r(a).bottom > S.bottom + 1) bad.push([at, 'label out', a.textContent]); L.slice(i + 1).forEach(b => hit(r(a), r(b), 2) && bad.push([at, 'labels', a.textContent, b.textContent])); solid.forEach((s, n) => { const b = r(s), m = {left: b.left + b.width * .25, right: b.right - b.width * .25, top: b.top, bottom: b.bottom - b.height * .2}; if (s.closest('.block') !== a.closest('.block') && hit(r(a), m, 2)) bad.push([at, 'label on machine', a.textContent, s.closest('.block').textContent]); }); });
      if (d.documentElement.scrollWidth > win.innerWidth) bad.push([at, 'wide page', d.documentElement.scrollWidth]);
      window.report.left = jobs.length;
    }
    f.remove();
  }));
  Object.keys(localStorage).forEach(k => k in keep || localStorage.removeItem(k)); Object.entries(keep).forEach(([k, v]) => localStorage.setItem(k, v)); window.report.done = true;
};
