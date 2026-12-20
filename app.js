/**
 * Global Macro Briefing v3.0 ("1분 모닝 브리핑")
 * - Ultra-slim header + Search Drawer + Settings Popover
 * - Top 3 Headlines quick jump
 * - Core 9 (3x3 incl. Gold) / Full 19 Indicator Board with integrated Yield Gauges & FX Reference Bar
 * - Scannable 2-line News Feed with category filter, importance filter, inline expand & clustering
 * - Keywords / Sources / Bookmarks Modals & Dark Mode
 */

let briefingData = null;
let tickerMode = 'core'; // 'core' | 'all'
let activeCat = 'all';
let importantOnly = false;
let feedViewMode = 'summary'; // 'summary' | 'list'
let searchQuery = '';
let bookmarkedArticles = [];

const CORE_IDS = ['us10y', 'kr_bond10y', 'usdkrw', 'tga', 'gold', 'usdjpy', 'sp500', 'sox', 'kospi'];

const GROUP_META = {
  macro: '🌐 글로벌 거시 & 유동성 (9종)',
  us_market: '🇺🇸 미국 증시 & 변동성 (4종)',
  korea_market: '🇰🇷 한국 증시 & 채권 (6종)'
};

const SECTION_SHORT_LABELS = {
  fed_liquidity: '연준/유동성',
  us_economy: '미국경제',
  eu_economy: '유럽/EU',
  foreign_flows_korea: '외인/환율',
  korea_economy: '국내경제',
  ai_hegemony: 'AI/반도체'
};

// DOM Elements
const tickerGrid = document.getElementById('tickerGrid');
const topHeadlinesBox = document.getElementById('topHeadlinesBox');
const newsFeedContainer = document.getElementById('newsFeedContainer');
const hiddenMoverHint = document.getElementById('hiddenMoverHint');
const marketDateBadge = document.getElementById('marketDateBadge');
const lastUpdatedText = document.getElementById('lastUpdatedText');

const searchToggleBtn = document.getElementById('searchToggleBtn');
const searchDrawer = document.getElementById('searchDrawer');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const settingsBtn = document.getElementById('settingsBtn');
const settingsPopover = document.getElementById('settingsPopover');
const refreshBtn = document.getElementById('refreshBtn');

const modeCoreBtn = document.getElementById('modeCoreBtn');
const modeAllBtn = document.getElementById('modeAllBtn');
const categoryPills = document.getElementById('categoryPills');
const catCountAll = document.getElementById('catCountAll');
const importantOnlyBtn = document.getElementById('importantOnlyBtn');
const viewListBtn = document.getElementById('viewListBtn');
const viewSummaryBtn = document.getElementById('viewSummaryBtn');

// Modals
const keywordsBtn = document.getElementById('keywordsBtn');
const keywordsModal = document.getElementById('keywordsModal');
const closeKeywordsModalBtn = document.getElementById('closeKeywordsModalBtn');
const cancelKeywordsModalBtn = document.getElementById('cancelKeywordsModalBtn');
const saveKeywordsBtn = document.getElementById('saveKeywordsBtn');
const resetKeywordsBtn = document.getElementById('resetKeywordsBtn');
const swellTagsContainer = document.getElementById('swellTags');
const impactTagsContainer = document.getElementById('impactTags');
const swellCountElem = document.getElementById('swellCount');
const impactCountElem = document.getElementById('impactCount');
const newSwellInput = document.getElementById('newSwellInput');
const newImpactInput = document.getElementById('newImpactInput');
const addSwellBtn = document.getElementById('addSwellBtn');
const addImpactBtn = document.getElementById('addImpactBtn');
const thresholdInput = document.getElementById('thresholdInput');

const sourcesBtn = document.getElementById('sourcesBtn');
const sourcesModal = document.getElementById('sourcesModal');
const closeSourcesModalBtn = document.getElementById('closeSourcesModalBtn');
const cancelSourcesModalBtn = document.getElementById('cancelSourcesModalBtn');
const saveSourcesBtn = document.getElementById('saveSourcesBtn');
const resetSourcesBtn = document.getElementById('resetSourcesBtn');
const sourcesListContainer = document.getElementById('sourcesList');
const sourcesCountElem = document.getElementById('sourcesCount');
const newSourceNameInput = document.getElementById('newSourceName');
const newSourceUrlInput = document.getElementById('newSourceUrl');
const addSourceBtn = document.getElementById('addSourceBtn');

const bookmarksBtn = document.getElementById('bookmarksBtn');
const bookmarksModal = document.getElementById('bookmarksModal');
const closeBookmarksModalBtn = document.getElementById('closeBookmarksModalBtn');
const closeBookmarksFooterBtn = document.getElementById('closeBookmarksFooterBtn');
const bookmarkCounter = document.getElementById('bookmarkCounter');
const savedArticlesCount = document.getElementById('savedArticlesCount');
const bookmarksListContainer = document.getElementById('bookmarksList');
const copyAllBookmarksBtn = document.getElementById('copyAllBookmarksBtn');
const clearAllBookmarksBtn = document.getElementById('clearAllBookmarksBtn');

// Default Configs
const DEFAULT_KEYWORDS_CONFIG = {
  score_threshold: 20,
  swell_keywords: [
    'tga', '재무부 일반계정', '현금 잔고', '스콧 베센트', '베센트', '40조', '40 trillion',
    '국가부채', 'national debt', '부채 한도', 'debt ceiling', '스테이블코인', 'stablecoin',
    '테더', '서클', '단기국채', 't-bills', 'hbm', '엔비디아', 'nvidia', 'tsmc', '딥시크',
    'deepseek', '전력망', 'power grid', '변압기', 'transformer', 'smr', '원전',
    '구리', 'copper', '닥터 코퍼', '전력', '전력난', '전력 부족', 'power shortage', 'electricity',
    '희토류', '히토류', 'rare earth', 'rare earths', '핵심광물', 'critical minerals',
    '그린란드', 'greenland', '1500원', '1600원', '패권',
    '이란', 'iran', '호르무즈', 'hormuz', 'strait of hormuz', '중동', 'middle east',
    '우크라이나', 'ukraine', '러시아 우크라이나', 'russia ukraine', '지정학'
  ],
  impact_keywords: [
    'fomc', '금리 결정', '금리 인하', '금리 인상', 'rate cut', 'rate hike', '파월',
    'powell', '긴급', 'shock', '쇼크', 'surprise', '서프라이즈', '사상 최대', 'record high',
    '경고', 'warning', '폭등', '폭락', 'crash', 'surge', '순매도', '순매수', '외국인'
  ]
};

