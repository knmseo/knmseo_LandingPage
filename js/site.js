// Yehan — shared by every page.
{
// 카카오톡 채널 링크가 생기면 여기만 바꾸면 됩니다.
const KAKAO_URL = 'https://pf.kakao.com/_WyAxmX/chat';
document.querySelectorAll('.kakao').forEach(a => { a.href = KAKAO_URL; if (KAKAO_URL !== '#') { a.target = '_blank'; a.rel = 'noopener'; } });
}

// light / dark switch: html[data-theme=light] swaps the colour tokens; the choice is kept for the next visit
{
 const root = document.documentElement, meta = document.querySelector('meta[name=theme-color]');
 const sync = () => {
  const light = root.dataset.theme === 'light';
  if (meta) meta.content = light ? '#f5ebdd' : '#0e0e0e';
  document.querySelectorAll('.theme-t').forEach(b => b.setAttribute('aria-label', light ? '다크 모드로 보기' : '라이트 모드로 보기'));
 };
 document.querySelectorAll('.theme-t').forEach(b => b.addEventListener('click', () => {
  if (root.dataset.theme === 'light') delete root.dataset.theme; else root.dataset.theme = 'light';
  try { localStorage.setItem('yh-theme', root.dataset.theme || 'dark'); } catch (e) {}
  sync();
  document.dispatchEvent(new Event('yh-theme'));
 }));
 sync();
}
