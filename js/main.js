// Yehan — main page behaviour (index.html only). Everything runs after the HTML is parsed (script is deferred).
{
// element tiles, built from js/elements.js; each opens that element on work.html
const bento = document.getElementById('bento');
bento.insertAdjacentHTML('afterbegin', YH.map(e => `<a class="tile ${e.tile}" href="work.html#${e.k}" data-k="${e.k}"><div class="demo">${e.versions[0].h}</div><div class="cap">${e.name}<span class="cap-n">${e.versions.length}가지 버전</span><span class="cap-go">버전 모두 보기</span></div></a>`).join(''));
const tiles = {};
bento.querySelectorAll('.tile').forEach(t => tiles[t.dataset.k] = t);

// tiles take turns being highlighted; pauses while the pointer is over the grid
const order = ['curri','books','teacher','time','notice','qa','review','board','video'];
let ri = 0, paused = false;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const light = k => { Object.values(tiles).forEach(t => t.classList.remove('on')); void tiles[k].offsetWidth; tiles[k].classList.add('on'); };
light(order[0]);
bento.addEventListener('mouseenter', () => paused = true);
bento.addEventListener('mouseleave', () => paused = false);
setInterval(() => { if (paused || document.hidden) return; ri = (ri + 1) % order.length; light(order[ri]); }, 3000);

// top gallery: four sideways slides with tabs, arrows and arrow keys
const hgTrack = document.getElementById('hgTrack'), hgSlides = [...hgTrack.children], hgTabs = document.getElementById('hgTabs');
hgTabs.innerHTML = hgSlides.map((s, i) => `<button role="tab" aria-selected="${i === 0}">${s.getAttribute('aria-label')}</button>`).join('');
let hgCur = 0;
// phones move the slides with a transform (the track never scrolls); wider screens scroll the track sideways
const hgPhone = matchMedia('(max-width:760px)');
const hgMark = () => { [...hgTabs.children].forEach((b, k) => b.setAttribute('aria-selected', k === hgCur)); hgTrack.style.setProperty('--hg', hgCur); hgFit(); };
const hgGo = i => {
 hgCur = (i + hgSlides.length) % hgSlides.length;
 if (hgPhone.matches) { hgTrack.scrollLeft = 0; hgMark(); }
 else hgTrack.scrollTo({left: hgSlides[hgCur].offsetLeft - hgTrack.offsetLeft, behavior: reduce ? 'auto' : 'smooth'});
 // on a phone the tabs sit below a tall slide: bring the new slide's top back into view
 if (hgTrack.getBoundingClientRect().top < 0) hgTrack.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'});
};
hgPhone.addEventListener('change', () => { hgTrack.scrollLeft = 0; hgGo(hgCur); });
hgTabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) hgGo([...hgTabs.children].indexOf(b)); });
document.getElementById('hgPrev').onclick = () => hgGo(hgCur - 1);
document.getElementById('hgNext').onclick = () => hgGo(hgCur + 1);
document.getElementById('hgSidePrev').onclick = () => hgGo(hgCur - 1);
document.getElementById('hgSideNext').onclick = () => hgGo(hgCur + 1);
hgTrack.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); hgGo(hgCur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); hgGo(hgCur - 1); } });
// the track takes the height of the slide in view, so a short slide leaves no gap below it
const hgFit = () => { hgTrack.style.height = hgSlides[hgCur].offsetHeight + 'px'; };
const hgIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !hgPhone.matches) { hgCur = hgSlides.indexOf(e.target); hgMark(); } }), {root: hgTrack, threshold: .6});
const hgRO = new ResizeObserver(hgFit); hgSlides.forEach(s => hgRO.observe(s));
hgSlides.forEach(s => hgIO.observe(s));

