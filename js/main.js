// Yehan — main page behaviour (index.html only). Everything runs after the HTML is parsed (script is deferred).
{
const EL = {
 qa:{name:'QnA',desc:'상담 전 질문에 미리 답하기',ask:'"우리 아이 상황에도 맞을까요?"',do:'상담에서 가장 자주 받는 질문을 모아 미리 답해 둡니다. 원장님이 실제로 하시는 대답을 그대로 옮겨서, 전화하기 전에 이미 한 번 상담받은 느낌이 들게 합니다.'},
 curri:{name:'커리큘럼 로드맵',desc:'학년별 순서를 한눈에',ask:'"무엇을, 어떤 순서로 하나요?"',do:'학년과 시기별 단계를 한 줄로 보여 줍니다. 우리 아이가 지금 어디쯤이고 다음에 무엇을 하는지 바로 보이게 만듭니다.'},
 books:{name:'교재 표지',desc:'자체 교재를 실물처럼',ask:'"수업은 무엇으로 하나요?"',do:'자체 교재는 학원이 쌓아 온 시간의 증거입니다. 표지를 실물처럼 보여 주고, 권마다 어떤 단계에서 쓰는지 함께 적습니다.'},
 time:{name:'시간표',desc:'반과 요일을 한 화면에',ask:'"학교, 다른 학원 일정과 맞을까요?"',do:'반별 요일과 시간을 한 화면에 정리합니다. 학부모가 아이의 주간 일정과 바로 맞춰 볼 수 있게, 휴대폰에서도 잘 보이도록 만듭니다.'},
 menu:{name:'모바일 메뉴',desc:'휴대폰에서 바로 찾기',ask:'"휴대폰으로 보는데 어디 있죠?"',do:'학부모 대부분은 휴대폰으로 들어옵니다. 메뉴는 다섯 개 안팎으로 줄이고, 상담 신청은 언제나 한 번에 닿게 둡니다.'},
 teacher:{name:'선생님 소개',desc:'경력보다 수업 방식',ask:'"어떤 분이 가르치시나요?"',do:'경력 나열보다 수업 방식을 보여 주는 한 문장을 찾습니다. 인터뷰에서 원장님이 하신 말을 그대로 씁니다.'},
 letter:{name:'학부모 레터',desc:'매달 무엇을 했는지',ask:'"요즘 아이가 뭘 배우고 있나요?"',do:'이번 달 진도, 다음 달 계획, 가정에서 봐 주실 것. 원장님이 말씀만 해 주시면 저희가 정리해서 올립니다.'},
 y2028:{name:'입시 변화 안내',desc:'2028 대입 개편 정리',ask:'"2028년부터 뭐가 달라지나요?"',do:'제도 변화는 학부모 불안이 가장 큰 곳입니다. 용어는 그대로 쓰되 옆에 학부모 눈높이의 한 줄 설명을 붙이고, 홍보가 아니라 준비 방법을 안내하는 말투로 씁니다.'}
};
const keys = Object.keys(EL);
const tiles = {};
document.querySelectorAll('.tile').forEach(t => tiles[t.dataset.k] = t);

// three versions per element; version 1 is the live tile itself
const AV = '<div class="av" role="img" aria-label="선생님 사진 자리"></div>';
const SEARCH = '<svg viewBox="0 0 16 16" fill="none" stroke="#9a9884" stroke-width="1.6"><circle cx="7" cy="7" r="5"/><path d="m11 11 3.5 3.5"/></svg>';
const ARROW = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="#999" stroke-width="1.6"><path d="M2 8h11M9 4l4 4-4 4"/></svg>';
const blocks = () => {
 const cols = ['중2<br>겨울','중3<br>1학기','중3<br>겨울','고1'];
 const rows = [['개념',[3,1,0,0]],['심화',[1,3,2,0]],['통합',[0,1,3,2]],['내신',[0,0,1,3]]];
 return `<div class="blk"><span></span>${cols.map(c => `<span class="h">${c}</span>`).join('')}`
  + rows.map(([n, v]) => `<span class="r">${n}</span>` + v.map(x => `<i class="f${x}"></i>`).join('')).join('')
  + `<span class="lg"><span><i class="f3"></i>집중</span><span><i class="f2"></i>병행</span><span><i class="f1"></i>복습</span></span></div>`;
};
const particles = () => {
 let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
 const P = [[34,210],[190,40],[330,290],[486,130]];
 const at = t => { const u = 1 - t; return [0,1].map(j => u*u*u*P[0][j] + 3*u*u*t*P[1][j] + 3*u*t*t*P[2][j] + t*t*t*P[3][j]); };
 const nodes = [[.04,'개념 완성','중2 겨울'],[.36,'심화와 서술형','중3 1학기'],[.66,'통합과학 선행','중3 겨울'],[.96,'내신 대비','고1']];
 let dots = '';
 for (let i = 0; i < 150; i++) {
  const t = rnd(), [x, y] = at(t), [x2, y2] = at(Math.min(1, t + .01));
  const nx = -(y2 - y), ny = x2 - x, L = Math.hypot(nx, ny) || 1, off = (rnd() - .5) * 2 * (3 + 20 * rnd() * rnd());
  const done = t < .36, r = (.8 + rnd() * 2.4).toFixed(1);
  dots += `<circle class="d" cx="${(x + nx / L * off).toFixed(1)}" cy="${(y + ny / L * off).toFixed(1)}" r="${r}" fill="${done ? '#00ff72' : '#fefcde'}" opacity="${done ? .9 : (.25 + rnd() * .4).toFixed(2)}" style="animation-delay:-${(rnd() * 3).toFixed(2)}s"/>`;
 }
 const ns = nodes.map(([t, a, b], i) => { const [x, y] = at(t), now = i === 1, up = i % 2 === 1;
  return `<circle cx="${x}" cy="${y}" r="${now ? 9 : 6}" fill="${now ? '#00ff72' : '#0e0e0e'}" stroke="${now ? '#00ff72' : '#fefcde'}" stroke-width="1.5"/>
  <text x="${x}" y="${up ? y + 40 : y - 42}" paint-order="stroke" stroke="#0e0e0e" stroke-width="4" text-anchor="${i === 0 ? 'start' : i === 3 ? 'end' : 'middle'}" fill="${now ? '#00ff72' : '#fefcde'}" font-size="14" font-weight="500">${a}</text>
  <text x="${x}" y="${up ? y + 58 : y - 24}" paint-order="stroke" stroke="#0e0e0e" stroke-width="4" text-anchor="${i === 0 ? 'start' : i === 3 ? 'end' : 'middle'}" fill="#888" font-size="12">${b}</text>`; }).join('');
 return `<svg class="pt" viewBox="0 0 520 320" preserveAspectRatio="xMidYMid meet" role="img" aria-label="중2 겨울부터 고1까지 4단계 로드맵, 지금은 2단계">${dots}${ns}</svg>`;
};
const VAR = {
 qa: [{n:'대화형'},
  {n:'아코디언', h:`<div class="acc"><details open><summary>통합과학은 언제 시작하나요?</summary><p>중2 겨울방학을 권해 드려요. 물리와 화학 개념을 먼저 잡고 고1 내신에 맞춰 묶습니다.</p></details><details><summary>숙제는 얼마나 나오나요?</summary><p>주 2회, 한 번에 40분 안팎입니다.</p></details><details><summary>결석하면 어떻게 하나요?</summary><p>수업 영상을 다시 보고, 질문 시간에 함께 확인합니다.</p></details><details><summary>반은 몇 명인가요?</summary><p>한 반에 8명을 넘기지 않습니다.</p></details></div>`},
  {n:'검색형', h:`<div class="srch"><div class="inp">${SEARCH}숙제<span class="caret"></span></div><p class="hint">숙제와 관련된 질문 2개</p><div class="res"><b>몇 시간 정도 <mark>숙제</mark>가 나오나요?</b><span>주 2회, 한 번에 40분 안팎입니다.</span></div><div class="res"><b><mark>숙제</mark>를 못 해 오면요?</b><span>질문 시간에 남아서 같이 끝냅니다.</span></div></div>`}],
 curri: [{n:'타임라인'}, {n:'블록', h:blocks}, {n:'입자', d:true, h:particles}],
 books: [{n:'펼침'},
  {n:'책장', h:`<div class="shelfw"><div class="shelf">${[['개념 노트','1권',34,190,'#fefcde','#0e0e0e'],['개념 노트','2권',34,190,'#fefcde','#0e0e0e'],['오답 루틴','워크북',44,170,'#00ff72','#0e0e0e'],['기출 분석','2026',38,210,'#3a3933','#fefcde'],['서술형 연습','',30,180,'#bdf7cf','#0e0e0e'],['방학 특강','겨울',40,160,'#d4d0aa','#0e0e0e']].map(([a,b,w,h,bg,c]) => `<div class="sp" style="width:${w}px;height:${h}px;background:${bg};color:${c}">${a}<small>${b}</small></div>`).join('')}</div></div>`},
  {n:'격자', h:`<div class="cov"><figure><div style="background:#bdf7cf"><span>자체 교재</span><b>개념 노트</b><span>1권</span></div><figcaption>입문</figcaption></figure><figure><div style="background:#00ff72"><span>자체 교재</span><b>오답 루틴</b><span>워크북</span></div><figcaption>기본</figcaption></figure><figure><div style="background:#fefcde"><span>자체 교재</span><b>기출 분석</b><span>2026 개정</span></div><figcaption>심화</figcaption></figure></div>`}],
 time: [{n:'주간표'},
  {n:'요일별', h:`<div class="day"><div class="chips">${['월','화','수','목','금','토'].map(d => `<span class="${d === '화' ? 'on' : ''}">${d}</span>`).join('')}</div><ul><li><time>16:00</time><b>중2 개념반</b><span>2시간</span></li><li><time>18:00</time><b>중3 심화반</b><span>2시간</span></li><li><time>20:00</time><b>고1 내신반</b><span>2시간 30분</span></li><li><time>22:00</time><b>질문 시간</b><span>자유</span></li></ul></div>`},
  {n:'반별', h:`<div class="cls"><div><b>중2 개념반</b><span>월, 수 16시</span><span>8명 정원</span></div><div><b>중3 심화반</b><span>화, 목 18시</span><span>8명 정원</span></div><div><b>고1 내신반</b><span>월, 수 20시</span><span>6명 정원</span></div><div><b>고1 주말반</b><span>토 16시</span><span>6명 정원</span></div></div>`}],
 menu: [{n:'서랍형'},
  {n:'하단 탭', h:`<div class="phone"><div class="ph">학원 이름</div><div class="feed"><small style="color:#888">이번 주 공지</small><b>기말 대비 일정 안내</b><i></i><i style="width:80%"></i><i style="width:60%"></i></div><div class="tabbar"><span>홈</span><span>커리큘럼</span><span>선생님</span><span>시간표</span><span class="on">상담</span></div></div>`},
  {n:'전체 화면', h:`<div class="phone big"><div class="ph">학원 이름<i></i></div><a>학원 소개</a><a class="now">커리큘럼</a><a>선생님</a><a>시간표</a><span class="pill">상담 신청</span></div>`}],
 teacher: [{n:'프로필'},
  {n:'인용', h:`<div class="tq"><blockquote>답을 외우게 하지 않습니다. 왜 그렇게 되는지 직접 설명하게 합니다.</blockquote><p><span class="av s"></span><span><b>김지원 선생님</b><br>수학, 중등부와 고등부</span></p></div>`},
  {n:'원칙', h:`<div class="pr"><div class="who">${AV}<div><b>김지원 선생님</b><small>수업에서 지키는 것</small></div></div><ul><li><b>외우기 전에 설명하기</b><span>풀이를 말로 설명할 수 있어야 넘어갑니다</span></li><li><b>틀린 문제는 다음 수업에 다시</b><span>오답은 한 번 더 풀어야 끝납니다</span></li><li><b>질문은 수업이 끝나도 받습니다</b><span>매주 금요일 질문 시간을 따로 엽니다</span></li></ul></div>`}],
 letter: [{n:'체크리스트'},
  {n:'편지지', h:`<div class="paper"><p>학부모님께,</p><p>11월에는 화학 반응식 단원을 마무리했습니다. 처음에는 계수 맞추기를 어려워하던 아이들이 이제는 서로 설명해 줍니다.</p><p>12월에는 기말고사에 맞춰 서술형 답안 쓰기를 연습합니다.</p><p class="sig">김지원 드림</p></div>`},
  {n:'지난 레터', h:`<div class="arc"><div class="hd"><span>학부모 레터</span><span>매달 첫째 주</span></div><ul><li><time>11월</time><span>이번 달, 아이들은 이렇게 공부했습니다</span><span class="new">새 글</span></li><li><time>10월</time><span>중간고사를 마치고</span><span></span></li><li><time>9월</time><span>2학기 진도 안내</span><span></span></li><li><time>8월</time><span>방학 동안 한 것들</span><span></span></li><li><time>7월</time><span>여름방학 수업 안내</span><span></span></li></ul></div>`}],
 y2028: [{n:'표'},
  {n:'전후 비교', h:`<div class="pairs"><div><s>수능 선택과목</s>${ARROW}<span><b>국어·수학 공통 응시</b><small>모든 학생이 같은 범위로 시험을 봅니다</small></span></div><div><s>사탐·과탐 선택</s>${ARROW}<span><b>통합사회·통합과학</b><small>여러 과목을 한 과목으로 묶어 배웁니다</small></span></div><div><s>내신 9등급</s>${ARROW}<span><b>내신 5등급</b><small>상위 10%까지 1등급을 받습니다</small></span></div></div>`},
  {n:'연도별', h:`<div class="yrs"><ol><li><strong>2025</strong><span><b>고교학점제, 내신 5등급 시작</b><span>2025년 고1부터 적용됩니다</span></span></li><li class="now"><strong>2027.11</strong><span><b>바뀐 수능을 처음 치릅니다</b><span>국어·수학 공통, 통합사회·통합과학</span></span></li><li><strong>2028</strong><span><b>첫 개편 대입</b><span>2026년 고2 학생들이 첫 대상입니다</span></span></li></ol></div>`}]
};
const track = document.getElementById('track');
const setV = (stage, k, i, bar) => {
 const v = VAR[k][i];
 let demo;
 if (i === 0) demo = tiles[k].querySelector('.demo').cloneNode(true);
 else { demo = document.createElement('div'); demo.className = 'demo'; demo.innerHTML = typeof v.h === 'function' ? v.h() : v.h; }
 const old = stage.querySelector('.demo');
 if (old) { demo.classList.add('sw'); old.remove(); }
 stage.prepend(demo);
 stage.classList.toggle('dark', i === 0 ? tiles[k].classList.contains('dark') : !!v.d);
 bar.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-selected', j === i));
};
keys.forEach(k => {
 const s = document.createElement('article');
 s.className = 'slide'; s.id = 's-' + k;
 const stage = document.createElement('div');
 stage.className = 'stage on';
 const txt = document.createElement('div');
 txt.className = 'txt';
 txt.innerHTML = `<h3>${EL[k].name}</h3><div class="vbar" role="tablist" aria-label="${EL[k].name} 버전">${VAR[k].map((v, j) => `<button role="tab" aria-selected="${j === 0}">${v.n}</button>`).join('')}</div><p class="ask"><small>학부모가 묻는 것</small>${EL[k].ask}</p><p class="do">${EL[k].do}</p>`;
 const bar = txt.querySelector('.vbar');
 bar.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setV(stage, k, [...bar.children].indexOf(b), bar); });
 setV(stage, k, 0, bar);
 s.append(stage, txt);
 track.appendChild(s);
});
const slides = [...track.children];
let cur = 0;
const count = document.getElementById('count');
const go = i => { cur = (i + slides.length) % slides.length; track.scrollTo({left: slides[cur].offsetLeft - track.offsetLeft, behavior: 'smooth'}); };
document.getElementById('prevB').onclick = () => go(cur - 1);
document.getElementById('nextB').onclick = () => go(cur + 1);
track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { cur = slides.indexOf(e.target); count.textContent = (cur + 1) + ' / ' + slides.length; } }), {root: track, threshold: .6});
slides.forEach(s => io.observe(s));
const show = k => { document.getElementById('why').scrollIntoView(); setTimeout(() => go(keys.indexOf(k)), 350); };
Object.values(tiles).forEach(t => t.addEventListener('click', () => show(t.dataset.k)));

