# 로슨트 — 길위의 도슨트 (독립 웹앱 · PWA)

주행 중 지나치는 전국 **2,354곳** 명소의 이야기를 차 안에서 들려주는 길 위의 도슨트입니다.
피클 미니앱 스토어(외부 네트워크 차단)의 반려 이후, **인터넷이 열린 일반 웹(PWA)**으로 옮겨
한국관광공사 오디(Odii) 공식 성우 녹음 실시간 스트리밍까지 모두 살린 완성본입니다.

## 한눈에 보기

| 항목 | 내용 |
|---|---|
| 명소 데이터 | 전국 2,354곳 = 큐레이션 112곳 + 오디 공식 2,242곳 (`odii-data.js`) |
| 오디 성우 녹음 | 오디 관광지 1,070곳 + 큐레이션 매칭 57곳 → **실시간 스트리밍** (`odii-audio.js`, ktcdn.co.kr) |
| 내장 AI 음성 | 12곳 로컬 MP3 (`audio/*.mp3`) — 오디 음원이 없거나 스트리밍이 안 될 때 폴백/오프라인 재생 |
| 음성 재생 우선순위 | ① 오디 공식 성우 녹음(CDN 스트리밍) → ② 내장 AI 음성 MP3 → ③ 기기 TTS(워치독 포함) → ④ 텍스트 해설 |
| 지도 | 외부 지도 열기 버튼(Google 지도 · 네이버 지도 · 카카오맵) — **API 키 불필요** |
| PWA | `manifest.json` + `sw.js`(정적 쉘·로컬 오디오 캐싱, 외부 CDN은 네트워크 통과) + `icons/` |
| 인증키/개인정보 | 없음 (공공데이터 API 인증키·전화번호·이메일·주소를 포함하지 않았습니다) |

## 파일 구성

```
index.html            앱 본체 (단일 HTML + 인라인 스크립트)
odii-data.js          오디 공식 관광지 2,242곳 데이터 (읽기 전용 원본 복사)
odii-audio.js         오디 성우 음원 인덱스 (CDN 상대경로·재생 초)
audio/*.mp3           내장 AI 음성 12곳 (이응다리·세종호수공원·고복·합강·경복궁·불국사·성산일출봉·수원화성·오죽헌·신흥사·경기전·하회마을)
manifest.json         PWA 매니페스트 (Standalone·한국어·갈색 표지판 테마 #4A3121)
sw.js                 서비스워커 (정적 쉘·로컬 오디오 캐시, 페이지는 네트워크 우선, 외부 CDN 통과)
icons/                192·512·maskable-512·apple-touch-180 PNG, og-image.png(1200×630)
```

## 로컬에서 바로 열기

```bash
cd web/rocent-pwa
python3 -m http.server 8080
# 브라우저에서 http://localhost:8080/ 열기 (서비스워커·설치 배너는 localhost/HTTPS에서 동작)
```

## 무료 배포 절차

정적 파일만 있으므로 어느 무료 정적 호스팅에나 그대로 올리면 됩니다. **HTTPS가 자동 적용**되고,
`sw.js`·`manifest.json`·상대경로가 모두 루트 기준으로 동작합니다.

### 1) GitHub Pages (가장 간단)

```bash
cd web/rocent-pwa
git init -b main          # 이 폴더만 별도 저장소로
git add .
git commit -m "로슨트 PWA"
gh repo create rocent-pwa --public --source=. --push
gh api -X POST repos/{owner}/rocent-pwa/pages -f source[branch]=main -f source[path]=/
# → https://<owner>.github.io/rocent-pwa/
```

또는 기존 저장소에 `web/rocent-pwa/` 폴더를 올리고 **Settings → Pages → Branch: main / 폴더: `/web/rocent-pwa`** 로 지정합니다.

### 2) Cloudflare Pages