const DEFAULT_SOURCES_CONFIG = [
  { id: 'fed_official', name: '🏛️ 미국 연방준비제도 (Fed)', website: 'https://www.federalreserve.gov', domain: 'federalreserve.gov', description: '연준 공식 성명서·연설문', enabled: true },
  { id: 'bloomberg', name: '🌐 Bloomberg (블룸버그)', website: 'https://www.bloomberg.com', domain: 'bloomberg.com', description: '글로벌 거시·채권·원자재·빅테크', enabled: true },
  { id: 'reuters', name: '🌐 Reuters (로이터)', website: 'https://www.reuters.com', domain: 'reuters.com', description: '중앙은행·통화정책·지정학 속보', enabled: true },
  { id: 'wsj', name: '🇺🇸 Wall Street Journal (WSJ)', website: 'https://www.wsj.com', domain: 'wsj.com', description: '미국 실물경제·국가부채·재무부', enabled: true },
  { id: 'cnbc', name: '📺 CNBC', website: 'https://www.cnbc.com', domain: 'cnbc.com', description: '미국 금융시장·물가·고용 공식 RSS', enabled: true },
  { id: 'ft', name: '🇬🇧 Financial Times (FT)', website: 'https://www.ft.com', domain: 'ft.com', description: '글로벌 매크로·국제 금융 심층 분석', enabled: true },
  { id: 'marketwatch', name: '📊 MarketWatch', website: 'https://www.marketwatch.com', domain: 'marketwatch.com', description: '미국 증시·채권 실시간 동향', enabled: true },
  { id: 'einfomax', name: '🇰🇷 연합인포맥스', website: 'https://news.einfomax.co.kr', domain: 'einfomax.co.kr', description: '외환·채권·외국인 수급 전문', enabled: true },
  { id: 'hankyung', name: '🇰🇷 한국경제', website: 'https://www.hankyung.com', domain: 'hankyung.com', description: '국내외 증시·반도체·거시경제', enabled: true },
  { id: 'mk', name: '🇰🇷 매일경제', website: 'https://www.mk.co.kr', domain: 'mk.co.kr', description: '국내외 경제·증권 공식 RSS', enabled: true },
  { id: 'yna', name: '🇰🇷 연합뉴스 경제', website: 'https://www.yna.co.kr', domain: 'yna.co.kr', description: '수출입·물가·정책 공식 RSS', enabled: true },
  { id: 'chosunbiz', name: '🇰🇷 조선비즈', website: 'https://biz.chosun.com', domain: 'chosunbiz.com', description: '국내외 거시·IT/반도체 산업', enabled: true },
  { id: 'fnnews', name: '🇰🇷 파이낸셜뉴스', website: 'https://www.fnnews.com', domain: 'fnnews.com', description: '뉴욕증시·국내 증시 속보 RSS', enabled: true },
  { id: 'edaily', name: '🇰🇷 이데일리', website: 'https://www.edaily.co.kr', domain: 'edaily.co.kr', description: '국내 증시·금융시장 공식 RSS', enabled: true },
  { id: 'asiae', name: '🇰🇷 아시아경제', website: 'https://www.asiae.co.kr', domain: 'asiae.co.kr', description: '국내 거시·정책·산업 공식 RSS', enabled: true },
  { id: 'oilprice', name: '⚡ OilPrice', website: 'https://oilprice.com', domain: 'oilprice.com', description: '국제유가·호르무즈·전력·원자재 특화 RSS', enabled: true },
  { id: 'techcrunch_ai', name: '🤖 TechCrunch AI', website: 'https://techcrunch.com/category/artificial-intelligence/', domain: 'techcrunch.com', description: '글로벌 AI·반도체·빅테크 속보 RSS', enabled: true },
  { id: 'bbc', name: '🇬🇧 BBC Business', website: 'https://www.bbc.com/news/business', domain: 'bbc.co.uk', description: '영국·유럽 및 글로벌 거시경제 RSS', enabled: true },
  { id: 'guardian', name: '🇬🇧 The Guardian', website: 'https://www.theguardian.com/uk/business', domain: 'theguardian.com', description: '유럽 경제·노동·정책 심층 RSS', enabled: true },
  { id: 'euronews', name: '🇪🇺 Euronews Business', website: 'https://www.euronews.com/business', domain: 'euronews.com', description: '유럽연합·유로존 거시·금융 공식 RSS', enabled: true },
  { id: 'investing_kr', name: '📊 Investing.com 한국어', website: 'https://kr.investing.com', domain: 'investing.com', description: 'RSS 요약 미제공 (기본 비활성)', enabled: false }
];

let currentKeywordsConfig = JSON.parse(JSON.stringify(DEFAULT_KEYWORDS_CONFIG));
let currentSourcesConfig = JSON.parse(JSON.stringify(DEFAULT_SOURCES_CONFIG));

// Helpers
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

function formatUpdatedPill(updatedAt, dateStr) {
  if (!updatedAt) return '갱신 정보 없음';
  const m = updatedAt.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}:\d{2})/);
  if (!m) return updatedAt;
  const weekdayMatch = (dateStr || '').match(/\(([월화수목금토일])\)/);
  const wd = weekdayMatch ? ` ${weekdayMatch[1]}` : '';
  return `${m[2]}.${m[3]}${wd} · ${m[4]} 갱신`;
}

