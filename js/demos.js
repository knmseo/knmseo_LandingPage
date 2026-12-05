// Yehan — behaviour for interactive element versions (used on the main page and work.html).
{

// 교재 소개 / 3D: the books turn a little with the pointer
// the book under a given x: split the row at the midpoints between book centres
const column = (s, x) => {
 let best = null, bd = Infinity;
 s.querySelectorAll('[data-v]').forEach(b => { const r = b.getBoundingClientRect(), d = Math.abs(x - (r.left + r.right) / 2); if (d < bd) { bd = d; best = b; } });
 return best;
};
document.addEventListener('pointermove', e => {
 const s = e.target.closest && e.target.closest('.b3');
 if (!s) return;
 const r = s.getBoundingClientRect();
 s.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
 s.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
 // hover goes to the book whose column the pointer is in, so the tilt never makes it flicker
 const near = s.dataset.sel == null && !s.closest('.tile') ? column(s, e.clientX) : null;
 s.querySelectorAll('.b3-b').forEach(b => b.classList.toggle('hov', b === near));
});
document.addEventListener('pointerout', e => {
 const s = e.target.closest && e.target.closest('.b3');
 if (s && !s.contains(e.relatedTarget)) { s.style.removeProperty('--mx'); s.style.removeProperty('--my'); s.querySelectorAll('.hov').forEach(b => b.classList.remove('hov')); }
});

// 교재 소개 / 캐러셀형: stacked books; a label, the arrows or the stack bring a book to the front
const setFront = (bs, i) => {
 const books = [...bs.querySelectorAll('.bs-b')], n = books.length;
 i = (i + n) % n;
 bs.dataset.cur = i;
 books.forEach((b, k) => b.style.setProperty('--p', (k - i + n) % n));
 bs.querySelectorAll('[data-bs]').forEach((l, k) => l.setAttribute('aria-current', k === i));
};
document.addEventListener('click', e => {
 const bs = e.target.closest && e.target.closest('.bs');
 if (!bs) return;
 const cur = +(bs.dataset.cur || 0), pick = e.target.closest('[data-bs]'), step = e.target.closest('[data-bs-step]');
 if (pick) setFront(bs, +pick.dataset.bs);
 else if (step) setFront(bs, cur + +step.dataset.bsStep);
});
// pickers: inside [data-pick], clicking a [data-v] item selects it; [data-p] panels with the same value show.
// The container gets data-sel, so CSS can filter or dim. data-toggle lets a second click clear it; [data-close] clears it.
// On the main page the versions sit inside tile links, so clicks there keep opening the 콘텐츠 page.
const pick = (g, v) => {
 const cls = g.dataset.pick || 'on';
 if (v == null) delete g.dataset.sel; else g.dataset.sel = v;
 let shown = false;
 g.querySelectorAll('[data-v],[data-p]').forEach(x => { const on = (x.dataset.v ?? x.dataset.p) === v; x.classList.toggle(cls, on); if (on && 'p' in x.dataset) shown = true; });
 g.querySelectorAll('[data-else]').forEach(x => x.classList.toggle(cls, v != null && !shown));
};
// data-near: a click that misses every item still picks the closest one within 28px
const nearest = (g, x, y) => {
 let best = null, bd = 28;
 g.querySelectorAll('[data-v]').forEach(it => { const r = it.getBoundingClientRect(); const d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom)); if (d < bd) { bd = d; best = it; } });
 return best;
};
document.addEventListener('click', e => {
 const t = e.target.closest ? e.target : e.target.parentElement;
 const g = t && t.closest('[data-pick]');
 if (!g || g.closest('.tile')) return;
 if (t.closest('[data-close]')) return pick(g, null);
 let it = t.closest('[data-v]');
 if (g.dataset.near === 'x') it = column(g, e.clientX);
 else if ((!it || !g.contains(it)) && g.hasAttribute('data-near')) it = nearest(g, e.clientX, e.clientY);
 if (!it || !g.contains(it)) return;
 const v = it.dataset.v;
 pick(g, g.hasAttribute('data-toggle') && g.dataset.sel === v ? null : v);
});
document.addEventListener('keydown', e => {
 if (e.key !== 'Enter' && e.key !== ' ') return;
 const it = e.target.closest && e.target.closest('[data-pick] [data-v], [data-pick] [data-close]');
 if (!it) return;
 e.preventDefault();
 it.dispatchEvent(new MouseEvent('click', {bubbles: true}));
});
// make the picker items reachable by keyboard (runs after work.js has drawn the versions)
document.addEventListener('DOMContentLoaded', () => {
 document.querySelectorAll('[data-pick] [data-v]').forEach(x => { if (!x.closest('.tile')) { x.setAttribute('tabindex', '0'); x.setAttribute('role', 'button'); } });
});
}
