"""
Global & Domestic Economy News Crawler (v3.0 - 2-Track Fresh Pipeline).
- Track 1: Verified live official RSS feeds (real-time + genuine lead summaries)
- Track 2: Google News RSS supplemental queries with strict when:2d / when:3d window
- Enforces 48h~78h recency cutoff, macro relevance filtering, word-boundary categorization,
  sources.json integration, clean title/source parsing, and distinct-publisher clustering.
"""

import email.utils
import json
import os
import re
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from difflib import SequenceMatcher
from typing import Any, Dict, List, Optional, Set, Tuple

from core.translator import (
    clean_html,
    clean_lead_summary,
    extract_complete_sentences,
    extract_topic_tags,
    get_google_translated_url,
    has_hangul,
    translate_to_korean,
)

KST = timezone(timedelta(hours=9))

UA_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    )
}

# Track 1: Live verified official RSS feeds
OFFICIAL_RSS_FEEDS = [
    {
        "name": "Federal Reserve Press",
        "url": "https://www.federalreserve.gov/feeds/press_monetary.xml",
        "source": "Federal Reserve",
        "domain": "federalreserve.gov",
        "lang": "en",
    },
    {
        "name": "Federal Reserve Speeches",
        "url": "https://www.federalreserve.gov/feeds/speeches.xml",
        "source": "Federal Reserve",
        "domain": "federalreserve.gov",
        "lang": "en",
    },
    {
        "name": "CNBC Economy",
        "url": "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=20910258",
        "source": "CNBC",
        "domain": "cnbc.com",
        "lang": "en",
    },
    {
        "name": "CNBC Markets",
        "url": "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=15839069",
        "source": "CNBC",
        "domain": "cnbc.com",
        "lang": "en",
    },
    {
        "name": "CNBC Finance",
        "url": "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664",
        "source": "CNBC",
        "domain": "cnbc.com",
        "lang": "en",
    },
    {
        "name": "CNBC Tech",
        "url": "https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=19854910",
        "source": "CNBC",
        "domain": "cnbc.com",
        "lang": "en",
    },
    {
        "name": "MarketWatch Top",
        "url": "https://feeds.content.dowjones.io/public/rss/mw_topstories",
        "source": "MarketWatch",
        "domain": "marketwatch.com",
        "lang": "en",
    },
    {
        "name": "매일경제 경제",
        "url": "https://www.mk.co.kr/rss/30100041/",
        "source": "매일경제",
        "domain": "mk.co.kr",
        "lang": "ko",
    },
    {
        "name": "매일경제 증권",
        "url": "https://www.mk.co.kr/rss/50200011/",
        "source": "매일경제",
        "domain": "mk.co.kr",
        "lang": "ko",
    },
    {
        "name": "매일경제 국제",
        "url": "https://www.mk.co.kr/rss/30300018/",
        "source": "매일경제",
        "domain": "mk.co.kr",
        "lang": "ko",
    },
    {
        "name": "연합뉴스 경제",
        "url": "https://www.yna.co.kr/rss/economy.xml",
        "source": "연합뉴스",
        "domain": "yna.co.kr",
        "lang": "ko",
    },
    {
        "name": "연합뉴스 마켓",
        "url": "https://www.yna.co.kr/rss/market.xml",
        "source": "연합뉴스",
        "domain": "yna.co.kr",
        "lang": "ko",
    },
    {
        "name": "이데일리 경제",
        "url": "http://rss.edaily.co.kr/economy_news.xml",
        "source": "이데일리",
        "domain": "edaily.co.kr",
        "lang": "ko",
    },
    {
        "name": "이데일리 증권",
        "url": "http://rss.edaily.co.kr/stock_news.xml",
        "source": "이데일리",
        "domain": "edaily.co.kr",
        "lang": "ko",
    },
    {
        "name": "이데일리 국제",
        "url": "http://rss.edaily.co.kr/world_news.xml",
        "source": "이데일리",
        "domain": "edaily.co.kr",
        "lang": "ko",
    },
    {
        "name": "아시아경제",
        "url": "https://www.asiae.co.kr/rss/economy.htm",
        "source": "아시아경제",
        "domain": "asiae.co.kr",
        "lang": "ko",
    },
    {
        "name": "Financial Times Home",
        "url": "https://www.ft.com/rss/home",
        "source": "Financial Times",
        "domain": "ft.com",
        "lang": "en",
    },
    {
        "name": "BBC Business",
        "url": "https://feeds.bbci.co.uk/news/business/rss.xml",
        "source": "BBC",
        "domain": "bbc.co.uk",
        "lang": "en",
    },
    {
        "name": "Guardian Business",
        "url": "https://www.theguardian.com/uk/business/rss",
        "source": "The Guardian",
        "domain": "theguardian.com",
        "lang": "en",
    },
    {
        "name": "Euronews Business",
        "url": "https://www.euronews.com/rss?level=theme&name=business",
        "source": "Euronews",
        "domain": "euronews.com",
        "lang": "en",
    },
    {
        "name": "연합인포맥스 전체",
        "url": "https://news.einfomax.co.kr/rss/allArticle.xml",
        "source": "연합인포맥스",
        "domain": "einfomax.co.kr",
        "lang": "ko",
    },
    {
        "name": "연합인포맥스 채권·외환",
        "url": "https://news.einfomax.co.kr/rss/S1N2.xml",
        "source": "연합인포맥스",
        "domain": "einfomax.co.kr",
        "lang": "ko",
    },
    {
        "name": "연합인포맥스 해외",
        "url": "https://news.einfomax.co.kr/rss/S1N16.xml",
        "source": "연합인포맥스",
        "domain": "einfomax.co.kr",
        "lang": "ko",
    },
    {
        "name": "OilPrice Energy & Commodities",
        "url": "https://oilprice.com/rss/main",
        "source": "OilPrice",
        "domain": "oilprice.com",
        "lang": "en",
    },
    {
        "name": "TechCrunch AI",
        "url": "https://techcrunch.com/category/artificial-intelligence/feed/",
        "source": "TechCrunch",
        "domain": "techcrunch.com",
        "lang": "en",
    },
    {
        "name": "파이낸셜뉴스 증권",
        "url": "https://www.fnnews.com/rss/r20/fn_realnews_stock.xml",
        "source": "파이낸셜뉴스",
        "domain": "fnnews.com",
        "lang": "ko",
    },
    {
        "name": "ECB Press",
        "url": "https://www.ecb.europa.eu/rss/press.html",
        "source": "ECB",
        "domain": "ecb.europa.eu",
        "lang": "en",
    },
    {
        "name": "The Economist Finance",
        "url": "https://www.economist.com/finance-and-economics/rss.xml",
        "source": "The Economist",
        "domain": "economist.com",
        "lang": "en",
    },
]

