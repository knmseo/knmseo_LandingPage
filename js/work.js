// Yehan — work page (work.html): one element per slide, every version of it side by side.
// Opening work.html#books (or any element key) starts on that element.
{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const line = document.getElementById('wkLine'), track = document.getElementById('wkTrack'), chips = document.getElementById('wkChips'), count = document.getElementById('wkCount');

track.innerHTML = YH.map(e => `<article class="wk-slide" data-k="${e.k}" aria-label="${e.name}">
 <div class="wk-top">
  <h2>${e.name}</h2>
  <p class="ask"><small>학부모가 묻는 것</small>${e.ask}</p>
  <p class="do"><small>그래서 이렇게 만듭니다</small>${e.do}</p>
 </div>
 <div class="wk-grid">${e.versions.map((v, i) => `<figure><div class="stage on${v.d ? ' dark' : ''}"><div class="demo">${v.h}</div></div><figcaption><b>${i + 1}</b>${v.n}</figcaption></figure>`).join('')}</div>
</article>`).join('');
chips.innerHTML = YH.map((e, i) => `<button role="tab" aria-selected="${i === 0}">${e.name}</button>`).join('');

const slides = [...track.children], keys = YH.map(e => e.k);
let cur = 0;
const fit = () => { track.style.height = slides[cur].offsetHeight + 'px'; };
const mark = i => {
 cur = i;
 count.textContent = (i + 1) + ' / ' + slides.length;
 if (line.textContent !== YH[i].line) { line.textContent = YH[i].line; if (!reduce) { line.classList.remove('swap'); void line.offsetWidth; line.classList.add('swap'); } }
 [...chips.children].forEach((b, k) => b.setAttribute('aria-selected', k === i));
 chips.children[i].scrollIntoView({block: 'nearest', inline: 'nearest'});
 if (location.hash.slice(1) !== keys[i]) history.replaceState(null, '', '#' + keys[i]);
 fit();
};
// picking an element switches straight to it: no sliding through the ones in between
const go = i => {
 i = (i + slides.length) % slides.length;
 track.scrollTo({left: slides[i].offsetLeft - track.offsetLeft, behavior: 'auto'});
 mark(i);
};

chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go([...chips.children].indexOf(b)); });
document.getElementById('wkPrev').onclick = () => go(cur - 1);
document.getElementById('wkNext').onclick = () => go(cur + 1);
track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } });

// swiping or trackpad scrolling also changes the selected element
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = slides.indexOf(e.target); if (i !== cur) mark(i); } }), {root: track, threshold: .6});
slides.forEach(s => io.observe(s));
const ro = new ResizeObserver(fit); slides.forEach(s => ro.observe(s));

// start on the element named in the address (work.html#books), if any
const fromHash = () => { const i = keys.indexOf(location.hash.slice(1)); return i < 0 ? 0 : i; };
go(fromHash());
addEventListener('hashchange', () => { const i = fromHash(); if (i !== cur) go(i); });
}
