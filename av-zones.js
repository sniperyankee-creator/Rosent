/* 모두의 지도 v10.31 — 전국 자율주행자동차 시범운행지구 57곳 운영 + 5곳 지정해제 + '27 실증도시·무인 DRT 정책 요약
   출처: 국토교통부 자율주행자동차 시범운행지구 성과평가시스템 (avzone.koti.re.kr) 지구 운영 현황 2026년 7월 기준
         대표 서비스: 법제처 찾기 쉬운 생활법령 시범운행지구 지정 현황 (2026-11-15 기준 · 공식 표에 없는 지구는 빈 값)
         정책: 국토교통부 자율주행실증추진단 보도자료 (2026.12.28. 석간)
   · 좌표는 각 지구 대표 중심점, r(km)은 고시 영역을 개략적으로 나타낸 반경(면적 같은 넓이 원 · 연장/2 · 최대 30km)이며 실제 경계가 아님
   · live: 충청권 A노선(세종·충청권)은 TAGO 버스위치, 부산(오시리아)은 부산 자율주행버스 실시간 API와 연동 */
window.AV_ZONES_META = {
 "title": "전국 자율주행자동차 시범운행지구",
 "asOf": "2026-07",
 "source": "국토교통부 자율주행자동차 시범운행지구 성과평가시스템 (avzone.koti.re.kr) · 지구 운영 현황",
 "sourceUrl": "https://avzone.koti.re.kr/district-introduction?menu=status",
 "serviceSource": "법제처 찾기 쉬운 생활법령 · 시범운행지구 지정 현황 (2026-11-15 기준)",
 "note": "영역 원은 고시 영역을 개략적으로 표시한 것이며 실제 경계와 다릅니다 (면적은 같은 넓이의 원, 연장은 연장/2 반경 · 최대 30km).",
 "activeCount": 57,
 "revokedCount": 5,
 "totalCount": 62,
 "revokedNote": "지정해제 5곳: '25.7 원주 · '25.12 여의도 · '26.4 광주(특수목적) · '26.7 사천 · '26.7 동성로"
};

window.AV_POLICY = {
 "asOf": "2026-12-28",
 "title": "'27년 자율주행 실증도시 확대 · 교통취약지역 무인 DRT",
 "press": {
  "org": "국토교통부 자율주행실증추진단",
  "date": "2026-12-28",
  "time": "06:00 (석간)",
  "released": "2026-12-24",
  "headline": "자율주행 실증 무대 전국으로… 교통취약지역 이동도 더 편리하게",
  "source": "국토교통부 자율주행실증추진단 보도자료(2026.12.28.)"
 },
 "briefing": {
  "when": "2026-12-29(화) 오후",
  "where": "정부세종청사",
  "what": "'27년 자율주행 실증사업 공모방안 사전설명회 (누구나 참석·질의응답)"
 },
 "city": {
  "title": "자율주행 실증도시 조성사업",
  "now": "'26년 전남광주 5개 자치구 · 200대",
  "plan": "'27년 광주 포함 5~6개 도시 · 3,000대 (신규 4~5곳 · 2,000대 추가 투입, E2E 기반 무인화)",
  "detail": "'27년 신규 실증도시 최대 5곳 지정 · 자율주행차 총 2,000대 투입. 광주 실증도시에는 800대를 추가 배정해 '27년까지 총 3,000대",
  "gwangju": "광주 실증도시는 기존 참여기업 성과평가를 거쳐 사업 연장 여부를 결정하고, 평가 결과에 따라 실증차량 800대 추가 배정"
 },
 "drt": {
  "title": "교통취약지역·시간대 무인 DRT 지원사업",
  "scale": "전국 50개 노선·구역 · '27~'29 최대 3년 · 개소별 최대 21억 원 (국비·지방비 매칭)",
  "phase": "'27 운전석 탑승 → '28 조수석 탑승 → '29 완전 무인 DRT 모델 구축",
  "target": "농어촌·벽오지, 심야·새벽 시간대 등 교통서비스 공급이 부족한 지역"
 },
 "schedule": [
  {
   "who": "실증도시 참여기업",
   "from": "2027-01-13",
   "to": "2027-02-15",
   "days": 34
  },
  {
   "who": "실증도시 참여 지방정부",
   "from": "2027-01-13",
   "to": "2027-03-11",
   "days": 58
  },
  {
   "who": "무인 DRT 참여 컨소시엄",
   "from": "2027-01-11",
   "to": "2027-03-05",
   "days": 54
  }
 ]
};