// fit slide: an ASCII chalkboard on an easel, drawn once at a fixed angle (z-buffered point render)
const board = document.getElementById('board');
if (board) {
 const COLS = 72, ROWS = 30, SHADE = ' .:-=+*#%@';
 const P = []; // [x, y, z, nx, ny, nz, material]
 const add = (x, y, z, nx, ny, nz, m) => P.push([x, y + .28, z, nx, ny, nz, m]);
 const seg = (ax, ay, bx, by, px, py) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(px - ax - t * dx, py - ay - t * dy); };
 const strokes = [[-.95, .45, .35, .45], [-.95, .2, .7, .2], [-.95, -.05, .05, -.05], [.3, -.38, .47, -.55], [.47, -.55, .85, -.12]];
 for (let u = -1.2; u <= 1.2; u += .018) for (let v = -.8; v <= .8; v += .018) {
  const frame = Math.abs(u) > 1.1 || Math.abs(v) > .7;
  const ink = !frame && strokes.some(q => seg(q[0], q[1], q[2], q[3], u, v) < .05);
  add(u, v, frame ? -.03 : 0, 0, 0, -1, frame ? .8 : ink ? 1.25 : .42);
 }
 for (let v = -.8; v <= .8; v += .018) for (let z = -.03; z <= .08; z += .018) { add(-1.2, v, z, -1, 0, 0, .7); add(1.2, v, z, 1, 0, 0, .7); }
 for (let u = -1.15; u <= 1.15; u += .018) for (let z = -.2; z <= .02; z += .018) add(u, -.84, z, 0, 1, 0, .75);
 for (let u = -1.15; u <= 1.15; u += .018) for (let y = -.9; y <= -.84; y += .018) add(u, y, -.2, 0, 0, -1, .75);
 const leg = (ax, ay, az, bx, by, bz) => { for (let t = 0; t <= 1; t += .012) for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, nx = Math.cos(a), nz = Math.sin(a); add(ax + (bx - ax) * t + nx * .03, ay + (by - ay) * t, az + (bz - az) * t + nz * .03, nx, 0, nz, .65); } };
 leg(-.18, 1.08, .1, -1.05, -1.6, .1); leg(.18, 1.08, .1, 1.05, -1.6, .1); leg(0, 1.08, .14, 0, -1.6, 1.1);
 const L = [-.45, .55, -.7], LN = Math.hypot(...L); L.forEach((x, k) => L[k] = x / LN);
 const draw = () => {
  const yaw = .3, pitch = .12, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  const zb = new Float32Array(COLS * ROWS), out = new Array(COLS * ROWS).fill(' '), S = COLS * 1.3;
  for (const [x, y, z, nx, ny, nz, m] of P) {
   const x1 = x * cy + z * sy, z1 = -x * sy + z * cy, y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp + 4.6;
   const ooz = 1 / z2, c = Math.round(COLS / 2 + x1 * ooz * S), r = Math.round(ROWS / 2 - y2 * ooz * S * .5);
   if (c < 0 || c >= COLS || r < 0 || r >= ROWS) continue;
   const i = r * COLS + c; if (ooz <= zb[i]) continue; zb[i] = ooz;
   const nx1 = nx * cy + nz * sy, nz1 = -nx * sy + nz * cy, ny2 = ny * cp - nz1 * sp, nz2 = ny * sp + nz1 * cp;
   const lum = Math.max(.08, nx1 * L[0] + ny2 * L[1] + nz2 * L[2]) * m;
   out[i] = SHADE[Math.max(1, Math.min(SHADE.length - 1, Math.round(lum * (SHADE.length - 1))))];
  }
  let txt = ''; for (let r = 0; r < ROWS; r++) txt += out.slice(r * COLS, r * COLS + COLS).join('') + '\n';
  board.textContent = txt;
 };
 draw();
}

// hero: parents gathering around one academy
const band = document.querySelector('.hero-band'), cv = document.getElementById('crowd'), cx = cv.getContext('2d');
// dot colours come from the theme tokens (ink x3, accent x2, soft accent, a muted tone)
const tok = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
let COLS = [], INK = [254, 252, 222];
const readTheme = () => {
 const ink = tok('--ink'), acc = tok('--acc');
 COLS = [ink, ink, ink, acc, acc, tok('--acc2'), tok('--line-hover')];
 INK = [1, 3, 5].map(i => parseInt(ink.slice(i, i + 2), 16));
};
readTheme();
let W = 0, H = 0, dots = [], start = performance.now(), running = false, visible = true, raf = 0;
let box = {l: 0, t: 0, r: 0, b: 0};
const seedDots = () => {
 const n = W < 600 ? 80 : 140; dots = [];
 for (let i = 0; i < n; i++) {
  const big = Math.random();
  dots.push({a: Math.random() * Math.PI * 2, f: .16 + .84 * Math.sqrt(Math.random()), r: big < .06 ? 9 + Math.random() * 10 : big < .32 ? 4 + Math.random() * 4 : 1.4 + Math.random() * 2.6,
   sp: (Math.random() - .5) * .00009, a0: (Math.random() - .5) * 2.4, s0: 1.7 + Math.random() * 1.2, dl: Math.random() * 900, ph: Math.random() * 6.28, ci: Math.floor(Math.random() * 7)});
 }
};
const ease = x => 1 - Math.pow(1 - x, 3);
const frame = now => {
 // one true circle, centred; never stretched to the band's shape
 const t = now - start, mx = W / 2, my = H / 2, mob = W < 600;
 const R = Math.min(W * .47, H * .5, 470);
 cx.clearRect(0, 0, W, H);
 const pts = dots.map(d => {
  const e = reduce ? 1 : ease(Math.min(1, Math.max(0, (t - d.dl) / 2600)));
  const k = Math.min(1, d.f + .03 * Math.sin(t * .0005 + d.ph));
  const th = d.a + d.sp * t + d.a0 * (1 - e), rr = R * k * (1 + (d.s0 - 1) * (1 - e));
  return [mx + Math.cos(th) * rr, my + Math.sin(th) * rr, d, e];
 });
 cx.lineWidth = .6;
 // lines aim at the centre but start only where they leave the text box, fading in from there
 pts.forEach(([x, y, d, e]) => {
  const dx = x - mx, dy = y - my;
  const tx = dx > 0 ? (box.r - mx) / dx : dx < 0 ? (box.l - mx) / dx : Infinity;
  const ty = dy > 0 ? (box.b - my) / dy : dy < 0 ? (box.t - my) / dy : Infinity;
  const t0 = Math.max(0, Math.min(tx, ty));
  if (t0 >= .92) return;
  const sx = mx + dx * t0, sy = my + dy * t0, g = cx.createLinearGradient(sx, sy, x, y);
  g.addColorStop(0, `rgba(${INK},0)`); g.addColorStop(1, `rgba(${INK},${.1 * e})`);
  cx.strokeStyle = g; cx.beginPath(); cx.moveTo(sx, sy); cx.lineTo(x, y); cx.stroke();
 });
 pts.forEach(([x, y, d, e]) => {
  const under = x > box.l && x < box.r && y > box.t && y < box.b;
  cx.globalAlpha = (under ? (mob ? .28 : .14) : mob ? .8 : 1) * Math.min(1, e * 1.4);
  cx.fillStyle = COLS[d.ci]; cx.beginPath(); cx.arc(x, y, mob ? d.r * .75 : d.r, 0, 6.29); cx.fill();
 });
 cx.globalAlpha = 1;
};
const loop = now => { frame(now); raf = (running && visible && !document.hidden) ? requestAnimationFrame(loop) : 0; };
const kick = () => { if (!raf && running && visible) raf = requestAnimationFrame(loop); };
document.addEventListener('yh-theme', () => { readTheme(); if (!raf) frame(performance.now()); });
const size = () => {
 const r = band.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), was = W < 600;
 W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
 // dots dim where they would sit under the hero text
 const rs = [...document.querySelectorAll('.hero h1, .hero p, .hero .cta > *')].map(el => { if (el.matches('h1, p')) { const g = document.createRange(); g.selectNodeContents(el); return g.getBoundingClientRect(); } return el.getBoundingClientRect(); });
 box = {l: Math.min(...rs.map(q => q.left)) - r.left - 16, r: Math.max(...rs.map(q => q.right)) - r.left + 16, t: Math.min(...rs.map(q => q.top)) - r.top - 16, b: Math.max(...rs.map(q => q.bottom)) - r.top + 16};
 if (!dots.length || was !== (W < 600)) seedDots();
 frame(performance.now());
};
const bandRO = new ResizeObserver(size); bandRO.observe(band);
running = !reduce;
const bandIO = new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }); bandIO.observe(band);
document.addEventListener('visibilitychange', kick);

