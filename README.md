# 모노 계산기

한국어 다크모드 계산기입니다. 컴퓨터와 스마트폰 화면에 자동으로 맞고, PWA로 설치하면 인터넷이 없어도 사용할 수 있습니다.

## 1. 컴퓨터에서 바로 실행하기

1. 이 폴더에서 `index.html` 파일을 찾습니다.
2. `index.html`을 더블클릭합니다.
3. 웹 브라우저가 열리면 계산기를 사용할 수 있습니다.

이 방법은 별도의 프로그램 설치가 필요 없습니다. 단, `index.html`을 직접 여는 방식에서는 브라우저 보안 규칙 때문에 PWA 설치와 오프라인 캐시가 켜지지 않을 수 있습니다. 계산 기능 자체는 정상적으로 작동합니다.

## 2. 스마트폰에서 앱처럼 설치하기

PWA 설치는 웹 주소가 `https://`로 열릴 때 가장 잘 작동합니다. 무료 호스팅에 올린 뒤 아래 방법을 사용하세요.

### 안드로이드

1. Chrome으로 사이트를 엽니다.
2. 화면에 나타나는 `앱으로 설치` 버튼을 누르거나, 오른쪽 위 `⋮` 메뉴를 누릅니다.
3. `홈 화면에 추가` 또는 `앱 설치`를 선택합니다.

### 아이폰

1. Safari로 사이트를 엽니다.
2. 아래쪽 `공유` 버튼을 누릅니다.
3. `홈 화면에 추가`를 선택하고 `추가`를 누릅니다.

홈 화면 아이콘을 누르면 주소창 없는 앱 화면으로 열립니다.

## 3. 무료 웹 호스팅: GitHub Pages

GitHub Pages는 이처럼 HTML 파일로 만든 사이트를 무료로 공개할 수 있는 서비스입니다.
설정 화면은 [GitHub Pages 공식 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)와 거의 같습니다.

1. [github.com](https://github.com)에서 무료 회원가입 또는 로그인을 합니다.
2. 오른쪽 위 `+` → `New repository`를 누릅니다.
3. 저장소 이름을 예를 들어 `mono-calculator`로 입력합니다.
4. `Public`을 선택하고 저장소를 만듭니다.
5. 이 폴더의 파일 전체(`backup-before-pwa-...` 폴더는 제외)를 GitHub 저장소에 업로드합니다.
6. 저장소의 `Settings` → `Pages`로 들어갑니다.
7. `Deploy from a branch`를 선택하고, Branch는 `main`, 폴더는 `/ (root)`로 설정한 뒤 `Save`를 누릅니다.
8. 잠시 기다리면 `https://사용자이름.github.io/mono-calculator/` 주소가 만들어집니다.

그 주소를 스마트폰에서 열면 PWA 설치와 오프라인 사용이 가능합니다. 처음 사이트를 한 번 열어 계산기 파일이 저장된 뒤에는 인터넷이 잠시 끊겨도 계산할 수 있습니다.

## 만들어진 파일

- `index.html` — 계산기 화면, 모바일/PWA 설정
- `style.css` — 다크모드 디자인, 반응형 화면, 터치하기 쉬운 버튼
- `script.js` — 계산 기능, 키보드 입력, 계산 기록 저장, 앱 설치 버튼
- `manifest.webmanifest` — 스마트폰 홈 화면 설치 정보
- `service-worker.js` — 계산기 파일을 저장해 오프라인에서 실행하는 기능
- `icon.svg` — 홈 화면과 브라우저에서 사용할 계산기 아이콘
- `README.md` — 초보자용 실행 및 무료 배포 안내

기존 파일은 `backup-before-pwa-2026-12-03` 폴더에 백업해 두었습니다.
