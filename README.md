# YEHAN

광고하지 않는 학원을 위한 홈페이지 제작 스튜디오 YEHAN의 자체 사이트입니다. (도메인 미정)

- 주소: https://knmseo.github.io/knmseo_LandingPage/
- 정적 사이트, GitHub Pages가 `main` 브랜치 루트에서 바로 배포합니다. 빌드 과정은 없습니다.

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 메인 페이지 구조와 문구 |
| `work.html` | 콘텐츠 페이지: 요소마다 모든 버전을 나란히 (`work.html#books`처럼 주소로 요소 선택) |
| `process.html` | 진행 방식 페이지 (초안 제시 / 세부 인터뷰 및 상담 / 기획 후 최종본 제작) |
| `css/style.css` | 스타일 (색은 맨 위 `:root` 변수에서 바꿉니다) |
| `js/site.js` | 모든 페이지 공통 (카카오톡 링크) |
| `js/elements.js` | 요소 라이브러리 데이터: 요소별 설명과 모든 버전 (메인 타일과 콘텐츠 페이지가 함께 씀) |
| `js/demos.js` | 움직이는 요소 버전 (교재 3D, 교재 캐러셀) |
| `js/main.js` | 메인 페이지 전용: 히어로 원 그래픽, 가로 갤러리, 칠판 그림, 요소 타일, 기획서 탭 |
| `js/work.js` | 콘텐츠 페이지 전용: 요소 선택, 좌우 넘기기 |

## 자주 바꾸는 곳

- 카카오톡 채널 링크: `js/site.js`의 `KAKAO_URL`
- 요소 설명(학부모가 묻는 것 / 그래서 이렇게 만듭니다): `js/elements.js`의 `EL`
- 요소 버전 추가·수정: `js/elements.js`의 `VAR` (1번째 버전은 같은 파일의 `V1`, 메인 페이지 타일에도 쓰임)
- 기획서 예시: `js/main.js`의 `PLAN`

## 수정 후 배포할 때

`css/style.css`나 `js/` 파일을 고치면 `index.html`, `work.html`, `process.html`에서 해당 파일 링크 끝의 `?v=` 숫자를 하나 올려 주세요. 방문자 브라우저가 예전 파일을 그대로 쓰지 않고 새 파일을 받습니다.