// 기획서 card with subject tabs
const PLAN = {
 '수학': {id:'개념을 말로 설명할 수 있을 때까지 붙잡는 학원', who:'성적은 나오지만 "이해하고 푸는지" 불안한 중등 학부모', q:['선행은 어디까지 하나요?','오답은 어떻게 관리하나요?','고등 내신으로 어떻게 이어지나요?'], site:'로드맵을 첫 화면에, 오답 관리 방식을 실제 노트로 보여 줌'},
 '국어': {id:'지문을 구조로 읽는 법을 가르치는 학원', who:'독서 영역에서 시간이 모자라는 고1~고2 학부모', q:['문학과 독서 비중은 어떻게 되나요?','2028 공통국어로 무엇이 바뀌나요?','책을 많이 안 읽은 아이도 되나요?'], site:'지문 분석 예시를 직접 넣고, 수업 한 회차를 단계별로 펼쳐 보여 줌'},
 '과학': {id:'통합과학 1세대를 처음부터 준비시키는 학원', who:'2028 개편이 막막한 중2~중3 학부모', q:['통합과학은 언제 시작하나요?','물화생지를 따로 배우지 않아도 되나요?','내신 5등급제에서 무엇이 중요한가요?'], site:'입시 변화 안내를 맨 앞에 두고, 시기별 로드맵으로 이어지게 구성'}
};
const tabs = document.getElementById('tabs'), doc = document.getElementById('doc');
const subj = Object.keys(PLAN);
tabs.innerHTML = subj.map((s, i) => `<button role="tab" aria-selected="${i === 0}" aria-controls="doc">${s}</button>`).join('');
const renderPlan = s => {
 const p = PLAN[s];
 doc.innerHTML = `<div class="hd"><div class="dots"><i></i><i></i><i></i></div><span>예시 기획서, ${s} 학원</span></div>
 <dl><dt>학원 정체성 한 줄</dt><dd>${p.id}</dd><dt>핵심 학부모</dt><dd>${p.who}</dd>
 <dt>상담 전 궁금한 것 3가지</dt><dd><ol>${p.q.map(x => `<li>${x}</li>`).join('')}</ol></dd>
 <dt>그래서 이렇게 구성합니다</dt><dd>${p.site}</dd></dl>`;
 tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.textContent === s));
};
tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) renderPlan(b.textContent); });
tabs.addEventListener('keydown', e => {
 if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
 const i = subj.indexOf(tabs.querySelector('[aria-selected=true]').textContent);
 const n = subj[(i + (e.key === 'ArrowRight' ? 1 : -1) + subj.length) % subj.length];
 renderPlan(n); [...tabs.children].find(b => b.textContent === n).focus();
});
renderPlan(subj[0]);
}
