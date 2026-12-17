# 윤혜민 포트폴리오

AI 시대에도 나만의 그림체를 지키는 일러스트레이터 **윤혜민(Hyemin Yoon)** 의 반응형 소개 웹사이트입니다.

- 배포 URL: https://hyem8832-star.github.io/all-1-1/
- 저장소: https://github.com/hyem8832-star/all-1-1

## 사용 기술
HTML5(시맨틱 마크업), CSS3(변수, Flexbox, Grid, 미디어 쿼리), JavaScript(ES6+), GitHub REST API, GitHub Pages.
외부 라이브러리는 사용하지 않았고, 웹 폰트(Google Fonts)만 사용합니다.

## 폴더 구조
```
index.html
css/style.css
js/theme.js      저장된 테마 적용
js/main.js       인터랙션, API, 폼 검증
images/          작품 이미지
screenshots/
```

## 기능과 기준값
| 기능 | 내용 |
|---|---|
| 네비게이션 배경 변경 | 스크롤 60px 이상 |
| 맨 위로 버튼 | 스크롤 300px 이상 |
| 스크롤 애니메이션 | Intersection Observer threshold 0.2 |
| 다크 모드 | localStorage 저장, 저장값이 없으면 시스템 설정 사용 |
| 햄버거 메뉴 | 767px 이하 |
| Projects | 로딩 / 성공 / 에러(재시도) / 빈 상태, 언어별 필터 |
| 문의 폼 | 필수값·이메일 형식 검증, 성공 메시지와 메일 앱 연결(서버 전송 없음) |
| 타이핑 효과 | Hero 문구 |

## 이렇게 만든 이유

### 1. 시맨틱 태그
이름만 보고 역할을 알 수 있게 하려고 사용했습니다. 코드를 읽기 쉽고, 검색엔진과 스크린 리더가 구조를 이해하는 데 도움이 됩니다.

| 태그 | 사용한 곳 | 고른 기준 |
|---|---|---|
| `header` | 맨 위 줄 | 페이지의 머리 부분 |
| `nav` | 메뉴 | 다른 위치로 이동하는 링크 모음 |
| `main` | 본문 전체 | 페이지의 핵심 내용 |
| `section` | About, Works, Contact 등 | 제목이 있는 큰 주제 |
| `article` | 작품·프로젝트 카드 | 하나만 떼어도 뜻이 통하는 내용 |
| `footer` | 맨 아래 | 저작권과 연락처 |

`div`는 배치나 꾸미기를 위해 묶을 때만 사용했습니다.

### 2. addEventListener
HTML에는 내용, JavaScript에는 동작을 나눠 두려고 `onclick` 속성 대신 사용했습니다. 동작을 고칠 때 JavaScript 파일만 보면 되고, 한 요소에 여러 동작을 연결할 수 있습니다.
필터 버튼은 화면을 그릴 때마다 새로 만들어지므로, 바깥 상자(`#filters`)에 한 번만 연결했습니다(이벤트 위임).

### 3. Flexbox와 Grid
- **Flexbox**: 한 방향으로 나란히 놓을 때 사용합니다. 네비게이션(로고 왼쪽, 메뉴 오른쪽), 태그 목록, 버튼 묶음에 썼습니다.
- **Grid**: 행과 열을 함께 맞출 때 사용합니다. 작품·프로젝트 카드에 `auto-fit`, `minmax`를 써서 화면 너비에 따라 열 수가 바뀝니다.

### 4. state 객체
테마, 메뉴, 프로젝트, 폼 에러 같은 현재 상태를 한곳에 모았습니다. 값을 어디서 바꾸는지 찾기 쉽고, **상태 변경 → render 함수 호출 → 화면 갱신** 순서를 지키면 결과를 예측하기 쉽습니다.

- 다크 모드: 클릭 → `state.theme` → `renderTheme()`
- 프로젝트: `loading` → `renderProjects()` → `success` 또는 `error` → `renderProjects()`
- 폼: 입력 → `state.errors` → `renderField()`

### 5. 모바일 퍼스트
화면이 작은 휴대폰에 맞는 단순한 스타일을 기본으로 두고, 큰 화면에 필요한 것만 미디어 쿼리로 더했습니다. 휴대폰은 기본 스타일을 덮어쓰는 일이 적어 처리할 것이 줄고, CSS도 단순해집니다.
- 768px 이상(태블릿): 가로 메뉴, 여러 열 배치
- 1024px 이상(데스크톱): Hero 좌우 배치, 큰 제목

### 6. 그 밖의 선택
- **map / filter**: `map`은 저장소 데이터를 카드 HTML로 바꾸고, `filter`는 고른 언어만 남깁니다. 둘 다 원본 배열을 바꾸지 않습니다.
- **try/catch**: 요청 실패나 `response.ok`가 아닌 응답(403 등)은 `error` 상태로 바꾸고 재시도 버튼을 보여줍니다.
- **폼 검증**: 이름·이메일·메시지는 공백만 입력해도 빈 값으로 봅니다. 이메일은 `글자@글자.글자` 형식이어야 합니다.
- **테마 순서**: 저장된 값(localStorage)을 먼저 보고, 없으면 시스템 설정을 따릅니다.
- **CSS 변수**: 색상, 글꼴(`--font-*`), 간격(`--space-*`)으로 묶었습니다. 다크 모드는 색상 값만 바꿉니다.
- **파일 분리**: `index.html`은 내용, `style.css`는 모양, `theme.js`는 첫 테마 적용, `main.js`는 동작을 맡습니다.

## 실행 방법
VS Code에서 폴더를 열고 Live Server 확장으로 `index.html`을 실행합니다.

## 배포 방법 (GitHub Pages)
1. 이 폴더 **안의** 파일과 폴더를 저장소 `main` 브랜치 최상위에 올립니다.
2. 저장소 Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save
3. 잠시 뒤 배포 URL에 접속해 확인합니다.

## 스크린샷
### 데스크톱
![데스크톱 화면](screenshots/desktop.png)
### 모바일
![모바일 화면](screenshots/mobile.png)
### 다크 모드
![다크 모드 화면](screenshots/darkmode.png)