# Track 2: Google News RSS supplemental queries (recency clause appended dynamically)
GNEWS_QUERIES = [
    {
        "name": "Global Fed & Liquidity",
        "query": '(Bloomberg OR Reuters OR WSJ OR "Financial Times") ("Federal Reserve" OR FOMC OR "interest rates" OR Powell OR Warsh OR inflation OR "Treasury yields")',
        "lang": "en",
    },
    {
        "name": "Global US Economy, Debt & Geopolitics",
        "query": '(Bloomberg OR Reuters OR WSJ) ("US economy" OR "national debt" OR deficit OR Bessent OR tariffs OR "Treasury" OR "oil" OR "gold")',
        "lang": "en",
    },
    {
        "name": "Global Europe & EU Economy",
        "query": '(Bloomberg OR Reuters OR "Financial Times") (ECB OR "Eurozone" OR "European Union" OR "Bank of England" OR Germany OR UK) (economy OR inflation OR rates OR energy)',
        "lang": "en",
    },
    {
        "name": "Global Foreign Flows & Korea",
        "query": '(Bloomberg OR Reuters OR "Financial Times") ("Korea" OR "KOSPI" OR "won" OR "Bank of Korea" OR "BOJ" OR "yen")',
        "lang": "en",
    },
    {
        "name": "Global AI Chips & Power Grid",
        "query": '(Bloomberg OR Reuters OR CNBC OR WSJ) ("Nvidia" OR TSMC OR HBM OR DeepSeek OR "AI chips" OR "power grid" OR "data center")',
        "lang": "en",
    },
    {
        "name": "국내 연준·미국경제·환율 (한경/매경/인포맥스/조선)",
        "query": '("연준" OR FOMC OR "미 국채" OR "베센트" OR "원/달러" OR "달러/원" OR "외국인 순매수" OR "외국인 순매도" OR "코스피")',
        "lang": "ko",
    },
    {
        "name": "국내 거시·한은·AI반도체 (한경/매경/인포맥스/조선)",
        "query": '("한국은행" OR "금통위" OR "기준금리" OR "수출" OR "HBM" OR "AI 반도체" OR "전력망" OR "변압기")',
        "lang": "ko",
    },
]

SECTION_DEFINITIONS = {
    "fed_liquidity": {
        "section_no": 2,
        "title": "연준 정책 및 유동성 동향",
        "sub": "Fed Policy, Interest Rates, QT & Global Liquidity",
        "icon": "🏛️",
    },
    "us_economy": {
        "section_no": 3,
        "title": "미국 경제 관련 주요 뉴스 요약",
        "sub": "US Debt, Deficit, Treasury Issuance & Macro Economy",
        "icon": "🇺🇸",
    },
    "eu_economy": {
        "section_no": 4,
        "title": "유럽·EU 경제 및 통화정책",
        "sub": "ECB, BoE, Eurozone Inflation, Energy & European Markets",
        "icon": "🇪🇺",
    },
    "foreign_flows_korea": {
        "section_no": 5,
        "title": "한국 외국인 투자자 수급 및 국내 증시 영향",
        "sub": "Foreign Inflows, FX Impact & KOSPI Semiconductor Stocks",
        "icon": "🇰🇷",
    },
    "korea_economy": {
        "section_no": 6,
        "title": "국내 경제 관련 주요 뉴스 요약",
        "sub": "Bank of Korea, Exports, Domestic Inflation & Debt Trends",
        "icon": "📈",
    },
    "ai_hegemony": {
        "section_no": 7,
        "title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
        "sub": "AI Chips, HBM, Datacenter Power Grid, DeepSeek & US-China Rivalry",
        "icon": "🤖",
    },
}

DEFAULT_SWELL_KEYWORDS = [
    "tga", "재무부 일반계정", "현금 잔고", "스콧 베센트", "베센트", "40조", "40 trillion",
    "국가부채", "national debt", "부채 한도", "debt ceiling", "스테이블코인", "stablecoin",
    "테더", "서클", "단기국채", "t-bills", "hbm", "엔비디아", "nvidia", "tsmc", "딥시크",
    "deepseek", "전력망", "power grid", "변압기", "transformer", "smr", "원전",
    "구리", "copper", "닥터 코퍼", "전력", "전력난", "전력 부족", "power shortage", "electricity",
    "희토류", "히토류", "rare earth", "rare earths", "핵심광물", "critical minerals",
    "그린란드", "greenland", "1500원", "1600원", "패권",
    "이란", "iran", "호르무즈", "hormuz", "strait of hormuz", "중동", "middle east",
    "우크라이나", "ukraine", "러시아 우크라이나", "russia ukraine", "지정학",
]