function formatRelativeTime(item) {
  if (item.pub_ts) {
    const diffSec = Math.max(0, Math.floor(Date.now() / 1000) - item.pub_ts);
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 5) return '방금 전';
    if (diffMin < 60) return `${diffMin}분 전`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}시간 전`;
    if (item.pub_kst) {
      const m = item.pub_kst.match(/^\d{4}-(\d{2})-(\d{2})\s+(\d{2}:\d{2})/);
      if (m) return `${m[1]}.${m[2]} ${m[3]}`;
    }
    return `${Math.floor(diffHr / 24)}일 전`;
  }
  if (item.pub_kst) return item.pub_kst.slice(5);
  return item.pub_date ? item.pub_date.slice(0, 16) : '';
}

function isDomesticKorean(item) {
  const src = (item.source || '').toLowerCase();
  const domesticKeywords = [
    '한국경제', '매일경제', '연합뉴스', '연합인포맥스', '조선비즈', '조선일보',
    '한국은행', '한경', '매경', '인포맥스', '뉴스핌', '머니투데이', '경향신문', '한겨레', '서울경제',
    '파이낸셜뉴스', '이데일리', '아시아경제'
  ];
  if (domesticKeywords.some(k => src.includes(k))) return true;
  if ((item.original_url || '').includes('.kr')) return true;
  if (!item.title_en || item.translated_url === item.original_url) return true;
  return false;
}

// =========================================================================
// 1. Indicators Rendering (Core 9 in 3x3 / Full 19 Grouped)
// =========================================================================
function renderYieldGauge(price, isKorea) {
  const min = isKorea ? 3.0 : 3.5;
  const max = 5.5;
  const zones = isKorea ? [4.0, 4.5, 5.0] : [4.2, 4.5, 5.0];
  const span = max - min;
  const toPct = v => Math.max(0, Math.min(100, ((v - min) / span) * 100));
  const p1 = toPct(zones[0]);
  const p2 = toPct(zones[1]);
  const p3 = toPct(zones[2]);
  const dotPos = toPct(price);

  let label = '';
  let rangeText = '';
  if (isKorea) {
    if (price < 4.0) label = '안정 <4.0%';
    else if (price < 4.5) label = '경계 4.0~4.5%';
    else if (price < 5.0) label = '대피 4.5~5.0%';
    else label = '위기 5.0%+';
    rangeText = '경계 4.0%';
  } else {
    if (price < 4.2) label = '안정 <4.2%';
    else if (price < 4.5) label = '적정 4.2~4.5%';
    else if (price < 5.0) label = '주의 4.5~5.0%';
    else label = '경계 5.0%+';
    rangeText = '경계 5.0%';
  }

  return `
    <div class="yield-gauge-wrap">
      <div class="yield-gauge-bar" aria-hidden="true">
        <div class="gauge-seg safe" style="width:${p1.toFixed(1)}%"></div>
        <div class="gauge-seg normal" style="width:${(p2 - p1).toFixed(1)}%"></div>
        <div class="gauge-seg warn" style="width:${(p3 - p2).toFixed(1)}%"></div>
        <div class="gauge-seg alert" style="width:${(100 - p3).toFixed(1)}%"></div>
        <span class="gauge-dot" style="left:${dotPos.toFixed(1)}%"></span>
      </div>
      <div class="yield-gauge-caption">
        <span>${escapeHtml(label)}</span>
        <span>${escapeHtml(rangeText)}</span>
      </div>
    </div>
  `;
}

function renderFxRef(price, fxAvg) {
  const avg1y = fxAvg.avg_1y || price;
  const avg3y = fxAvg.avg_3y || price;
  const min = Math.min(price, avg3y, avg1y) - 40;
  const max = Math.max(price, avg3y, avg1y) + 40;
  const span = Math.max(1, max - min);
  const toPct = v => Math.max(2, Math.min(98, ((v - min) / span) * 100));

  const diff3y = price - avg3y;
  const diffSign = diff3y >= 0 ? '+' : '';
  const text = `3년선 ${avg3y.toFixed(0)}원 (${diffSign}${diff3y.toFixed(1)}) · 1년선 ${avg1y.toFixed(0)}원`;

  return `
    <div class="yield-gauge-wrap">
      <div class="fx-ref-bar" aria-hidden="true">
        <span class="fx-ref-tick" style="left:${toPct(avg3y).toFixed(1)}%" title="3년 평균선"></span>
        <span class="fx-ref-tick" style="left:${toPct(avg1y).toFixed(1)}%" title="1년 평균선"></span>
        <span class="fx-ref-dot" style="left:${toPct(price).toFixed(1)}%"></span>
      </div>
      <span class="tile-sub">${escapeHtml(text)}</span>
    </div>
  `;
}

function renderSingleTickerTile(ind) {
  const dataOk = ind.data_ok !== false && ind.display_price && ind.display_price !== '--';
  const pct = Number(ind.change_percent || 0);
  const status = ind.status || 'flat';
  const arrow = status === 'up' ? '▲' : (status === 'down' ? '▼' : '─');
  const sign = status === 'up' && pct > 0 ? '+' : '';
  const isSharp = dataOk && Math.abs(pct) >= 2.0;

  let alertClass = '';
  let badgeHTML = `<span class="tile-symbol-muted">${escapeHtml(ind.symbol)}</span>`;

  if (dataOk && ind.yield_signal) {
    const lvl = ind.yield_signal.level;
    if (lvl === 'warn' || lvl === 'normal') alertClass = ind.id === 'kr_bond10y' ? 'alert-caution' : (lvl === 'warn' ? 'alert-warn' : 'alert-caution');
    if (lvl === 'alert' || lvl === 'emergency') alertClass = 'alert-emergency';
    const badgeCls = lvl === 'alert' || lvl === 'emergency' ? 'alert' : lvl;
    const shortTag = String(ind.yield_signal.tag || '').replace(/\s*\([^)]*\)/g, '').trim();
    badgeHTML = `<span class="tile-badge ${badgeCls}">${escapeHtml(shortTag)}</span>`;
  } else if (dataOk && ind.fx_averages && ind.price) {
    const { avg_1y, avg_3y } = ind.fx_averages;
    if (avg_3y && ind.price < avg_3y) {
      alertClass = 'alert-info';
      badgeHTML = `<span class="tile-badge info">🔵 3년선 하회</span>`;
    } else if (avg_1y && ind.price > avg_1y) {
      alertClass = 'alert-warn';
      badgeHTML = `<span class="tile-badge warn">🟠 1년선 상회</span>`;
    }
  } else if (isSharp) {
    alertClass = status === 'down' ? 'alert-move-down' : 'alert-move-up';
    const sCls = status === 'down' ? 'sharp-down' : 'sharp-up';
    const sLbl = status === 'down' ? '▼ 급락' : '▲ 급등';
    badgeHTML = `<span class="tile-badge ${sCls}">${sLbl}</span>`;
  }

  let bottomHTML = '';
  if (!dataOk) {
    bottomHTML = `<span class="tile-sub">데이터 수집 실패 (클릭해 확인)</span>`;
  } else if (ind.has_yield_signal || ind.has_kr_yield_signal) {
    bottomHTML = renderYieldGauge(Number(ind.price), Boolean(ind.has_kr_yield_signal));
  } else if (ind.fx_averages && ind.price) {
    bottomHTML = renderFxRef(Number(ind.price), ind.fx_averages);
  } else if (ind.prev_display && ind.prev_display !== '--') {
    const chgVal = Number(ind.change || 0);
    const chgPrefix = chgVal > 0 ? '+' : '';
    const suffix = ind.record_date ? ` · ${ind.record_date.slice(5)}` : '';
    bottomHTML = `<span class="tile-sub">전일 ${escapeHtml(ind.prev_display)} (${chgPrefix}${chgVal.toFixed(ind.id === 'tga' ? 1 : 2)}${escapeHtml(suffix)})</span>`;
  } else {
    bottomHTML = `<span class="tile-sub">${escapeHtml(ind.description || '')}</span>`;
  }

  const nameLabel = ind.name_short || ind.name_ko;
  const chartUrl = ind.chart_url || `https://finance.yahoo.com/quote/${encodeURIComponent(ind.symbol)}/`;

  return `
    <a href="${escapeHtml(chartUrl)}" target="_blank" rel="noopener noreferrer" class="ticker-tile ${alertClass}" title="${escapeHtml(ind.description || '')}">
      <div class="tile-top">
        <span class="tile-name">${escapeHtml(nameLabel)}</span>
        ${badgeHTML}
      </div>
      <div class="tile-mid">
        <span class="tile-price">${dataOk ? escapeHtml(ind.display_price) : '--'}</span>
        <span class="tile-delta ${status}">${dataOk ? `${arrow} ${sign}${pct.toFixed(2)}%` : '─'}</span>
      </div>
      <div class="tile-bottom">
        ${bottomHTML}
      </div>
    </a>
  `;
}

