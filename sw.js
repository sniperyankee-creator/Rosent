/* 모두의 지도 PWA 서비스워커
   - 정적 쉘(index.html · odii-data.js · odii-audio.js · festivals.js · rider-spots.js · rider-themes.js · public-places.js · civic-places.js · manifest · 아이콘)과 내장 오디오(audio/*.mp3)를 캐싱
   - 외부 오디 CDN(ktcdn.co.kr) 스트리밍은 가로채지 않고 네트워크로 그대로 통과시킴
   - v5: 실제 도로 내비의 외부 지도 타일(브이월드 타일 api.vworld.kr 직접 호출 · v9.3부터 해외 오픈 배경지도 제거),
     OSRM 경로 서버(router.project-osrm.org), Leaflet CDN(unpkg · jsdelivr · cdnjs)도 다른 출처라
     가로채지 않음 → 항상 네트워크 우선/캐시 우회(타일 용량 폭주·오래된 경로 방지).
   - v6: 공공데이터 통합 장소(public-places.js) 프리캐시 추가 · Pretendard Variable 웹폰트 CDN
     (cdn.jsdelivr.net)도 다른 출처라 가로채지 않고 네트워크로 그대로 통과(폰트 실패 시 시스템 폰트 폴백).
   - v7: v6.1 첫 사용자 동선 다듬기(1→2→3 스텝 가이드 · 단일 CTA 펄스 · 첫 방문 팁) 반영,
     정적 쉘 파일 목록은 v6와 동일(index.html 갱신분을 즉시 내려받도록 캐시 이름만 상향).
   - v8: v6.2 자동 재생·토글 개선(모든 진입점 오디오 언락 + 메인 <audio> 프라임 · 차단 시 원탭 복구 칩 ·
     role="switch" 슬라이딩 자동 음성 토글) 반영, 정적 쉘 파일 목록은 v7과 동일(캐시 이름만 상향).
   - v9: v6.3 프리미엄 모빌리티 폴리시(모드 전환 0px 고정 · 종료 버튼 크림슨 고대비 · 글래스 헤더/하단 탭 ·
     슬림 미니 필 '미리보기' · 라이더·전문가 딥 네이비 콕핏) 반영, 정적 쉘 파일 목록은 v8과 동일(캐시 이름만 상향).
   - v10: v7.0 미니멀·에디토리얼 리디자인(뉴트럴+단일 액센트 · 라이트/다크 자동 · ☰ 설정 드로어 · 미니 플레이어 + 상세
     바텀 시트 · 슬림 탑바/검색/맵) 반영, 정적 쉘 파일 목록은 v9와 동일(캐시 이름만 상향).
   - v11: v8.0 오디오 컴패니언 피벗(브랜드 태그라인 · 첫 방문 2-모드 선택 · 들은 핀 회색 디밍 · 라이브 레이더 상태 라인 ·
     미니 플레이어 -15s 되감기 · 상용 내비 런처 · 드로어 간격 수정) 반영, 정적 쉘 파일 목록은 v10과 동일(캐시 이름만 상향).
   - v12: v8.1 원탭 시작 레이더 버튼(#companionRadar 를 실제 <button> 으로 — 대기 '자동 해설 시작' 탭 → startDrive() ·
     활성 '감지 중 · 다음 명소 약 X.X km' + '중지' 재탭 → 정지) 반영, 정적 쉘 파일 목록은 v11과 동일(캐시 이름만 상향).
   - v13: v8.2 대한민국 행정구역(광역 17 · 기초 227 · 행정시 2) + 국가 주요 상징 기관(청와대·국회의사당·정부세종청사 등) civic-places.js
     프리캐시 추가 · 미니 플레이어 음소거/처음부터 다시 듣기 · 지도 내 위치 파란 점 · 최하단 실시간 뉴스 티커 · 라이더 탭 1줄 요약 반영
   - v14: v8.3 새터농원 포함 인기 과수원·체험농장 24곳 public-places.js 추가(체험농장 57→81) · 화제의 명소(유튜브·인스타 고평점)
     hot-places.js 프리캐시 추가 · 화제의 명소 탐색 섹션 · S-커브 아이콘 미세 보정 반영(정적 쉘 파일 목록은 v13+hot-places.js)
   - v15: v8.4 미니멀 크리스마스 시즌 장식(탑바 15px 홀리 SVG · 클라이언트 날짜 12.1~12.31 자동 ON/OFF · 라이트/다크 토큰) ·
     하단 실시간 뉴스 티커 가독성 확대(28→36px · 14px) · 축제 기간 괄호 표기(해 넘김 연도 명시) 반영(정적 쉘 파일 목록은 v14와 동일, 캐시 이름만 상향)
   - v16: v8.5 전국 지역별 실시간 날씨·기상 주의 아이콘 지도 레이어(Open-Meteo 다중 좌표 배치 1회 호출 · 10분 캐시 ·
     미니멀 알약형 SVG 마커 12개 권역 · 눈/비/강풍/영하 결빙 위험 주의 강조 · ⌖ 아래 #mapWeatherBtn 토글 · 드로어 토글 동기 ·
     지역 상세 카드에 출처 표기) 반영(정적 쉘 파일 목록은 v15와 동일, 캐시 이름만 상향)
   - v17: v8.6 주유소·LPG·고급휘발유 실시간 유가 지도 레이어(오피넷 Cloudflare Worker 프록시 · 설정 슬롯 OPINET_PROXY_URL + window.ROCENT_FUEL_ENDPOINT 오버라이드 ·
     ⌖→날씨 아래 #mapFuelBtn 토글(기본 OFF)·드로어 동기 · 유종 필터 칩(전체·고급휘발유·휘발유·경유·LPG) · 뉴트럴 가격 핀/LPG 구분 색/고급휘발유 네이비·골드 림 + '고급' 배지 ·
     #fuelCard 가격표·출처·길찾기 링크 · 미연결 시 정직한 안내 카드) 반영(정적 셸 파일 목록은 v16과 동일, 캐시 이름만 상향)
   - v18: v8.7 줌 연동 촘촘 날씨(Progressive Density — z7~8 기존 12개 권역 유지 · z9~11 뷰포트 안 기초 시·군·구 229곳 중 인구순 최대 24곳 이름+기온 알약 ·
     z12+ 지도 중심·행정구역·화제 명소·3×3 읍·면·동 격자 정밀 포인트 · Open-Meteo 좌표별 10분 캐시(rocent_weather_points_v1)·moveend/zoomend 250ms 디바운스 ·
     z9+ 지도 탭·⌖ 위치 → #weatherCard 동네 날씨(Nominatim 역지오코딩, 실패 시 좌표+가까운 행정구역명만 정직 표기) · 실패는 조용히 생략) 반영
     (정적 셸 파일 목록은 v17과 동일, 캐시 이름만 상향)
   - v19: v8.8 주유소 핀 가격 오해 수정 — 전체 필터에서 고급휘발유 판매처는 2단 컴팩트 알약(윗줄 '휘 1,772' · 아랫줄 '고급 2,220',
     '고급' 배지 옆에는 반드시 실제 고급휘발유(B034) 가격만) · 일반·경유·LPG 핀 유종 꼬리표 · 유종 필터별 정확한 가격(휘발유 필터에는 고급 배지 제외) ·
     같은 자리(근접 좌표·겹치는 픽셀) 주유소·LPG 핀 위로 쌓아 비켜 배치(가람Self ↔ SK 남세종충전소) · 유가 핀 전용 pane(z-index 640)으로 날씨 알약 위에 표시
     반영(정적 셸 파일 목록은 v18과 동일, 캐시 이름만 상향)
   - v20: v9.0 스냅맵(Snap Map) 풀블리드 100dvh 지도 캔버스 · Apple 리퀴드 글래스(Liquid Glass) UI(라이트·다크 자동 · prefers-reduced-transparency/구형 WebView 폴백) ·
     접이식 하단 독(#dockCollapseBtn ▾/▴ · 슬림 필 모두의 지도 · 재생/일시정지 + 펼치기 · localStorage rocent_dock_collapsed_v1 · 탭 전환 자동 펼침) ·
     탐색·축제·라이더·여권 내부 스크롤 바텀 시트 · 공공데이터 API 허브(public-api-hub.js 프리캐시 · window.ROCENT_API_HUB · ☰ 드로어 목록) 반영
     (정적 셸 파일 목록은 v19 + public-api-hub.js)
   - v21: v9.1 웜 에디토리얼 톤(라이트 아이보리 #FAF7F2 · 다크 에스프레소 #141210 · 글래스 rgba(255,252,247,0.72)/rgba(26,23,20,0.66) · 앰버 #C47B2B) ·
     지도 축제·명소 핀 레이어(뷰포트 상한 24→27→30 · poiPane 590 · 칩 #chipFestivals/#chipPlaces · localStorage rocent_poi_layers_v1) ·
     주변 최저가 주유소 '최저' 배지 · 상단 개수 칩 · 뉴스 바 (YYYY.MM.DD) 날짜 통일과 화제 명소/박물관·시장·농장/최저 유가 추가 ·
     브랜드 아이콘 호흡 애니메이션(brandBreath · prefers-reduced-motion) · Everyone's MAP 모두의 지도 시트(#everyonesMapSheet) 반영
     (정적 셸 파일 목록은 v20과 동일, 캐시 이름만 상향)
   - v22: v9.2 공공데이터 실시간 3종 연동 — 기상청 단기예보·기상특보(kma-forecast) · 에어코리아 대기질(airkorea) · TourAPI(tourapi)를
     Cloudflare Worker(data.go.kr 프록시) 실시간으로 연결(public-api-hub.js 9.2 · 실시간 6 · 번들 1 · 키 대기 3) ·
     뉴스 바에 실시간 미세먼지(PM10/PM2.5)와 발효 중 기상특보 자동 추가(실패 시 조용히 생략) · 모두의 지도 API 연결 현황 전어댑터 배지
     (정적 셸 파일 목록은 v21과 동일, 캐시 이름만 상향)
   - v23: v9.3 브이월드(VWorld) 배경지도 전환 — 군사시설·보안구역이 노출되는 해외 오픈 배경지도(OSM·CARTO)를 완전히 제거하고
     국토교통부 브이월드 공식 WMTS(Base 라이트 / midnight 다크)를 Cloudflare Worker(/api/vworld/{layer}/{z}/{y}/{x}.png) 프록시로 연결 ·
     화면 테마(시스템 자동 · 수동 토글)에 따라 Base ↔ midnight 자동 전환 · midnight 는 maxNativeZoom 18(z19 확대 업스케일) ·
     타일 실패 시 다른 배경지도로 자동 폴백하지 않고 빈 배경 + 조용한 안내 배너('국내 전용 브이월드 지도 연결 확인 중') ·
     저작권 표기 © 국토교통부 브이월드 (VWorld) · public-api-hub.js 9.3(vworld 실시간 어댑터 추가 · 실시간 7 · 번들 1 · 키 대기 3)
     (정적 셸 파일 목록은 v22와 동일, 캐시 이름만 상향)
   - v24: v9.4 브이월드 직접 호출 전환 — Cloudflare Worker 프록시를 제거하고 브라우저가 api.vworld.kr WMTS
     (Base 라이트 / midnight 다크 · 도메인 제한 키 · 국내 IP 전용)를 직접 호출 · 테마 자동 전환(maxNativeZoom 18/19) ·
     타일 실패 시 폴백 금지 + 조용한 안내 배너 유지 · public-api-hub.js 9.4(vworld 어댑터 = 브라우저 직접 호출 · 실시간 7 · 번들 1 · 키 대기 3) ·
     하단 상용 내비 런처 줄 한 줄 고정 + POI 핀 예약 박스에 #navLauncher 추가(안내 문구·칩 겹침 0)
     (정적 셸 파일 목록은 v23과 동일, 캐시 이름만 상향)
   - v25: v10.0 (12.25.) 통합 — v9.4 브이월드 직접 호출(api.vworld.kr · Base/midnight · 도메인 제한 키) 유지 +
     v10 UX: 장소 범주별 아이콘·색상(rocCat — 폭포·산 SVG · 사잠·유적·바다·카페·식당·박물관·시장·농장·전망대·공원 등) ·
     넓은 지도(zoom < 10) 깔끔 모드(body.roc-far · Leaflet zoomend) · 하단 뉴스 바 그룹(< 명소 >·< 날씨 >·< 교통정보 >·< 지역축제 >) ·
     터치 드래그 시트·탭 핸들(.sheet-grab/.em-grab · .tab-grab) · 자동 해설 시작 버튼 #navDestField 배치 ·
     경로 안내 패널 ☰ 설정 드로어 이동 · 명소 카피 간결화 · 설정 v10 · 12.25. · public-api-hub.js 10.0(실시간 7 · 번들 1 · 키 대기 3 유지)
     (정적 쉘 파일 목록은 v24와 동일, 캐시 이름만 상위)
   - v27: v10.1 (12.25.) — 지도 빈 공간 한 번 탭 → 몰입(전체화면) 모드(body.is-immersive · 지도 위 UI·핀 페이드 아웃 · 다시 탭/Esc 원복 · 드래그·마커·시트 열림 중 무시) ·
     ⌖ 나침반 버튼 홈 복귀 수정(캐시 GPS 즉시 z13 flyTo/setView · GPS 없으면 요청 후 실패 시 전국 홈 뷰 z7 복귀 + 짧은 안내 · navEnsureMap 보장) ·
     하단 메뉴바 모션(스크롤 반응 body.tabbar-compact 슬림 축소·복귀 · 탭 눌림 scale(.92)·활성 아이콘 팝·슬라이딩 캡슐 인디케이터 #tabIndicator · 시트 열림 시 뒤로 물러남 · prefers-reduced-motion 존중) ·
     설정 v10.1 · 12.25. · public-api-hub.js 10.1(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 쉘 파일 목록은 v26과 동일, 캐시 이름만 상향)
   - v28: v10.2 (12.25.) — 장소 범주 아이콘 상식 개편(rocCat: 사과·배·포도·딸기·감귤·복숭아·수박·참외·감 SVG · 밤·체리·블루베리·고구마·옥수수·토마토·버섯·꿀·치즈 · 축제 눈❄️/군밤🌰/빛✨/일출🌅/꽃🌸 · 성당⛪·사찰🛕·미술관🖼️·박물관🏛️·온천♨️·다리🌉·동굴·바위·해변·호수·산·전망대·공원 · 빵집🥐·국수🍜·고기🥩·회🐟 · 배·감·산·사 단어경계 오탐 방지) ·
     유휴 자동 디밍(body.is-idle-dim · 15초 입력 없으면 .idle-dim-overlay opacity .24 · 입력 즉시 복귀 + 타이머 리셋) ·
     nav 탭 유휴 시 하단 메뉴바·미니 플레이어·독·뉴스 바 슬라이드 다운 + 평상시 nav 하단 바 컴팩트(지도 가림 최소화) ·
     홈 화면에 추가 강조 UI(beforeinstallprompt 캡처 → 원탭 prompt() · 설정 드로어 상단 네이비 카드 · nav 한 줄 알약 · iOS/Chrome 폴백 미니 시트 · standalone 자동 숨김) ·
     설정 v10.2 · 12.25. · public-api-hub.js 10.2(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v27과 동일, 캐시 이름만 상향)
   - v29: v10.9 (12.26.) — v10.3 UX(지도 보는 중 하단 바·음성안내 숨김 body.is-map-viewing → 손 뗀 뒤 2.5초 복귀 · nav 탭 유휴 디밍 오버레이 제거·유휴 5초) ·
     모두의 지도 마스터 스위치(#chipEveryonesMap role=switch · 켜짐/꺼짐 · 하위 칩 6종 축제·명소·주유소·박물관·체험농장·전통시장 · 직전 상태 기억 rocent_master_prev_v1) ·
     v10.4 설치 환경별 안내(beforeinstallprompt 선캡처 window.__rocBip · rocGuideForEnv file://·카카오톡/인앱·iOS Safari·Android Chrome 분기 · #installGuideAct) ·
     v10.5 외부 지도 런처 칩 아이콘(.nl-ico) · 카카오맵 딥링크(kakaomap://route?ep=lat,lng&by=CAR · kakaomap://open) · 지도 전체창/닫기 원형 토글 #mapFullBtn ·
     v10.6 대중교통 UI(#chipTransit 🚌 대중교통 · #transitSheet · 주변 정류장 6곳 도보시간 · 도착정보 30초 자동 갱신 · 놓칠 수 있음 · 카카오맵 도보/지하철 링크 · Worker /api/transit 미배포 시 정직한 '키 대기' 안내) ·
     v10.7 자동 안내 레이더(#companionRadar 에메랄드 그린 #0aa852→#057a3b · is-live #0b4f2b · radarPulse rgba(10,168,82,.7) · '자동 안내 시작'/'자동 안내 중지') ·
     v10.8/v10.9 터치 지점 반경 10km 개수(#mapSubChips 3열 반투명 그리드 + #mapNearCap '현 위치 반경 10km · 지도를 터치하면 변경' → '터치한 곳 반경 10km' · rocPicked·rocRing 녹색 점선 10km 원 #0a8f48·rocKm·rocPickNear·rocCountFuel(5km 7곳 조회 중복 제거) ·
       빈 공간 탭 onNavMapEmptyClick → rocPickNear(전체창 토글은 #mapFullBtn 전담) · body[data-sheet=open] .map-full-btn 숨김 · .install-nav-pill top 272px/접힘 164px(left 줌 버튼 오른쪽 정렬)) ·
     설정 v10.9 · 12.26. · public-api-hub.js 10.9(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v28과 동일, 캐시 이름만 상향)
   - v30: v10.10 (12.26.) — 🚌 대중교통 정류소 병합(정규화 정류소명 — 공백·쉼표·점 통일 — 이 같고 좌표 60m 이내인 같은 물리 정류소를 1줄로 · 대표 거리 최솟값 · 자연스러운 표시명 naturalName · stops 배열에 모든 {city,id} 보관 · 다른 이름·60m 초과 반대편 정류소는 합치지 않음) ·
     묶인 줄 탭 시 그룹의 모든 city|node 도착정보를 Promise.allSettled 로 병렬 조회 → route|sec|stopsAway 중복 제거 후 sec 오름차순 병합 표시(일부 도시 실패·세션 30/30 소진 시에도 성공한 도시 도착정보는 정상 표시 · 전부 실패일 때만 오류 + 다시 시도) ·
     설정 v10.10 · 12.26. · public-api-hub.js 10.10(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v29와 동일, 캐시 이름만 상향)
   - v31: v10.11 (12.26.) — ⛰️ 산·지명 유래 레이어(place-origins.js 프리캐시 · 산 70곳 정상 좌표·해발 + 지명 51곳 · 모든 유래는 백과·향토문화대전·지자체 자료 확인) ·
     #originsPane(z-index 575 · 배경 타일 위 · POI 590 · 날씨 600 · 유가 640 아래) · zoom < 10 숨김 · z10~11 산 최대 10 + 지명 최대 8 이름 칩 · z>=12 짧은 유래 한 줄(화면당 최대 14 · 날씨/주유소/POI 핀과 겹치면 비켜 배치하거나 숨김) ·
     핀 탭 → #originCard(이름·구분 '산 845m'/'지명'·유래 전문·출처·🔊 듣기 기기 TTS) · 모두의 지도 시트 '산·지명 유래' 스위치(기본 ON · 마스터 스위치 OFF 시 함께 꺼지고 ON 시 복원 · 전체 선택/해제 연동) ·
     설정 v10.11 · 12.26. · public-api-hub.js 10.11(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v30 + place-origins.js)
   - v32: v10.13 (12.26.) — ⛰️ 전국 산·강·고개·지명 유래 레이어(place-origins.js 377곳 = 산 125 + 강·고개·폭포·섬·마을·지명 252 · 기존 121곳 그대로 + 241곳 추가 · '산·강·고개·지명 유래' 라벨) ·
     줌 연동 상한 확대(z10~11 산 최대 12 + 지명 최대 10 · z>=12 짧은 유래 한 줄 화면당 최대 22) · 검색어에 유래·이야기 포함 · 지명 유래·역사 해설 안내 문구 ·
     설정 v10.13 · 12.26. · public-api-hub.js 10.13(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v31과 동일)
   - v33: v10.14 (12.26.) — 🧭 주행 따라가기 — 내 위치 추적·자동 안내(GPS watch) 중 지도가 내 위치를 따라가고(첫 수신 z16 · 이후 현재 줌 유지) · 지도를 손으로 옮기면(dragstart) 따라가기 일시정지 + '◎ 내 위치로' 버튼(#followResumeBtn · 하단 독 스택 바로 위 글래스 알약 · z-index 1200) · 버튼 탭 → 다시 따라가기 · 내 위치 추적 중지(stopGps · clearWatch) 시 버튼 숨김·상태 초기화 ·
     설정 v10.14 · 12.26. · public-api-hub.js 10.14(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v32와 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v34: v10.15 (12.26.) — 지도앱 버튼 브랜드 색상 — 외부 지도 런처(티맵·카카오맵·네이버지도 .nl-ico)와 길찾기·지도 버튼(#navTmapLink·#navKakaoLink·#navNaverLink·#mapKakao·#mapNaver·.fuel-link.kakao·.fuel-link.naver)을 각 지도앱 공식 브랜드 컬러로(티맵 #14246B→#00A66A 그라디언트 · 카카오맵 #FEE500 · 네이버지도 #07864A · <style id="v10-15-mapapp-colors">) ·
     설정 v10.15 · 12.26. · public-api-hub.js 10.15(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v33과 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v35: v10.16 (12.26.) — 📍 GPS 정확도 개선 — 오차 1km 초과 위치(기지국·IP 추정)는 내 위치로 쓰지 않음(watchPosition onPosition 가드 · '위치 정확도가 낮아요 (오차 약 Nkm)' 안내) · 첫 로드 파란 점 initGpsDotOnLoad 도 1km 초과 무시 · 수동 위치 조회 locateUser 는 대략적인 위치라고 표시하고 최신·정확 GPS 우선(enableHighAccuracy true · timeout 15000 · maximumAge 0) ·
     설정 v10.16 · 12.26. · public-api-hub.js 10.16(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v34와 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v36: v10.17 (12.27.) — 모두의 지도 마스터 토글 판정 수정 — rocAnyLayerOn() 에서 주유소(mapFuel.on) 단독 켜짐은 마스터 '켜짐'으로 보지 않음(|| !!mapFuel.on 제거 · 축제·명소·박물관·체험농장·전통시장·행정구역·블랙아이스 레이어 또는 산·강·고개·지명 유래 레이어만 판정) ·
     설정 v10.17 · 12.27. · public-api-hub.js 10.17(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v35와 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v37: v10.19 (12.27.) — 🚶🚲🚚 이동 도우미(걷기·달리기·자전거·화물차) — 거리·시간·페이스 측정(오차 >30m 위치 무시 · 1km TTS · Wake Lock) ·
     주변 화장실·음수대·공기주입·수리대·자전거점·휴게소/쉼터(Overpass API · 지도 circleMarker) · 내 위치 공유 · 119 전화 ·
     화물차 2시간 연속운전 알림·15분 전 예고·운행제한/운행허가 안내 · #wkBtn z-index 1000(nav 탭 전용 · 몰입 모드 숨김) · #wkPanel z-index 1350 ·
     설정 v10.19 · 12.27. · public-api-hub.js 10.19(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v36과 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v38: v10.22 (12.27.) — 🗺️ 국가지명 실시간 연동(국토교통부 브이월드 LT_P_NSNMSSITENM · z>=12 · 현재 지도 범위 BOX JSONP 직접 호출 · moveend 500ms 디바운스 · bbox 캐시 · 8초 타임아웃 · 실패 시 수록 377곳만 유지 · 후보 키 매핑 + 한글 문자열 폴백 · 이름 정규화+800m 중복 제거로 수록 377곳 우선 · #originCard '출처: 국토교통부 브이월드 국가지명 (실시간)' + 설명 없으면 키: 값 요약 · 모두의 지도 시트 '국가지명 실시간' 토글 기본 ON) ·
     📍 GPS 실시간 정밀도 개선 — state.watchId maximumAge 0 · getCurrentPosition/폴백 watchPosition maximumAge 5000 · navState.watchId maximumAge 0 · 이동 도우미 #wkGo 'GPS 오차 약 Nm' 표시 + 동적 이동 필터 if(d<Math.max(3,p.coords.accuracy*0.25))return + maximumAge 0 ·
     🎨 이동 도우미 KINDS 확장(지명·카페·식당·산봉우리) + window.wkFind 노출(지명은 위키백과 '지명 소개' 링크) · 글래스모피즘(#wkBtn·#wkPanel·.wkRow·#wkList a·#mapCats) · #mapCats 3단 카테고리 탭(교육·실생활/여행·레저/전문용도 · localStorage.mapCat) · 몰입 모드 #mapLocateBtn 항상 표시·클릭 가능 ·
     설정 v10.22 · 12.27. · public-api-hub.js 10.22(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v37과 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v39: v10.25 (12.27.) — 🚌 대중교통 칩 상시 노출(#mapCats CATS.life 에서 chipTransit 제거 → 어떤 카테고리 탭(교육·실생활/여행·레저/전문용도)에서도 #chipTransit 에 catHide 미부여 · 탭 전환 시에도 항상 표시) ·
     #mapCats 3단 탭 한 줄 정렬(#mapCats grid-column: 1 / -1 로 #mapSubChips 3열 그리드 전체 너비 차지 · #mapCats button white-space: nowrap · padding 7px 6px · font-size 11.5px → 390px 폭에서도 교육·실생활 / 여행·레저 / 전문용도 한 줄) ·
     설정 v10.25 · 12.27. · public-api-hub.js 10.25(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v38과 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v40: v10.26 (12.27.) — ⛰️ 산·지명 유래 미리보기 z10부터(ORIGIN_DETAIL_ZOOM 12 → 10 · z10~11에서도 이름과 함께 짧은 유래 한 줄 · originChipWidth(o, true) + 6 로 실제 칩 폭 기준 충돌 회피) ·
     #originCard 구분 칩 — 수록 지명은 '📍 <짧은 유래>'(originCardHtml(o) · o.short 없으면 '유래') · 실시간 국가지명의 '📍 국가지명 · <구분>' 표시는 그대로 보존 ·
     설정 v10.26 · 12.27. · public-api-hub.js 10.26(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v39와 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v41: v10.27 (12.27.) — ✋ 길게 눌러 끌어서 메뉴 위치 옮기기 — 지도 위 메뉴 8개(#mapLayerChips · #mapLocateBtn · #mapWeatherBtn · #mapFuelBtn · #navSearchFloat · #miniPlayer · #wkBtn · #wkPanel)를 350ms 길게 누른 뒤(pointerdown → 타이머 · .dragging 점선 외곽선 · 진동 20ms) 끌어서 화면 안쪽으로 위치 이동(pointermove · getBoundingClientRect 기준 가장자리 제한 · el.style.translate · localStorage 'dragPos' 에 [dx, dy] 저장 · 다음 접속 시 복원) · 8px 넘게 움직이면 롱프레스 취소 · 드래그 직후 400ms click 차단 · contextmenu 차단 · input/textarea/select 위에서는 시작 안 함 · 터치 드래그 중 touchmove preventDefault · #wkPanel 맨 아래 '↺ 메뉴 위치 처음으로' 버튼(.wkRow)으로 dragPos 초기화 · 설정 v10.27 · 12.27. · public-api-hub.js 10.27(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v40과 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v42: v10.28 (12.27.) — 🛠️ 먹통·추적 버그 6건 긴급 수정 — GPS 거친 fix(1~10km)도 살려서 사용(onPosition·initGpsDotOnLoad: 10km 초과만 무시 · '대략 위치(약 Nkm) · 정밀 GPS 대기 중' 정직 표시 · 파란 점·정확도 원·지도 이동·자동 안내에 그대로 사용) · GPS 안내를 지도 화면에 노출(gpsNotice: companionRadar 버튼 텍스트 + showToast · 같은 종류 10초 쿨다운) · watchPosition 타임아웃 1회로 종료 금지(beginGpsWatch: { enableHighAccuracy: true, maximumAge: 3000, timeout: 25000 } · TIMEOUT 3·POSITION_UNAVAILABLE 2 는 '신호 대기 중 · 재시도 중' 표시하며 watch 유지 · PERMISSION_DENIED 1 만 종료) · 전체창(is-immersive)에서도 '◎ 내 위치로' 복구 버튼 항상 표시·클릭(opacity 1 · pointer-events auto · visibility visible) + startDrive 시 followPaused/followZoomed 초기화 · v10.27 드래그 결함 수정(pointercancel 시 항상 종료 · touchcancel 추가 · pointerdown 가드 input,textarea,select,#companionRadar,#driveBtn,button.primary) · 이동 도우미 #wkGo 실행 중 지도·파란 점 실시간 추적 연동(accuracy <= 10000 updateUserGpsDot · state.userLat/Lng · 누적 컷 accuracy > 100 일 때만 보류) ·
     설정 v10.28 · 12.27. · public-api-hub.js 10.28(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v41과 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v43: v10.29 (12.27.) — 📶 GPS 신호 강도 배지(#gpsSignalPill) — ⌖·날씨·유가 아래 우측 컨트롤 컬럼에 작은 알약형 버튼(3칸 막대 인라인 SVG + 오차 라벨 · strong≤30m 3칸 초록 #0a8f48 / fair 31~300m 2칸 앰버 #c98a00 / weak 301m~10km 1칸 주황 #d96226 '약 Nkm' / wait 0칸 회색 #8b8680 '대기' / denied 빨강 #c93b2b + 사선 '권한') · onPosition·initGpsDotOnLoad·beginGpsWatch 오류·locateUser·#wkGo 콜백에서 updateGpsSignal 즉시 갱신 · 배지 탭 → 현재 상태·팁 토스트 · 몰입 모드 opacity .92 · 자동 안내 버튼(#companionRadarText) 원복('자동 안내 시작' / '감지 중 · …' — gpsNotice 가 더 이상 검색창 문구를 덮어쓰지 않아 390px 검색창 찌그러짐 해결 · 같은 종류 10초 토스트 쿨다운 유지) · 설정 v10.29 · 12.27. · public-api-hub.js 10.29(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v42과 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v44: v10.30 (12.27.) — 📶 GPS 신호 강도 배지(#gpsSignalPill)도 길게 눌러 끌어서 위치 옮기기 — v10.27 dragPos IDS 배열에 'gpsSignalPill' 추가(8개 → 9개: #mapLayerChips · #mapLocateBtn · #mapWeatherBtn · #mapFuelBtn · #navSearchFloat · #miniPlayer · #wkBtn · #wkPanel · #gpsSignalPill) · 350ms 롱프레스 · 화면 안쪽 제한 · localStorage 'dragPos' 저장/복원 · '↺ 메뉴 위치 처음으로' 초기화 · 드래그 직후 400ms click 차단 자동 적용(350ms 미만 짧은 탭은 그대로 통과해 배지 탭 토스트 정상 동작) · 설정 v10.30 · 12.27. · public-api-hub.js 10.30(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v43과 동일 · 테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v45: v10.31 (12.28.) — 🤖 자율주행 실증도시 레이어 — av-zones.js(국토교통부 자율주행 시범운행지구 운영 57곳 + 지정해제 5곳 · 대표 서비스 · 개략 반경) · 칩 #chipAv(전문용도 · 기본 OFF · 마스터 토글·모두의 지도 시트·전체 선택 연동) · 운영 지구 시안/틸 반투명 원·점선(고시 영역 개략 표시) / 지정해제 회색(선택 표시) · 지구 탭 → #avZoneCard(지구명·관할·면적/연장·상한·최초지정일(최종변경일)·출처·실시간 운행현황) · 실시간 자율차 핀(Worker /av/tago-bus 충청권 A노선 · /av/busan-bus 부산 오시리아 · 실제 좌표 차량만) · 광주 실증도시 배지(2026년 실증도시 200대 · '27년 +800대) · #avPolicyCard('27 실증도시 5~6개 도시 3,000대 · 무인 DRT 50개 노선·구역 · 공모 일정) · #avBanner · 설정 v10.31 · 12.28. · public-api-hub.js 10.31(실시간 7 · 번들 1 · 키 대기 3 유지) · 프리캐시에 av-zones.js 포함 (테스트 페이지 jimyeong-test.html 은 프리캐시 제외)
   - v46: v10.32 (12.28.) — 💜 자율주행 시범운행지구 원을 보라 그라데이션으로 — 운영 지구 .av-badge.is-active·.av-live·.av-live-title·.av-pill 보라(#7C5CE0 · 글자 #5B3FC4) · avEnsureGrad() radialGradient(#avZoneGrad: 0% #7C5CE0 0.24 → 60% 0.11 → 100% 0) 추가 + avRender() 호출 · 운영 지구 원은 옅은 보라 점선 경계(#7C5CE0 · weight 1 · opacity 0.38 · dashArray '3 5') + 중심→가장자리 보라 그라데이션(url(#avZoneGrad) · fillOpacity 1), 지정해제 지구는 옅은 회색 점선('2 6' · opacity 0.4 · fillOpacity 0.04) 그대로 · 지구 상세 카드에 안내 문구 한 줄 추가('지도의 보라색 원은 대략적인 위치 표시이며, 실제 지정 구역·운행 노선과 다를 수 있습니다.') · 설정 v10.32 · 12.28. · public-api-hub.js 10.32(실시간 7 · 번들 1 · 키 대기 3 유지) (정적 셸 파일 목록은 v45와 동일)
   - v47: 2027.01.01 (1·2월 지역축제 월간 업데이트) — festivals.js 2027년 1·2월 축제 28곳(신규 18곳 · 종료 2곳 정리 — 함평 겨울빛축제·성산일출축제) · 갱신일 2027-01-01 · 정적 셸 파일 목록은 v46과 동일(캐시 이름만 상향해 사용자 기기에 새 festivals.js 즉시 반영)
   - 페이지 이동은 네트워크 우선(새 버전 즉시 반영), 오프라인이면 캐시된 index.html 로 폴백 */
