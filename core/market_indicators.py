"""
Market Indicators Collector for Global Macro Briefing (v3.0).
Collects 19 key macro indicators across 3 groups (macro, us_market, korea_market)
with Core-9 priority flags, accurate 1-day close comparisons, TGA Closing Balance
filtering, and Naver Mobile Bond JSON API integration.
"""

import json
import re
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, List

KST = timezone(timedelta(hours=9))

UA_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
    )
}

CORE_INDICATOR_IDS = [
    "us10y",
    "kr_bond10y",
    "usdkrw",
    "tga",
    "gold",
    "usdjpy",
    "sp500",
    "sox",
    "kospi",
]

INDICATOR_GROUPS = {
    "macro": {
        "title": "🌐 글로벌 거시 & 유동성 핵심 지표",
        "desc": "미국 단기·10년·30년 국채, 달러인덱스, 달러/엔, 금, 유가, 비트코인, TGA 잔고 (9종)",
    },
    "us_market": {
        "title": "🇺🇸 미국 증시 & 반도체 / 변동성",
        "desc": "S&P 500, 나스닥 100, 필라델피아 반도체 지수, VIX 공포지수 (4종)",
    },
    "korea_market": {
        "title": "🇰🇷 한국 증시 & 금융 지표",
        "desc": "원/달러 환율(1·3년 평균선), 코스피, 코스닥, 국고채 3년·10년, MSCI 한국 ETF (6종)",
    },
}

