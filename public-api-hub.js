/*!
 * 모두의 지도 공공데이터 API 허브 (v10.10) — public-api-hub.js
 * ----------------------------------------------------------------------------
 * 대한민국 공공기관 API를 하나의 어댑터 스키마로 관리하는 정직한 연결 지도입니다.
 *  - 허위 데이터·가짜 엔드포인트·가짜 키 0건: 연결되지 않은 API는 configured:false,
 *    endpoint:'' 로 두고 화면에도 '키 대기'라고 그대로 표시합니다.
 *  - 키는 앱 코드에 넣지 않습니다. 키가 필요한 API는 Cloudflare Worker 시크릿(또는
 *    기관 콘솔의 키 보관소)에만 두고, 준비가 끝나면 프런트에서 한 줄로 연결합니다.
 *
 *  프런트 1줄 연결 예 (index.html 또는 콘솔):
 *      window.ROCENT_API_HUB.configure({ 'airkorea': { endpoint: 'https://<worker>/api/air' } });
 *  또는 페이지에 선언만 해 두면 앱 시작 시 자동 적용됩니다.
 *      window.ROCENT_API_HUB_CONFIG = { 'kma-forecast': { endpoint: 'https://<worker>/api/kma' } };
 *
 *  window.ROCENT_API_HUB 인터페이스
 *    .version, .updated, .schema
 *    .list()            → 어댑터 목록(상태·라벨 포함 복사본)
 *    .get(id)           → 어댑터 하나
 *    .statusOf(id|obj)  → 'live' | 'bundle' | 'waiting'
 *    .labelOf(status)   → '실시간' | '번들' | '키 대기'
 *    .summary()         → { total, live, bundle, waiting, configured }
 *    .enable(id, opts)  → 어댑터 하나 활성화(configure 별칭)
 *    .configure(cfg)    → { id: { endpoint, layer, purpose } } 일괄 적용 → 변경된 id 배열
 *    .setCount(id, n)   → 번들 건수 갱신(예: 내비 검색 색인 길이)
 *    .fetchData(id, p)  → live 어댑터 호출(Promise) · 미설정이면 { ok:false, reason:'not-configured' }
 *    .onChange(fn)      → 설정 변경 알림(fn(ids))
 *    .onData(fn)        → 데이터 수신 알림(fn(result))
 *    .extractItems(data)→ 지도 레이어 브리지용 좌표 항목 추출([{lat,lng,name}])
 */