1. Cloudflare 대시보드 → **Workers & Pages → Create → Pages → Connect to Git** 또는 **Direct Upload**.
2. 빌드 명령: 없음(빌드 설정 비움) · **출력 디렉터리: `web/rocent-pwa`** (Direct Upload 시 폴더를 통째로 끌어다 놓기).
3. 배포 후 `https://<프로젝트>.pages.dev/` 발급. (만료·대역폭 제한 없음)

### 3) Vercel

```bash
cd web/rocent-pwa
npx vercel --prod        # Framework Preset: Other, Output Directory: . (현재 폴더)
# 또는 GitHub 저장소 연결 시 Root Directory 를 web/rocent-pwa 로 지정
```

### 배포 후 1분 다듬기 (권장)

카카오톡·유튜브 미리보기는 **절대 URL**을 읽습니다. 배포가 끝나면 `index.html`의 공유 메타 태그에서
`og:image` · `twitter:image`를 실제 주소로 바꿔 주세요 (예: `https://<owner>.github.io/rocent-pwa/icons/og-image.png`).
`og:url`을 함께 넣어도 좋습니다. 그 밖에는 수정할 것이 없습니다.

## 주요 동작 (검증된 동작 규칙)

- **첫 화면 빠른 시작 3버튼**: `주행 시작 · 자동 해설` / `대표 명소 듣기`(경복궁) / `공유`(카톡·링크).
- **공유**: `navigator.share` 우선 → 안 되면 클립보드 복사(실패 시 문구 선택 안내) 폴백. 명소 카드의 `이 명소 소개 공유하기`도 같은 방식.
- **들음 도장**: 실제 재생이 시작된 때(`<audio>` 의 `play` 이벤트, TTS `onstart`)에만 기록. 실패·무음에는 도장이 찍히지 않습니다.
- **오디오 로딩 워치독 8초**: 지연·오류 시 ② 내장 AI 음성 → ③ TTS → ④ 텍스트 안내 순서로 자동 전환.
- **재생 시도 토큰(`playAttemptId`)**: 오래된 `play()` 거부·`error`·타이머 콜백은 무시. `NotAllowedError`(자동재생 차단)일 때만 "버튼을 한 번 눌러 주세요" 안내.
- **TTS 워치독**: `speak()` 후 1.5초 안에 `onstart`가 없으면(무음형 TTS) 중지하고 텍스트 안내로 복귀. `onend`/`onerror`가 오지 않아도 종료 타임아웃으로 UI 복구.
- **PWA**: 홈 화면에 추가 안내는 한 줄 · 닫기형(닫으면 다시 표시하지 않음), 설치 가능 브라우저에서는 `추가` 버튼 표시.
- **지도**: 외부 지도 버튼 3종(Google · 네이버 · 카카오)으로 좌표/명소명 검색 링크를 엽니다.

## 검증 하네스 (참고)

`web/rocent-pwa-test/` 에 테스트 전용 하네스가 있습니다 (앱 폴더 밖, 배포 불필요).

```bash
python3 web/rocent-pwa-test/run.py              # QuickJS/DOM 시나리오 114개 (폴백·워치독·공유·PWA)
python3 web/rocent-pwa-test/test_http_and_sw.py # 로컬 HTTP·오디 CDN 표본·manifest/아이콘·sw.js 동작 59개
python3 web/rocent-pwa-test/make_icons.py       # 아이콘·OG 이미지 재생성 (Pillow)
```

## 공공데이터 출처 · 라이선스

본 서비스는 한국관광공사 **'관광지 오디오 가이드(오디)'** 공공데이터를 활용합니다. (CC-Zero)

- 관광지 목록: 공공데이터포털 `B551011/Odii/themeBasedList` 기반 2,242곳 정리본
- 음성 해설: 오디 공개 CDN(`sfj608538-sfj608538.ktcdn.co.kr/file/audio/`) 실시간 스트리밍
- 내장 AI 음성 12곳: 자체 생성(ko-kr) 음성 샘플
- 지도 링크: Google 지도 · 네이버 지도 · 카카오맵 공개 검색 URL (SDK·API 키 미사용)