function renderIndicators(indicators) {
  if (!indicators || indicators.length === 0) {
    tickerGrid.innerHTML = '<div class="empty-msg">표시할 지표 데이터가 없습니다.</div>';
    return;
  }

  if (tickerMode === 'core') {
    const coreList = CORE_IDS.map(id => indicators.find(i => i.id === id)).filter(Boolean);
    const hiddenAlerts = indicators.filter(i => {
      if (CORE_IDS.includes(i.id) || i.data_ok === false) return false;
      return Math.abs(Number(i.change_percent || 0)) >= 2.0;
    });

    if (hiddenMoverHint) {
      if (hiddenAlerts.length > 0) {
        const sortedAlerts = [...hiddenAlerts].sort((a, b) => Math.abs(Number(b.change_percent || 0)) - Math.abs(Number(a.change_percent || 0)));
        const shown = sortedAlerts.slice(0, 2).map(i => {
          const pct = Number(i.change_percent || 0);
          return `${i.name_short || i.name_ko} ${pct > 0 ? '+' : ''}${pct.toFixed(2)}%`;
        });
        const extra = sortedAlerts.length > 2 ? ` 외 ${sortedAlerts.length - 2}건` : '';
        hiddenMoverHint.textContent = `나머지: ${shown.join(' · ')}${extra}`;
        hiddenMoverHint.style.display = 'inline-flex';
      } else {
        hiddenMoverHint.style.display = 'none';
      }
    }

    tickerGrid.innerHTML = `<div class="ticker-compact-grid">${coreList.map(renderSingleTickerTile).join('')}</div>`;
  } else {
    if (hiddenMoverHint) hiddenMoverHint.style.display = 'none';
    const groups = ['macro', 'us_market', 'korea_market'];
    tickerGrid.innerHTML = groups.map(grpKey => {
      const items = indicators.filter(ind => (ind.group || 'macro') === grpKey);
      if (items.length === 0) return '';
      return `
        <div class="ticker-group-block">
          <div class="ticker-group-label">${escapeHtml(GROUP_META[grpKey] || grpKey)}</div>
          <div class="ticker-compact-grid">${items.map(renderSingleTickerTile).join('')}</div>
        </div>
      `;
    }).join('');
  }
}

// =========================================================================
// 2. Top 3 Headlines & Scannable 2-Line News Feed
// =========================================================================
function renderTop3(newsList) {
  if (!topHeadlinesBox) return;
  if (!newsList || newsList.length === 0) {
    topHeadlinesBox.innerHTML = '<div class="empty-msg" style="padding:10px;">오늘 수집된 핵심 뉴스가 없습니다.</div>';
    return;
  }

  const sorted = [...newsList].sort((a, b) => (b.rank_score || b.importance_score || 0) - (a.rank_score || a.importance_score || 0));
  const top3 = sorted.slice(0, 3);

  topHeadlinesBox.innerHTML = top3.map((item, idx) => `
    <a href="${escapeHtml(item.original_url)}" target="_blank" rel="noopener noreferrer" class="top-headline-btn" title="클릭 시 기사 원문 열기">
      <span class="rank-num">${idx + 1}</span>
      <span class="top-headline-text">${escapeHtml(item.title_ko)}</span>
      <span class="top-headline-src">${escapeHtml(item.source)} · ${escapeHtml(formatRelativeTime(item))}</span>
    </a>
  `).join('');
}

