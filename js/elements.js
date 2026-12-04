// Yehan — the element library: every element's text and all of its versions.
// Used by the main page (version 1 as a tile) and work.html (all versions side by side).
// To add a version, add {n: '이름', h: '<div>...</div>'} to that element's list in VAR (d: true for a dark stage).
const YH = (() => {
const EL = {
 teacher:{line:'강사의 철학을 온전히 담아냅니다.',name:'강사소개',desc:'경력보다 수업 방식',ask:'"어떤 분이 가르치시나요?"',do:'경력 나열보다 수업 방식을 보여 주는 한 문장을 찾습니다. 인터뷰에서 원장님이 하신 말을 그대로 씁니다.'},
 time:{line:'복잡한 일정을 명확하게 정리합니다.',name:'시간표',desc:'반과 요일을 한 화면에',ask:'"학교, 다른 학원 일정과 맞을까요?"',do:'반별 요일과 시간을 한 화면에 정리합니다. 학부모가 아이의 주간 일정과 바로 맞춰 볼 수 있게, 휴대폰에서도 잘 보이도록 만듭니다.'},
 curri:{line:'학습의 흐름을 한눈에 보여줍니다.',name:'커리큘럼',desc:'학년별 순서를 한눈에',ask:'"무엇을, 어떤 순서로 하나요?"',do:'학년과 시기별 단계를 한 줄로 보여 줍니다. 우리 아이가 지금 어디쯤이고 다음에 무엇을 하는지 바로 보이게 만듭니다.'},
 books:{line:'학습의 기준을 제시합니다.',name:'교재 소개',desc:'자체 교재를 실물처럼',ask:'"수업은 무엇으로 하나요?"',do:'자체 교재는 학원이 쌓아 온 시간의 증거입니다. 표지를 실물처럼 보여 주고, 권마다 어떤 단계에서 쓰는지 함께 적습니다.'},
 notice:{line:'중요한 소식을 놓치지 않도록 합니다.',name:'공지사항',desc:'휴강, 보강, 시험 대비 일정',ask:'"이번 주에 바뀐 일정 있나요?"',do:'휴강, 보강, 시험 대비 일정을 한곳에 모읍니다. 원장님이 말씀만 해 주시면 저희가 올리고, 오래된 공지는 정리해서 사이트가 늘 살아 있게 합니다.'},
 qa:{line:'질문과 답변을 연결합니다.',name:'QnA 게시판',desc:'상담 전 질문에 미리 답하기',ask:'"우리 아이 상황에도 맞을까요?"',do:'상담에서 가장 자주 받는 질문을 모아 미리 답해 둡니다. 새 질문은 게시판으로 받고, 원장님이 실제로 하시는 대답을 그대로 옮깁니다.'},
 video:{line:'배움의 순간을 언제든 이어갑니다.',name:'강의 영상',desc:'결석과 복습을 위한 수업 영상',ask:'"결석하면 진도는 어떻게 따라가나요?"',do:'수업 영상을 단원별로 정리해 둡니다. 링크를 아는 사람만 볼 수 있는 일부 공개 영상으로 올려, 결석한 학생도 집에서 그 수업을 다시 들을 수 있게 합니다.'},
 review:{line:'선택의 이유를 증명합니다.',name:'수강 후기란',desc:'학부모와 학생의 이야기',ask:'"다른 학부모들은 어떻게 느꼈나요?"',do:'확인된 후기만, 받은 그대로 싣습니다. 성적 숫자보다 아이가 어떻게 달라졌는지가 보이는 이야기를 고르고, 학년과 수강 기간을 함께 적습니다.'}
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
 notice: [
  {n:'게시판', h:`<div class="nt"><div class="nt-hd"><b>공지사항</b><span>전체 24</span></div><ul><li class="pin"><span class="tag">고정</span><span class="t">12월 기말고사 대비 일정 안내</span><time>12.01</time></li><li><span class="n">23</span><span class="t">12월 넷째 주 휴강 안내<i class="new"></i></span><time>11.28</time></li><li><span class="n">22</span><span class="t">겨울방학 특강 신청 안내</span><time>11.20</time></li><li><span class="n">21</span><span class="t">중3 심화반 교재 변경 안내</span><time>11.14</time></li><li><span class="n">20</span><span class="t">11월 학부모 상담 주간</span><time>11.03</time></li></ul></div>`},
  {n:'카드형', h:`<div class="ntc"><div class="ntc-main"><div class="ntc-tags"><span class="hot">중요</span><span>일정</span></div><b>12월 기말고사 대비 일정 안내</b><p>시험 2주 전부터 학교별 기출 풀이반을 엽니다. 반별 시간은 시간표에서 확인해 주세요.</p><time>12월 1일</time></div><div class="ntc-sub"><div><b>넷째 주 휴강 안내</b><time>11월 28일</time></div><div><b>겨울방학 특강 신청</b><time>11월 20일</time></div></div></div>`},
  {n:'달력형', h:`<div class="cal"><div class="cal-hd"><b>2026년 12월</b><span>이번 달 일정 3</span></div><div class="cal-g"><span class="w">일</span><span class="w">월</span><span class="w">화</span><span class="w">수</span><span class="w">목</span><span class="w">금</span><span class="w">토</span><span></span><span></span><span class="">1</span><span class="">2</span><span class="">3</span><span class="">4</span><span class="">5</span><span class="">6</span><span class="">7</span><span class="">8</span><span class="">9</span><span class="e1">10</span><span class="">11</span><span class="">12</span><span class="">13</span><span class="">14</span><span class="">15</span><span class="">16</span><span class="">17</span><span class="">18</span><span class="">19</span><span class="">20</span><span class="">21</span><span class="">22</span><span class="">23</span><span class="e2">24</span><span class="">25</span><span class="">26</span><span class="">27</span><span class="e3">28</span><span class="">29</span><span class="">30</span><span class="">31</span></div><ul class="cal-l"><li><i style="background:#00ff72"></i>10일 기말 대비 특강</li><li><i style="background:#fefcde"></i>24일 휴강</li><li><i style="box-shadow:inset 0 0 0 1px #00ff72"></i>28일 겨울방학 특강 시작</li></ul></div>`}],
 video: [
  {n:'플레이어', h:`<div class="vd"><div class="vd-player"><i class="vd-lines"></i><span class="vd-play"></span><div class="vd-cap"><b>3단원 화학 반응식</b><span>42:10</span></div><div class="vd-bar"><i style="width:36%"></i></div></div><ul class="vd-list"><li class="now"><span>3-1 계수 맞추기</span><span>재생 중</span></li><li><span>3-2 질량 보존 법칙</span><span>38:45</span></li><li><span>3-3 서술형 연습</span><span>35:20</span></li></ul></div>`},
  {n:'단원별', h:`<div class="vg">${[['1단원 물질의 구성','41:02',100],['2단원 원소와 원자','39:18',100],['3단원 화학 반응식','42:10',36],['4단원 산과 염기','40:55',0]].map(([t,d,w]) => `<figure><div class="th"><span class="vd-play s"></span><span class="dur">${d}</span></div><figcaption><b>${t}</b><span class="w"><i style="width:${w}%"></i></span></figcaption></figure>`).join('')}</div>`},
  {n:'결석 보강', h:`<div class="mk"><div class="mk-hd"><b>결석한 수업 다시 보기</b><span><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>링크가 있는 학생만</span></div><ul><li><time>11.28 목</time><span>중3 심화 3-2 질량 보존</span><span class="pc">영상 보기</span></li><li><time>11.21 목</time><span>중3 심화 3-1 계수 맞추기</span><span class="seen"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8.5l3 3 7-7"/></svg>시청 완료</span></li><li><time>11.14 목</time><span>중3 심화 2-3 원자 모형</span><span class="seen"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8.5l3 3 7-7"/></svg>시청 완료</span></li><li><time>11.07 목</time><span>중3 심화 2-2 원소 기호</span><span class="seen"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8.5l3 3 7-7"/></svg>시청 완료</span></li></ul></div>`}],
 review: [
  {n:'인용 카드', h:`<div class="rv"><blockquote><p>질문하면 끝까지 설명해 주셔서, 아이가 이제 학원 가는 날을 기다려요.</p><cite>중2 학부모, 1년째 수강</cite></blockquote><blockquote><p>선행 속도보다 이해를 먼저 봐 주신다는 게 상담 때 말씀과 똑같았어요.</p><cite>고1 학부모, 6개월째 수강</cite></blockquote></div>`},
  {n:'손글씨 메모', h:`<div class="memo"><div>모르는 걸 물어봐도 혼나지 않아요<span>중2 학생</span></div><div>오답 노트 검사가 제일 무서웠는데 제일 도움 됐어요<span>중3 학생</span></div><div>개념을 말로 설명하니까 시험에서 안 막혀요<span>고1 학생</span></div><div>질문 시간이 따로 있어서 좋아요<span>중3 학생</span></div></div>`},
  {n:'목록형', h:`<div class="rvl"><div class="rvl-c"><span class="on">전체</span><span>중등</span><span>고등</span></div><ul><li><span class="ini">김</span><div><b>김○○ 학부모</b><small>중2, 1년째</small><p>상담 때 들은 이야기가 수업에서도 그대로였어요.</p></div></li><li><span class="ini">이</span><div><b>이○○ 학생</b><small>고1, 6개월째</small><p>오답을 다음 수업에 꼭 다시 풀게 해 주세요.</p></div></li><li><span class="ini">박</span><div><b>박○○ 학부모</b><small>중3, 2년째</small><p>매달 오는 공지로 진도를 알 수 있어 좋아요.</p></div></li></ul></div>`}],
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
 teacher: [{n:'프로필'},
  {n:'인용', h:`<div class="tq"><blockquote>답을 외우게 하지 않습니다. 왜 그렇게 되는지 직접 설명하게 합니다.</blockquote><p><span class="av s"></span><span><b>김지원 선생님</b><br>수학, 중등부와 고등부</span></p></div>`},
  {n:'원칙', h:`<div class="pr"><div class="who">${AV}<div><b>김지원 선생님</b><small>수업에서 지키는 것</small></div></div><ul><li><b>외우기 전에 설명하기</b><span>풀이를 말로 설명할 수 있어야 넘어갑니다</span></li><li><b>틀린 문제는 다음 수업에 다시</b><span>오답은 한 번 더 풀어야 끝납니다</span></li><li><b>질문은 수업이 끝나도 받습니다</b><span>매주 금요일 질문 시간을 따로 엽니다</span></li></ul></div>`}],
};
const V1 = {
 "qa": "<div class=\"qa\">\n    <p class=\"q\">중2인데 통합과학은 언제 시작하면 될까요?</p>\n    <p class=\"a\">중2 겨울방학을 권해 드려요. 물리와 화학 개념을 먼저 잡고, 고1 내신 일정에 맞춰 통합과학으로 묶습니다.</p>\n    <p class=\"q\">숙제는 얼마나 나오나요?</p>\n   </div>",
 "curri": "<div class=\"cur\">\n    <div class=\"hd\"><span>중등 과학 로드맵</span><span>4단계 중 2단계</span></div>\n    <ol>\n     <li><b>개념 완성</b>중2 겨울</li>\n     <li class=\"now\"><b>심화와 서술형</b>중3 1학기<div class=\"bar\"><i></i></div></li>\n     <li><b>통합과학 선행</b>중3 겨울</li>\n     <li><b>내신 대비</b>고1</li>\n    </ol>\n   </div>",
 "books": "<div class=\"books\">\n    <div class=\"bk\"><span>자체 교재</span><b>개념 노트</b><span>1권</span></div>\n    <div class=\"bk\"><span>자체 교재</span><b>오답 루틴</b><span>워크북</span></div>\n    <div class=\"bk\"><span>자체 교재</span><b>기출 분석</b><span>2026 개정</span></div>\n   </div>",
 "time": "<div class=\"tt\">\n    <span></span><span class=\"d\">월</span><span class=\"d\">화</span><span class=\"d\">수</span><span class=\"d\">목</span><span class=\"d\">금</span><span class=\"d\">토</span>\n    <span class=\"t\">16시</span><span class=\"c k\">중2 개념</span><span></span><span class=\"c k\">중2 개념</span><span></span><span class=\"c\">클리닉</span><span class=\"c a\" style=\"grid-row:span 2\">고1 주말반</span>\n    <span class=\"t\">18시</span><span></span><span class=\"c a\">중3 심화</span><span></span><span class=\"c a\">중3 심화</span><span></span>\n    <span class=\"t\">20시</span><span class=\"c\">고1 내신</span><span></span><span class=\"c\">고1 내신</span><span></span><span class=\"c k\">질문 시간</span><span></span>\n   </div>",
 "teacher": "<div class=\"tc\">\n    <div class=\"av\" role=\"img\" aria-label=\"선생님 사진 자리\"></div>\n    <div><b>김지원 선생님</b><small>수학, 중등부와 고등부</small></div>\n    <blockquote>답을 외우게 하지 않습니다. 왜 그렇게 되는지 직접 설명하게 합니다.</blockquote>\n   </div>"
};
const TILE = {"teacher": "", "time": "w4", "curri": "dark", "books": "", "notice": "", "qa": "", "video": "", "review": ""};
return Object.keys(EL).map(k => ({k, ...EL[k], tile: TILE[k], versions: VAR[k].map((v, i) => i === 0 && !v.h ? {n: v.n, h: V1[k], d: TILE[k] === 'dark'} : {n: v.n, h: typeof v.h === 'function' ? v.h() : v.h, d: !!v.d})}));
})();