INDICATOR_CONFIGS = [
    # -------------------------------------------------------------
    # 1. 글로벌 거시 & 유동성 지표 (Macro - 9종)
    # -------------------------------------------------------------
    {
        "id": "us_short",
        "symbol": "^IRX",
        "name_ko": "미국 단기 국채 금리 (13주)",
        "name_short": "미 단기국채(13주)",
        "name_en": "US 13W T-Bill",
        "group": "macro",
        "unit": "%",
        "format": "{:.3f}%",
        "description": "단기 무위험 금리 및 연준 기준금리 기대치를 가장 빠르게 반영하는 단기채 지표",
    },
    {
        "id": "us10y",
        "symbol": "^TNX",
        "name_ko": "미국 10년물 국채 금리",
        "name_short": "미 10년물 국채",
        "name_en": "US 10Y Yield",
        "group": "macro",
        "unit": "%",
        "has_yield_signal": True,
        "format": "{:.3f}%",
        "description": "글로벌 무위험 금리 벤치마크 — 4.5% 주의, 5.0% 돌파 시 경계 경보",
    },
    {
        "id": "us30y",
        "symbol": "^TYX",
        "name_ko": "미국 30년물 국채 금리",
        "name_short": "미 30년물 국채",
        "name_en": "US 30Y Yield",
        "group": "macro",
        "unit": "%",
        "format": "{:.3f}%",
        "description": "초장기 채권 금리, 미국 재정적자 및 기간 프리미엄 바로미터",
    },
    {
        "id": "dxy",
        "symbol": "DX-Y.NYB",
        "name_ko": "달러 인덱스 (DXY)",
        "name_short": "달러 인덱스",
        "name_en": "US Dollar Index",
        "group": "macro",
        "unit": "pt",
        "format": "{:.2f} pt",
        "description": "주요 6개국 통화 대비 달러화 가치",
    },
    {
        "id": "usdjpy",
        "symbol": "JPY=X",
        "name_ko": "달러 / 엔 환율 (USD/JPY)",
        "name_short": "달러 / 엔",
        "name_en": "USD / JPY",
        "group": "macro",
        "unit": "엔",
        "format": "{:,.2f}엔",
        "description": "엔 캐리 트레이드 청산 리스크 및 일본은행(BOJ) 통화정책 바로미터",
    },
    {
        "id": "gold",
        "symbol": "GC=F",
        "name_ko": "국제 금 시세 (선물)",
        "name_short": "국제 금 (선물)",
        "name_en": "Gold Futures",
        "group": "macro",
        "unit": "$",
        "format": "${:,.2f}",
        "description": "인플레이션 헤지 및 대표 안전자산, 실질금리 역방향 흐름",
    },
    {
        "id": "wti",
        "symbol": "CL=F",
        "name_ko": "국제 유가 (WTI 원유)",
        "name_short": "WTI 원유",
        "name_en": "WTI Crude Oil",
        "group": "macro",
        "unit": "$",
        "format": "${:.2f}",
        "description": "헤드라인 인플레이션 및 원자재 물가 압력 지표",
    },
    {
        "id": "btc",
        "symbol": "BTC-USD",
        "name_ko": "비트코인 (BTC)",
        "name_short": "비트코인 (BTC)",
        "name_en": "Bitcoin",
        "group": "macro",
        "unit": "$",
        "format": "${:,.0f}",
        "description": "글로벌 위험자산 선호도 및 잉여 유동성 측정 지표",
    },
    {
        "id": "tga",
        "symbol": "TGA",
        "name_ko": "미 재무부 TGA 현금 잔고",
        "name_short": "미 재무부 TGA",
        "name_en": "US Treasury General Account",
        "group": "macro",
        "unit": "$",
        "is_tga": True,
        "format": "${:,.1f}B",
        "description": "미 재무부 유동성 탄약고 (잔고 방출=유동성 공급, 충전=유동성 흡수)",
    },
    # -------------------------------------------------------------
    # 2. 미국 증시 & 변동성 (US Market - 4종)
    # -------------------------------------------------------------
    {
        "id": "sp500",
        "symbol": "^GSPC",
        "name_ko": "S&P 500 지수",
        "name_short": "S&P 500",
        "name_en": "S&P 500",
        "group": "us_market",
        "unit": "pt",
        "format": "{:,.2f}",
        "description": "미국 대형주 대표 벤치마크 및 글로벌 주식 투자 심리",
    },
    {
        "id": "nasdaq",
        "symbol": "^NDX",
        "name_ko": "나스닥 100 지수",
        "name_short": "나스닥 100",
        "name_en": "Nasdaq 100",
        "group": "us_market",
        "unit": "pt",
        "format": "{:,.2f}",
        "description": "빅테크 및 성장주 중심의 글로벌 기술주 지표",
    },
    {
        "id": "sox",
        "symbol": "^SOX",
        "name_ko": "필라델피아 반도체 지수",
        "name_short": "필라 반도체",
        "name_en": "PHLX Semiconductor",
        "group": "us_market",
        "unit": "pt",
        "format": "{:,.2f}",
        "description": "글로벌 AI/반도체 밸류체인 및 삼성전자/SK하이닉스 외국인 수급 직결",
    },
    {
        "id": "vix",
        "symbol": "^VIX",
        "name_ko": "VIX 변동성 지수 (공포지수)",
        "name_short": "VIX 공포지수",
        "name_en": "CBOE Volatility",
        "group": "us_market",
        "unit": "pt",
        "format": "{:.2f}",
        "description": "월가 S&P500 옵션 내재 변동성 및 투자자 공포/탐욕 심리",
    },
    # -------------------------------------------------------------
    # 3. 한국 증시 & 금융 지표 (Korea Market - 6종)
    # -------------------------------------------------------------
    {
        "id": "usdkrw",
        "symbol": "KRW=X",
        "name_ko": "달러 / 원 환율",
        "name_short": "달러 / 원",
        "name_en": "USD / KRW",
        "group": "korea_market",
        "unit": "원",
        "has_fx_averages": True,
        "format": "{:,.1f}원",
        "description": "원화 가치 및 외국인 수급 핵심 변수 (1년·3년 평균선 비교 제공)",
    },
    {
        "id": "kospi",
        "symbol": "^KS11",
        "name_ko": "코스피 종합지수 (KOSPI)",
        "name_short": "코스피",
        "name_en": "KOSPI Composite",
        "group": "korea_market",
        "unit": "pt",
        "format": "{:,.2f}",
        "description": "국내 유가증권시장 대표 벤치마크",
    },
    {
        "id": "kosdaq",
        "symbol": "^KQ11",
        "name_ko": "코스닥 종합지수 (KOSDAQ)",
        "name_short": "코스닥",
        "name_en": "KOSDAQ Composite",
        "group": "korea_market",
        "unit": "pt",
        "format": "{:,.2f}",
        "description": "국내 IT·바이오·중소형 성장주 대표 벤치마크",
    },
    {
        "id": "kr_bond3y",
        "symbol": "KR 3Y",
        "name_ko": "한국 국고채 3년물 금리",
        "name_short": "한 국고채 3년",
        "name_en": "Korea Treasury 3Y",
        "group": "korea_market",
        "unit": "%",
        "is_kr_bond": True,
        "format": "{:.3f}%",
        "description": "국내 채권시장 단기 기준물, 한국은행 통화정책 벤치마크",
    },
    {
        "id": "kr_bond10y",
        "symbol": "KR 10Y",
        "name_ko": "한국 국고채 10년물 금리",
        "name_short": "한 국고채 10년",
        "name_en": "Korea Treasury 10Y",
        "group": "korea_market",
        "unit": "%",
        "is_kr_bond10y": True,
        "has_kr_yield_signal": True,
        "format": "{:.3f}%",
        "description": "국내 장기 무위험 금리 벤치마크 (4.0% 경계 / 4.5% 대피 / 5.0% 위기)",
    },
    {
        "id": "ewy",
        "symbol": "EWY",
        "name_ko": "MSCI 한국 ETF (EWY)",
        "name_short": "MSCI 한국 ETF",
        "name_en": "iShares MSCI S.Korea",
        "group": "korea_market",
        "unit": "$",
        "format": "${:.2f}",
        "description": "뉴욕 야간 외국인 한국물 거래 (익일 코스피 시초가 선행 지표)",
    },
]