function createNewsRowHTML(item, idx) {
  const isDirectKo = isDomesticKorean(item);
  const hasSummary = Boolean(item.summary_ko && item.summary_ko.trim().length > 0);
  const badgeClass = item.badge_class || 'tier-check';
  const badgeLabel = (item.badge_label || '체크').replace('특급 너울', '너울').replace('주요 파도', '파도').replace('📌 ', '');
  const isBookmarked = bookmarkedArticles.some(b => b.original_url === item.original_url);
  const relList = Array.isArray(item.related_articles) ? item.related_articles : [];
  const secLabel = SECTION_SHORT_LABELS[item.category] || item.section_title || '';
  const tagsHTML = Array.isArray(item.tags) && item.tags.length > 0
    ? item.tags.slice(0, 2).map(t => `<span class="topic-tag">${escapeHtml(t)}</span>`).join('')
    : '';

  const relatedBtn = relList.length > 0
    ? `<button class="related-expand-btn" onclick="toggleRelatedDrawer(${idx}, this)" type="button">타 매체 +${relList.length} ▾</button>`
    : '';

  const relatedDrawer = relList.length > 0
    ? `<div class="related-drawer" id="relDrawer-${idx}">
        ${relList.map(rel => {
          const isRelKo = (rel.translated_url === rel.original_url) || isDomesticKorean(rel);
          const targetUrl = isRelKo ? rel.original_url : rel.translated_url;
          return `
            <div class="related-link-row">
              <span class="related-pub">${escapeHtml(rel.source)}</span>
              <a href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer" class="related-anchor">
                ${escapeHtml(rel.title_ko)} ↗
              </a>
            </div>
          `;
        }).join('')}
      </div>`
    : '';

  const showDetailNow = feedViewMode === 'summary' && hasSummary;
  const detailBtn = (hasSummary && feedViewMode !== 'summary')
    ? `<button class="related-expand-btn" onclick="toggleRowDetail(${idx}, this)" type="button">요약 ▾</button>`
    : '';

  const detailBox = hasSummary
    ? `<div class="row-takeaway" id="detailBox-${idx}" style="display:${showDetailNow ? 'block' : 'none'};">
        💡 ${escapeHtml(item.summary_ko)}
      </div>`
    : '';

  return `
    <article class="news-row" data-url="${escapeHtml(item.original_url)}">
      <div class="row-line1">
        <span class="tier-badge ${escapeHtml(badgeClass)}">${escapeHtml(badgeLabel)}</span>
        <a href="${escapeHtml(item.original_url)}" target="_blank" rel="noopener noreferrer" class="row-title-ko" title="클릭 시 기사 원문 열기">
          ${escapeHtml(item.title_ko)}
        </a>
      </div>

      <div class="row-line2">
        <div class="row-meta-info">
          <span class="meta-source">${escapeHtml(item.source)}</span>
          <span>· ${escapeHtml(formatRelativeTime(item))}</span>
          <span class="meta-sec-tag">${escapeHtml(secLabel)}</span>
          ${tagsHTML}
          ${detailBtn}
          ${relatedBtn}
        </div>

        <div class="row-actions">
          ${!isDirectKo
            ? `<a href="${escapeHtml(item.translated_url)}" target="_blank" rel="noopener noreferrer" class="mini-link-btn primary">🌐 번역</a>`
            : ''
          }
          <button class="mini-fav-btn ${isBookmarked ? 'active' : ''}" onclick="toggleBookmark('${encodeURIComponent(item.original_url)}')" title="${isBookmarked ? '즐겨찾기 해제' : '즐겨찾기 저장'}" type="button">
            ${isBookmarked ? '❤️' : '🤍'}
          </button>
        </div>
      </div>

      ${detailBox}
      ${relatedDrawer}
    </article>
  `;
}

window.toggleRowDetail = function(idx, btn) {
  const el = document.getElementById(`detailBox-${idx}`);
  if (!el) return;
  const isHidden = el.style.display === 'none';
  el.style.display = isHidden ? 'block' : 'none';
  if (btn) {
    const label = btn.textContent.startsWith('원제') ? '원제' : '요약';
    btn.textContent = isHidden ? `${label} ▴` : `${label} ▾`;
  }
};

window.toggleRelatedDrawer = function(idx, btn) {
  const drawer = document.getElementById(`relDrawer-${idx}`);
  if (!drawer) return;
  const isOpen = drawer.classList.toggle('open');
  const count = drawer.querySelectorAll('.related-link-row').length;
  btn.textContent = isOpen ? `타 매체 +${count} ▴` : `타 매체 +${count} ▾`;
};

