// Yehan — behaviour for interactive element versions (used on the main page and work.html).
{

// 교재 소개 / 3D: the books turn a little with the pointer
document.addEventListener('pointermove', e => {
 const s = e.target.closest && e.target.closest('.b3');
 if (!s) return;
 const r = s.getBoundingClientRect();
 s.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
 s.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
});
document.addEventListener('pointerout', e => {
 const s = e.target.closest && e.target.closest('.b3');
 if (s && !s.contains(e.relatedTarget)) { s.style.removeProperty('--mx'); s.style.removeProperty('--my'); }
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
}
