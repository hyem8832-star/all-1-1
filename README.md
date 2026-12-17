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
js/theme.js      저장된 테마를 먼저 적용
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
