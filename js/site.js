// Yehan — shared by every page.
{
// 카카오톡 채널 링크가 생기면 여기만 바꾸면 됩니다.
const KAKAO_URL = 'https://pf.kakao.com/_WyAxmX/chat';
document.querySelectorAll('.kakao').forEach(a => { a.href = KAKAO_URL; if (KAKAO_URL !== '#') { a.target = '_blank'; a.rel = 'noopener'; } });
}
