// Yehan — the element library: every element's text and all of its versions.
// Used by the main page (version 1 as a tile) and work.html (all versions side by side).
// To add a version, add {n: '이름', h: '<div>...</div>'} to that element's list in VAR (d: true for a dark stage).
const YH = (() => {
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
  {n:'전체 화면', h:`<div class="phone big"><div class="ph">학원 이름<i></i></div><span class="pi">학원 소개</span><span class="pi now">커리큘럼</span><span class="pi">선생님</span><span class="pi">시간표</span><span class="pill">상담 신청</span></div>`}],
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
const V1 = {
 "qa": "<div class=\"qa\">\n    <p class=\"q\">중2인데 통합과학은 언제 시작하면 될까요?</p>\n    <p class=\"a\">중2 겨울방학을 권해 드려요. 물리와 화학 개념을 먼저 잡고, 고1 내신 일정에 맞춰 통합과학으로 묶습니다.</p>\n    <p class=\"q\">숙제는 얼마나 나오나요?</p>\n   </div>",
 "curri": "<div class=\"cur\">\n    <div class=\"hd\"><span>중등 과학 로드맵</span><span>4단계 중 2단계</span></div>\n    <ol>\n     <li><b>개념 완성</b>중2 겨울</li>\n     <li class=\"now\"><b>심화와 서술형</b>중3 1학기<div class=\"bar\"><i></i></div></li>\n     <li><b>통합과학 선행</b>중3 겨울</li>\n     <li><b>내신 대비</b>고1</li>\n    </ol>\n   </div>",
 "books": "<div class=\"books\">\n    <div class=\"bk\"><span>자체 교재</span><b>개념 노트</b><span>1권</span></div>\n    <div class=\"bk\"><span>자체 교재</span><b>오답 루틴</b><span>워크북</span></div>\n    <div class=\"bk\"><span>자체 교재</span><b>기출 분석</b><span>2026 개정</span></div>\n   </div>",
 "time": "<div class=\"tt\">\n    <span></span><span class=\"d\">월</span><span class=\"d\">화</span><span class=\"d\">수</span><span class=\"d\">목</span><span class=\"d\">금</span><span class=\"d\">토</span>\n    <span class=\"t\">16시</span><span class=\"c k\">중2 개념</span><span></span><span class=\"c k\">중2 개념</span><span></span><span class=\"c\">클리닉</span><span class=\"c a\" style=\"grid-row:span 2\">고1 주말반</span>\n    <span class=\"t\">18시</span><span></span><span class=\"c a\">중3 심화</span><span></span><span class=\"c a\">중3 심화</span><span></span>\n    <span class=\"t\">20시</span><span class=\"c\">고1 내신</span><span></span><span class=\"c\">고1 내신</span><span></span><span class=\"c k\">질문 시간</span><span></span>\n   </div>",
 "menu": "<div class=\"phone\">\n    <div class=\"ph\">메뉴<i></i></div>\n    <span class=\"pi\">학원 소개</span><span class=\"pi on\">커리큘럼</span><span class=\"pi\">선생님</span><span class=\"pi\">시간표</span><span class=\"pi\">상담 신청</span>\n   </div>",
 "teacher": "<div class=\"tc\">\n    <div class=\"av\" role=\"img\" aria-label=\"선생님 사진 자리\"></div>\n    <div><b>김지원 선생님</b><small>수학, 중등부와 고등부</small></div>\n    <blockquote>답을 외우게 하지 않습니다. 왜 그렇게 되는지 직접 설명하게 합니다.</blockquote>\n   </div>",
 "letter": "<div class=\"lt\">\n    <div class=\"hd\"><span>학부모 레터</span><span>11월</span></div>\n    <b>이번 달, 아이들은 이렇게 공부했습니다</b>\n    <ul><li>진도: 화학 반응식 단원 마무리</li><li>다음 달: 기말 대비 서술형 연습</li><li>가정에서: 오답 노트 확인 부탁드려요</li></ul>\n   </div>",
 "y2028": "<div class=\"ch\">\n    <table>\n     <tr><th>지금까지</th><th>2028 대입부터</th></tr>\n     <tr><td>수능 선택과목</td><td>국어·수학 공통 응시<small>모든 학생이 같은 범위로 시험을 봅니다</small></td></tr>\n     <tr><td>사탐·과탐 선택</td><td>통합사회·통합과학<small>여러 과목을 한 과목으로 묶어 배웁니다</small></td></tr>\n     <tr><td>내신 9등급</td><td>내신 5등급<small>상위 10%까지 1등급을 받습니다</small></td></tr>\n    </table>\n   </div>"
};
const TILE = {"qa": "", "curri": "dark", "books": "", "time": "w4", "menu": "", "teacher": "", "letter": "", "y2028": ""};
return Object.keys(EL).map(k => ({k, ...EL[k], tile: TILE[k], versions: VAR[k].map((v, i) => i === 0 ? {n: v.n, h: V1[k], d: TILE[k] === 'dark'} : {n: v.n, h: typeof v.h === 'function' ? v.h() : v.h, d: !!v.d})}));
})();