function renderNewsSections() {
  if (!briefingData || !briefingData.news) return;

  const q = searchQuery.toLowerCase().trim();
  const filtered = briefingData.news.filter(item => {
    if (activeCat !== 'all' && item.category !== activeCat) return false;
    if (importantOnly && item.badge_class === 'tier-check') return false;
    if (q) {
      const hay = `${item.title_ko || ''} ${item.title_en || ''} ${item.summary_ko || ''} ${item.source || ''} ${(item.tags || []).join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (catCountAll) {
    catCountAll.textContent = `(${briefingData.news.length})`;
  }

  if (filtered.length === 0) {
    newsFeedContainer.innerHTML = '<div class="empty-msg">해당 조건에 맞는 뉴스가 없습니다.</div>';
    return;
  }

  newsFeedContainer.innerHTML = filtered.map((item, idx) => createNewsRowHTML(item, idx)).join('');
}

function syncFilterUI() {
  if (categoryPills) {
    categoryPills.querySelectorAll('.cat-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.cat === activeCat);
    });
  }
  if (importantOnlyBtn) importantOnlyBtn.classList.toggle('active', importantOnly);
  if (viewListBtn) viewListBtn.classList.toggle('active', feedViewMode === 'list');
  if (viewSummaryBtn) viewSummaryBtn.classList.toggle('active', feedViewMode === 'summary');
}

// =========================================================================
// 3. Data Loading
// =========================================================================
function applyData(data) {
  briefingData = data;
  if (briefingData.metadata) {
    if (marketDateBadge) {
      marketDateBadge.textContent = briefingData.metadata.date_str || '오늘의 매크로 브리핑';
    }
    if (lastUpdatedText) {
      lastUpdatedText.textContent = formatUpdatedPill(
        briefingData.metadata.updated_at,
        briefingData.metadata.date_str
      );
    }
  }
  renderTop3(briefingData.news);
  renderIndicators(briefingData.indicators);
  renderNewsSections();
}

async function loadData(showFeedback = false) {
  if (window.__BRIEFING_DATA__ && !briefingData) {
    applyData(window.__BRIEFING_DATA__);
  }

  try {
    const response = await fetch(`briefing_data.json?_t=${Date.now()}`);
    if (response.ok) {
      const freshData = await response.json();
      applyData(freshData);
      if (showFeedback) showToast('최신 브리핑 데이터를 불러왔습니다.');
    }
  } catch (err) {
    if (!window.__BRIEFING_DATA__) {
      console.error('Failed to load briefing data:', err);
      if (lastUpdatedText) lastUpdatedText.textContent = '데이터 로드 실패';
    }
  }
}

// =========================================================================
// 4. Keywords Management Modal
// =========================================================================
async function loadKeywordsConfig() {
  try {
    const res = await fetch('keywords.json?_t=' + Date.now());
    if (res.ok) {
      const data = await res.json();
      if (data && data.swell_keywords && data.impact_keywords) {
        currentKeywordsConfig = data;
        return;
      }
    }
  } catch (e) {}

  if (window.__KEYWORDS_CONFIG__ && window.__KEYWORDS_CONFIG__.swell_keywords) {
    currentKeywordsConfig = JSON.parse(JSON.stringify(window.__KEYWORDS_CONFIG__));
    return;
  }

  const saved = localStorage.getItem('gmb_keywords_config');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.swell_keywords) {
        currentKeywordsConfig = parsed;
        return;
      }
    } catch (e) {}
  }

  currentKeywordsConfig = JSON.parse(JSON.stringify(DEFAULT_KEYWORDS_CONFIG));
}

function renderKeywordsTags() {
  if (!swellTagsContainer || !impactTagsContainer) return;

  swellTagsContainer.innerHTML = currentKeywordsConfig.swell_keywords.map((kw, idx) => `
    <span class="tag-chip">
      ${escapeHtml(kw)}
      <span class="delete-tag" onclick="deleteKeyword('swell', ${idx})">✕</span>
    </span>
  `).join('');
  if (swellCountElem) swellCountElem.textContent = `${currentKeywordsConfig.swell_keywords.length}개`;

  impactTagsContainer.innerHTML = currentKeywordsConfig.impact_keywords.map((kw, idx) => `
    <span class="tag-chip">
      ${escapeHtml(kw)}
      <span class="delete-tag" onclick="deleteKeyword('impact', ${idx})">✕</span>
    </span>
  `).join('');
  if (impactCountElem) impactCountElem.textContent = `${currentKeywordsConfig.impact_keywords.length}개`;

  if (thresholdInput) thresholdInput.value = currentKeywordsConfig.score_threshold || 20;
}

window.deleteKeyword = function(type, idx) {
  if (type === 'swell') currentKeywordsConfig.swell_keywords.splice(idx, 1);
  else if (type === 'impact') currentKeywordsConfig.impact_keywords.splice(idx, 1);
  renderKeywordsTags();
};

function addKeyword(type, val) {
  const cleanVal = (val || '').trim();
  if (!cleanVal) return;

  if (type === 'swell') {
    if (!currentKeywordsConfig.swell_keywords.includes(cleanVal)) {
      currentKeywordsConfig.swell_keywords.push(cleanVal);
    }
    if (newSwellInput) newSwellInput.value = '';
  } else if (type === 'impact') {
    if (!currentKeywordsConfig.impact_keywords.includes(cleanVal)) {
      currentKeywordsConfig.impact_keywords.push(cleanVal);
    }
    if (newImpactInput) newImpactInput.value = '';
  }
  renderKeywordsTags();
}

async function openKeywordsModal() {
  await loadKeywordsConfig();
  renderKeywordsTags();
  if (keywordsModal) keywordsModal.style.display = 'flex';
}

function closeKeywordsModal() {
  if (keywordsModal) keywordsModal.style.display = 'none';
}

if (keywordsBtn) keywordsBtn.addEventListener('click', () => { settingsPopover.classList.remove('open'); openKeywordsModal(); });
if (closeKeywordsModalBtn) closeKeywordsModalBtn.addEventListener('click', closeKeywordsModal);
if (cancelKeywordsModalBtn) cancelKeywordsModalBtn.addEventListener('click', closeKeywordsModal);
if (keywordsModal) keywordsModal.addEventListener('click', e => { if (e.target === keywordsModal) closeKeywordsModal(); });

if (addSwellBtn) addSwellBtn.addEventListener('click', () => addKeyword('swell', newSwellInput.value));
if (newSwellInput) newSwellInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addKeyword('swell', newSwellInput.value); } });
if (addImpactBtn) addImpactBtn.addEventListener('click', () => addKeyword('impact', newImpactInput.value));
if (newImpactInput) newImpactInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addKeyword('impact', newImpactInput.value); } });

if (resetKeywordsBtn) {
  resetKeywordsBtn.addEventListener('click', () => {
    if (confirm('키워드를 기본값으로 복원하시겠습니까?')) {
      currentKeywordsConfig = JSON.parse(JSON.stringify(DEFAULT_KEYWORDS_CONFIG));
      renderKeywordsTags();
    }
  });
}

if (saveKeywordsBtn) {
  saveKeywordsBtn.addEventListener('click', async () => {
    currentKeywordsConfig.score_threshold = parseInt(thresholdInput.value, 10) || 20;
    localStorage.setItem('gmb_keywords_config', JSON.stringify(currentKeywordsConfig));

    try {
      const res = await fetch('/api/save_keywords', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentKeywordsConfig)
      });
      if (res.ok) {
        showToast('키워드 설정이 서버 파일에 저장되었습니다.');
      } else {
        showToast('브라우저에만 저장됨 (GitHub 정적 페이지 환경)');
      }
    } catch (e) {
      showToast('키워드 설정이 브라우저에 저장되었습니다.');
    }
    closeKeywordsModal();
  });
}

// =========================================================================
// 5. Sources Management Modal
// =========================================================================
async function loadSourcesConfig() {
  try {
    const res = await fetch('sources.json?_t=' + Date.now());
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        currentSourcesConfig = data;
        return;
      }
    }
  } catch (e) {}

  if (window.__SOURCES_CONFIG__ && Array.isArray(window.__SOURCES_CONFIG__)) {
    currentSourcesConfig = JSON.parse(JSON.stringify(window.__SOURCES_CONFIG__));
    return;
  }

  const saved = localStorage.getItem('gmb_sources_config');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        currentSourcesConfig = parsed;
        return;
      }
    } catch (e) {}
  }

  currentSourcesConfig = JSON.parse(JSON.stringify(DEFAULT_SOURCES_CONFIG));
}

function renderSourcesList() {
  if (!sourcesListContainer) return;

  sourcesListContainer.innerHTML = currentSourcesConfig.map((src, idx) => {
    const isEnabled = src.enabled !== false;
    const websiteUrl = src.website || `https://${src.domain || ''}`;
    const domainLabel = src.domain || (src.website ? src.website.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0] : '웹사이트');

    return `
      <div class="source-item-card">
        <div class="source-item-info">
          <div class="source-item-top">
            <span class="source-item-name">${escapeHtml(src.name)}</span>
            <a href="${escapeHtml(websiteUrl)}" target="_blank" rel="noopener noreferrer" class="source-web-link">
              ${escapeHtml(domainLabel)} ↗
            </a>
          </div>
          <span class="source-item-desc">${escapeHtml(src.description || '글로벌 경제·금융 보도')}</span>
        </div>
        <div class="source-item-actions">
          <button class="source-toggle-btn ${isEnabled ? 'enabled' : ''}" onclick="toggleSource(${idx})" type="button">
            ${isEnabled ? '✓ 활성' : '✕ 해제'}
          </button>
          <button class="source-delete-btn" onclick="deleteSource(${idx})" title="삭제" type="button">🗑️</button>
        </div>
      </div>
    `;
  }).join('');

  if (sourcesCountElem) sourcesCountElem.textContent = `${currentSourcesConfig.length}개 매체`;
}