DEFAULT_IMPACT_KEYWORDS = [
    "fomc", "금리 결정", "금리 인하", "금리 인상", "rate cut", "rate hike", "파월",
    "powell", "긴급", "shock", "쇼크", "surprise", "서프라이즈", "사상 최대", "record high",
    "경고", "warning", "폭등", "폭락", "crash", "surge", "순매도", "순매수", "외국인",
]

TIER1_PUBLISHERS = [
    "Bloomberg", "Reuters", "Wall Street Journal", "Financial Times", "The Economist",
    "MarketWatch", "CNBC", "Federal Reserve", "ECB", "OilPrice", "TechCrunch",
    "BBC", "The Guardian", "Euronews", "연합인포맥스", "한국경제", "매일경제", "연합뉴스",
    "파이낸셜뉴스", "이데일리", "아시아경제",
]

# Boundary-safe categorization rules
CAT_AI_RE = re.compile(
    r"(?:\bai\b|\bnvidia\b|\btsmc\b|\bhbm\b|\bdeepseek\b|\bpower\s*grid\b|\btransformer\b|"
    r"\bdata\s*center\b|\bcopper\b|\bsmr\b|\bsemiconductors?\b|\bhynix\b|\brare\s*earths?\b|"
    r"엔비디아|딥시크|전력망|변압기|데이터센터|구리|원전|반도체|하이닉스|삼성전자|희토류)",
    re.I,
)
CAT_FOREIGN_RE = re.compile(
    r"(?:\bforeign\s+(?:investors?|inflows?|outflows?|selling|buying)\b|\bkospi\b|\bkosdaq\b|"
    r"\busd/krw\b|\bwon\b|"
    r"외국인|순매수|순매도|코스피|코스닥|환율|원/달러|달러/원|원화|달러선물)",
    re.I,
)
CAT_KOREA_RE = re.compile(
    r"(?:\bbok\b|\bbank\s+of\s+korea\b|"
    r"한국은행|한은|금통위|기준금리|이창용|가계부채|부동산|주담대|수출입|소비자물가|경상수지|경제성장률|내수)",
    re.I,
)
CAT_EU_RE = re.compile(
    r"(?:\becb\b|\beuropean\s+central\s+bank\b|\beurozone\b|\beuro\s+area\b|\beu\b|\beuropean\s+union\b|"
    r"\bboe\b|\bbank\s+of\s+england\b|\blagarde\b|\bgerman(?:y)?\b|\bfrance\b|\bbritain\b|\buk\b|\beurope(?:an)?\b|"
    r"유럽중앙은행|유로존|유럽연합|유럽|영란은행|영국|독일|프랑스|라가르드)",
    re.I,
)
CAT_FED_RE = re.compile(
    r"(?:\bfed\b|\bfederal\s+reserve\b|\bfomc\b|\bpowell\b|\bwarsh\b|\bqt\b|\bqe\b|"
    r"\breverse\s+repo\b|\brrp\b|\bboj\b|\brate\s+(?:cut|hike|cuts|hikes)\b|\binterest\s+rates?\b|"
    r"연준|파월|워시|양적긴축|역레포|일본은행|유동성|금리\s*인하|금리\s*인상|통화정책)",
    re.I,
)
US_FED_ANCHOR_RE = re.compile(r"(?:\bfed\b|\bfederal\s+reserve\b|\bfomc\b|\bpowell\b|\bwarsh\b|연준|파월|워시)", re.I)

MACRO_RELEVANCE_RE = re.compile(
    r"(?:\bfed\b|\bfederal\s+reserve\b|\bfomc\b|\bpowell\b|\bwarsh\b|\btreasur(?:y|ies)\b|"
    r"\byields?\b|\binflation\b|\bcpi\b|\bpce\b|\bgdp\b|\btariffs?\b|\bdebt\b|\bdeficit\b|"
    r"\bbessent\b|\beconom(?:y|ic)\b|\brecession\b|\bcentral\s+bank\b|\bboj\b|\becb\b|\bboe\b|"
    r"\beurozone\b|\beu\b|\beurope(?:an)?\b|\bgerman(?:y)?\b|\bpower\s*plants?\b|"
    r"\byen\b|\bdollar\b|\bgold\b|\boil\b|\bcrude\b|\bcopper\b|\bmarkets?\b|\bstocks?\b|"
    r"\bs&p\s*500\b|\bnasdaq\b|\bkospi\b|\bkosdaq\b|\bnvidia\b|\btsmc\b|\bhbm\b|"
    r"\bsemiconductors?\b|\bpower\s*grid\b|\bdeepseek\b|\bai\b|\biran\b|\bhormuz\b|"
    r"경제|금리|물가|인플레|연준|파월|국채|국고채|환율|달러|엔화|유가|원유|금값|금\s*시세|천연가스|"
    r"유럽|유로존|유럽중앙은행|영란은행|독일|코스피|코스닥|증시|외국인|순매수|순매도|한국은행|한은|금통위|수출|반도체|엔비디아|"
    r"하이닉스|삼성전자|전력망|변압기|원전|관세|재무부|부채|재정|유동성|부동산|가계부채)",
    re.I,
)

