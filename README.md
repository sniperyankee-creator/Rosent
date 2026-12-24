# 로슨트 — 길위의 도슨트 (독립 웹앱 · PWA)

주행 중 지나치는 전국 **2,354곳** 명소의 이야기를 차 안에서 들려주는 길 위의 도슨트입니다. 히어로 카피는 **"차 안에서 듣는 우리 국토 선생님"**(2026-12-24 카피 수정).
피클 미니앱 스토어(외부 네트워크 차단)의 반려 이후, **인터넷이 열린 일반 웹(PWA)**으로 옮겨
한국관광공사 오디(Odii) 공식 성우 녹음 실시간 스트리밍까지 모두 살린 완성본입니다.

## 한눈에 보기

| 항목 | 내용 |
|---|---|
| 미니멀·에디토리얼 디자인 (v8.0, sw 캐시 `rocent-pwa-v11`) | AI 슬롭 제거 · 뉴트럴 + 단일 액센트 팔레트(라이트 `#F7F7F5`/`#FFFFFF`/`#111113`/`#66666E`(`--muted`)/`#1E3A5F`, 다크 `#0B0C0E`/`#14161A`/`#F5F5F7`/`#9A9AA2`/`#7AB0FF`, 위험 `#C62828`), 그라데이션·네온·펄스 글로우·앰버 테두리 0건. `html[data-theme="system|light|dark"]` — 기본 `system`(OS `prefers-color-scheme` 자동 추적), `☰` 우측 설정 드로어에서 수동 오버라이드. 내비 첫 화면은 **① 슬림 탑바 52px(워드마크 `로슨트 · 길 위의 도슨트` 태그라인 + ☰ 하나) ② 플로팅 목적지 검색바(`어디로 가시나요?` + `경로`, 컴패니언 우선·경로 미리보기 보조) ③ 넓은 지도(Leaflet/OSRM, 경로 탐색 후 HUD 컴팩트 수치·`안내 시작`/`모의 주행`) + 슬림 1줄 상용 내비 런처(`티맵` · `카카오내비` · `네이버지도`) ④ 1줄 라이브 레이더 상태 라인 + 슬림 하단 미니 플레이어(`-15s` 되감기 포함)** 네 가지뿐 — 히어로 배너·첫 방문 팁·1→2→3 스텝 가이드·중복 버튼 줄은 화면에서 제거(로직 호환용 `legacy-archive` hidden). 첫 방문에는 차분한 **2-모드 선택 화면**(`#modeIntroSheet` — `Educational`/`교육·가족 모드` · `Rider · Expert`/`라이더·전문가 모드`)을 1회 표시하고 `localStorage` `rocent_mode_picked` 로 기억합니다. 미니 플레이어를 탭하면 **상세 바텀 시트**(상세 해설 + 퀴즈 + 외부 지도 앱 + 다음 명소)가 열림. `☰` 드로어에 자동 음성 switch·모드·화면 테마·감지 반경(500m/1km/2km/3km)·재생 속도·내 위치 추적·가상 주행·공유·내비 표시 토글을 iOS Settings 스타일로 정리. 하단 5탭은 반투명 글래스 플로팅 바(내비·탐색·축제·라이더·여권) |
| 오디오 컴패니언 피벗 (v8.0) | 미국 대표 오디오 컴패니언 앱 **Autio / GuideAlong** 패턴을 참고한 **"내비게이션 앱이 아닌, 상용 내비 옆에서 함께 켜는 GPS 오디오 가이드 컴패니언"** — ① **들은 핀 회색 디밍** (Autio): 지도 핀·경로 주변 목록에서 이미 들은 곳(`isHeard`)은 회색·낮은 불투명도(`--muted`, opacity 0.5), 안 들은 곳은 액센트 컬러. 해설이 실제 재생되면 지도 핀도 즉시 회색 전환(`refreshHeardMapPins`). ② **조용한 라이브 레이더 상태 라인** (GuideAlong): 지도 바로 아래 1줄 슬림 상태 바 — 활성 시 `감지 중 · 다음 명소 약 X.X km` + 우측 `중지`, 대기 시 원탭 `자동 해설 시작` 버튼(v8.1). ③ **미니 플레이어 `-15s` 되감기**: 원형 재생/일시정지 옆 원형 버튼, `<audio>` `currentTime = Math.max(0, t - 15)`, TTS 폴백은 처음부터 재생. ④ **상용 내비 바로 실행 런처**: `티맵` · `카카오내비` · `네이버지도` 슬림 1줄 칩(접힘 없음) + `내비와 함께 켜 두세요` — 모바일 딥링크(`tmap://route`, `kakaonavi://route`, `nmap://route/car`) + 웹 지도 폴백(`tmap.life`, `map.kakao.com`, `map.naver.com`). ⑤ **드로어 토글 간격 수정**: `내 위치 고정 · 켜짐` / `· 꺼짐` 분리(`gap: 6px`) |
| 원탭 시작 레이더 버튼 (v8.1, sw 캐시 `rocent-pwa-v12`) | 첫 화면에서 바로 누르는 **자동 해설 시작/중지** 버튼 — `#companionRadar`를 실제 `<button type="button">`으로 바꿔, 대기 상태에는 재생 삼각형(`.radar-play`) + **`자동 해설 시작`**(차분한 액센트 테두리 `var(--accent-soft)`·배경 `var(--accent-tint)`·글자 `var(--accent)`), 누르면 기존 `startDrive()`(동기 `unlockAudio()` + `beginGpsWatch()` + Wake Lock)를 그대로 실행. 활성 상태(GPS/주행/내비 안내/모의 주행 ON)에는 lit dot(`.radar-dot`) + `감지 중 · 다음 명소 약 X.X km` + 우측 아주 작은 `중지`(`#companionRadarStop`, 10.5px)가 보이고, 다시 누르면 `endDrive()`/`navStopNav()`/`navStopSim()`/`stopSim()`/`stopGps()`로 모두 정지. `aria-label`·`data-state`(idle/live) 동기, 펄스·그라데이션 0건. v8.0 기능(태그라인·2-모드 인트로·들은 핀 회색·`-15s`·상용 내비 런처·라이트/다크·`☰` 드로어) 100% 보존 |
| 명소 데이터 | 전국 2,354곳 = 큐레이션 112곳 + 오디 공식 2,242곳 (`odii-data.js`) |
| 공공데이터 통합 장소 (v6.0 → v8.3) | **581곳** (`public-places.js`, 275KB) = **박물관·미술관 300곳**(공공데이터포털 전국박물관미술관정보표준데이터 15017323) + **전통시장 200곳**(전국전통시장표준데이터 15012894) + **수확 체험농장 81곳**(전국농어촌체험휴양마을표준데이터 15013113에서 과일 수확 체험 마을만 추려 Google Maps 장소 조회로 좌표·영업 상태 확인). 6대 권역 모두 수록 · 기존 odii 중복 제거 · 전화번호·홈페이지 등 개인정보 없음 |
| 화제의 명소 (v8.3, sw 캐시 `rocent-pwa-v14`) | `hot-places.js` — 유튜브·인스타그램·네이버 후기에서 화제인 고평점 명소·전망대·카페 **24곳**(전망대·자연 11 · 카페·베이커리 3 · 가족·나들이 10, 6대 권역 배치)을 Google Maps 영업 상태(OPERATIONAL)·평점·좌표 확인 후 수록. 탐색 탭 `화제의 명소` 섹션·검색·내비 자동완성·구어체 도슨트 TTS로 연결. 새터농원(충북 충주시 수안보면 팔봉로 1225) 포함 지역 대표 과수원·체험농장 24곳을 체험농장에 추가 |
| 전국 날씨·기상 주의 아이콘 지도 레이어 (v8.5, sw 캐시 `rocent-pwa-v16`) | **Open-Meteo 무료·무키 배치 1회 호출** — 대표 **12개 권역 거점**(서울·인천·춘천·강릉·청주·세종·대전·전주·광주·대구·부산·제주)의 현재 날씨(`temperature_2m`·`weather_code`·`precipitation`·`snowfall`·`wind_speed_10m`·`wind_speed_unit=ms`)를 다중 좌표 GET 한 번으로 받아 **10분 캐시**(메모리 + `localStorage` `rocent_weather_map_v1`). 실패·오프라인·응답 이상이면 **조용히 생략**(오류 팝업·빈 배지·가짜 숫자 0). 지도에는 `v7/v8` 톤의 **작은 알약형 SVG 마커**(12px 크리스프 아이콘 + 정수 기온, 라이트/다크 자동)를 겹침 없이 배치하고, **실시간 수치 기준**으로 눈(`snowfall > 0` 또는 WMO 71~77·85~86)=아이스 블루 · 비(`precipitation > 0` 또는 WMO 51~67·80~82·95~99)=차분한 블루 · 강풍(`wind_speed_10m >= 10 m/s`)·영하 결빙 위험(`temp <= 0°C` + 강수/눈/습윤)=작은 앰버 점·테두리로 강조합니다. 마커를 누르면 지역명·기온·날씨 상태·강수/적설·풍속 + **`Open-Meteo 실시간 날씨 기준 · 공식 기상청 특보는 별도 확인`** 출처 카드가 열립니다(허위 기상청 특보 표기 0건). 지도 우상단 `⌖` 아래 원형 토글 `#mapWeatherBtn`(기본 ON, `localStorage` `rocent_weather_layer`)과 `☰` 드로어 `#navWeatherToggle`이 동기됩니다. |
| 주유소·LPG·고급휘발유 실시간 유가 지도 레이어 (v8.6, sw 캐시 `rocent-pwa-v17`) | **한국석유공사 오피넷 반경 주유소(aroundAll.do) 4유종** — Cloudflare Worker 프록시(`infra/opinet-worker/`, 저장소 밖)가 WGS84 → KATEC(TM128) 변환 후 **휘발유(B027) · 경유(D047) · LPG(K015) · 고급휘발유(B034)** 를 병렬 조회 → `UNI_ID` 병합 → KATEC → WGS84 역변환으로 `{ updatedAt, source: "한국석유공사 오피넷", stations[] }` 를 돌려줍니다(Edge Cache 120초). v8.7부터 설정 슬롯이 **라이브 Cloudflare Worker 프록시(`const OPINET_PROXY_URL = 'https://rocent-opinet-proxy.atmcasa22.workers.dev/api/stations';`)** 로 연결되어 있고, `window.ROCENT_FUEL_ENDPOINT` 오버라이드가 우선합니다(빈 문자열 = 강제 미연결). **미연결 상태에서는 가짜 데이터 없이 차분한 안내 카드(`실시간 유가 프록시 연결 대기 중 · 오피넷 API 키 설정 후 자동 표시`)만** 보여 줍니다. 지도 우상단 `⌖` → 날씨 토글 아래 40px 원형 **`#mapFuelBtn`(기본 OFF)** ↔ `☰` 드로어 `#navFuelToggle` 동기. 활성 시 지도 하단 슬림 **유종 필터 칩**(`전체` · **`고급휘발유`** · `휘발유` · `경유` · `LPG`). 마커는 미니멀·에디토리얼 톤의 **뉴트럴 가격 핀**(예: `1,650`) · **LPG 구분 색(청록 `--fuel-lpg`)** · **고급휘발유 판매처는 다크 네이비/골드 림 + 작은 `고급` 배지**(`.fuel-pin.is-premium` · `.fuel-premium-mark`)로 뚜렷하게 강조합니다. 마커를 누르면 **`#fuelCard`**: 주유소명·브랜드·거리 + **휘발유 / 고급휘발유 / 경유 / LPG 가격표**(`tabular-nums`, 미취급 `—`) + **`출처: 한국석유공사 오피넷`** + 카카오맵·네이버지도 길찾기 링크. 2분 캐시(`localStorage` `rocent_fuel_map_v1`) · GPS 위치가 500m 이상 바뀌면 자동 재조회 · 실패·빈 결과·필터 빈 결과도 정직한 안내 카드로만 표시합니다. |
| 줌 연동 촘촘 날씨 (v8.7, sw 캐시 `rocent-pwa-v18`) | **Progressive Density — 줌 레벨에 따라 날씨 밀도가 자동으로 촘촘해집니다.** ① **z7~8 전국 보기** — 기존 대표 **12개 권역** 알약(52×22) 그대로. ② **z9~11 시·도·권역 확대** — `window.CIVIC_PLACES` 의 기초 시·군·구 **229곳(기초 227 + 행정시 2)** 중 **현재 지도 뷰포트(bounds) 안에 들어온 곳만** 골라 **인구 많은 순 최대 24곳**(`WEATHER_DISTRICT_CAP`)을 이름+기온 알약(100×22 · `.wx-n` 최대 4자 내외 말줄임)으로 표시합니다. 겹침 회피는 기존 `layoutWeatherPills` 를 옵션(`{ w, h, order }`)으로 재활용하고, 좌표는 **Open-Meteo 다중 좌표 배치 1회 호출**로 받습니다. ③ **z12+ 동네·읍·면·동 확대** — 지도 중심(GPS 가 300m 이내면 `현재 위치`) + 뷰포트 안 `CIVIC_PLACES`·`HOT_PLACES` 명소 + **3×3 격자 대표 지점**(800m 이내 중복 생략 · 최대 16곳)을 정밀 포인트 날씨로 표시합니다. ④ **지도 탭 · ⌖ 동네 날씨** — z9 이상에서 지도 아무 곳이나 탭하거나 ⌖(현재 위치)로 이동하면 그 지점의 날씨를 `#weatherCard` 에 즉시 표시합니다(역지오코딩: `nominatim.openstreetmap.org/reverse` · `zoom=14` · `addressdetails=1` · `accept-language=ko`). 위치 이름은 **읍·면·동 필드(`neighbourhood`/`suburb`/`quarter`/`village`/`hamlet`/`town`)가 있을 때만** 표기하고, 실패·불가 시에는 **`가까운 행정구역: 세종특별자치시 · 3.0 km · 좌표 36.4550, 127.3000 · 역지오코딩 미확인`** 처럼 좌표와 가까운 행정구역명만 정직하게 보여 줍니다(동네 이름 추측 0). ⑤ **쿼터·성능 보호** — Open-Meteo 는 좌표(소수 3자리 ≈ 100m 키)별 **10분 캐시**(`Map` + `localStorage` `rocent_weather_points_v1` · 최대 400개), 역지오코딩도 10분 캐시(`rocent_weather_geo_v1` · 실패도 10분 기억). `moveend`/`zoomend` 는 **250ms 디바운스**(`WEATHER_DEBOUNCE_MS`), 같은 좌표는 재호출 0회. 실패·오프라인·레이트 리밋은 **조용히 생략**(팝업·가짜 숫자 0). ⑥ **v8.6 기능 100% 보존** + 오피넷 라이브 Worker 프록시 연결. `sw.js` 캐시 `rocent-pwa-v18` |
| 미니멀 크리스마스 장식·뉴스 바 (v8.4, sw 캐시 `rocent-pwa-v15`) | **자동 시즌 장식** — 탑바 워드마크 옆 15px 홀리 가지 SVG(`#xmasDeco`: 잎 2 `var(--xmas-green)` · 열매 3 `var(--xmas-red)` · 작은 골드 반짝임 `var(--xmas-gold)`) **하나만**. 과한 눈송이·이모지·그라데이션·새 키프레임 0건, `aria-hidden`. 클라이언트 날짜 기준 **12월 1일~12월 31일 자동 ON**(`isXmasSeason` → `getMonth()===11`, `initXmasSeason()`이 `data-season="xmas"` 설정) · **1월 1일부터 별도 수정 없이 자동 OFF**. 라이트 `#B91C1C`/`#166534`/`#C59B27`, 다크 `#E06A62`/`#4E9F6E`/`#D9B24A` 토큰으로 라이트/다크 자동 대응. **하단 실시간 뉴스 티커 가독성 확대** — `--ticker-h` 28→**36px**, 본문 11.5→**14px**, 라벨 10.5→**11.5px**(하단 탭·미니 플레이어·토스트·지도 높이 458→466px 보정으로 겹침 0건 유지). **지역축제 기간 괄호 표기** — `festivals.js`의 검증된 `start`/`end`로 `제10회 겨울공주 군밤축제 (1.20~1.24 · 충남 공주)`, 해를 넘기면 `제19회 칠갑산 얼음분수축제 (2026.12.24~2027.2.14 · 충남 청양)`처럼 연도를 명시하고 미확인·빈 날짜는 표기하지 않습니다. |
| 화면 구조 (v6.0) | **하단 고정 5탭** — `내비`(#navSection 라이브 지도·OSRM 경로·HUD·표지판·지도 카드) / `탐색`(검색·6대 권역·전국 명소 + 박물관·미술관·전통시장·체험농장 통합 탐색) / `축제`(이달의 축제) / `라이더·안전`(블랙아이스 주의 구간·테마 코스·라이더 카페·식당) / `여권`(추천 학습 코스·한 줄 퀴즈·권역별 여행 여권·카톡 공유). 헤더는 `로슨트 · 길 위의 도슨트` + 가족·교육 / 라이더·전문가 모드 토글만 컴팩트하게 |
| 첫 사용자 동선 (v6.1) | 히어로 아래 빠른 시작·위치/가상 주행 버튼은 **아웃라인 보조 스타일**로 슬림화하고, 지금 눌러야 할 핵심 버튼 **딱 1개**만 **로드 블루 + 은은한 펄스 링**(`is-cta`)으로 강조. 내비 카드 바로 위 **`1 → 2 → 3` 스텝 가이드 바**(`#quickGuideSteps` — 목적지 선택 → 경로 찾기 → 안내 시작)가 상태에 따라 자동으로 이동하고, 주행/모의 주행 중에는 민트 상태 칩 **`안내 중 · 자동 해설 ON`**(`#quickGuideStatus`)으로 바뀜. 상단에는 한 줄 첫 방문 팁(`#firstVisitTip` — `처음이신가요? [강릉 경포대]를 눌러 보세요 → 경로·명소·결빙 구간이 한눈에 나와요`, 닫기 × → `localStorage` `rocent_first_tip_closed`) |
| 프리미엄 디자인·시인성 (v6.3) | **모드 전환 0px 고정** — 가족·교육 ↔ 라이더·전문가는 색·명도·그림자만 바뀌고 입력창·버튼·헤더·하단 탭의 `height`/`padding`/`font-size`/`line-height`/`border-radius`(치수)는 완전히 동일. **종료 상태 버튼 고대비** — `.is-stop`/`.is-running`/`.drive-end`/`.btn.warn`/`.btn.active-sim`/`.nav-btn.active`/`.nav-btn.is-stop`/`.quick-btn.is-running`을 크림슨 그라데이션(`#AE1B1B→#991B1B→#7F1414`) + 순백 볼드(흰 글씨 대비 최저 7.07:1, WCAG AAA)로 통일. **프리미엄 표면** — 다층 소프트 섀도(`--shadow-lift`) · 1px 헤어라인(`--hairline`) · 글래스 헤더/하단 탭(`backdrop-filter: blur(18px) saturate(160%)`) · 라운드 스케일(10/14/20/999) · 눌림 `scale(0.985)` · 활성 탭 필 그라데이션 · HUD 숫자 19px `tabular-nums` · 표지판 블루 그라데이션+광택. **슬림 미리보기 필** — 표지판 우측 상단 `#activeDist`(`미리보기`)를 11.5px·`padding: 3px 9px`·999px 반투명 글래스 미니 필로 축소하고 표지판·플레이어 여백을 컴팩트하게 정리. **라이더·전문가 딥 네이비 콕핏** — `--paper #070D18`·`--card #0D1729`·`--ink #F8FAFC` + 블루 `#38BDF8`·앰버 `#FBBF24` 포인트(치수 변화 없음) |
| 자동 재생·스위치 (v6.2) | 모든 진입점(`#driveBtn` 주행 시작 · `#navStartBtn` 안내 시작 · `#navSimBtn` 모의 주행 · `#simBtn` 가상 주행 · 자동 음성 스위치)의 클릭 핸들러 안에서 **동기 오디오 언락**(`unlockAudio()` — 숨은 무음 WAV + **메인 `<audio id="audioEl">` 무음 프라임** + `AudioContext.resume()` + `speechSynthesis` 상태 정리)을 실행. 브라우저 정책으로 재생이 막히면(`NotAllowedError`) 화면 하단에 **원탭 복구 칩** `소리가 차단됐어요 — 여기를 한 번 눌러 켜주세요`(`#audioRecoveryBtn`)를 띄우고, 칩을 누르면 같은 제스처 안에서 차단됐던 해설을 바로 다시 재생. 차단된 해설은 **10분 쿨다운을 소모하지 않음**. 자동 음성은 **`role="switch"` + `aria-checked` 슬라이딩 토글**(`#autoSpeakBtn` — ON: `#0EA5E9·#2563EB→#1D56BC` 트랙 + 손잡이 오른쪽 + 🔊 / OFF: `#CBD5E1` 트랙 + 손잡이 왼쪽 + 🔇, 라벨 `자동 음성 켜짐`/`자동 음성 꺼짐`)로 교체(기존 `aria-pressed` 도 동기 유지) |
| 디자인·타이포 (v6.0) | 맑은 **공공·도로 블루** 팔레트 — 배경 `#F5F8FD`(상단 `#EBF3FF → #F5F8FD` 그라데이션), 카드 `#FFFFFF` + `1px solid #E2EAF6` + 은은한 그림자, 주 강조 `#1D56BC`~`#2563EB`·보조 `#0EA5E9`·민트 포인트 `#5EEAD4`, 블랙아이스 경고 카드 `#F0F9FF`/`#BAE6FD`/`#0369A1`. 현재 안내 표지판·브랜드 마크는 **모던 블루 도로표지판**(`#2563EB → #1D56BC → #0F3D82` 그라데이션 + 흰색 글씨)로, 갈색은 전부 제거. 글꼴은 **Pretendard Variable** 공식 jsDelivr CDN(실패 시 Noto Sans KR·시스템 폰트 폴백), `letter-spacing -0.02em`·`line-height 1.55`, 제목 800/-0.03em, HUD 숫자 `tabular-nums` |
| 앱 아이콘·파비콘 (v6.0) | `icons/` — **`#1D56BC → #0EA5E9` 그라데이션 + 흰색 나침반 바늘 + 민트빛 음파** 심볼의 현대적 내비 톤. `icon-192`·`icon-512`(둥근 모서리)·`icon-maskable-512`·`apple-touch-icon-180`(전체 채움)·`favicon.ico`·`favicon-32`·`favicon-16`·`og-image.png`(1200×630 블루 그라데이션). `manifest.json` `theme_color #1D56BC` / `background_color #F5F8FD` |
| 정직한 표기 (v6.0) | **공공데이터 활용 민간 시범 서비스** — 정부·국토교통부의 공식 서비스가 아니며 정부 상징·로고(봉황 마크 등)를 사용하지 않습니다. 헤더 배지(`#trialPill`)·푸터(`#trialNote`)에 명시 |
| 오디 성우 녹음 | **1,101곳** 실시간 스트리밍 (`odii-audio.js`, ktcdn.co.kr) |
| 내장 AI 음성 | 로컬 MP3 12개 (`audio/*.mp3`) — 오디 음원과 겹치는 7곳은 폴백, 단독 5곳은 기본 해설 |
| 실제 MP3 해설 | **1,106곳** = 오디 성우 녹음 1,101곳 + 내장 AI 음성 단독 5곳 |
| 구어체 도슨트 TTS | 나머지 **1,248곳** — 라디오 도슨트 어투 대본(`buildDocentScript`) + 기기 한국어 자연 음성(rate 0.94 · pitch 1.02) |
| 음성 재생 우선순위 | ① 오디 공식 성우 녹음(CDN 스트리밍) → ② 내장 AI 음성 MP3 → ③ 구어체 도슨트 TTS(워치독 포함) → ④ 텍스트 해설 |
| 이달의 축제 | `festivals.js` (`window.ROCENT_FESTIVALS`, 매월 1일 정기 업데이트) — 가족·교육 화면 카드에서 지도·해설로 연결 |
| 라이더 카페·식당 | `rider-spots.js` (`window.ROCENT_RIDER_SPOTS`, 2026-12-24 기준 **40곳** — 카페 30 · 식당 10) — 라이더·전문가 탭의 `라이더 카페·식당` 섹션(전체/카페/식당 필터 · 권역 표시)과 검색에서 지도·도슨트 해설로 연결 |
| 라이더 테마 코스 | `rider-themes.js` (`window.ROCENT_RIDER_COURSES`, 2026-12-24 기준 **10개** — 5대 호수 일주 5 · 대표 고갯길 5) — 라이더·전문가 탭의 `라이더 테마 코스` 섹션(전체/5대 호수/대표 고갯길 필터 · 경유지 1~2곳) |
| 겨울철 블랙아이스 주의 구간 | `rider-themes.js` (`window.ROCENT_SEASON_ALERTS`, 2026-12-24 기준 **16곳** — season `winter`, alertType `blackice`) — 라이더·전문가 탭의 `겨울철 블랙아이스 주의 구간` 경고 카드(파란 얼음톤 뱃지 · `겨울 안전` 표기 · 공식 출처 표시). **실시간 노면 센서·기상 관측이 아닌 공공 공개 결빙 취약구간 기준 참고 정보**임을 화면에 표시 |
| 실제 도로 내비 (v6.0) | 상단 `#navSection` — **Leaflet 1.9.4**(unpkg 공식 CDN + jsdelivr·cdnjs 폴백) + **CartoDB Voyager** 타일(타일 실패·API 키 요구 플레이스홀더 감지 시 OSM 타일 자동 폴백, 현재 표시 타일은 `#navTileNote`에 표기) + **OSRM 공개 경로 서버**(`router.project-osrm.org`, 무료·키 불필요). 출발지(내 위치 GPS·프리셋 6곳·검색) → 목적지(내부 DB 2,354곳 + 축제 12 + 라이더 40 + 테마 10 + 블랙아이스 16 + 프리셋 6 자동완성) → 실제 도로 경로 폴리라인·S/E 핀·경로 회랑(주변) 명소·축제·라이더(모드 기본/토글)·블랙아이스 핀, HUD(총 거리·예상 시간·남은 거리·진행률 바), `안내 시작`(GPS watchPosition·자동 추종·반경 진입 시 차임벨→자동 해설/결빙 경고·10분 쿨다운·대기열 연동), `모의 주행`(실제 도로 좌표를 따라 빠른 체험), 외부 보조 링크(티맵·네이버·카카오). OSRM 실패·타임아웃 시 직선 점선 폴백 + 정직한 안내. **실시간 교통·과속카메라·차선 안내는 미포함** |
| 지도 | 외부 지도 열기 버튼(Google 지도 · 네이버 지도 · 카카오맵) — **API 키 불필요** |
| PWA | `manifest.json` + `sw.js`(정적 쉘·로컬 오디오 캐싱, 외부 CDN·지도 타일·OSRM·Leaflet CDN은 네트워크 통과) + `icons/` |
| 데이터 원칙 | **공공기관 공식 4축(도로 안전 · 기상 특보 · 휴게소/졸음쉼터 · 역사/공식 축제) 중심 · 스팸·상업 광고 0%** — 기상 특보·휴게소/졸음쉼터 실시간 연계는 추후 순차 확대. 라이더 카페·식당은 `로컬 추천` 뱃지로 공공 데이터와 구분하고, 맛집·카페는 편집 추천입니다 |
| 겨울 안전 톤 | 블랙아이스 주의 구간은 `공공 안전 안내 · 평시 무음 / 주의 구간만 안내` — 불필요한 알림으로 피로를 드리지 않고, 설정한 반경 안에 주의 구간이 들어올 때만 안내합니다 |
| 인증키/개인정보 | 없음 (공공데이터 API 인증키·전화번호·이메일·주소를 포함하지 않았습니다) |

## 파일 구성

```
index.html            앱 본체 (단일 HTML + 인라인 스크립트)
odii-data.js          오디 공식 관광지 2,242곳 데이터 (읽기 전용 원본 복사)
odii-audio.js         오디 성우 음원 인덱스 (CDN 상대경로·재생 초)
festivals.js          이달·다음달 전국 지역축제 데이터 (매월 1일 갱신 · 12건, 2026-12-24 기준)
rider-spots.js        전국 6대 권역 라이더 카페·식당 40곳 (카페 30 · 식당 10, 2026-12-24 기준 · 지도 좌표·영업 상태 검증)
rider-themes.js       라이더 테마 코스 10개(5대 호수 일주 5 · 대표 고갯길 5) + 겨울철 블랙아이스 주의 구간 16곳 (2026-12-24 기준 · 공개 공식 자료 출처 표기)
public-places.js      전국 공공데이터 통합 장소 581곳 — 박물관·미술관 300 · 전통시장 200 · 체험농장 81 (2026-12-24 정리 · 공공데이터포털 표준데이터 + v8.3 인기 과수원·체험농장 24곳, 275KB)
hot-places.js         화제의 명소 24곳 — 유튜브·인스타·네이버 후기 화제 고평점 명소·전망대·카페 (2026-12-24 · Google Maps 확인, 15KB)
audio/*.mp3           내장 AI 음성 12개 (이응다리·세종호수공원·고복·합강·경복궁·불국사·성산일출봉·수원화성·오죽헌·신흥사·경기전·하회마을)
manifest.json         PWA 매니페스트 (Standalone·한국어·네이비 블루 테마 #1D56BC · 배경 #F5F8FD)
sw.js                 서비스워커 (정적 쉘·로컬 오디오·public-places.js·civic-places.js·hot-places.js 캐시, 페이지는 네트워크 우선, 외부 CDN·지도 타일·OSRM·Leaflet CDN·Pretendard 폰트 CDN 통과 — 캐시 v18)
icons/                192·512·maskable-512·apple-touch-180·favicon-32·favicon-16·favicon.ico(블루 그라데이션 나침반), og-image.png(1200×630)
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

- **도슨트 차임벨(딩동)**: Web Audio API로 523Hz → 659Hz 2음(약 0.45초, 부드러운 감쇠)을 해설 시작 직전에 재생. 외부 파일 없이 오프라인 동작하며, 사용자 음소거·오디오 미언락(AudioContext suspended) 상태에서는 조용히 건너뜁니다.
- **구어체 도슨트 대본(`buildDocentScript`)**: 오디 성우 MP3가 없는 곳의 폴백 TTS와 해설 안내 문구를 라디오 도슨트 어투로 생성(`지금 지나시는 곳은 {지역}의 {이름}입니다.` + 자연스러운 호흡 + `함께 둘러보실까요?` 마무리, 중복 문장·괄호 한자·특수기호 정리).
- **기기 TTS 목소리**: 한국어 자연 음성을 우선 선택(Natural / Neural / Wavenet / Google 한국의 / Yuna / Sora / Samsung 등), `rate: 0.94`, `pitch: 1.02`(사용자 속도 설정은 곱해 반영).
- **문장 끊김 방지 큐잉**: 주행 중 명소가 연달아 가까워지면 앞 해설을 끊지 않고 대기열(최대 2건)에 넣었다가, 앞 해설 종료 후 차임벨→다음 해설로 이어집니다. 사용자가 직접 다른 명소를 누르면 대기열을 비우고 즉시 전환합니다.
- **이달의 축제**: `festivals.js`의 검증된 축제를 가족·교육 화면 카드로 노출(종료된 행사는 자동 숨김). 카드를 누르면 지도 링크·표지판이 축제장으로 옮겨지고 도슨트 해설이 재생됩니다.
- **라이더 카페·식당**: `rider-spots.js`의 전국 40곳(대전·세종 바이콩즈, 진천 카페펑키, 천안 할리우드 포함)을 라이더·전문가 탭의 `라이더 카페·식당` 섹션에 노출. `전체`/`카페`/`식당` 필터와 권역 배지가 있고, 카드를 누르면 표지판·지도(Google·네이버·카카오)가 그곳으로 옮겨지고 차임벨→구어체 도슨트 TTS가 재생됩니다. 검색창에서도 장소명(예: 바이콩즈)으로 찾을 수 있습니다.
- **라이더 테마 코스**: `rider-themes.js`의 10개 코스(대청호·충주호·옥정호·합천호·용담호 한 바퀴 + 한계령·미시령 옛길·대관령 옛길·말티재·이화령)를 라이더·전문가 탭의 `라이더 테마 코스` 섹션에 노출. 공개된 테마 아이디어만 참고해 해설은 순수 창작한 구어체이고(저작권 도서 본문·목록 미사용), 경유지 좌표·주소는 지도 조회로 확인했습니다. `전체`/`5대 호수`/`대표 고갯길` 필터가 있으며, 카드를 누르면 코스 출발 지점으로 표지판·지도가 옮겨지고 차임벨→구어체 도슨트 TTS로 코스 해설이 재생됩니다.
- **겨울철 블랙아이스 주의 구간**: `rider-themes.js`의 16곳(고갯길 5 · 5대 호수 인근 4 · 도심 교량·터널·해안 교량 7)을 라이더·전문가 탭의 경고 카드 섹션(파란 얼음톤 `겨울 안전` 뱃지 · 출처 표시)으로 노출. 항목은 `id`·`name`·`region`·`season`(`winter` 기본, 계절 확장 가능)·`alertType`(`blackice`)·`addr`·`lat`·`lng`·`source`·`sourceDetail`·`voiceScript`·`tip`으로 구성했고, 공개 공식 자료(행정안전부 상습 결빙구간 공공데이터포털 2025-11-7 · 국토교통부 보도자료 2026-2-12·2026-10-21 · 고성군·연합뉴스 2026-12-9 · 도로교통공단 강원지부 동결기간 분석)에서 확인된 곳만 담았습니다. 카드를 누르면 표지판·지도가 해당 지점으로 옮겨지고 차임벨→안전 안내 TTS(`voiceScript`)가 재생됩니다. 주행 모드에서 반경 안에 새로 들어오면 대기열로 안전 안내가 이어지고, 가상 주행에서도 지나는 명소 주변 2km 안에 주의 구간이 있으면 대기열에 올라갑니다. **실시간 노면 센서·실시간 기상 관측이 아니라 공공 공개 결빙 취약구간 기준의 참고 정보**임을 화면에 분명히 표시합니다. 카드·섹션은 `공공 안전 안내 · 평시 무음 / 주의 구간만 안내` 톤을 유지하고, 라이더 카페·식당(로컬 추천)·맛집·카페(편집 추천)와는 뱃지·색으로 구분합니다.
- **데이터 원칙**: 푸터·라이더 안내에 `공공기관 공식 4축(도로 안전 · 기상 특보 · 휴게소/졸음쉼터 · 역사/공식 축제) 중심 · 스팸·상업 광고 0%`를 명시하고, 기상 특보·휴게소/졸음쉼터 실시간 연계는 `추후 순차 확대`로 표기합니다.
- **공공데이터 통합 탐색 (v6.0)**: `탐색` 탭의 `박물관·미술관` / `전통시장` / `체험농장` 칩(또는 목록의 공공 분류 칩)으로 581곳을 바로 필터합니다. 카드를 누르면 표지판·지도(Google·네이버·카카오)가 그곳으로 옮겨지고 내비 탭으로 전환되며 차임벨→구어체 도슨트 TTS(운영·휴관·관람료 / 장날·점포·품목 / 과일 품목·체험 프로그램)가 재생됩니다. 검색어가 있으면 기존 2,354곳·라이더 40곳과 함께 공공데이터도 찾습니다.
- **내비 공공데이터 연동 (v6.0)**: 목적지 자동완성이 공공데이터 581곳과 화제 명소 24곳을 포함합니다(총 검색 인덱스 3,301곳). `박물관·시장·농장 포함` 토글(기본 OFF)을 켜면 경로 주변 회랑 핀에 공공데이터(뱃지 문·시·농)도 함께 표시됩니다.
- **하단 5탭 (v6.0)**: `내비`·`탐색`·`축제`·`라이더·안전`·`여권` 탭으로 한 화면씩 집중합니다. 탭 전환은 `body[data-tab]` CSS로 처리해 기존 모드(가족·교육 / 라이더·전문가)·기능 판정은 그대로 보존합니다. `라이더·안전` 탭으로 들어가면 라이더·전문가 모드로, `축제`·`여권` 탭으로 들어가면 가족·교육 모드로 자동 전환됩니다.
- **첫 사용자 동선 (v6.1)**: `#quickGuideSteps`가 `navState`를 보고 자동으로 단계를 옮깁니다 — 목적지 미입력이면 `1 목적지 선택`(목적지 입력창·빠른 목적지 칩 은은한 하이라이트), 목적지 입력·경로 미탐색이면 `2 경로 찾기`(`#navRouteBtn` 펄스, 탐색 중에는 라벨 `경로 찾는 중…`), 경로 완료·주행 전이면 `3 안내 시작`(`#navStartBtn` 펄스 + `#navSimBtn` 보조 `is-alt`), 주행/모의 주행 중이면 민트 상태 칩 `안내 중 · 자동 해설 ON`(자동 해설을 끄면 `OFF`). `#firstVisitTip`은 한 줄 칩 배너이며 `[강릉 경포대]` 버튼으로 바로 목적지·경로를 시작하고, 닫기 ×는 `localStorage`(`rocent_first_tip_closed`)에 저장해 다시 표시하지 않습니다. 기존 DOM id(`driveBtn`·`gpsBtn`·`simBtn`·`navRouteBtn`·`navStartBtn`·`navSimBtn` 등)와 이벤트는 그대로입니다.
- **자동 재생·슬라이딩 스위치 (v6.2)**: ① **모든 진입점 동기 언락** — `#driveBtn`·`#navStartBtn`·`#navSimBtn`·`#simBtn`·`#autoSpeakBtn`(자동 음성 스위치)·`#quickListenBtn`·`#speakBtn`·`#nextBtn` 클릭 핸들러 안에서 같은 제스처로 `unlockAudio()`를 호출합니다. 숨은 `#unlockAudioEl` 무음 WAV에 더해 **메인 `<audio id="audioEl">` 자체를 무음 WAV(data URI)로 한 번 재생해 미리 열어 두고**(`primeMainAudio()`, `data-prime` 표시로 프라임 중 이벤트는 상태에 반영하지 않음) 곧바로 `pause()`, `AudioContext`(차임벨 포함) `resume()`, `speechSynthesis`는 빈 발화를 넣지 않고 잔여 큐 정리 + 보이스 목록 워밍만 합니다. 재생 중이거나 일시정지한 해설은 건드리지 않습니다. ② **원탭 복구 칩** — `play()`가 `NotAllowedError`로 막히면 `handleAudioBlocked()`가 `#audioRecoveryBtn`(문구 `소리가 차단됐어요 — 여기를 한 번 눌러 켜주세요`)을 화면 하단에 띄우고, 탭하면 `retryBlockedAudio()`가 같은 제스처 안에서 이미 올라가 있는 음원을 바로 `playAudioSource()`로 재생합니다. 차단된 해설은 10분 쿨다운(`sessionPlayed`)과 세션 중복 가드에서 빼고, 차단을 푸는 동안에는 다음 명소 자동 안내로 넘기지 않습니다. ③ **트리거·쿨다운** — `모의 주행`은 클릭(제스처) 안에서 출발 지점 반경 3km 안 첫 명소를 즉시 확인하고(`navCheckCorridorTriggers`), 이어 300ms 틱으로 경로 주변 첫 명소를 자동 재생합니다. `가상 주행 테스트`는 클릭 즉시 첫 명소를 재생합니다. 자동 음성이 **꺼져 있으면 트리거하지 않고 10분 쿨다운도 소모하지 않아**, 다시 켜면 같은 명소를 바로 들을 수 있습니다. ④ **폴백** — 자동 재생 중에도 오디 CDN 오류·8초 로딩 타임아웃이면 ② 내장 AI 음성 → ③ 구어체 도슨트 TTS → ④ 텍스트 순으로 즉시 넘어갑니다. ⑤ **슬라이딩 스위치** — `#autoSpeakBtn`은 `role="switch"` + `aria-checked`(기존 `aria-pressed` 동기 유지)이며 트랙·손잡이·🔊/🔇 아이콘·라벨(`자동 음성 켜짐`/`자동 음성 꺼짐`)·ON/OFF 배지가 상태에 따라 전환됩니다.
- **프리미엄 디자인·시인성 (v6.3)**: ① **모드 전환 0px 고정** — `body[data-mode="pro"]` 규칙에는 색·배경·테두리색·그림자만 있고 `min-height`/`height`/`padding`/`font-size`/`line-height`/`border-width`/`border-radius`/`gap` 치수 변경은 0건입니다(구 v5.2 프로 모드 확대 규칙 제거). ② **종료 상태 버튼** — `setDriveUI()`가 `#driveBtn`에 `is-running`, `#driveEndBtn`에 `is-stop`을 켜고 끄며, `navUpdateNavButtons()`는 안내 중 `nav-btn is-stop`(문구 `안내 종료`), 모의 주행 중 `nav-btn is-stop`(문구 `모의 주행 중지`), `toggleSim()`은 `active-sim is-stop`, `beginGpsWatch()`는 `warn is-stop`을 붙입니다. 모든 종료 버튼은 `.is-stop` 규칙(크림슨 `#AE1B1B→#991B1B→#7F1414` + `#FFFFFF` 800, `!important`)으로 흰 글씨 최저 대비 7.07:1을 보장합니다. ③ **'미리보기' 필** — `.sign-dist`는 11.5px·`font-weight: 600`·`padding: 3px 9px`·`border-radius: 999px`·반투명 화이트 글래스이며, 표지판(`.sign-inner` 12/14, `.story-box` 10/12)과 플레이어(`.player` 9/11/8) 여백을 컴팩트하게 정리했습니다. ④ **라이더·전문가 콕핏** — 딥 슬레이트/네이비 배경(`#070D18`·`#0D1729`) + `#F8FAFC` 텍스트 + 블루 `#38BDF8`·앰버 `#FBBF24` 포인트로 야외 시인성을 높였습니다(치수는 가족·교육 모드와 완전히 동일).
- **오디오 컴패니언 피벗 (v8.0)**: ① **탑바 태그라인** — 워드마크 옆 인라인 텍스트 `로슨트 · 길 위의 도슨트`(12.5px · `--muted` · 배지/박스 없음). ② **첫 방문 2-모드 선택** — `localStorage` `rocent_mode_picked` 가 없을 때만 `#modeIntroSheet`(2카드: `Educational`/`교육·가족 모드` · `Rider · Expert`/`라이더·전문가 모드`)를 표시. 카드를 고르면 `rocent_mode_picked='1'`·`rocent_mode_saved` 저장 후 `setMode(...)` 로 지도 컴패니언 화면 진입, 재방문 시 다시 묻지 않으며 `☰` 드로어에서 언제든 변경 가능. ③ **들은 핀 회색 디밍** — 경로 주변 지도 핀(`navAddMarker` 옵션 `{ id }`)·목록(`.nav-pin-item`)에 `is-heard` 클래스, `.nav-map-pin.is-heard span` = `background: var(--muted); opacity: 0.5`, 안 들은 곳은 `background: var(--accent)`. ④ **라이브 레이더 상태 라인** — `#companionRadar`(지도 바로 아래 1줄 슬림 바): 대기 시 `오디오 컴패니언 대기 · 시작을 눌러 켜세요`, GPS·모의 주행·안내 활성 시 `감지 중 · 다음 명소 약 X.X km`(경로가 있으면 경로 회랑의 안 들은 명소 우선). ⑤ **`-15s` 되감기** — `#miniBack15`: `<audio>` 는 `Math.max(0, currentTime - 15)`, TTS 폴백은 기존 발화를 취소하고 같은 명소를 처음부터 다시 재생. ⑥ **상용 내비 런처** — `#navLauncher` 의 `티맵`·`카카오내비`·`네이버지도` 1줄 칩(접힘 없음): 모바일 UA 에서는 딥링크(`tmap://route`, `kakaonavi://route`, `nmap://route/car`)로 실행하고 1.2초 뒤 웹 지도 폴백을 시도, 데스크톱에서는 웹 지도 링크(`href`)로 열림. 목적지가 없으면 앱 홈 스킴/웹 지도 홈으로 연결. ⑦ **드로어 토글 간격** — `::after` 상태를 `· 켜짐`/`· 꺼짐` 으로 분리하고 `.menu-toggle` 에 `gap: 6px` 를 주어 `내 위치 고정 · 켜짐` 으로 읽힘.
- **원탭 시작 레이더 버튼 (v8.1)**: ① **버튼화** — `#companionRadar`는 `<button type="button" class="companion-radar" id="companionRadar" aria-live="polite" aria-label="자동 해설 시작">`이며 `#companionRadarText`(대기 문구 `자동 해설 시작`)·`.radar-play`(작은 재생 삼각형) ·`.radar-dot`(활성 lit dot)·`#companionRadarStop`(`중지`, 활성일 때만 노출)을 품습니다. ② **대기 스타일** — `background: var(--accent-tint); border: 1px solid var(--accent-soft); color: var(--accent); cursor: pointer;` 로 누를 수 있는 버튼임을 은은하게 표시(펄스·그라데이션 없음). ③ **원탭 시작** — `toggleCompanionRadar()`가 대기 상태(`radarIsActive()` false)에서 기존 `startDrive()`를 그대로 호출(오디오 언락 + GPS 추적 + Wake Lock)하고, 활성 상태(`autoOn · navState.active · navState.simulating · state.simTimer · state.watchId`)에서 다시 누르면 `endDrive()` · `navStopNav(true)` · `navStopSim(false)` · `stopSim()` · `stopGps()`로 켜져 있는 자동 해설을 모두 정지합니다. ④ **활성 표시** — `.is-live`에서 배경 `var(--surface)`·테두리 `var(--line-strong)`·글자 `var(--ink)`, `.radar-play` 숨김·`.radar-dot` 표시, 문구는 기존 `감지 중 · 다음 명소 약 X.X km`(위치 수신 전 `감지 중 · 위치를 확인하고 있어요`) + 우측 `중지`(10.5px, 왼쪽 헤어라인 구분선). `aria-label`은 `자동 해설 시작` ↔ `자동 해설 중지 · <문구>`, `data-state`는 `idle`/`live`.
- **줌 연동 촘촘 날씨 (v8.7)**: ① **단계 판정** — `weatherTierFor(z)`: z7~8 `region`(12개 권역) · z9~11 `district`(시·군·구) · z12+ `local`(동네). `weatherZoom(map)` 이 지도 줌을 읽을 수 없으면 기존 `region` 동작 그대로(v8.5 호환). ② **시·군·구 선별** — `WEATHER_CITY_KINDS = ['basic', 'admin_city']` 로 `CIVIC_PLACES` 229곳을 추리고 `weatherViewBounds(map)`(`map.getBounds()`) 안의 좌표만 남긴 뒤 인구순(`population`)으로 정렬해 `WEATHER_DISTRICT_CAP = 24` 에서 끊습니다. 이름은 카드에 `충청북도 청주시` · 알약에는 `청주`(2자 초과 시·군·구 접미사 제거) · `세종특별자치시청`→`세종`, `충청북도청`→`충북`. ③ **동네 정밀 포인트** — `weatherLocalItems(map)`: 중심 1 + 뷰포트 안 `CIVIC_PLACES`(광역·기초·행정시·국가 상징)과 `HOT_PLACES` 명소(가까운 순 최대 5, 중심·기존 명소와 500m 이내 중복 생략) + `WEATHER_LOCAL_GRID = 3` 인 3×3 격자(800m 이내 중복 생략)로 최대 `WEATHER_LOCAL_CAP = 16`. ④ **배치 호출·캐시** — `weatherFetchPoints(items)` 가 캐시에 없는 좌표 키(`toFixed(3)`)만 모아 Open-Meteo 다중 좌표 GET 1회로 받아 `mapWeather.points[key] = { at, w }` · `localStorage` `rocent_weather_points_v1`(10분 `WEATHER_TTL_MS` · 최신 400개)에 저장합니다. 요청 중에 들어온 요청은 `pointQueue` 로 합칩니다. 실패·형식 오류는 기존 캐시만 그리고 조용히 생략합니다. ⑤ **탭·⌖ 카드** — `map.on('click', weatherOnMapClick)` 와 `locateUser()` → `weatherOnLocate(lat, lng, o)` 이 `weatherShowTapPoint` 를 불러 Open-Meteo 단일 좌표 + `WEATHER_NOMINATIM_URL`(`?format=jsonv2&lat=…&lon=…&zoom=14&addressdetails=1&accept-language=ko`) 역지오코딩을 병행합니다. `weatherGeocodeName()` 은 `state`/`province` + `borough`/`city_district`/`county`/`municipality`/`city`/`district` + `neighbourhood`/`suburb`/`quarter`/`village`/`hamlet`/`town` 만 조합하고(최대 3단), 없으면 빈 문자열입니다. 실패 시 `weatherFallbackNote()` 가 `가까운 행정구역: … · 거리 · 좌표 … · 역지오코딩 미확인` 을 만들고(`weatherNearestCivic`), 카드에는 `data-wx-tier` 를 붙입니다. ⑥ **겹침 회피** — `layoutWeatherPills(pts, boxW, boxH, opts)` 의 `opts.w` 가 있을 때만 알약 너비(`WEATHER_TIER_PILL_W = 100`)에 맞춘 추가 자리(±72~120px)를 검토합니다(기본 12개 권역 결과 동일). `sw.js` 캐시 이름만 `rocent-pwa-v18` 으로 올렸고 프리캐시 셸은 v17과 같습니다.

- **주유소·LPG·고급휘발유 실시간 유가 지도 레이어 (v8.6)**: ① **프록시** — 저장소 밖 `infra/opinet-worker/` 의 무의존성 Cloudflare Worker 가 `GET /api/stations?lat=&lng=&radius=`(기본·최대 5000m)에서 WGS84 → KATEC(TM128 · Bessel 1841 + towgs84 7계수, 정확한 3D Helmert) 변환 후 `aroundAll.do` 4유종(`B034`·`B027`·`D047`·`K015`)을 병렬 조회해 `UNI_ID` 기준으로 합치고 `GIS_X_COOR`/`GIS_Y_COOR` 를 WGS84 로 역변환합니다. `caches.default` Edge Cache TTL **120초**, CORS 는 `https://sniperyankee-creator.github.io` + `http://localhost`·`http://127.0.0.1` 만 반영, `GET /api/health` 포함. 키는 Worker 시크릿으로만 두고 이 저장소에는 키를 넣지 않습니다. ② **앱 설정 슬롯** — v8.7부터 `const OPINET_PROXY_URL = 'https://rocent-opinet-proxy.atmcasa22.workers.dev/api/stations';` 로 라이브 Worker 에 연결돼 있습니다. `window.ROCENT_FUEL_ENDPOINT` 가 정의돼 있으면 그 값이 우선하며(빈 문자열 = 강제 미연결 · 테스트용), 켜면(`#mapFuelBtn` · 기본 OFF) 현재 위치 반경 5km 주유소를 바로 조회합니다. `fuelUrl()` 은 `?lat=&lng=&radius=5000`, `fuelFetch()` 는 2분(`FUEL_TTL_MS`) 캐시(`localStorage` `rocent_fuel_map_v1`)를 쓰고, 미연결이면 `fuelShowNotice('unconnected')` 로 **`실시간 유가 프록시 연결 대기 중 · 오피넷 API 키 설정 후 자동 표시`** 안내 카드만 띄웁니다(호출 0 · 마커 0). ③ **토글·필터** — 지도 우상단 `⌖`(top 12) → `#mapWeatherBtn`(top 60) 아래 **`#mapFuelBtn`(top 108, 40px 원형, 기본 OFF `aria-pressed="false"`)** ↔ `☰` 드로어 `#navFuelToggle` 이 `setFuelLayerOn()`/`fuelSyncUI()` 로 동기합니다. 레이어가 켜지면 지도 하단에 슬림 칩 `#fuelFilters`(`전체`·`고급휘발유`·`휘발유`·`경유`·`LPG`, `data-fuel-filter`)가 보이고 `fuelSetFilter()` 가 `rocent_fuel_filter` 를 기억합니다. ④ **마커** — `L.divIcon`(0×0 앵커) 안 4px 점(`.fuel-dot`) + 가격 핀(`.fuel-pin`, 22px · `tabular-nums`, 예 `1,650`). LPG 전용은 `.is-lpg`(청록 `--fuel-lpg`), 고급휘발유 판매처는 `.is-premium`(골드 테두리 + 네이비 1.5px 림 + `고급` 배지 `.fuel-premium-mark`, 24px)으로 강조합니다. 필터 선택 시 해당 유종을 파는 곳만 표시하고 핀에는 그 유종 가격을 보여 줍니다(`전체`는 휘발유 → 고급휘발유 → 경유 → LPG 순). ⑤ **상세 카드** — 마커(`[data-fuel-id]`)를 누르면 `#fuelCard` 에 주유소명·브랜드·거리, 휘발유/고급휘발유/경유/LPG 가격표(미취급 `—`), `관측 시각 기준`, **`출처: 한국석유공사 오피넷`**, 카카오맵 길찾기(`map.kakao.com/link/to/…`)·네이버지도(`map.naver.com/p/search/…`) 링크를 표시합니다. 닫기 ✕·Escape·지도 빈 곳 탭으로 닫히고 날씨 카드와는 서로 배타적으로 열립니다. ⑥ **실패·빈 결과** — 네트워크/형식 오류는 `불러오지 못했습니다`, 결과 0곳은 `주변 5km 안에 표시할 주유소 정보가 없습니다`, 필터 결과 0곳은 유종 안내 카드로만 표시합니다(가짜 가격 0건). GPS 위치가 500m 이상 바뀌면(`onFuelGpsUpdate`) 자동으로 다시 조회합니다. `sw.js` 캐시 이름만 `rocent-pwa-v17` 으로 올렸고 프리캐시 셸은 v16과 같습니다.
- **전국 날씨·기상 주의 아이콘 지도 레이어 (v8.5)**: ① **데이터** — `weatherURL()`이 12개 권역 좌표를 콤마로 묶어 `https://api.open-meteo.com/v1/forecast?latitude=…&longitude=…&current=temperature_2m,weather_code,precipitation,snowfall,wind_speed_10m&wind_speed_unit=ms&timezone=Asia%2FSeoul` 한 번을 호출합니다. `weatherFetch()`는 성공 시 `mapWeather.at = Date.now()`·`localStorage` `rocent_weather_map_v1`에 저장하고, 10분(`WEATHER_TTL_MS = 10 * 60 * 1000`) 안의 캐시는 재호출 없이 즉시 그립니다. `fetch` 실패·`!res.ok`·빈 응답은 `fail()`로 마커·카드를 조용히 지우고 아무 안내도 띄우지 않습니다. ② **마커** — `L.divIcon`(0×0 앵커) 안에 정확한 좌표의 3px 점(`.wx-dot`)과 52×22 알약(`.wx-pill`: 아이콘 + `-3°` 같은 정수 기온 + 주의 점 `.wx-warn-dot`)을 둡니다. `weatherInfo()`가 WMO 코드·강수·적설·풍속으로 종류(clear·partly·cloud·fog·rain·snow·wind)와 `windWarn`(≥10 m/s)·`iceWarn`(≤0°C + 강수/눈/습윤)을 판정하고, 토큰 `--wx-snow`(라이트 #3D7FC4·다크 #8DBEF5)·`--wx-rain`(#2A5C9A·#7FAEE8)·`--wx-warn`(#B26A0C·#E4AE58)으로 강조합니다. ③ **겹침 회피** — `layoutWeatherPills(points, boxW, boxH)`가 줌 7 지도에서도 52×22 사각형이 서로 겹치지 않도록 우선순위대로 자리를 잡고(밀집 권역은 ±24~54px·±108px 옆으로), 화면 밖 권역이나 빈 자리가 없으면 `null`로 숨깁니다. 줌 7 미만에서는 너무 좁아 표시하지 않고, `zoomend`/`moveend` 때 다시 배치합니다. ④ **상세 카드** — 마커(`[data-wx]`)를 누르면 `#weatherCard`에 지역명·기온·상태·강수(mm)·적설(cm)·풍속(m/s)·주의 칩과 `관측 시각 기준` + `Open-Meteo 실시간 날씨 기준 · 공식 기상청 특보는 별도 확인`을 표시합니다. 지도 빈 곳·닫기 버튼·Escape로 닫힙니다. ⑤ **토글** — `#mapWeatherBtn`(⌖ 아래, 기본 ON·`aria-pressed`)과 드로어 `#navWeatherToggle`을 `setWeatherLayerOn()`이 함께 동기합니다. `sw.js` 캐시 이름만 `rocent-pwa-v16`으로 올렸고 프리캐시 셸은 v15와 같습니다.
- **미니멀 크리스마스 장식·뉴스 바 (v8.4)**: ① **자동 시즌 장식** — 탑바 워드마크 옆 `#xmasDeco`(15px 홀리 가지 SVG: 잎 2 · 열매 3 · 골드 4각 반짝임 1)는 `html[data-season="xmas"]`/`body[data-season="xmas"]`일 때만 보입니다. `isXmasSeason(date)`는 클라이언트 로컬 날짜의 `getMonth() === 11`(12월 1일~31일)만 true, `initXmasSeason()`이 앱 시작 시 `data-season="xmas"`를 켜고 1월에는 제거하므로 1월 1일부터는 별도 수정 없이 사라집니다. 포인트는 `--xmas-red`/`--xmas-green`/`--xmas-gold`(라이트·다크 자동)로만 칠하고, 이모지·눈송이·그라데이션·새 애니메이션은 넣지 않습니다. ② **뉴스 티커 가독성** — `--ticker-h: 36px`, `.live-ticker-track` 14px, `.live-ticker-k` 11.5px. 하단 탭·미니 플레이어·토스트는 `var(--ticker-h)`를 그대로 쓰고, 지도 스테이지 높이는 458→466px로 8px 보정해 겹침 0건을 유지합니다. ③ **축제 기간 괄호 표기** — 티커 축제 항목은 `이름 (기간 · 지역)` 형식이며, `fmtFestivalPeriodTicker(f)`가 같은 해는 `1.20~1.24`, 해를 넘기면 `2026.12.24~2027.2.14`처럼 연도를 붙입니다. 날짜가 없거나 잘못되면 빈 문자열을 돌려 괄호를 지어내지 않습니다.
- **음성 안내 투명화**: 실제 MP3 1,106곳(오디 성우 녹음 1,101곳 + 내장 AI 음성 단독 5곳)은 MP3로, 나머지 1,248곳은 구어체 도슨트 TTS로 안내한다는 점을 화면·메타 문구에 그대로 표시합니다.
- **첫 화면 빠른 시작 3버튼**: `주행 시작 · 자동 해설` / `대표 명소 듣기`(경복궁) / `공유`(카톡·링크).
- **공유**: `navigator.share` 우선 → 안 되면 클립보드 복사(실패 시 문구 선택 안내) 폴백. 명소 카드의 `이 명소 소개 공유하기`도 같은 방식.
- **들음 도장**: 실제 재생이 시작된 때(`<audio>` 의 `play` 이벤트, TTS `onstart`)에만 기록. 실패·무음에는 도장이 찍히지 않습니다.
- **오디오 로딩 워치독 8초**: 지연·오류 시 ② 내장 AI 음성 → ③ TTS → ④ 텍스트 안내 순서로 자동 전환.
- **재생 시도 토큰(`playAttemptId`)**: 오래된 `play()` 거부·`error`·타이머 콜백은 무시. `NotAllowedError`(자동재생 차단)일 때만 "버튼을 한 번 눌러 주세요" 안내.
- **TTS 워치독**: `speak()` 후 1.5초 안에 `onstart`가 없으면(무음형 TTS) 중지하고 텍스트 안내로 복귀. `onend`/`onerror`가 오지 않아도 종료 타임아웃으로 UI 복구.
- **PWA**: 홈 화면에 추가 안내는 한 줄 · 닫기형(닫으면 다시 표시하지 않음), 설치 가능 브라우저에서는 `추가` 버튼 표시.
- **지도**: 외부 지도 버튼 3종(Google · 네이버 · 카카오)으로 좌표/명소명 검색 링크를 엽니다.
- **실제 도로 내비(v6.0)**: 무료 오픈 지도(Leaflet + CartoDB Voyager/OSM 타일 + OSRM 공개 경로 API)로 출발지→목적지 실제 도로 경로를 지도에 그리고, 경로 회랑 주변의 명소·이달의 축제·라이더 스팟(라이더·전문가 모드 기본, 토글 가능)·겨울철 블랙아이스 주의 구간을 핀으로 표시합니다. `안내 시작`은 GPS를 따라가며 반경 진입 시 차임벨과 함께 자동 해설하고, `모의 주행`은 차에 타지 않고도 실제 도로 좌표를 따라 움직이며 체험할 수 있습니다. 지도 타일·OSRM 요청은 서비스워커가 가로채지 않아 항상 최신이며, OSRM 응답이 없으면 직선 점선 참고 경로로 표시하고 그 사실을 안내합니다. 실시간 교통 혼잡·과속카메라·차선 안내는 포함하지 않으며, 필요할 때 티맵·네이버 지도·카카오맵을 열 수 있습니다.

## 검증 하네스 (참고)

`web/rocent-pwa-test/` 에 테스트 전용 하네스가 있습니다 (앱 폴더 밖, 배포 불필요).

```bash
python3 web/rocent-pwa-test/run.py              # QuickJS/DOM 시나리오 610개 (v8.7 S38 줌 연동 촘촘 날씨 — z7~8 12권역·z9~11 시·군·구 229곳 선별·상한·z12+ 동네 포인트·탭/⌖ 카드·250ms 디바운스·캐시 재사용·실패 무음 생략 + v8.6 S37 + v8.5 S36 + v8.4 S35 + v8.3 S34)
python3 web/rocent-pwa-test/test_http_and_sw.py # 로컬 HTTP·오디 CDN 표본·manifest/아이콘·sw.js 동작 435개 (v8.7 S38·v8.6 S37 정적 검사·v8.5 S36·캐시 v18 포함)
python3 web/rocent-pwa-test/make_icons.py       # 블루 나침반 아이콘·파비콘·OG 이미지 재생성 (Pillow)
```

## 공공데이터 출처 · 라이선스

본 서비스는 한국관광공사 **'관광지 오디오 가이드(오디)'** 공공데이터를 활용합니다. (CC-Zero)

- 관광지 목록: 공공데이터포털 `B551011/Odii/themeBasedList` 기반 2,242곳 정리본
- 음성 해설: 오디 공개 CDN(`sfj608538-sfj608538.ktcdn.co.kr/file/audio/`) 실시간 스트리밍
- 내장 AI 음성 12곳: 자체 생성(ko-kr) 음성 샘플
- 지도 링크: Google 지도 · 네이버 지도 · 카카오맵 공개 검색 URL (SDK·API 키 미사용)
- 실시간 유가(주유소·LPG·고급휘발유): 공공데이터포털·한국석유공사 **오피넷(Opinet) 반경 내 주유소 오픈 API** (Worker 프록시 경유 · 현장 가격이며 주유소 사정으로 달라질 수 있어 방문 전 확인 안내)
- 전국 박물관·미술관: 공공데이터포털 문화체육관광부·지자체 **전국박물관미술관정보표준데이터**(15017323, 기준일 2026-09~11)
- 전국 전통시장: 공공데이터포털 중소벤처기업부·소상공인시장진흥공단 **전국전통시장표준데이터**(15012894, 기준일 2026-11-09)
- 수확 체험농장: 공공데이터포털 농림축산식품부·한국농어촌공사 **전국농어촌체험휴양마을표준데이터**(15013113, 기준일 2026-09-22)에서 과일 수확 체험 마을을 추려 **Google Maps 장소 조회**(2026-12-24)로 좌표·영업 상태를 확인한 57곳
- 세 데이터 모두 공공데이터포털 표준데이터(이용허락범위 제한 없음)이며, 운영시간·휴관·장날·수확 시기는 바뀔 수 있어 방문 전 지도 앱 확인을 안내합니다.
- 본 서비스는 **공공데이터 활용 민간 시범 서비스**입니다 — 정부·국토교통부의 공식 서비스가 아니고, 정부 상징·로고를 사용하지 않습니다.
- 웹폰트: Pretendard Variable (SIL Open Font License 1.1, jsDelivr CDN)