(function (global) {
  'use strict';

  var HUB_VERSION = '10.10';
  var HUB_UPDATED = '2026-12-26';

  /* 어댑터 공통 스키마 — 모든 항목이 같은 필드 집합을 갖습니다 */
  var SCHEMA = [
    'id', 'name', 'provider', 'category', 'mode', 'configured', 'endpoint', 'auth', 'authLabel',
    'layer', 'purpose', 'applyUrl', 'applyLabel', 'docsUrl', 'count', 'updated'
  ];

  var STATUS_LABELS = { live: '실시간', bundle: '번들', waiting: '키 대기' };

  /* --------------------------------------------------------------------------
   * 어댑터 목록 (v10.1: v10.0 과 동일 — v9.4 브이월드 직접 호출 유지 + v10 UX · 어댑터 구성·개수 변화 없음 → 실시간 7 · 번들 1 · 키 대기 3 유지)
   *  mode: 'live'    실시간 호출(지금 연결됨)
   *        'bundle'  정적 번들(빌드 시 반영 · 월간 업데이트)
   *        'adapter' 확장 슬롯(키·Worker 엔드포인트를 등록하면 live 로 전환)
   * -------------------------------------------------------------------------- */
  var ADAPTERS = [
    /* ── 현재 실시간 연결(Live) ─────────────────────────────────────────── */
    {
      id: 'opinet',
      name: '오피넷 주유소 유가',
      provider: '한국석유공사 오피넷',
      category: 'fuel',
      mode: 'live',
      configured: true,
      endpoint: 'https://rocent-opinet-proxy.atmcasa22.workers.dev/api/stations',
      auth: 'worker-secret',
      authLabel: '키: Cloudflare Worker 시크릿',
      layer: 'fuel',
      purpose: '현위치 반경 주유소의 휘발유, 고급휘발유, 경유, LPG 실시간 가격 핀과 상세 카드',
      applyUrl: 'https://www.opinet.co.kr/user/custapi/openApiIntro.do',
      applyLabel: '오피넷 오픈 API 안내',
      docsUrl: '',
      count: 0,
      updated: '실시간'
    },
    {
      id: 'open-meteo',
      name: '전국 날씨·기상 주의',
      provider: 'Open-Meteo',
      category: 'weather',
      mode: 'live',
      configured: true,
      endpoint: 'https://api.open-meteo.com/v1/forecast',
      auth: 'none',
      authLabel: '키 없음(무료 공개 API)',
      layer: 'weather',
      purpose: '줌 연동 3단계 날씨: 권역 12곳, 기초 시·군·구 229곳, 읍·면·동 정밀 포인트(눈·비·강풍·결빙 주의)',
      applyUrl: 'https://open-meteo.com/en/docs',
      applyLabel: 'Open-Meteo 문서',
      docsUrl: '',
      count: 0,
      updated: '실시간'
    },
    {
      id: 'nominatim',
      name: '역지오코딩 읍·면·동 이름',
      provider: 'OpenStreetMap Nominatim',
      category: 'geocode',
      mode: 'live',
      configured: true,
      endpoint: 'https://nominatim.openstreetmap.org/reverse',
      auth: 'none',
      authLabel: '키 없음(무료 공개 API)',
      layer: 'geocode',
      purpose: '지도 탭·⌖ 지점의 동네 날씨 카드에 읍·면·동 이름을 표시(실패 시 지어내지 않고 좌표만 정직 표기)',
      applyUrl: 'https://nominatim.org/release-docs/latest/api/Reverse/',
      applyLabel: 'Nominatim 문서',
      docsUrl: '',
      count: 0,
      updated: '실시간'
    },
    {
      id: 'vworld',
      name: '브이월드 배경지도',
      provider: '국토교통부 브이월드(VWorld)',
      category: 'map',
      mode: 'live',
      configured: true,
      endpoint: 'https://api.vworld.kr/req/wmts/1.0.0',
      auth: 'vworld 인증키',
      authLabel: '브라우저 직접 호출 (국내 IP 전용 · 도메인 제한 키)',
      layer: 'basemap',
      purpose: '군사시설·보안구역이 제외된 국토교통부 브이월드 배경지도. 라이트 Base와 다크 midnight 타일을 화면 테마에 맞춰 자동 전환합니다. 브라우저가 api.vworld.kr을 직접 호출(도메인 제한 키, 국내 IP 전용)합니다. 인증키는 유효기간(약 6개월)이 있어 만료 전 재발급이 필요합니다',
      applyUrl: 'https://www.vworld.kr/dev/v4dv_apikey_s001.do',
      applyLabel: '브이월드 인증키 관리',
      docsUrl: 'https://www.vworld.kr/dev/v4dv_2ddataguide2_s001.do',
      count: 0,
      updated: '실시간'
    },
    {
      id: 'kto-bundle',
      name: '관광지 오디오 가이드(오디) · 공공데이터 번들',
      provider: '한국관광공사 · 공공데이터포털',
      category: 'places',
      mode: 'bundle',
      configured: true,
      endpoint: '',
      auth: 'bundle',
      authLabel: '정적 번들(빌드 반영)',
      layer: 'places',
      purpose: '오디 성우 해설 2,242곳, 박물관·미술관·전통시장·체험농장 581곳, 행정구역과 국가 상징 258곳, 화제 명소 24곳을 담은 내비 검색 색인 3,301건(정적 번들, 월간 업데이트)',
      applyUrl: 'https://www.data.go.kr/data/15101971/openapi.do',
      applyLabel: '오디 오픈 API',
      docsUrl: 'https://www.data.go.kr/data/15101578/openapi.do',
      count: 3301,
      updated: '월간'
    },

    /* ── data.go.kr 실시간 연결(2026-12-25) — 기상청·에어코리아·TourAPI · 남은 확장 슬롯(키 대기) ── */
    {
      id: 'kma-forecast',
      name: '기상청 단기예보·특보',
      provider: '기상청',
      category: 'weather',
      mode: 'live',
      configured: true,
      endpoint: 'https://rocent-opinet-proxy.atmcasa22.workers.dev/api/kma/forecast',
      auth: 'data.go.kr 인증키',
      authLabel: '키: Cloudflare Worker 시크릿',
      layer: 'weather-warning',
      purpose: '동네 단기예보(기온, 하늘, 강수확률, 풍속)를 실시간으로 받고 발효 중 기상특보는 뉴스 바에 표시합니다',
      applyUrl: 'https://www.data.go.kr/data/15084084/openapi.do',
      applyLabel: '공공데이터포털에서 신청',
      docsUrl: '',
      count: 0,
      updated: '실시간'
    },
    {
      id: 'airkorea',
      name: '에어코리아 미세먼지',
      provider: '한국환경공단',
      category: 'air',
      mode: 'live',
      configured: true,
      endpoint: 'https://rocent-opinet-proxy.atmcasa22.workers.dev/api/airkorea',
      auth: 'data.go.kr 인증키',
      authLabel: '키: Cloudflare Worker 시크릿',
      layer: 'air-quality',
      purpose: '시도별 측정소의 PM10, PM2.5, 통합대기환경지수를 실시간으로 받아 뉴스 바에 표시합니다',
      applyUrl: 'https://www.data.go.kr/data/15073861/openapi.do',
      applyLabel: '공공데이터포털에서 신청',
      docsUrl: '',
      count: 0,
      updated: '실시간'
    },
    {
      id: 'its',
      name: '국가교통정보센터 돌발·소통',
      provider: '국토교통부 ITS',
      category: 'traffic',
      mode: 'adapter',
      configured: false,
      endpoint: '',
      auth: 'ITS 오픈데이터 인증키',
      authLabel: '키: ITS 오픈데이터 인증키(Worker 시크릿)',
      layer: 'traffic',
      purpose: '실시간 돌발상황·교통소통 정보를 경로 회랑 안내에 연결할 확장 슬롯',
      applyUrl: 'https://www.its.go.kr/opendata',
      applyLabel: 'ITS 오픈데이터',
      docsUrl: 'https://www.data.go.kr/data/15040465/openapi.do',
      count: 0,
      updated: ''
    },
    {
      id: 'ex-rest',
      name: '고속도로 휴게소·졸음쉼터·주유소',
      provider: '한국도로공사',
      category: 'road',
      mode: 'adapter',
      configured: false,
      endpoint: '',
      auth: 'data.ex.co.kr 인증키',
      authLabel: '키: 고속도로 공공데이터 인증키(Worker 시크릿)',
      layer: 'rest-area',
      purpose: '고속도로 휴게소·졸음쉼터·주유소를 지도 핀과 장거리 주행 안내에 연결할 확장 슬롯',
      applyUrl: 'https://data.ex.co.kr/openapi',
      applyLabel: '고속도로 공공데이터 포털',
      docsUrl: 'https://www.data.go.kr/data/15076770/openapi.do',
      count: 0,
      updated: ''
    },
    {
      id: 'tourapi',
      name: 'TourAPI 국문 관광정보',
      provider: '한국관광공사',
      category: 'places',
      mode: 'live',
      configured: true,
      endpoint: 'https://rocent-opinet-proxy.atmcasa22.workers.dev/api/tour',
      auth: 'data.go.kr 인증키',
      authLabel: '키: Cloudflare Worker 시크릿',
      layer: 'places-live',
      purpose: '국문 관광정보(관광지, 행사, 숙박, 음식점)를 위치 기반 실시간 검색에 연결합니다',
      applyUrl: 'https://www.data.go.kr/data/15101578/openapi.do',
      applyLabel: '공공데이터포털에서 신청',
      docsUrl: '',
      count: 0,
      updated: '실시간'
    },
    {
      id: 'mois-ice',
      name: '상습결빙·재난문자 연계',
      provider: '행정안전부',
      category: 'safety',
      mode: 'adapter',
      configured: false,
      endpoint: '',
      auth: 'data.go.kr 인증키',
      authLabel: '키: data.go.kr 인증키(Worker 시크릿)',
      layer: 'ice-safety',
      purpose: '상습 결빙구간 공공데이터와 재난문자를 겨울철 안전 안내에 연결할 확장 슬롯',
      applyUrl: 'https://www.data.go.kr/data/15153363/openapi.do',
      applyLabel: '공공데이터포털에서 신청',
      docsUrl: 'https://www.data.go.kr/data/15067396/fileData.do',
      count: 0,
      updated: ''
    }
  ];

  var changeListeners = [];
  var dataListeners = [];

  function isObject(v) { return !!v && typeof v === 'object'; }

  function findRaw(id) {
    for (var i = 0; i < ADAPTERS.length; i++) if (ADAPTERS[i].id === id) return ADAPTERS[i];
    return null;
  }

  function copy(a, withStatus) {
    if (!a) return null;
    var out = {};
    for (var i = 0; i < SCHEMA.length; i++) out[SCHEMA[i]] = a[SCHEMA[i]];
    if (withStatus !== false) {
      out.status = statusOf(a);
      out.statusLabel = labelOf(out.status);
    }
    return out;
  }

  function statusOf(which) {
    var a = typeof which === 'string' ? findRaw(which) : which;
    if (!a) return 'waiting';
    if (a.mode === 'bundle') return a.configured === false ? 'waiting' : 'bundle';
    /* live·adapter 모두 '실제 연결(configured + https endpoint)'일 때만 실시간으로 셉니다 */
    return (a.configured && a.endpoint) ? 'live' : 'waiting';
  }

  function labelOf(status) {
    return STATUS_LABELS[status] || STATUS_LABELS.waiting;
  }

  function isHttps(url) {
    return typeof url === 'string' && /^https:\/\/[^\s]+$/i.test(url);
  }

  function notifyChange(ids) {
    for (var i = 0; i < changeListeners.length; i++) {
      try { changeListeners[i](ids); } catch (e) {}
    }
  }

  function notifyData(result) {
    for (var i = 0; i < dataListeners.length; i++) {
      try { dataListeners[i](result); } catch (e) {}
    }
  }

  function configure(cfg) {
    var changed = [];
    if (!isObject(cfg)) return changed;
    for (var id in cfg) {
      if (!Object.prototype.hasOwnProperty.call(cfg, id)) continue;
      var a = findRaw(id);
      if (!a) continue;
      var c = cfg[id];
      if (!isObject(c)) continue;
      var touched = false;
      if (typeof c.endpoint === 'string') {
        var ep = c.endpoint.replace(/^\s+|\s+$/g, '');
        if (ep && !isHttps(ep)) continue;            /* https 외 주소·가짜 주소는 거부 */
        var was = (a.configured ? '1' : '0') + '|' + a.endpoint;
        a.endpoint = ep;
        a.configured = !!ep;
        if (((a.configured ? '1' : '0') + '|' + a.endpoint) !== was) touched = true;
      }
      if (typeof c.layer === 'string' && c.layer) { a.layer = c.layer; touched = true; }
      if (typeof c.purpose === 'string' && c.purpose) { a.purpose = c.purpose; touched = true; }
      if (typeof c.name === 'string' && c.name) { a.name = c.name; touched = true; }
      if (touched) changed.push(id);
    }
    if (changed.length) notifyChange(changed);
    return changed;
  }

  function enable(id, opts) {
    var cfg = {};
    cfg[id] = isObject(opts) ? opts : {};
    configure(cfg);
    return get(id);
  }

  function setCount(id, n) {
    var a = findRaw(id);
    if (!a) return false;
    var v = Number(n);
    if (!isFinite(v) || v < 0) return false;
    a.count = Math.round(v);
    return true;
  }

  function buildQuery(params) {
    if (!isObject(params)) return '';
    var parts = [];
    for (var k in params) {
      if (!Object.prototype.hasOwnProperty.call(params, k)) continue;
      var v = params[k];
      if (v === undefined || v === null || v === '') continue;
      parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(v)));
    }
    return parts.length ? ('?' + parts.join('&')) : '';
  }

  function fetchData(id, params) {
    var a = findRaw(id);
    var status = statusOf(a);
    if (!a || status !== 'live' || !a.endpoint) {
      return Promise.resolve({ ok: false, id: id, reason: 'not-configured', status: status });
    }
    if (typeof fetch !== 'function') {
      return Promise.resolve({ ok: false, id: id, reason: 'no-fetch', status: status });
    }
    var url = a.endpoint + buildQuery(params);
    var p;
    try { p = fetch(url); } catch (e) { p = Promise.reject(e); }
    return Promise.resolve(p).then(function (res) {
      if (!res || !res.ok) throw new Error('http');
      return res.json();
    }).then(function (data) {
      var result = { ok: true, id: id, status: 'live', url: url, data: data };
      notifyData(result);
      return result;
    }).catch(function () {
      return { ok: false, id: id, reason: 'fetch-failed', status: status };
    });
  }

  /* 지도 레이어 브리지용 범용 추출 — 응답 형식이 달라도 좌표 항목만 조용히 꺼냅니다 */
  function extractItems(data) {
    var out = [];
    if (!data) return out;
    var list = null;
    if (Array.isArray(data)) list = data;
    else if (Array.isArray(data.items)) list = data.items;
    else if (data.response && data.response.body && data.response.body.items) {
      var it = data.response.body.items;
      list = Array.isArray(it) ? it : (Array.isArray(it.item) ? it.item : []);
    } else if (Array.isArray(data.stations)) list = data.stations;
    if (!Array.isArray(list)) return out;
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (!isObject(r)) continue;
      var lat = Number(r.lat != null ? r.lat : (r.latitude != null ? r.latitude : r.mapY));
      var lng = Number(r.lng != null ? r.lng : (r.lon != null ? r.lon : (r.longitude != null ? r.longitude : r.mapX)));
      if (!isFinite(lat) || !isFinite(lng) || lat < 32 || lat > 40 || lng < 123 || lng > 133) continue;
      out.push({ lat: lat, lng: lng, name: String(r.name || r.title || r.stationName || ''), raw: r });
    }
    return out;
  }

  function list() {
    var out = [];
    for (var i = 0; i < ADAPTERS.length; i++) out.push(copy(ADAPTERS[i]));
    return out;
  }

  function get(id) {
    return copy(findRaw(id));
  }

  function summary() {
    var s = { total: ADAPTERS.length, live: 0, bundle: 0, waiting: 0, configured: 0 };
    for (var i = 0; i < ADAPTERS.length; i++) {
      var st = statusOf(ADAPTERS[i]);
      s[st] = (s[st] || 0) + 1;
      if (ADAPTERS[i].configured) s.configured++;
    }
    return s;
  }

  function onChange(fn) { if (typeof fn === 'function') changeListeners.push(fn); }
  function onData(fn) { if (typeof fn === 'function') dataListeners.push(fn); }

  global.ROCENT_API_HUB = {
    version: HUB_VERSION,
    updated: HUB_UPDATED,
    schema: SCHEMA.slice(),
    labels: STATUS_LABELS,
    list: list,
    get: get,
    statusOf: statusOf,
    labelOf: labelOf,
    summary: summary,
    configure: configure,
    enable: enable,
    setCount: setCount,
    fetchData: fetchData,
    extractItems: extractItems,
    onChange: onChange,
    onData: onData
  };
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