def _now_kst_str() -> str:
    return datetime.now(KST).strftime("%Y-%m-%d %H:%M:%S")


def _format_value(fmt: str, value: float, unit: str) -> str:
    try:
        return fmt.format(value)
    except Exception:
        return f"{value} {unit}"


def _base_item(cfg: Dict[str, Any], chart_url: str) -> Dict[str, Any]:
    return {
        **cfg,
        "is_core": cfg["id"] in CORE_INDICATOR_IDS,
        "price": 0.0,
        "previous_close": 0.0,
        "change": 0.0,
        "change_percent": 0.0,
        "display_price": "--",
        "prev_display": "--",
        "status": "flat",
        "data_ok": False,
        "history": [],
        "chart_url": chart_url,
        "updated_at": _now_kst_str(),
    }


def get_yield_signal(yield_val: float) -> Dict[str, str]:
    """Return US 10Y Yield Traffic Light Signal Badge."""
    if yield_val < 4.20:
        return {"level": "safe", "tag": "🟢 안정 (<4.2%)", "desc": "성장주 및 글로벌 유동성 우호"}
    if yield_val < 4.50:
        return {"level": "normal", "tag": "🟡 적정 (4.2~4.5%)", "desc": "중립 금리 수준"}
    if yield_val < 5.00:
        return {"level": "warn", "tag": "🟠 주의 (4.5~5.0%)", "desc": "주식 밸류에이션 부담 & 환율 상승 압력"}
    return {"level": "alert", "tag": "🔴 경계 (5.0%+)", "desc": "신흥국 자산 타격 & 부채 이자부담 임계선"}


def get_kr_yield_signal(yield_val: float) -> Dict[str, str]:
    """Return Korean 10Y Treasury Yield Traffic Light Signal Badge."""
    if yield_val < 4.00:
        return {"level": "safe", "tag": "🟢 안정 (<4.0%)", "desc": "정상 채권 금리 구간"}
    if yield_val < 4.50:
        return {"level": "normal", "tag": "🟡 경계 (4.0~4.5%)", "desc": "외환·채권 시장 경계 구간"}
    if yield_val < 5.00:
        return {"level": "warn", "tag": "🟠 대피 (4.5~5.0%)", "desc": "외국인 자본 유출 주의"}
    return {"level": "alert", "tag": "🔴 위기 (5.0%+)", "desc": "시스템 리스크 대응 구간"}