window.AV_ZONES = [
 {"id": "seoul-sangam", "no": 1, "name": "서울(상암)", "short": "상암", "region": "서울특별시", "area": 6.6, "length": 0, "paxCap": 40, "cargoCap": 10, "first": "2020-12-08", "last": "2022-07-25", "status": "active", "revoked": null, "lat": 37.57157, "lng": 126.87281, "r": 1.45, "service": "DMC역↔상업·주거·공원지역간 셔틀서비스", "live": ""},
 {"id": "seoul-gangnam", "no": 2, "name": "서울(강남)", "short": "강남", "region": "서울특별시", "area": 20.4, "length": 0, "paxCap": 100, "cargoCap": 0, "first": "2022-06-24", "last": null, "status": "active", "revoked": null, "lat": 37.49795, "lng": 127.02764, "r": 2.55, "service": "", "live": ""},
 {"id": "seoul-cheonggyecheon", "no": 3, "name": "서울(청계천)", "short": "청계천", "region": "서울특별시", "area": 0, "length": 10.2, "paxCap": 5, "cargoCap": 0, "first": "2022-06-24", "last": "2025-12-16", "status": "active", "revoked": null, "lat": 37.5696, "lng": 126.99, "r": 5.1, "service": "", "live": ""},
 {"id": "seoul-cheongwadae", "no": 4, "name": "서울(청와대)", "short": "청와대", "region": "서울특별시", "area": 0, "length": 3.8, "paxCap": 2, "cargoCap": 0, "first": "2023-06-27", "last": null, "status": "active", "revoked": null, "lat": 37.58668, "lng": 126.97607, "r": 1.9, "service": "", "live": ""},
 {"id": "seoul-yeouido", "no": 5, "name": "서울(여의도)", "short": "여의도", "region": "서울특별시", "area": 0, "length": 3.1, "paxCap": 0, "cargoCap": 0, "first": "2023-06-27", "last": null, "status": "revoked", "revoked": "2025-12-09", "lat": 37.52554, "lng": 126.92159, "r": 1.55, "service": "", "live": ""},
 {"id": "seoul-transit", "no": 6, "name": "서울(대중교통)", "short": "대중교통", "region": "서울특별시", "area": 0, "length": 99.4, "paxCap": 7, "cargoCap": 0, "first": "2023-06-27", "last": "2026-04-28", "status": "active", "revoked": null, "lat": 37.56679, "lng": 126.97842, "r": 30.0, "service": "심야·새벽 시간대 자율주행버스 운행 (양화로~청량리역 등 5개 노선)", "live": ""},
 {"id": "seoul-living", "no": 7, "name": "서울(생활권)", "short": "생활권", "region": "서울특별시", "area": 0, "length": 15.02, "paxCap": 6, "cargoCap": 0, "first": "2024-12-04", "last": "2025-07-01", "status": "active", "revoked": null, "lat": 37.63434, "lng": 126.92766, "r": 7.51, "service": "", "live": ""},
 {"id": "busan-osiria", "no": 8, "name": "부산(오시리아)", "short": "오시리아", "region": "부산광역시", "area": 0, "length": 5.45, "paxCap": 4, "cargoCap": 0, "first": "2022-11-29", "last": "2026-07-06", "status": "active", "revoked": null, "lat": 35.1961, "lng": 129.2086, "r": 2.73, "service": "오시리아 관광단지 내 고정노선 기반 수요응답 셔틀서비스", "live": "busan"},
 {"id": "busan-brt", "no": 9, "name": "부산(BRT)", "short": "부산BRT", "region": "부산광역시", "area": 0, "length": 10.4, "paxCap": 2, "cargoCap": 0, "first": "2025-07-01", "last": null, "status": "active", "revoked": null, "lat": 35.20568, "lng": 129.07848, "r": 5.2, "service": "심야 시간대 대중교통 서비스 제공 및 기장·해운대·동래 권역 자율주행 서비스 확장", "live": ""},
 {"id": "busan-ecodelta", "no": 10, "name": "부산(에코델타시티)", "short": "에코델타", "region": "부산광역시", "area": 0, "length": 5, "paxCap": 3, "cargoCap": 0, "first": "2025-12-09", "last": null, "status": "active", "revoked": null, "lat": 35.155, "lng": 128.955, "r": 2.5, "service": "대체 교통수단 제공", "live": ""},
 {"id": "daegu", "no": 11, "name": "대구", "short": "대구", "region": "대구광역시", "area": 21.9, "length": 133.25, "paxCap": 15, "cargoCap": 20, "first": "2020-12-08", "last": "2026-07-06", "status": "active", "revoked": null, "lat": 35.87151, "lng": 128.60192, "r": 30.0, "service": "", "live": ""},
 {"id": "daegu-dongseongno", "no": 12, "name": "대구(동성로)", "short": "동성로", "region": "대구광역시", "area": 0, "length": 4.55, "paxCap": 3, "cargoCap": 0, "first": "2023-12-05", "last": null, "status": "revoked", "revoked": "2026-07-06", "lat": 35.87297, "lng": 128.59583, "r": 2.27, "service": "", "live": ""},
 {"id": "incheon-guwoel", "no": 13, "name": "인천(구월)", "short": "구월", "region": "인천광역시", "area": 0, "length": 4.24, "paxCap": 4, "cargoCap": 0, "first": "2023-12-05", "last": null, "status": "active", "revoked": null, "lat": 37.45729, "lng": 126.70208, "r": 2.12, "service": "인천시청 인근 거점을 순환 연결하는 자율주행 노선 셔틀버스", "live": ""},
 {"id": "incheon-songdo", "no": 14, "name": "인천(송도)", "short": "송도", "region": "인천광역시", "area": 0, "length": 3.65, "paxCap": 4, "cargoCap": 0, "first": "2023-12-05", "last": null, "status": "active", "revoked": null, "lat": 37.3941, "lng": 126.63228, "r": 1.82, "service": "송도컨벤시아 관광거점과 업무지구 순환 노선 서비스", "live": ""},
 {"id": "incheon-yeongjong", "no": 15, "name": "인천(영종)", "short": "영종", "region": "인천광역시", "area": 0, "length": 9.7, "paxCap": 4, "cargoCap": 0, "first": "2023-12-05", "last": null, "status": "active", "revoked": null, "lat": 37.4927, "lng": 126.4935, "r": 4.85, "service": "고정노선형 자율주행 셔틀버스 운행", "live": ""},
 {"id": "incheon-airport", "no": 16, "name": "인천(공항)", "short": "공항", "region": "인천광역시", "area": 0, "length": 25, "paxCap": 0, "cargoCap": 0, "first": "2023-12-05", "last": "2026-07-06", "status": "active", "revoked": null, "lat": 37.46346, "lng": 126.44171, "r": 12.5, "service": "공항구역 내 자율주행 셔틀서비스", "live": ""},
 {"id": "gwangju-special", "no": 17, "name": "광주(특수목적)", "short": "특수목적", "region": "광주광역시", "area": 4.4, "length": 14.2, "paxCap": 0, "cargoCap": 0, "first": "2020-12-08", "last": "2022-06-24", "status": "revoked", "revoked": "2026-04-28", "lat": 35.15957, "lng": 126.84941, "r": 7.1, "service": "", "live": ""},
 {"id": "gwangju", "no": 18, "name": "광주", "short": "광주", "region": "광주광역시", "area": 500.97, "length": 0, "paxCap": 0, "cargoCap": 0, "first": "2026-04-28", "last": null, "status": "active", "revoked": null, "lat": 35.15957, "lng": 126.84941, "r": 12.63, "service": "여객 유상운송 서비스 (2026년 자율주행 실증도시)", "live": "", "badge": "2026년 실증도시 (200대) · '27년 +800대 추가 배정 예정", "gwangju": true},
 {"id": "ulsan", "no": 19, "name": "울산", "short": "울산", "region": "울산광역시", "area": 0, "length": 3.8, "paxCap": 2, "cargoCap": 0, "first": "2023-12-05", "last": "2026-07-06", "status": "active", "revoked": null, "lat": 35.51605, "lng": 129.29933, "r": 1.9, "service": "", "live": ""},
 {"id": "ulsan-ujeong", "no": 20, "name": "울산(우정)", "short": "우정", "region": "울산광역시", "area": 0, "length": 20.3, "paxCap": 4, "cargoCap": 0, "first": "2025-12-09", "last": null, "status": "active", "revoked": null, "lat": 35.58049, "lng": 129.34103, "r": 10.15, "service": "대중교통 취약 지역 자율주행서비스 제공 등", "live": ""},
 {"id": "sejong", "no": 21, "name": "세종", "short": "세종", "region": "세종특별자치시", "area": 27.12, "length": 22.9, "paxCap": 27, "cargoCap": 0, "first": "2020-12-08", "last": "2022-07-25", "status": "active", "revoked": null, "lat": 36.48011, "lng": 127.28896, "r": 11.45, "service": "수요응답형 정부세종청사 순환셔틀 서비스", "live": "tago"},
 {"id": "gyeonggi-pangyo", "no": 22, "name": "경기(판교)", "short": "판교", "region": "경기도", "area": 1.53, "length": 0.53, "paxCap": 3, "cargoCap": 0, "first": "2021-04-27", "last": "2026-07-06", "status": "active", "revoked": null, "lat": 37.39437, "lng": 127.11115, "r": 0.8, "service": "판타G버스(자율주행 노선형 시내버스) 확대 운영", "live": ""},
 {"id": "gyeonggi-siheung", "no": 23, "name": "경기(시흥)", "short": "시흥", "region": "경기도", "area": 0, "length": 9.5, "paxCap": 7, "cargoCap": 0, "first": "2022-06-24", "last": null, "status": "active", "revoked": null, "lat": 37.36757, "lng": 126.72183, "r": 4.75, "service": "예약 기반 자율주행차", "live": ""},
 {"id": "gyeonggi-anyang", "no": 24, "name": "경기(안양)", "short": "안양", "region": "경기도", "area": 0, "length": 17.1, "paxCap": 3, "cargoCap": 0, "first": "2023-12-05", "last": "2026-07-06", "status": "active", "revoked": null, "lat": 37.39429, "lng": 126.95687, "r": 8.55, "service": "대중교통 사각지역·심야취약시간 자율주행 대중교통서비스 도입", "live": ""},
 {"id": "gyeonggi-suwon", "no": 25, "name": "경기(수원)", "short": "수원", "region": "경기도", "area": 0, "length": 6.6, "paxCap": 2, "cargoCap": 0, "first": "2024-12-04", "last": null, "status": "active", "revoked": null, "lat": 37.29022, "lng": 127.04747, "r": 3.3, "service": "자율주행 셔틀 서비스", "live": ""},
 {"id": "gyeonggi-hwaseong", "no": 26, "name": "경기(화성)", "short": "화성", "region": "경기도", "area": 36.13, "length": 46.5, "paxCap": 0, "cargoCap": 0, "first": "2024-12-04", "last": "2025-12-09", "status": "active", "revoked": null, "lat": 37.2058, "lng": 126.82152, "r": 23.25, "service": "대중교통 소외지역·교통약자 자율주행 서비스", "live": ""},
 {"id": "gyeonggi-yongin", "no": 27, "name": "경기(용인)", "short": "용인", "region": "경기도", "area": 0, "length": 3.6, "paxCap": 3, "cargoCap": 0, "first": "2024-12-04", "last": null, "status": "active", "revoked": null, "lat": 37.28576, "lng": 127.15942, "r": 1.8, "service": "여객 유상운송 서비스", "live": ""},
 {"id": "gyeonggi-goyang", "no": 28, "name": "경기(고양)", "short": "고양", "region": "경기도", "area": 0, "length": 28.965, "paxCap": 2, "cargoCap": 0, "first": "2025-07-01", "last": "2025-12-09", "status": "active", "revoked": null, "lat": 37.6762, "lng": 126.74707, "r": 14.48, "service": "심야·새벽 자율주행버스 운행, 대화역·GTX 연계 노선", "live": ""},
 {"id": "gyeonggi-paju", "no": 29, "name": "경기(파주)", "short": "파주", "region": "경기도", "area": 0, "length": 23.3, "paxCap": 2, "cargoCap": 0, "first": "2025-12-09", "last": null, "status": "active", "revoked": null, "lat": 37.71615, "lng": 126.72829, "r": 11.65, "service": "GTX-A 막차시간 이후 자율주행 버스 제공", "live": ""},
 {"id": "gyeonggi-ansan", "no": 30, "name": "경기(안산)", "short": "안산", "region": "경기도", "area": 0, "length": 11, "paxCap": 2, "cargoCap": 0, "first": "2025-12-09", "last": null, "status": "active", "revoked": null, "lat": 37.32086, "lng": 126.80561, "r": 5.5, "service": "자율주행 버스 제공 (초지역~안산도시정보센터)", "live": ""},
 {"id": "gyeonggi-gwangmyeong", "no": 31, "name": "경기(광명)", "short": "광명", "region": "경기도", "area": 0, "length": 12.3, "paxCap": 1, "cargoCap": 0, "first": "2025-12-09", "last": null, "status": "active", "revoked": null, "lat": 37.47588, "lng": 126.86785, "r": 6.15, "service": "AI 기반 자율주행 대중교통 서비스", "live": ""},
 {"id": "gyeonggi-seongnam", "no": 32, "name": "경기(성남)", "short": "성남", "region": "경기도", "area": 0, "length": 18.5, "paxCap": 2, "cargoCap": 0, "first": "2025-12-09", "last": null, "status": "active", "revoked": null, "lat": 37.42009, "lng": 127.12661, "r": 9.25, "service": "자율주행자동차 여객운송 서비스", "live": ""},
 {"id": "gyeonggi-yangju", "no": 33, "name": "경기(양주)", "short": "양주", "region": "경기도", "area": 0, "length": 10.4, "paxCap": 1, "cargoCap": 0, "first": "2025-12-09", "last": null, "status": "active", "revoked": null, "lat": 37.82075, "lng": 127.08698, "r": 5.2, "service": "여객 유상운송 서비스", "live": ""},
 {"id": "gyeonggi-dongtan", "no": 34, "name": "경기(동탄)", "short": "동탄", "region": "경기도", "area": 0, "length": 21, "paxCap": 4, "cargoCap": 0, "first": "2026-07-06", "last": null, "status": "active", "revoked": null, "lat": 37.16711, "lng": 127.10656, "r": 10.5, "service": "", "live": ""},
 {"id": "gangwon-wonju", "no": 35, "name": "강원(원주)", "short": "원주", "region": "강원특별자치도", "area": 0, "length": 10, "paxCap": 5, "cargoCap": 0, "first": "2022-06-24", "last": null, "status": "revoked", "revoked": "2025-07-01", "lat": 37.34048, "lng": 127.92209, "r": 5.0, "service": "", "live": ""},
 {"id": "gangwon-gangneung", "no": 36, "name": "강원(강릉)", "short": "강릉", "region": "강원특별자치도", "area": 0, "length": 58, "paxCap": 15, "cargoCap": 0, "first": "2022-06-24", "last": "2025-06-02", "status": "active", "revoked": null, "lat": 37.7518, "lng": 128.87586, "r": 29.0, "service": "도심 관광지 연계 교통", "live": ""},
 {"id": "gangwon-gangneung-cargo", "no": 37, "name": "강원(강릉화물)", "short": "강릉화물", "region": "강원특별자치도", "area": 0, "length": 10.5, "paxCap": 0, "cargoCap": 1, "first": "2025-07-01", "last": null, "status": "active", "revoked": null, "lat": 37.73909, "lng": 128.86613, "r": 5.25, "service": "물류업체의 화물운송 자율주행 서비스", "live": ""},
 {"id": "gangwon-hoengseong", "no": 38, "name": "강원(횡성)", "short": "횡성", "region": "강원특별자치도", "area": 0, "length": 25.2, "paxCap": 2, "cargoCap": 0, "first": "2025-07-01", "last": null, "status": "active", "revoked": null, "lat": 37.49174, "lng": 127.98512, "r": 12.6, "service": "격오지·대중교통 소외지역 교통 제공", "live": ""},
 {"id": "gangwon-chuncheon", "no": 39, "name": "강원(춘천)", "short": "춘천", "region": "강원특별자치도", "area": 0, "length": 6.5, "paxCap": 2, "cargoCap": 0, "first": "2025-12-09", "last": null, "status": "active", "revoked": null, "lat": 37.88541, "lng": 127.69728, "r": 3.25, "service": "자율주행 버스 제공 (레고랜드~강원대)", "live": ""},
 {"id": "chungcheong", "no": 40, "name": "충청권", "short": "충청권", "region": "세종특별자치시, 충청북도, 대전광역시", "area": 0, "length": 113, "paxCap": 20, "cargoCap": 0, "first": "2020-12-08", "last": "2024-12-04", "status": "active", "revoked": null, "lat": 36.61924, "lng": 127.32769, "r": 30.0, "service": "오송역 등 광역교통망 자율주행자동차 운행 (충청권 자율주행버스 A1~A5)", "live": "tago"},
 {"id": "chungbuk-innovation", "no": 41, "name": "충북(혁신도시)", "short": "충북혁신", "region": "충청북도", "area": 0, "length": 12.48, "paxCap": 10, "cargoCap": 0, "first": "2023-06-27", "last": "2026-07-06", "status": "active", "revoked": null, "lat": 36.90704, "lng": 127.53567, "r": 6.24, "service": "", "live": ""},
 {"id": "chungbuk-chungju", "no": 42, "name": "충북(충주)", "short": "충주", "region": "충청북도", "area": 0, "length": 24.7, "paxCap": 3, "cargoCap": 0, "first": "2026-07-06", "last": null, "status": "active", "revoked": null, "lat": 36.99103, "lng": 127.92602, "r": 12.35, "service": "", "live": ""},
 {"id": "chungnam-naepo", "no": 43, "name": "충남(내포)", "short": "내포", "region": "충청남도", "area": 0, "length": 21.6, "paxCap": 0, "cargoCap": 0, "first": "2023-06-27", "last": "2025-07-01", "status": "active", "revoked": null, "lat": 36.6565, "lng": 126.67563, "r": 10.8, "service": "", "live": ""},
 {"id": "chungnam-dangjin", "no": 44, "name": "충남(당진)", "short": "당진", "region": "충청남도", "area": 0, "length": 7.3, "paxCap": 1, "cargoCap": 0, "first": "2024-06-28", "last": null, "status": "active", "revoked": null, "lat": 36.88995, "lng": 126.64577, "r": 3.65, "service": "", "live": ""},
 {"id": "chungnam-cheonan", "no": 45, "name": "충남(천안)", "short": "천안", "region": "충청남도", "area": 0, "length": 26.5, "paxCap": 4, "cargoCap": 0, "first": "2024-12-04", "last": "2025-12-09", "status": "active", "revoked": null, "lat": 36.81513, "lng": 127.11404, "r": 13.25, "service": "", "live": ""},
 {"id": "jeonbuk-gunsan", "no": 46, "name": "전북(군산)", "short": "군산", "region": "전북특별자치도", "area": 2.8, "length": 41.6, "paxCap": 24, "cargoCap": 0, "first": "2022-06-24", "last": "2025-01-22", "status": "active", "revoked": null, "lat": 35.9676, "lng": 126.73688, "r": 20.8, "service": "", "live": ""},
 {"id": "jeonbuk-iksan", "no": 47, "name": "전북(익산)", "short": "익산", "region": "전북특별자치도", "area": 0, "length": 10.7, "paxCap": 8, "cargoCap": 0, "first": "2022-11-29", "last": null, "status": "active", "revoked": null, "lat": 35.94198, "lng": 126.94806, "r": 5.35, "service": "익산역 일대 대중교통형 자율주행 서비스", "live": ""},
 {"id": "jeonbuk-wide", "no": 48, "name": "전북(광역)", "short": "전북광역", "region": "전북특별자치도", "area": 0, "length": 61.3, "paxCap": 0, "cargoCap": 2, "first": "2024-06-28", "last": null, "status": "active", "revoked": null, "lat": 35.82411, "lng": 127.14818, "r": 30.0, "service": "", "live": ""},
 {"id": "jeonnam-suncheon", "no": 49, "name": "전남(순천)", "short": "순천", "region": "전라남도", "area": 0, "length": 9.8, "paxCap": 6, "cargoCap": 0, "first": "2022-06-24", "last": "2023-04-11", "status": "active", "revoked": null, "lat": 34.94496, "lng": 127.50299, "r": 4.9, "service": "대중교통 공존형 저속 자율주행 셔틀 (순천역~국가정원)", "live": ""},
 {"id": "jeonnam-haenam", "no": 50, "name": "전남(해남)", "short": "해남", "region": "전라남도", "area": 0, "length": 8.2, "paxCap": 0, "cargoCap": 0, "first": "2023-12-05", "last": null, "status": "active", "revoked": null, "lat": 34.65532, "lng": 126.43727, "r": 4.1, "service": "관광(고정노선형)·대중교통(고정노선형) 자율주행 교통서비스", "live": ""},
 {"id": "jeonnam-mokpo", "no": 51, "name": "전남(목포)", "short": "목포", "region": "전라남도", "area": 0, "length": 24, "paxCap": 2, "cargoCap": 0, "first": "2025-12-09", "last": null, "status": "active", "revoked": null, "lat": 34.81152, "lng": 126.39179, "r": 12.0, "service": "여객 유상운송 서비스", "live": ""},
 {"id": "gyeongbuk-do", "no": 52, "name": "경북(도청)", "short": "경북도청", "region": "경상북도", "area": 0, "length": 11.5, "paxCap": 2, "cargoCap": 0, "first": "2023-06-27", "last": "2023-12-05", "status": "active", "revoked": null, "lat": 36.57636, "lng": 128.48613, "r": 5.75, "service": "순환 셔틀형 자율주행서비스 운영", "live": ""},
 {"id": "gyeongbuk-gyeongju", "no": 53, "name": "경북(경주)", "short": "경주", "region": "경상북도", "area": 0, "length": 12.85, "paxCap": 2, "cargoCap": 0, "first": "2023-12-05", "last": "2024-12-04", "status": "active", "revoked": null, "lat": 35.84363, "lng": 129.28702, "r": 6.42, "service": "관광객의 부족한 대중교통 시스템 개선 (보문관광단지)", "live": ""},
 {"id": "gyeongbuk-yeongju", "no": 54, "name": "경북(영주)", "short": "영주", "region": "경상북도", "area": 0, "length": 12.2, "paxCap": 1, "cargoCap": 0, "first": "2026-07-06", "last": null, "status": "active", "revoked": null, "lat": 36.80567, "lng": 128.62406, "r": 6.1, "service": "", "live": ""},
 {"id": "gyeongbuk-gimcheon", "no": 55, "name": "경북(김천)", "short": "김천", "region": "경상북도", "area": 0, "length": 35.8, "paxCap": 2, "cargoCap": 0, "first": "2026-07-06", "last": null, "status": "active", "revoked": null, "lat": 36.13988, "lng": 128.11365, "r": 17.9, "service": "", "live": ""},
 {"id": "gyeongnam-hadong", "no": 56, "name": "경남(하동)", "short": "하동", "region": "경상남도", "area": 0, "length": 27.1, "paxCap": 4, "cargoCap": 0, "first": "2023-06-27", "last": null, "status": "active", "revoked": null, "lat": 35.06731, "lng": 127.75131, "r": 13.55, "service": "수요응답형 노선버스", "live": ""},
 {"id": "gyeongnam-sacheon", "no": 57, "name": "경남(사천)", "short": "사천", "region": "경상남도", "area": 0, "length": 7.3, "paxCap": 3, "cargoCap": 0, "first": "2023-12-05", "last": null, "status": "revoked", "revoked": "2026-07-06", "lat": 35.00363, "lng": 128.06453, "r": 3.65, "service": "", "live": ""},
 {"id": "jeju", "no": 58, "name": "제주", "short": "제주", "region": "제주특별자치도", "area": 2.226, "length": 69.8, "paxCap": 5, "cargoCap": 0, "first": "2020-12-08", "last": "2023-12-05", "status": "active", "revoked": null, "lat": 33.38, "lng": 126.48, "r": 30.0, "service": "제주시와 서귀포를 연결하는 자율주행 서비스 (제주공항~중문관광단지~서귀포)", "live": ""},
 {"id": "jeju-tech", "no": 59, "name": "제주(과기단지)", "short": "과기단지", "region": "제주특별자치도", "area": 0, "length": 13.2, "paxCap": 0, "cargoCap": 0, "first": "2023-06-27", "last": "2025-07-01", "status": "active", "revoked": null, "lat": 33.458, "lng": 126.56, "r": 6.6, "service": "", "live": ""},
 {"id": "jeju-seongsan", "no": 60, "name": "제주(성산)", "short": "성산", "region": "제주특별자치도", "area": 0, "length": 7.5, "paxCap": 2, "cargoCap": 0, "first": "2025-07-01", "last": "2026-07-06", "status": "active", "revoked": null, "lat": 33.45889, "lng": 126.94082, "r": 3.75, "service": "관광객 대상 자율주행 서비스", "live": ""},
 {"id": "jeju-logistics", "no": 61, "name": "제주(물류)", "short": "제주물류", "region": "제주특별자치도", "area": 0, "length": 15.7, "paxCap": 0, "cargoCap": 1, "first": "2025-07-01", "last": null, "status": "active", "revoked": null, "lat": 33.449, "lng": 126.664, "r": 7.85, "service": "스마트 물류 서비스 제공 (삼다수공장~회천물류센터)", "live": ""},
 {"id": "expressway", "no": 62, "name": "고속도로", "short": "고속도로", "region": "국토교통부", "area": 0, "length": 5381.4, "paxCap": 0, "cargoCap": 20, "first": "2024-12-04", "last": "2025-09-10", "status": "active", "revoked": null, "lat": 36.35117, "lng": 127.38448, "r": 30.0, "service": "전국 고속도로 화물 자율주행 실증", "live": ""},
];
