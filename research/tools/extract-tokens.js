(() => {
  const top = (m, n = 12) => Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `${k} ×${v}`);
  const inc = (m, k, w = 1) => { if (k && k !== 'none' && k !== 'normal' && k !== 'rgba(0, 0, 0, 0)' && k !== '0px') m[k] = (m[k] || 0) + w; };
  const vars = {};
  for (const ss of document.styleSheets) {
    let rules; try { rules = ss.cssRules; } catch (e) { continue; }
    const walk = (rs) => { for (const r of rs) {
      if (r.cssRules && !r.selectorText) { walk(r.cssRules); continue; }
      if (!r.style || !/(:root|^html|^body|\[data-theme|\.dark|\.light|data-mui)/.test(r.selectorText || '')) continue;
      for (const p of r.style) if (p.startsWith('--')) { const v = r.style.getPropertyValue(p).trim(); if (v.length < 90 && /#|rgb|hsl|oklch|px|rem|gradient|font|var\(|^\d/.test(v)) vars[p] = v; }
    } };
    walk(rules);
  }
  const bg = {}, fg = {}, border = {}, radius = {}, font = {}, size = {}, weight = {}, shadow = {}, grad = {}, ls = {};
  const els = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top < innerHeight * 3; });
  for (const e of els) {
    const s = getComputedStyle(e); const r = e.getBoundingClientRect(); const area = Math.min(r.width * r.height, 200000) / 1000;
    inc(bg, s.backgroundColor, area); inc(radius, s.borderTopLeftRadius); inc(shadow, s.boxShadow.length < 140 ? s.boxShadow : null);
    if (s.borderTopWidth !== '0px' && s.borderTopStyle !== 'none') inc(border, s.borderTopColor);
    if (s.backgroundImage.includes('gradient')) inc(grad, s.backgroundImage.slice(0, 160));
    const hasText = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (hasText) { inc(fg, s.color); inc(font, s.fontFamily.split(',').slice(0, 2).join(',')); inc(size, s.fontSize); inc(weight, s.fontWeight); inc(ls, s.letterSpacing); }
  }
  const pick = (el) => { const s = getComputedStyle(el); const r = el.getBoundingClientRect(); return { t: (el.innerText || el.value || el.placeholder || '').trim().slice(0, 24), h: Math.round(r.height), bg: s.backgroundColor, bgi: s.backgroundImage.slice(0, 90), c: s.color, rad: s.borderTopLeftRadius, b: s.borderTopWidth !== '0px' ? `${s.borderTopWidth} ${s.borderTopColor}` : '', pad: s.padding, fs: s.fontSize, fw: s.fontWeight, ff: s.fontFamily.split(',')[0] }; };
  const vis = (sel, n) => [...document.querySelectorAll(sel)].filter(e => { const r = e.getBoundingClientRect(); return r.width > 20 && r.height > 14 && r.top >= 0 && r.top < innerHeight; }).slice(0, n).map(pick);
  const bs = getComputedStyle(document.body), hs = getComputedStyle(document.documentElement);
  window.__ds = JSON.stringify({
    url: location.href, title: document.title, vw: innerWidth,
    page: { bodyBg: bs.backgroundColor, htmlBg: hs.backgroundColor, bodyBgImg: bs.backgroundImage.slice(0, 120), color: bs.color, font: bs.fontFamily, size: bs.fontSize, scheme: hs.colorScheme },
    fontsLoaded: [...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family.replace(/"/g, '')} ${f.weight}`))].slice(0, 20),
    vars: Object.fromEntries(Object.entries(vars).slice(0, 70)),
    bg: top(bg), fg: top(fg), border: top(border, 8), radius: top(radius, 10), font: top(font, 6), size: top(size, 12), weight: top(weight, 6), letterSpacing: top(ls, 5), shadow: top(shadow, 6), gradients: top(grad, 8),
    buttons: vis('button, a[role=button], [role=tab]', 8), inputs: vis('input, select', 3)
  }); return window.__ds.length;
})()