def fetch_tga_data(cfg: Dict[str, Any]) -> Dict[str, Any]:
    """Fetch US Treasury General Account (TGA) Closing Balance from FiscalData API."""
    filter_expr = urllib.parse.quote("account_type:eq:Treasury General Account (TGA) Closing Balance")
    url = (
        "https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/"
        f"accounting/dts/operating_cash_balance?filter={filter_expr}&sort=-record_date&page[size]=10"
    )
    chart_url = "https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance"
    item = _base_item(cfg, chart_url)

    try:
        req = urllib.request.Request(url, headers=UA_HEADERS)
        with urllib.request.urlopen(req, timeout=12) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        records = data.get("data", [])

        closing_rows = []
        for r in records:
            acc_type = (r.get("account_type") or "").strip()
            if "Closing Balance" not in acc_type or "TGA" not in acc_type:
                continue
            val_str = r.get("open_today_bal")
            if not val_str or val_str == "null":
                continue
            try:
                closing_rows.append((r.get("record_date", ""), round(float(val_str) / 1000.0, 1)))
            except ValueError:
                continue

        if closing_rows:
            # records came sorted descending by record_date
            closing_rows.reverse()
            latest_date, cur_bal = closing_rows[-1]
            prev_bal = closing_rows[-2][1] if len(closing_rows) >= 2 else cur_bal
            change = round(cur_bal - prev_bal, 1)
            change_pct = round((change / prev_bal) * 100, 2) if prev_bal > 0 else 0.0

            item["price"] = cur_bal
            item["previous_close"] = prev_bal
            item["change"] = change
            item["change_percent"] = change_pct
            item["display_price"] = f"${cur_bal:,.1f}B"
            item["prev_display"] = f"${prev_bal:,.1f}B"
            item["record_date"] = latest_date
            item["status"] = "up" if change > 0 else ("down" if change < 0 else "flat")
            item["history"] = [v for _, v in closing_rows[-7:]]
            item["data_ok"] = True
    except Exception as e:
        print(f"[Warning] Failed to fetch TGA: {e}")

    return item