const CACHE = 'rocent-pwa-v47';

const LOCAL_AUDIO_FILES = [
  'audio/ieung.mp3', 'audio/lake.mp3', 'audio/gobok.mp3', 'audio/hapgang.mp3',
  'audio/gbg.mp3', 'audio/bulguksa.mp3', 'audio/seongsan.mp3', 'audio/hwaseong.mp3',
  'audio/ojukheon.mp3', 'audio/sinheungsa.mp3', 'audio/gyeonggijeon.mp3', 'audio/hahoe.mp3'
];

const SHELL = [
  './', './index.html', './manifest.json',
  './odii-data.js', './odii-audio.js', './festivals.js', './rider-spots.js', './rider-themes.js', './public-places.js', './civic-places.js', './hot-places.js', './place-origins.js', './av-zones.js', './public-api-hub.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './icons/apple-touch-icon-180.png', './icons/og-image.png',
  './icons/favicon.ico', './icons/favicon-32.png', './icons/favicon-16.png'
].concat(LOCAL_AUDIO_FILES.map(f => './' + f));

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.allSettled(SHELL.map(url =>
        cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }

  // 외부 출처 요청(오디 CDN · 브이월드 지도 타일 api.vworld.kr 직접 호출 · OSRM 경로 API · Leaflet CDN)은
  // 서비스워커가 가로채지 않고 네트워크로 그대로 통과(캐시 미저장 → 용량 폭주·오래된 경로 방지)
  if (url.origin !== self.location.origin) return;

  // 페이지 이동: 네트워크 우선 → 오프라인일 때 캐시 폴백
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  // Range 요청(오디오 부분 로딩): 온라인에서는 그대로 통과, 오프라인에서만 캐시 응답
  if (req.headers.get('range')) {
    event.respondWith(
      fetch(req).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || Response.error()))
    );
    return;
  }

  // 정적 파일·내장 오디오: 캐시 우선 + 백그라운드 갱신(stale-while-revalidate)
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => {
      const network = fetch(req)
        .then(res => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