// tiles take turns being highlighted; pauses while the pointer is over the grid
const order = ['curri','books','teacher','time','qa','y2028','letter','menu'];
let ri = 0, paused = false;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const light = k => { Object.values(tiles).forEach(t => t.classList.remove('on')); void tiles[k].offsetWidth; tiles[k].classList.add('on'); };
light(order[0]);
const bento = document.getElementById('bento');
bento.addEventListener('mouseenter', () => paused = true);
bento.addEventListener('mouseleave', () => paused = false);
setInterval(() => { if (paused || document.hidden) return; ri = (ri + 1) % order.length; light(order[ri]); }, 3000);

// top gallery: four sideways slides with tabs, arrows and arrow keys
const hgTrack = document.getElementById('hgTrack'), hgSlides = [...hgTrack.children], hgTabs = document.getElementById('hgTabs');
hgTabs.innerHTML = hgSlides.map((s, i) => `<button role="tab" aria-selected="${i === 0}">${s.getAttribute('aria-label')}</button>`).join('');
let hgCur = 0;
const hgGo = i => {
 hgCur = (i + hgSlides.length) % hgSlides.length;
 hgTrack.scrollTo({left: hgSlides[hgCur].offsetLeft - hgTrack.offsetLeft, behavior: reduce ? 'auto' : 'smooth'});
 // on a phone the tabs sit below a tall slide: bring the new slide's top back into view
 if (hgTrack.getBoundingClientRect().top < 0) hgTrack.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'});
};
hgTabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) hgGo([...hgTabs.children].indexOf(b)); });
document.getElementById('hgPrev').onclick = () => hgGo(hgCur - 1);
document.getElementById('hgNext').onclick = () => hgGo(hgCur + 1);
hgTrack.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); hgGo(hgCur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); hgGo(hgCur - 1); } });
// the track takes the height of the slide in view, so a short slide leaves no gap below it
const hgFit = () => { hgTrack.style.height = hgSlides[hgCur].offsetHeight + 'px'; };
const hgIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { hgCur = hgSlides.indexOf(e.target); [...hgTabs.children].forEach((b, k) => b.setAttribute('aria-selected', k === hgCur)); hgFit(); } }), {root: hgTrack, threshold: .6});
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
const COLS = ['#fefcde','#fefcde','#fefcde','#00ff72','#00ff72','#bdf7cf','#55544a'];
let W = 0, H = 0, dots = [], start = performance.now(), running = false, visible = true, raf = 0;
let box = {l: 0, t: 0, r: 0, b: 0};
const seedDots = () => {
 const n = W < 600 ? 80 : 140; dots = [];
 for (let i = 0; i < n; i++) {
  const big = Math.random();
  dots.push({a: Math.random() * Math.PI * 2, f: .16 + .84 * Math.sqrt(Math.random()), r: big < .06 ? 9 + Math.random() * 10 : big < .32 ? 4 + Math.random() * 4 : 1.4 + Math.random() * 2.6,
   sp: (Math.random() - .5) * .00009, a0: (Math.random() - .5) * 2.4, s0: 1.7 + Math.random() * 1.2, dl: Math.random() * 900, ph: Math.random() * 6.28, c: COLS[Math.floor(Math.random() * COLS.length)]});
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
  g.addColorStop(0, 'rgba(254,252,222,0)'); g.addColorStop(1, `rgba(254,252,222,${.1 * e})`);
  cx.strokeStyle = g; cx.beginPath(); cx.moveTo(sx, sy); cx.lineTo(x, y); cx.stroke();
 });
 pts.forEach(([x, y, d, e]) => {
  const under = x > box.l && x < box.r && y > box.t && y < box.b;
  cx.globalAlpha = (under ? (mob ? .28 : .14) : mob ? .8 : 1) * Math.min(1, e * 1.4);
  cx.fillStyle = d.c; cx.beginPath(); cx.arc(x, y, mob ? d.r * .75 : d.r, 0, 6.29); cx.fill();
 });
 cx.globalAlpha = 1;
};
const loop = now => { frame(now); raf = (running && visible && !document.hidden) ? requestAnimationFrame(loop) : 0; };
const kick = () => { if (!raf && running && visible) raf = requestAnimationFrame(loop); };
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

// mega menu
const megaBtn = document.getElementById('megaBtn'), mega = document.getElementById('mega');
const list = document.getElementById('megaList'), prev = document.getElementById('megaPrev');
list.innerHTML = keys.map(k => `<li><button data-k="${k}"><b>${EL[k].name}</b><span>${EL[k].desc}</span></button></li>`).join('');
const preview = k => {
 list.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.k === k));
 prev.className = 'prev on' + (tiles[k].classList.contains('dark') ? ' dark' : '');
 prev.replaceChildren(tiles[k].querySelector('.demo').cloneNode(true));
};
const openMega = o => { mega.classList.toggle('open', o); megaBtn.setAttribute('aria-expanded', o); if (o) preview(keys[0]); };
megaBtn.addEventListener('click', () => openMega(!mega.classList.contains('open')));
megaBtn.addEventListener('mouseenter', () => openMega(true));
document.querySelector('header').addEventListener('mouseleave', () => openMega(false));
list.addEventListener('mouseover', e => { const b = e.target.closest('button'); if (b) preview(b.dataset.k); });
list.addEventListener('focusin', e => { const b = e.target.closest('button'); if (b) preview(b.dataset.k); });
list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { openMega(false); show(b.dataset.k); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') openMega(false); });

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