window.toggleSource = function(idx) {
  currentSourcesConfig[idx].enabled = !(currentSourcesConfig[idx].enabled !== false);
  renderSourcesList();
};

window.deleteSource = function(idx) {
  if (confirm(`'${currentSourcesConfig[idx].name}' 출처를 삭제하시겠습니까?`)) {
    currentSourcesConfig.splice(idx, 1);
    renderSourcesList();
  }
};

function addSource() {
  const name = (newSourceNameInput.value || '').trim();
  const rawUrl = (newSourceUrlInput.value || '').trim();
  if (!name || !rawUrl) {
    alert('언론사/기관명과 대표 주소를 모두 입력해주세요.');
    return;
  }

  let websiteUrl = rawUrl;
  if (!websiteUrl.startsWith('http://') && !websiteUrl.startsWith('https://')) {
    websiteUrl = 'https://' + websiteUrl;
  }
  const domain = websiteUrl.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];

  currentSourcesConfig.push({
    id: `custom_${Date.now()}`,
    name,
    website: websiteUrl,
    domain,
    description: `${name} 홈페이지 기반 자동 뉴스 수집`,
    enabled: true
  });

  newSourceNameInput.value = '';
  newSourceUrlInput.value = '';
  renderSourcesList();
}

async function openSourcesModal() {
  await loadSourcesConfig();
  renderSourcesList();
  if (sourcesModal) sourcesModal.style.display = 'flex';
}

function closeSourcesModal() {
  if (sourcesModal) sourcesModal.style.display = 'none';
}

if (addSourceBtn) addSourceBtn.addEventListener('click', addSource);
if (sourcesBtn) sourcesBtn.addEventListener('click', () => { settingsPopover.classList.remove('open'); openSourcesModal(); });
if (closeSourcesModalBtn) closeSourcesModalBtn.addEventListener('click', closeSourcesModal);
if (cancelSourcesModalBtn) cancelSourcesModalBtn.addEventListener('click', closeSourcesModal);
if (sourcesModal) sourcesModal.addEventListener('click', e => { if (e.target === sourcesModal) closeSourcesModal(); });

if (resetSourcesBtn) {
  resetSourcesBtn.addEventListener('click', () => {
    if (confirm('출처 목록을 기본값으로 복원하시겠습니까?')) {
      currentSourcesConfig = JSON.parse(JSON.stringify(DEFAULT_SOURCES_CONFIG));
      renderSourcesList();
    }
  });
}

if (saveSourcesBtn) {
  saveSourcesBtn.addEventListener('click', async () => {
    localStorage.setItem('gmb_sources_config', JSON.stringify(currentSourcesConfig));

    try {
      const res = await fetch('/api/save_sources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentSourcesConfig)
      });
      if (res.ok) {
        showToast('출처 설정이 서버 파일에 저장되었습니다.');
      } else {
        showToast('브라우저에만 저장됨 (GitHub 정적 페이지 환경)');
      }
    } catch (e) {
      showToast('출처 설정이 브라우저에 저장되었습니다.');
    }
    closeSourcesModal();
  });
}

// =========================================================================
// 6. Bookmarks Modal
// =========================================================================
function loadBookmarks() {
  try {
    const saved = localStorage.getItem('gmb_bookmarked_articles');
    bookmarkedArticles = saved ? JSON.parse(saved) : [];
  } catch (e) {
    bookmarkedArticles = [];
  }
  updateBookmarkCounter();
}

function saveBookmarks() {
  localStorage.setItem('gmb_bookmarked_articles', JSON.stringify(bookmarkedArticles));
  updateBookmarkCounter();
}

function updateBookmarkCounter() {
  if (bookmarkCounter) bookmarkCounter.textContent = bookmarkedArticles.length;
  if (savedArticlesCount) savedArticlesCount.textContent = bookmarkedArticles.length;
}

window.toggleBookmark = function(encodedUrl) {
  const url = decodeURIComponent(encodedUrl);
  const existingIdx = bookmarkedArticles.findIndex(b => b.original_url === url);

  if (existingIdx >= 0) {
    bookmarkedArticles.splice(existingIdx, 1);
    showToast('즐겨찾기에서 제거했습니다.');
  } else if (briefingData && briefingData.news) {
    const target = briefingData.news.find(n => n.original_url === url);
    if (target) {
      const copy = JSON.parse(JSON.stringify(target));
      copy.saved_at = new Date().toLocaleString();
      bookmarkedArticles.unshift(copy);
      showToast('즐겨찾기에 저장했습니다.');
    }
  }

  saveBookmarks();
  renderNewsSections();
  if (bookmarksModal && bookmarksModal.style.display === 'flex') renderBookmarksList();
};

function renderBookmarksList() {
  if (!bookmarksListContainer) return;

  if (bookmarkedArticles.length === 0) {
    bookmarksListContainer.innerHTML = '<div class="empty-msg">🤍 저장한 기사가 없습니다. 뉴스 행의 🤍 버튼을 눌러 보관하세요.</div>';
    return;
  }

  bookmarksListContainer.innerHTML = bookmarkedArticles.map((item, idx) => {
    const isDirectKo = isDomesticKorean(item);
    const hasSummary = Boolean(item.summary_ko && item.summary_ko.trim());

    return `
      <div class="bookmark-item-card">
        <div class="bookmark-item-top">
          <div class="bookmark-item-meta">
            <span class="tier-badge ${escapeHtml(item.badge_class || 'tier-check')}">${escapeHtml(item.badge_label || '체크')}</span>
            <span class="meta-source">${escapeHtml(item.source)}</span>
            <span>· 저장 ${escapeHtml(item.saved_at || '최근')}</span>
          </div>
          <button class="source-delete-btn" onclick="deleteBookmark(${idx})" type="button">🗑️ 삭제</button>
        </div>
        <h4 class="bookmark-item-title">
          <a href="${escapeHtml(item.original_url)}" target="_blank" rel="noopener noreferrer" title="클릭 시 기사 원문 열기">
            ${escapeHtml(item.title_ko)}
          </a>
        </h4>
        ${hasSummary ? `<div class="bookmark-item-summary">💡 ${escapeHtml(item.summary_ko)}</div>` : ''}
        <div class="bookmark-item-actions">
          <div class="bookmark-links">
            ${!isDirectKo
              ? `<a href="${escapeHtml(item.translated_url)}" target="_blank" rel="noopener noreferrer" class="mini-link-btn primary">🌐 번역본 ↗</a>`
              : ''
            }
          </div>
          <button class="mini-link-btn" onclick="copySingleBookmark(${idx})" type="button">📋 복사</button>
        </div>
      </div>
    `;
  }).join('');
}