NOISE_EXCLUSION_RE = re.compile(
    r"(?:wire\s+fraud|lottery|powerball|mega\s+millions|horoscope|celebrity|dating\s+advice|"
    r"my\s+(?:son|daughter|husband|wife)|inheritance|estate\s+planning|travel\s+tips|"
    r"\bnba\b|\bnfl\b|\bmlb\b|\bnhl\b|\bncaa\b|norman\s+powell|dwight\s+powell|"
    r"\bbulls\b|\bspurs\b|\blakers\b|\bwarriors\b|\bceltics\b|\bplayoffs\b|\btouchdown\b|"
    r"거짓\s*판례|법조계|샤넬|면세점|연예|아이돌|프로야구|프로축구|운세|날씨|맛집|로또\s*당첨)",
    re.I,
)

STOPWORDS = {
    "the", "and", "for", "that", "with", "from", "this", "into", "over", "after", "amid",
    "says", "said", "will", "could", "would", "may", "are", "was", "were", "has", "have",
    "had", "its", "their", "about", "more", "than", "ahead", "back", "new", "year", "years",
    "market", "markets", "stock", "stocks", "news", "report", "reports",
    "관련", "대한", "통해", "위해", "따르면", "가운데", "전망", "우려", "상승", "하락",
}


def _compile_keyword_regex(kw: str) -> re.Pattern:
    escaped = re.escape(kw.strip())
    if re.fullmatch(r"[A-Za-z0-9\s\-\./]+", kw.strip()):
        return re.compile(rf"\b{escaped}\b", re.IGNORECASE)
    return re.compile(escaped, re.IGNORECASE)


def load_keywords_config() -> Dict[str, Any]:
    """Load customized keywords configuration from keywords.json."""
    config_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "keywords.json")
    cfg = {
        "score_threshold": 20,
        "swell_keywords": DEFAULT_SWELL_KEYWORDS,
        "impact_keywords": DEFAULT_IMPACT_KEYWORDS,
    }
    if os.path.exists(config_path):
        try:
            with open(config_path, "r", encoding="utf-8") as f:
                data = json.load(f)
            cfg["score_threshold"] = data.get("score_threshold", 20)
            cfg["swell_keywords"] = data.get("swell_keywords", DEFAULT_SWELL_KEYWORDS)
            cfg["impact_keywords"] = data.get("impact_keywords", DEFAULT_IMPACT_KEYWORDS)
        except Exception as e:
            print(f"[Warning] Failed to load keywords.json: {e}")
    return cfg


def load_sources_preferences() -> Tuple[Set[str], Set[str], List[Dict[str, Any]]]:
    """
    Read sources.json so [출처 관리] ON/OFF and custom domains are respected.
    Returns (disabled_domains, disabled_names, custom_enabled_sources).
    """
    sources_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), "sources.json")
    disabled_domains: Set[str] = set()
    disabled_names: Set[str] = set()
    custom_sources: List[Dict[str, Any]] = []

    if not os.path.exists(sources_path):
        return disabled_domains, disabled_names, custom_sources

    builtin_domains = {
        "federalreserve.gov", "libertystreeteconomics.newyorkfed.org", "bloomberg.com",
        "reuters.com", "wsj.com", "cnbc.com", "ft.com", "economist.com", "nytimes.com",
        "ecb.europa.eu", "boj.or.jp", "asia.nikkei.com", "caixinglobal.com", "scmp.com",
        "goldmansachs.com", "imf.org", "bis.org", "bok.or.kr", "einfomax.co.kr",
        "hankyung.com", "mk.co.kr", "yna.co.kr", "chosunbiz.com", "theinformation.com",
        "marketwatch.com", "oilprice.com", "techcrunch.com", "fnnews.com", "edaily.co.kr",
        "asiae.co.kr", "investing.com", "bbc.co.uk", "bbc.com", "theguardian.com",
        "euronews.com",
    }

    try:
        with open(sources_path, "r", encoding="utf-8") as f:
            items = json.load(f)
        if not isinstance(items, list):
            return disabled_domains, disabled_names, custom_sources

        for s in items:
            domain = (s.get("domain") or "").replace("www.", "").strip().lower()
            name = (s.get("name") or "").strip()
            enabled = s.get("enabled", True) is not False

            if not enabled:
                if domain:
                    disabled_domains.add(domain)
                if name:
                    disabled_names.add(name.lower())
            elif domain and (str(s.get("id", "")).startswith("custom_") or domain not in builtin_domains):
                is_kr = domain.endswith(".kr") or has_hangul(name)
                custom_sources.append({
                    "name": name or domain,
                    "domain": domain,
                    "lang": "ko" if is_kr else "en",
                })
    except Exception as e:
        print(f"[Warning] Failed to load sources.json: {e}")

    return disabled_domains, disabled_names, custom_sources


KEYWORDS_CFG = load_keywords_config()


def calculate_importance_score(
    title: str,
    summary: str,
    publisher: str,
    swell_patterns: List[re.Pattern],
    impact_patterns: List[re.Pattern],
) -> Tuple[int, str, str]:
    """Calculate Importance Score (0~100) using boundary-safe keyword matching."""
    text = f"{title} {summary}"
    score = 10

    for pat in swell_patterns:
        if pat.search(text):
            score += 25
            break

    for pat in impact_patterns:
        if pat.search(text):
            score += 20
            break

    pub_low = publisher.lower()
    for t1 in TIER1_PUBLISHERS:
        if t1.lower() in pub_low:
            score += 15
            break

    if score >= 60:
        return score, "🔥 특급 너울", "tier-swell"
    if score >= 40:
        return score, "⭐ 주요 파도", "tier-wave"
    return score, "📌 체크", "tier-check"