def fetch_usd_krw_averages() -> Dict[str, float]:
    """Calculate 1-Year and 3-Year historical average USD/KRW from Yahoo Finance."""
    url = "https://query1.finance.yahoo.com/v8/finance/chart/KRW%3DX?range=3y&interval=1wk"
    try:
        req = urllib.request.Request(url, headers=UA_HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        closes = [
            float(c)
            for c in data["chart"]["result"][0]["indicators"]["quote"][0]["close"]
            if c is not None
        ]
        if len(closes) >= 52:
            avg_1y = round(sum(closes[-52:]) / len(closes[-52:]), 1)
            avg_3y = round(sum(closes) / len(closes), 1)
            return {"avg_1y": avg_1y, "avg_3y": avg_3y}
    except Exception as e:
        print(f"[Warning] Failed to calculate FX averages: {e}")
    return {}


def _fetch_naver_mobile_bond(reuters_code: str) -> Dict[str, Any]:
    """Fetch Korean Treasury bond prices from Naver Mobile Stock JSON API."""
    api_url = (
        "https://m.stock.naver.com/front-api/marketIndex/prices"
        f"?category=bond&reutersCode={urllib.parse.quote(reuters_code)}&page=1"
    )
    req = urllib.request.Request(api_url, headers=UA_HEADERS)
    with urllib.request.urlopen(req, timeout=10) as resp:
        data = json.loads(resp.read().decode("utf-8"))

    rows = data.get("result") or []
    if not rows:
        raise ValueError(f"Empty Naver bond result for {reuters_code}")

    cur = float(str(rows[0]["closePrice"]).replace(",", ""))
    if len(rows) >= 2:
        prev = float(str(rows[1]["closePrice"]).replace(",", ""))
        chg = round(cur - prev, 3)
        pct = round((chg / prev) * 100, 2) if prev > 0 else 0.0
    else:
        fluct = float(str(rows[0].get("fluctuations", "0")).replace(",", ""))
        ftype = (rows[0].get("fluctuationsType") or {}).get("name", "")
        chg = -fluct if ftype == "FALLING" else fluct
        prev = round(cur - chg, 3)
        pct = round((chg / prev) * 100, 2) if prev > 0 else 0.0

    hist = []
    for r in reversed(rows[:7]):
        try:
            hist.append(round(float(str(r["closePrice"]).replace(",", "")), 3))
        except (KeyError, ValueError):
            continue

    return {
        "price": cur,
        "previous_close": prev,
        "change": chg,
        "change_percent": pct,
        "history": hist,
        "record_date": (rows[0].get("localTradedAt") or "")[:10],
    }


def _fetch_investing_bond(slug: str) -> Dict[str, Any]:
    """Secondary fallback scraper for Korean bond yield from Investing.com."""
    url = f"https://kr.investing.com/rates-bonds/{slug}"
    req = urllib.request.Request(url, headers=UA_HEADERS)
    with urllib.request.urlopen(req, timeout=10) as resp:
        html = resp.read().decode("utf-8", errors="ignore")

    price_m = re.search(r'data-test="instrument-price-last">([^<]+)<', html)
    if not price_m:
        raise ValueError(f"Investing price not found for {slug}")

    chg_m = re.search(r'data-test="instrument-price-change">([^<]+)<', html)
    pct_m = re.search(r'data-test="instrument-price-change-percent">\(([^<]+)\)<', html)

    cur = float(price_m.group(1).replace(",", "").strip())
    chg = float(chg_m.group(1).replace(",", "").strip()) if chg_m else 0.0
    pct_str = pct_m.group(1).replace("%", "").replace("+", "").replace(",", "").strip() if pct_m else "0"
    pct = float(pct_str) if pct_str else 0.0

    return {
        "price": cur,
        "previous_close": round(cur - chg, 3),
        "change": round(chg, 3),
        "change_percent": round(pct, 2),
        "history": [],
    }


def _fetch_kr_bond_common(cfg: Dict[str, Any], reuters_code: str, investing_slug: str) -> Dict[str, Any]:
    chart_url = f"https://m.stock.naver.com/marketindex/bond/{reuters_code}"
    item = _base_item(cfg, chart_url)
    parsed = None

    try:
        parsed = _fetch_naver_mobile_bond(reuters_code)
    except Exception as e:
        print(f"[Warning] Naver Mobile bond failed for {reuters_code}: {e}")
        try:
            parsed = _fetch_investing_bond(investing_slug)
            item["chart_url"] = f"https://kr.investing.com/rates-bonds/{investing_slug}"
        except Exception as e2:
            print(f"[Warning] Investing fallback failed for {investing_slug}: {e2}")

    if parsed:
        cur = parsed["price"]
        prev = parsed["previous_close"]
        chg = parsed["change"]
        pct = parsed["change_percent"]
        item["price"] = cur
        item["previous_close"] = prev
        item["change"] = chg
        item["change_percent"] = pct
        item["display_price"] = _format_value(cfg["format"], cur, cfg["unit"])
        item["prev_display"] = _format_value(cfg["format"], prev, cfg["unit"])
        item["status"] = "up" if chg > 0.0001 else ("down" if chg < -0.0001 else "flat")
        item["history"] = parsed.get("history", [])
        if parsed.get("record_date"):
            item["record_date"] = parsed["record_date"]
        item["data_ok"] = True
        if cfg.get("has_kr_yield_signal"):
            item["yield_signal"] = get_kr_yield_signal(cur)

    return item


def fetch_korean_bond_data(cfg: Dict[str, Any]) -> Dict[str, Any]:
    """Fetch Korean 3-Year Treasury Bond Yield."""
    return _fetch_kr_bond_common(cfg, "KR3YT=RR", "south-korea-3-year-bond-yield")


def fetch_korean_bond10y_data(cfg: Dict[str, Any]) -> Dict[str, Any]:
    """Fetch Korean 10-Year Treasury Bond Yield with traffic light signal."""
    return _fetch_kr_bond_common(cfg, "KR10YT=RR", "south-korea-10-year-bond-yield")


def fetch_single_ticker(cfg: Dict[str, Any]) -> Dict[str, Any]:
    """Fetch chart data for a single symbol from Yahoo Finance API (true 1-day prev close)."""
    if cfg.get("is_tga"):
        return fetch_tga_data(cfg)
    if cfg.get("is_kr_bond10y"):
        return fetch_korean_bond10y_data(cfg)
    if cfg.get("is_kr_bond"):
        return fetch_korean_bond_data(cfg)

    symbol = cfg["symbol"]
    chart_symbol = urllib.parse.quote(symbol)
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{chart_symbol}?range=5d&interval=1d"
    item = _base_item(cfg, f"https://finance.yahoo.com/quote/{chart_symbol}/")

    try:
        req = urllib.request.Request(url, headers=UA_HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        result = data.get("chart", {}).get("result", [])
        if not result:
            return item

        meta = result[0].get("meta", {})
        quote = result[0].get("indicators", {}).get("quote", [{}])[0]
        raw_closes = quote.get("close", [])
        valid_closes = [round(float(c), 4) for c in raw_closes if c is not None]

        current_price = meta.get("regularMarketPrice")
        if current_price is None and valid_closes:
            current_price = valid_closes[-1]
        if current_price is None:
            return item
        current_price = float(current_price)

        # Resolve TRUE previous trading day close (avoid 5d chartPreviousClose bug)
        prev_close = meta.get("previousClose")
        if prev_close is not None and float(prev_close) > 0:
            prev_close = float(prev_close)
        elif len(valid_closes) >= 2:
            # If the last daily bar matches current price (after close), [-2] is yesterday's close.
            # If intraday differs slightly, [-2] is still the prior completed session close in 1d bars.
            prev_close = float(valid_closes[-2])
        else:
            fallback_prev = meta.get("chartPreviousClose")
            prev_close = float(fallback_prev) if fallback_prev else None

        item["price"] = current_price
        item["display_price"] = _format_value(cfg["format"], current_price, cfg["unit"])
        item["history"] = valid_closes[-5:]
        item["data_ok"] = True

        if prev_close and prev_close > 0:
            change = current_price - prev_close
            change_pct = (change / prev_close) * 100.0
            item["previous_close"] = round(prev_close, 4)
            item["prev_display"] = _format_value(cfg["format"], prev_close, cfg["unit"])
            item["change"] = round(change, 4)
            item["change_percent"] = round(change_pct, 2)
            if change > 0.0001:
                item["status"] = "up"
            elif change < -0.0001:
                item["status"] = "down"
            else:
                item["status"] = "flat"

        if cfg.get("has_fx_averages"):
            fx_avg = fetch_usd_krw_averages()
            if fx_avg:
                item["fx_averages"] = fx_avg

        if cfg.get("has_yield_signal"):
            item["yield_signal"] = get_yield_signal(current_price)

    except Exception as e:
        print(f"[Warning] Failed to fetch {symbol}: {e}")

    return item


def fetch_all_market_indicators() -> List[Dict[str, Any]]:
    """Fetch all 19 macro indicators across the 3 groups in exact specified order."""
    results = []
    for cfg in INDICATOR_CONFIGS:
        results.append(fetch_single_ticker(cfg))
        time.sleep(0.08)
    return results


if __name__ == "__main__":
    for ind in fetch_all_market_indicators():
        print(
            f"[{ind['group']}] {ind['name_short']} ({ind['symbol']}): "
            f"{ind['display_price']} | {ind['change_percent']:+.2f}% | ok={ind['data_ok']}"
        )