window.deleteBookmark = function(idx) {
  bookmarkedArticles.splice(idx, 1);
  saveBookmarks();
  renderBookmarksList();
  renderNewsSections();
};

window.copySingleBookmark = function(idx) {
  const item = bookmarkedArticles[idx];
  if (!item) return;
  const lines = [`[${item.source}] ${item.title_ko}`];
  if (item.summary_ko) lines.push(`요약: ${item.summary_ko}`);
  lines.push(`링크: ${item.original_url}`);
  navigator.clipboard.writeText(lines.join('\n')).then(() => showToast('클립보드에 복사했습니다.'));
};

function copyAllBookmarks() {
  if (bookmarkedArticles.length === 0) {
    showToast('복사할 즐겨찾기가 없습니다.');
    return;
  }
  const text = bookmarkedArticles.map((item, i) => {
    const body = item.summary_ko ? `\n💡 ${item.summary_ko}` : '';
    return `[${i + 1}] ${item.title_ko} (${item.source})${body}\n🔗 ${item.original_url}`;
  }).join('\n\n');
  navigator.clipboard.writeText(text).then(() => showToast(`${bookmarkedArticles.length}건 요약을 복사했습니다.`));
}

function clearAllBookmarks() {
  if (bookmarkedArticles.length === 0) return;
  if (confirm(`저장된 ${bookmarkedArticles.length}건을 모두 비우시겠습니까?`)) {
    bookmarkedArticles = [];
    saveBookmarks();
    renderBookmarksList();
    renderNewsSections();
  }
}

function openBookmarksModal() {
  loadBookmarks();
  renderBookmarksList();
  if (bookmarksModal) bookmarksModal.style.display = 'flex';
}

function closeBookmarksModal() {
  if (bookmarksModal) bookmarksModal.style.display = 'none';
}

if (bookmarksBtn) bookmarksBtn.addEventListener('click', openBookmarksModal);
if (closeBookmarksModalBtn) closeBookmarksModalBtn.addEventListener('click', closeBookmarksModal);
if (closeBookmarksFooterBtn) closeBookmarksFooterBtn.addEventListener('click', closeBookmarksModal);
if (copyAllBookmarksBtn) copyAllBookmarksBtn.addEventListener('click', copyAllBookmarks);
if (clearAllBookmarksBtn) clearAllBookmarksBtn.addEventListener('click', clearAllBookmarks);
if (bookmarksModal) bookmarksModal.addEventListener('click', e => { if (e.target === bookmarksModal) closeBookmarksModal(); });

// =========================================================================
// 7. Header Controls, Filters & Theme
// =========================================================================
if (modeCoreBtn) {
  modeCoreBtn.addEventListener('click', () => {
    tickerMode = 'core';
    modeCoreBtn.classList.add('active');
    modeAllBtn.classList.remove('active');
    if (briefingData) renderIndicators(briefingData.indicators);
  });
}

if (modeAllBtn) {
  modeAllBtn.addEventListener('click', () => {
    tickerMode = 'all';
    modeAllBtn.classList.add('active');
    modeCoreBtn.classList.remove('active');
    if (briefingData) renderIndicators(briefingData.indicators);
  });
}

if (categoryPills) {
  categoryPills.addEventListener('click', e => {
    const btn = e.target.closest('.cat-pill');
    if (!btn) return;
    activeCat = btn.dataset.cat;
    syncFilterUI();
    renderNewsSections();
  });
}

if (importantOnlyBtn) {
  importantOnlyBtn.addEventListener('click', () => {
    importantOnly = !importantOnly;
    syncFilterUI();
    renderNewsSections();
  });
}

if (viewListBtn) {
  viewListBtn.addEventListener('click', () => {
    feedViewMode = 'list';
    syncFilterUI();
    renderNewsSections();
  });
}

if (viewSummaryBtn) {
  viewSummaryBtn.addEventListener('click', () => {
    feedViewMode = 'summary';
    syncFilterUI();
    renderNewsSections();
  });
}

if (searchToggleBtn && searchDrawer) {
  searchToggleBtn.addEventListener('click', () => {
    const open = searchDrawer.classList.toggle('open');
    searchToggleBtn.classList.toggle('active', open);
    if (open && searchInput) searchInput.focus();
  });
}

if (searchInput) {
  searchInput.addEventListener('input', e => {
    searchQuery = e.target.value;
    if (clearSearchBtn) clearSearchBtn.style.display = searchQuery ? 'block' : 'none';
    renderNewsSections();
  });
}

if (clearSearchBtn) {
  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchQuery = '';
    clearSearchBtn.style.display = 'none';
    renderNewsSections();
  });
}

if (settingsBtn && settingsPopover) {
  settingsBtn.addEventListener('click', e => {
    e.stopPropagation();
    settingsPopover.classList.toggle('open');
  });
  document.addEventListener('click', () => settingsPopover.classList.remove('open'));
  settingsPopover.addEventListener('click', e => e.stopPropagation());
}

if (refreshBtn) {
  refreshBtn.addEventListener('click', () => {
    settingsPopover.classList.remove('open');
    loadData(true);
  });
}

function initTheme() {
  const savedTheme = localStorage.getItem('gmb_theme') || 'light';
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeToggleBtn) themeToggleBtn.textContent = '☀️';
  } else {
    document.body.classList.remove('dark-mode');
    if (themeToggleBtn) themeToggleBtn.textContent = '🌙';
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    themeToggleBtn.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('gmb_theme', isDark ? 'dark' : 'light');
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadBookmarks();
  loadData(false);
  loadKeywordsConfig();
  loadSourcesConfig();
});