def parse_pub_date(pub_date_str: str) -> Optional[datetime]:
    """Parse RFC 2822 / ISO RSS date string into timezone-aware UTC datetime."""
    if not pub_date_str:
        return None
    s = pub_date_str.strip()
    try:
        dt = email.utils.parsedate_to_datetime(s)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    except Exception:
        pass

    try:
        dt = datetime.fromisoformat(s.replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    except Exception:
        return None


def _normalize_publisher(name: str) -> str:
    low = (name or "").lower()
    mappings = [
        ("bloomberg", "Bloomberg"),
        ("reuters", "Reuters"),
        ("wall street journal", "Wall Street Journal"),
        ("wsj", "Wall Street Journal"),
        ("financial times", "Financial Times"),
        ("economist", "The Economist"),
        ("bbc", "BBC"),
        ("guardian", "The Guardian"),
        ("euronews", "Euronews"),
        ("oilprice", "OilPrice"),
        ("techcrunch", "TechCrunch"),
        ("ecb", "ECB"),
        ("european central bank", "ECB"),
        ("cnbc", "CNBC"),
        ("marketwatch", "MarketWatch"),
        ("federal reserve", "Federal Reserve"),
        ("yahoo", "Yahoo Finance"),
        ("investing", "Investing.com"),
        ("인포맥스", "연합인포맥스"),
        ("한국경제", "한국경제"),
        ("한경", "한국경제"),
        ("매일경제", "매일경제"),
        ("매경", "매일경제"),
        ("연합뉴스", "연합뉴스"),
        ("파이낸셜뉴스", "파이낸셜뉴스"),
        ("이데일리", "이데일리"),
        ("아시아경제", "아시아경제"),
        ("조선비즈", "조선비즈"),
        ("조선일보", "조선일보"),
        ("뉴데일리", "뉴데일리"),
        ("뉴스핌", "뉴스핌"),
        ("머니투데이", "머니투데이"),
    ]
    for key, canonical in mappings:
        if key in low:
            return canonical
    return (name or "News").strip()


def extract_source_name(title: str, item_elem: ET.Element, default_src: str) -> Tuple[str, str]:
    """Extract publisher cleanly WITHOUT truncating hyphenated words like AI-Fueled."""
    source_name = default_src
    src_elem = item_elem.find("source")

    clean_title = title.strip()
    if src_elem is not None and src_elem.text:
        source_name = src_elem.text.strip()
        suffix_pat = re.compile(rf"\s+-\s+{re.escape(source_name)}$", re.IGNORECASE)
        clean_title = suffix_pat.sub("", clean_title).strip()
    else:
        # Only strip trailing " - Publisher" when spaces surround the hyphen
        m = re.search(r"\s+-\s+([^-]{1,35})$", clean_title)
        if m:
            candidate = m.group(1).strip()
            if len(candidate) <= 30 and not re.search(r"^(?:from|to|in|on|at|with)\b", candidate, re.I):
                source_name = candidate
                clean_title = clean_title[: m.start()].strip()

    # Strip column/author tail like " | Nils Pratley" on Guardian opinion pieces
    clean_title = re.sub(r"\s+\|\s+[A-Za-z가-힣\s\.\-]{2,30}$", "", clean_title).strip()
    return clean_title, _normalize_publisher(source_name)


def determine_article_category(title: str, summary: str, feed_domain: str = "") -> str:
    """Categorize news into one of the 6 standard sections with word-boundary accuracy."""
    if feed_domain == "ecb.europa.eu":
        return "eu_economy"
    text = f"{title} {summary}"
    if CAT_AI_RE.search(text):
        return "ai_hegemony"
    if CAT_FOREIGN_RE.search(text):
        return "foreign_flows_korea"
    if CAT_KOREA_RE.search(text):
        return "korea_economy"
    if CAT_EU_RE.search(text) and not US_FED_ANCHOR_RE.search(text):
        return "eu_economy"
    if CAT_FED_RE.search(text):
        return "fed_liquidity"
    if CAT_EU_RE.search(text):
        return "eu_economy"
    return "us_economy"


def is_macro_relevant(title: str, summary: str, is_fed_feed: bool = False) -> bool:
    """Ensure general news feeds only contribute genuine macro/financial/AI-infra stories."""
    if is_fed_feed:
        return True
    blob = f"{title} {summary}"
    if NOISE_EXCLUSION_RE.search(blob):
        return False
    return bool(MACRO_RELEVANCE_RE.search(blob))


def _is_source_disabled(
    publisher: str,
    link: str,
    feed_domain: str,
    disabled_domains: Set[str],
    disabled_names: Set[str],
) -> bool:
    if feed_domain and feed_domain.lower() in disabled_domains:
        return True
    pub_low = publisher.lower()
    for dn in disabled_names:
        if pub_low and pub_low in dn:
            return True
    link_low = (link or "").lower()
    for dd in disabled_domains:
        if dd in link_low:
            return True
    return False


def _fetch_single_feed(
    feed_url: str,
    default_source: str,
    feed_domain: str,
    is_official: bool,
    now_utc: datetime,
    max_age_hours: float,
    disabled_domains: Set[str],
    disabled_names: Set[str],
) -> List[Dict[str, Any]]:
    articles: List[Dict[str, Any]] = []
    try:
        req = urllib.request.Request(feed_url, headers=UA_HEADERS)
        with urllib.request.urlopen(req, timeout=12) as resp:
            content = resp.read()
        root = ET.fromstring(content)
    except Exception as e:
        print(f"[Warning] Failed to fetch feed ({default_source}): {e}")
        return articles

    is_central_bank_feed = feed_domain in ("federalreserve.gov", "ecb.europa.eu")

    for item in root.findall(".//item"):
        raw_title = clean_html(item.findtext("title", ""))
        link = (item.findtext("link", "") or "").strip()
        raw_desc = clean_html(item.findtext("description", ""))
        pub_date_str = (
            item.findtext("pubDate", "")
            or item.findtext("{http://purl.org/dc/elements/1.1/}date", "")
            or ""
        ).strip()

        if not raw_title or not link:
            continue

        dt_utc = parse_pub_date(pub_date_str)
        if not dt_utc:
            continue

        age_hours = (now_utc - dt_utc).total_seconds() / 3600.0
        if age_hours < -2.0 or age_hours > max_age_hours:
            continue

        clean_title, publisher = extract_source_name(raw_title, item, default_source)
        if len(clean_title) < 6:
            continue

        if _is_source_disabled(publisher, link, feed_domain, disabled_domains, disabled_names):
            continue

        lead_raw = raw_desc[:650] if is_official else ""
        if not is_macro_relevant(clean_title, lead_raw, is_fed_feed=is_central_bank_feed):
            continue

        cat = determine_article_category(clean_title, lead_raw, feed_domain=feed_domain)
        sec_info = SECTION_DEFINITIONS[cat]
        dt_kst = dt_utc.astimezone(KST)

        articles.append(
            {
                "source": publisher,
                "title_raw": clean_title,
                "lead_raw": lead_raw,
                "original_url": link,
                "category": cat,
                "section_no": sec_info["section_no"],
                "section_title": sec_info["title"],
                "section_icon": sec_info["icon"],
                "pub_date": pub_date_str,
                "pub_ts": int(dt_utc.timestamp()),
                "pub_kst": dt_kst.strftime("%Y-%m-%d %H:%M"),
                "age_hours": round(max(0.0, age_hours), 1),
                "is_official": is_official,
            }
        )

    return articles


def fetch_complete_lead_from_page(url: str, is_kr: bool) -> str:
    """
    Fetch the first complete body sentence directly from a direct publisher URL
    (skips Google News redirect links). Retries once with 8s timeout to avoid
    transient drops and prioritizes article body containers over header promos.
    """
    if not url or "news.google.com" in url:
        return ""
    raw = ""
    for attempt in range(2):
        try:
            req = urllib.request.Request(url, headers=UA_HEADERS)
            with urllib.request.urlopen(req, timeout=8) as resp:
                raw = resp.read(350000).decode("utf-8", errors="ignore")
            if raw:
                break
        except Exception:
            if attempt == 0:
                time.sleep(0.4)
    if not raw:
        return ""

    # Narrow down to article body start when present to avoid header/sidebar promos
    body_slice = raw
    for marker in (
        'id="article-view-content-div"',
        'class="news_cnt_detail_wrap"',
        'id="articleBody"',
        'class="article-body"',
        "<article",
    ):
        pos = raw.find(marker)
        if pos != -1:
            body_slice = raw[pos:]
            break

    paragraphs = re.findall(r"<p[^>]*>(.*?)</p>", body_slice, re.S)
    skip_words = (
        "cookie", "javascript", "subscribe", "sign in", "all rights reserved",
        "copyright", "매일경제", "무단 전재", "재배포 금지", "기자 =", "특파원 =",
        "로그인", "구독", "ai 비서", "newsletter", "privacy policy",
        "internet explorer", "최신 브라우저", "브라우저", "권장",
        "free account", "hourly updates", "some blends", "create a free",
        "k-드라마", "인기 요인", "고용 정책은",
    )

    for raw_p in paragraphs:
        p = clean_html(raw_p)
        if len(p) < (35 if is_kr else 45):
            continue
        p_low = p.lower()
        if any(sw in p_low for sw in skip_words):
            continue
        if p.endswith("?"):
            continue
        if is_kr and not has_hangul(p):
            continue
        cand = extract_complete_sentences(p, min_first=40, max_chars=240, require_hangul=is_kr)
        if cand and not cand.endswith("?"):
            return cand

    return ""


def _needs_page_lead(lead_raw: str, is_kr: bool) -> bool:
    if not lead_raw or len(lead_raw.strip()) < 25:
        return True
    # If RSS description already yields at least one complete sentence, prefer it over HTML scraping
    extracted = extract_complete_sentences(lead_raw, min_first=35, max_chars=260, require_hangul=is_kr)
    return not bool(extracted)


def _title_dedup_key(title: str) -> str:
    t = re.sub(r"^(?:\[[^\]]+\]\s*|Watch:\s*|Live(?:\s+Q&A)?:\s*)+", "", title, flags=re.I)
    return re.sub(r"[^a-zA-Z0-9가-힣]", "", t).lower()


def _meaningful_tokens(title: str) -> Set[str]:
    cleaned = re.sub(r"[^a-zA-Z0-9가-힣\s]", " ", title.lower())
    return {w for w in cleaned.split() if len(w) >= 2 and w not in STOPWORDS}


def are_articles_similar(art1: Dict[str, Any], art2: Dict[str, Any]) -> bool:
    """Check if two articles report on the same concrete event without over-merging."""
    t1 = re.sub(r"[^a-zA-Z0-9가-힣\s]", " ", art1["title_raw"]).lower()
    t2 = re.sub(r"[^a-zA-Z0-9가-힣\s]", " ", art2["title_raw"]).lower()

    if SequenceMatcher(None, t1, t2).ratio() >= 0.55:
        return True

    w1 = _meaningful_tokens(art1["title_raw"])
    w2 = _meaningful_tokens(art2["title_raw"])
    if not w1 or not w2:
        return False

    common = w1.intersection(w2)
    union_len = len(w1.union(w2))
    jaccard = len(common) / union_len if union_len else 0.0

    if len(common) >= 3 and jaccard >= 0.35:
        return True
    if len(common) >= 2 and jaccard >= 0.45:
        return True
    return False


def cluster_similar_articles(articles: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Cluster similar articles under a master while keeping only distinct-publisher links."""
    clusters: List[Dict[str, Any]] = []
    for art in articles:
        matched = None
        for c in clusters:
            if are_articles_similar(c, art):
                matched = c
                break
        if matched:
            matched.setdefault("related_raw", []).append(art)
        else:
            art["related_raw"] = []
            clusters.append(art)
    return clusters


def select_diverse_clusters(
    clustered: List[Dict[str, Any]],
    max_items: int = 6,
    max_per_publisher: int = 2,
) -> List[Dict[str, Any]]:
    """Enforce publisher diversity quota so no single outlet dominates a section."""
    selected: List[Dict[str, Any]] = []
    pub_counts: Dict[str, int] = {}
    deferred: List[Dict[str, Any]] = []

    for c in clustered:
        pub = c.get("source", "Unknown")
        if pub_counts.get(pub, 0) < max_per_publisher:
            selected.append(c)
            pub_counts[pub] = pub_counts.get(pub, 0) + 1
            if len(selected) >= max_items:
                return selected
        else:
            deferred.append(c)

    for c in deferred:
        selected.append(c)
        if len(selected) >= max_items:
            break
    return selected


def crawl_and_process_news(
    score_threshold: Optional[int] = None,
    max_items_per_category: int = 6,
) -> List[Dict[str, Any]]:
    """Run the 2-track fresh news pipeline and return translated, clustered items."""
    global KEYWORDS_CFG
    KEYWORDS_CFG = load_keywords_config()
    threshold = score_threshold if score_threshold is not None else KEYWORDS_CFG.get("score_threshold", 20)

    swell_patterns = [_compile_keyword_regex(k) for k in KEYWORDS_CFG.get("swell_keywords", DEFAULT_SWELL_KEYWORDS) if k.strip()]
    impact_patterns = [_compile_keyword_regex(k) for k in KEYWORDS_CFG.get("impact_keywords", DEFAULT_IMPACT_KEYWORDS) if k.strip()]

    disabled_domains, disabled_names, custom_sources = load_sources_preferences()

    now_utc = datetime.now(timezone.utc)
    now_kst = now_utc.astimezone(KST)
    is_weekend_or_mon = now_kst.weekday() in (6, 0)
    when_clause = "when:3d" if is_weekend_or_mon else "when:2d"
    max_age_hours = 78.0 if is_weekend_or_mon else 48.0

    raw_articles: List[Dict[str, Any]] = []
    seen_titles: Set[str] = set()
    seen_urls: Set[str] = set()

    def _ingest(items: List[Dict[str, Any]]) -> None:
        for it in items:
            t_key = _title_dedup_key(it["title_raw"])
            u_key = it["original_url"]
            if not t_key or t_key in seen_titles or u_key in seen_urls:
                continue
            seen_titles.add(t_key)
            seen_urls.add(u_key)
            raw_articles.append(it)

    # Track 1: Official RSS Feeds (preferred for real leads and direct URLs)
    for feed in OFFICIAL_RSS_FEEDS:
        items = _fetch_single_feed(
            feed_url=feed["url"],
            default_source=feed["source"],
            feed_domain=feed["domain"],
            is_official=True,
            now_utc=now_utc,
            max_age_hours=max_age_hours,
            disabled_domains=disabled_domains,
            disabled_names=disabled_names,
        )
        _ingest(items)
        time.sleep(0.05)

    # Track 2: Google News RSS Supplemental Queries + Custom Sources
    gnews_tasks = list(GNEWS_QUERIES)
    for cs in custom_sources:
        gnews_tasks.append(
            {
                "name": cs["name"],
                "query": f"site:{cs['domain']}",
                "lang": cs["lang"],
            }
        )

    for task in gnews_tasks:
        locale = "hl=ko&gl=KR&ceid=KR:ko" if task.get("lang") == "ko" else "hl=en-US&gl=US&ceid=US:en"
        q_full = f"{task['query']} {when_clause}"
        feed_url = f"https://news.google.com/rss/search?q={urllib.parse.quote(q_full)}&{locale}"
        items = _fetch_single_feed(
            feed_url=feed_url,
            default_source=task["name"],
            feed_domain="",
            is_official=False,
            now_utc=now_utc,
            max_age_hours=max_age_hours,
            disabled_domains=disabled_domains,
            disabled_names=disabled_names,
        )
        _ingest(items)
        time.sleep(0.06)

    # Score & rank with freshness boost
    scored_articles: List[Dict[str, Any]] = []
    for art in raw_articles:
        score, badge_label, badge_class = calculate_importance_score(
            art["title_raw"], art["lead_raw"], art["source"], swell_patterns, impact_patterns
        )
        if score >= threshold:
            freshness_bonus = 15 if art["age_hours"] <= 24.0 else (5 if art["age_hours"] <= 36.0 else 0)
            lead_bonus = 16 if (art["is_official"] and len(art.get("lead_raw", "")) >= 30) else 0
            scored_articles.append(
                {
                    **art,
                    "importance_score": score,
                    "rank_score": score + freshness_bonus + lead_bonus,
                    "badge_label": badge_label,
                    "badge_class": badge_class,
                }
            )

    categorized: Dict[str, List[Dict[str, Any]]] = {cat: [] for cat in SECTION_DEFINITIONS}
    for art in scored_articles:
        categorized[art["category"]].append(art)

    final_clusters_by_cat: Dict[str, List[Dict[str, Any]]] = {}
    for cat, arts in categorized.items():
        # Prefer official feeds slightly when rank_score ties so genuine leads win master slot
        arts.sort(key=lambda x: (x["rank_score"], 1 if x["is_official"] else 0, x["pub_ts"]), reverse=True)
        clustered = cluster_similar_articles(arts)
        final_clusters_by_cat[cat] = select_diverse_clusters(
            clustered, max_items=max_items_per_category, max_per_publisher=2
        )

    total_clusters = sum(len(v) for v in final_clusters_by_cat.values())
    print(f"\nProcessing and translating {total_clusters} fresh topic clusters (window={when_clause})...")

    def _extract_korean_summary_for_article(art: Dict[str, Any], target_title_ko: str) -> str:
        art_title = art["title_raw"]
        art_lead = art.get("lead_raw", "")
        art_is_kr = has_hangul(art_title)
        if _needs_page_lead(art_lead, art_is_kr):
            page_lead = fetch_complete_lead_from_page(art["original_url"], art_is_kr)
            if page_lead:
                art_lead = page_lead
        if not art_is_kr:
            en_clean = extract_complete_sentences(art_lead, min_first=45, max_chars=260, require_hangul=False) if art_lead else ""
            raw_ko = translate_to_korean(en_clean) if en_clean else ""
        else:
            raw_ko = art_lead
        return clean_lead_summary(target_title_ko, raw_ko, art["source"])

    final_news: List[Dict[str, Any]] = []
    for cat, clusters in final_clusters_by_cat.items():
        for master in clusters:
            title_raw = master["title_raw"]
            is_kr = has_hangul(title_raw)

            if not is_kr:
                title_ko = translate_to_korean(title_raw)
                title_en = title_raw
                translated_url = get_google_translated_url(master["original_url"])
            else:
                title_ko = title_raw
                title_en = ""
                translated_url = master["original_url"]

            summary_ko = _extract_korean_summary_for_article(master, title_ko)
            if not summary_ko:
                for rel in master.get("related_raw", []):
                    sibling_sum = _extract_korean_summary_for_article(rel, title_ko)
                    if sibling_sum:
                        summary_ko = sibling_sum
                        break
            tags = extract_topic_tags(title_ko, title_en, summary_ko)

            # Distinct-publisher related articles (never repeat master's source or duplicate same source)
            related_articles: List[Dict[str, str]] = []
            seen_rel_sources: Set[str] = {master["source"].lower()}
            for rel in master.get("related_raw", []):
                rel_src_low = rel["source"].lower()
                if rel_src_low in seen_rel_sources:
                    continue
                seen_rel_sources.add(rel_src_low)

                rel_title_raw = rel["title_raw"]
                if not has_hangul(rel_title_raw):
                    rel_title_ko = translate_to_korean(rel_title_raw)
                    rel_trans_url = get_google_translated_url(rel["original_url"])
                else:
                    rel_title_ko = rel_title_raw
                    rel_trans_url = rel["original_url"]

                related_articles.append(
                    {
                        "source": rel["source"],
                        "title_ko": rel_title_ko,
                        "original_url": rel["original_url"],
                        "translated_url": rel_trans_url,
                    }
                )
                time.sleep(0.03)
                if len(related_articles) >= 3:
                    break

            final_news.append(
                {
                    "source": master["source"],
                    "title_ko": title_ko,
                    "title_en": title_en,
                    "summary_ko": summary_ko,
                    "tags": tags,
                    "original_url": master["original_url"],
                    "translated_url": translated_url,
                    "category": cat,
                    "section_no": master["section_no"],
                    "section_title": master["section_title"],
                    "section_icon": master["section_icon"],
                    "importance_score": master["importance_score"],
                    "rank_score": master["rank_score"],
                    "badge_label": master["badge_label"],
                    "badge_class": master["badge_class"],
                    "pub_date": master["pub_date"],
                    "pub_ts": master["pub_ts"],
                    "pub_kst": master["pub_kst"],
                    "age_hours": master["age_hours"],
                    "related_articles": related_articles,
                    "crawled_at": datetime.now(KST).strftime("%Y-%m-%d %H:%M:%S"),
                }
            )
            time.sleep(0.04)

    final_news.sort(key=lambda x: (-x["rank_score"], x["section_no"]))
    return final_news


if __name__ == "__main__":
    news = crawl_and_process_news()
    for n in news:
        rel_info = f" (+{len(n['related_articles'])})" if n.get("related_articles") else ""
        print(f"[{n['section_icon']} {n['badge_label']}] [{n['source']} · {n['age_hours']}h] {n['title_ko']}{rel_info}")
