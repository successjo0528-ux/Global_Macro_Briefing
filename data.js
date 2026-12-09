window.__BRIEFING_DATA__ = {
  "metadata": {
    "title": "글로벌 매크로 & 경제 모닝 브리핑",
    "updated_at": "2026-12-10 05:02:08",
    "date_str": "2026년 12월 10일 (목)",
    "indicator_count": 19,
    "news_count": 25
  },
  "indicators": [
    {
      "id": "us_short",
      "symbol": "^IRX",
      "name_ko": "미국 단기 국채 금리 (13주)",
      "name_en": "US 13W T-Bill",
      "group": "macro",
      "unit": "%",
      "format": "{:.3f}%",
      "description": "단기 무위험 금리 및 연준의 기준금리 방향성을 가장 빠르게 선반영하는 단기채 지표",
      "price": 4.245,
      "previous_close": 4.207,
      "change": 0.038,
      "change_percent": 0.9,
      "display_price": "4.245%",
      "status": "up",
      "history": [
        4.207,
        4.215,
        4.213,
        4.218,
        4.232,
        4.247,
        4.245
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EIRX/",
      "updated_at": "2026-12-09 20:00:43"
    },
    {
      "id": "us10y",
      "symbol": "^TNX",
      "name_ko": "미국 10년물 국채 금리",
      "name_en": "US 10Y Yield",
      "group": "macro",
      "unit": "%",
      "has_yield_signal": true,
      "format": "{:.3f}%",
      "description": "글로벌 무위험 금리 벤치마크, 밸류에이션 및 유동성 바로미터 (5% 돌파 시 경계 경보)",
      "price": 4.941,
      "previous_close": 5.054,
      "change": -0.113,
      "change_percent": -2.24,
      "display_price": "4.941%",
      "status": "down",
      "history": [
        5.054,
        5.076,
        5.076,
        5.022,
        5.004,
        5.004,
        4.941
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETNX/",
      "updated_at": "2026-12-09 20:00:43",
      "yield_signal": {
        "level": "warn",
        "tag": "🟠 주의 구간 (4.50~5.00%)",
        "desc": "주식 밸류에이션 부담 & 환율 상승 압력"
      }
    },
    {
      "id": "us30y",
      "symbol": "^TYX",
      "name_ko": "미국 30년물 국채 금리",
      "name_en": "US 30Y Yield",
      "group": "macro",
      "unit": "%",
      "format": "{:.3f}%",
      "description": "초장기 채권 금리, 미국의 막대한 재정적자 및 기간 프리미엄(Term Premium) 바로미터",
      "price": 5.308,
      "previous_close": 5.415,
      "change": -0.107,
      "change_percent": -1.98,
      "display_price": "5.308%",
      "status": "down",
      "history": [
        5.415,
        5.425,
        5.418,
        5.378,
        5.366,
        5.367,
        5.308
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETYX/",
      "updated_at": "2026-12-09 20:00:43"
    },
    {
      "id": "dxy",
      "symbol": "DX-Y.NYB",
      "name_ko": "달러 인덱스 (DXY)",
      "name_en": "US Dollar Index",
      "group": "macro",
      "unit": "pt",
      "format": "{:.2f} pt",
      "description": "주요 6개국 통화 대비 달러화 가치 (달러 강세/약세 지표)",
      "price": 104.793,
      "previous_close": 104.84,
      "change": -0.047,
      "change_percent": -0.04,
      "display_price": "104.79 pt",
      "status": "down",
      "history": [
        104.84,
        105.04,
        104.9,
        104.64,
        104.74,
        104.793
      ],
      "chart_url": "https://finance.yahoo.com/quote/DX-Y.NYB/",
      "updated_at": "2026-12-09 20:00:44"
    },
    {
      "id": "usdjpy",
      "symbol": "JPY=X",
      "name_ko": "달러 / 엔 환율 (USD/JPY)",
      "name_en": "USD / JPY",
      "group": "macro",
      "unit": "엔",
      "format": "{:,.2f}엔",
      "description": "엔 캐리 트레이드 청산 리스크 및 일본은행(BOJ) 통화정책 바로미터",
      "price": 161.232,
      "previous_close": 159.611,
      "change": 1.621,
      "change_percent": 1.02,
      "display_price": "161.23엔",
      "status": "up",
      "history": [
        159.611,
        160.71,
        160.578,
        160.935,
        160.74,
        160.332,
        161.232
      ],
      "chart_url": "https://finance.yahoo.com/quote/JPY%3DX/",
      "updated_at": "2026-12-09 20:00:44"
    },
    {
      "id": "gold",
      "symbol": "GC=F",
      "name_ko": "국제 금 시세 (선물)",
      "name_en": "Gold Futures",
      "group": "macro",
      "unit": "$",
      "format": "${:,.2f}",
      "description": "인플레이션 헤지 및 대표 닻(Anchor) 안전자산, 실질금리 역방향 흐름",
      "price": 3796.8,
      "previous_close": 3679.5,
      "change": 117.3,
      "change_percent": 3.19,
      "display_price": "$3,796.80",
      "status": "up",
      "history": [
        3679.5,
        3770.9,
        3783.3,
        3784.8,
        3797.1,
        3796.8
      ],
      "chart_url": "https://finance.yahoo.com/quote/GC%3DF/",
      "updated_at": "2026-12-09 20:00:44"
    },
    {
      "id": "wti",
      "symbol": "CL=F",
      "name_ko": "국제 유가 (WTI 원유)",
      "name_en": "WTI Crude Oil",
      "group": "macro",
      "unit": "$",
      "format": "${:.2f}",
      "description": "헤드라인 인플레이션 시한폭탄 및 원자재 물가 압력 지표",
      "price": 82.11,
      "previous_close": 86.99,
      "change": -4.88,
      "change_percent": -5.61,
      "display_price": "$82.11",
      "status": "down",
      "history": [
        86.99,
        84.36,
        83.15,
        81.59,
        82.29,
        82.11
      ],
      "chart_url": "https://finance.yahoo.com/quote/CL%3DF/",
      "updated_at": "2026-12-09 20:00:44"
    },
    {
      "id": "btc",
      "symbol": "BTC-USD",
      "name_ko": "비트코인 (BTC)",
      "name_en": "Bitcoin",
      "group": "macro",
      "unit": "$",
      "format": "${:,.0f}",
      "description": "글로벌 위험자산 선호도 및 잉여 유동성 측정 지표",
      "price": 49822.5,
      "previous_close": 52760.89,
      "change": -2938.39,
      "change_percent": -5.57,
      "display_price": "$49,822",
      "status": "down",
      "history": [
        52760.891,
        45358.289,
        43018.336,
        46408.949,
        47403.434,
        47297.52,
        49822.5
      ],
      "chart_url": "https://finance.yahoo.com/quote/BTC-USD/",
      "updated_at": "2026-12-09 20:00:46"
    },
    {
      "id": "tga",
      "symbol": "TGA Balance",
      "name_ko": "미 재무부 TGA 현금 잔고",
      "name_en": "US Treasury General Account",
      "group": "macro",
      "unit": "$",
      "is_tga": true,
      "format": "${:,.1f}B",
      "description": "스콧 베센트 재무장관의 유동성 탄약고 (잔고 방출=유동성 공급/주가상승, 충전=유동성 흡수)",
      "price": 871.7,
      "previous_close": 35.0,
      "change": 836.7,
      "change_percent": 0.0,
      "display_price": "$871.7B (약 8,717억$)",
      "status": "up",
      "history": [
        34.1,
        17.7,
        888.1,
        885.7,
        20.9,
        35.0,
        871.7
      ],
      "chart_url": "https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance",
      "updated_at": "2026-12-09 20:00:46"
    },
    {
      "id": "sp500",
      "symbol": "^GSPC",
      "name_ko": "S&P 500 지수",
      "name_en": "S&P 500",
      "group": "us_market",
      "unit": "pt",
      "format": "{:,.2f}",
      "description": "미국 대형주 대표 벤치마크 및 글로벌 주식 투자 심리",
      "price": 7213.24,
      "previous_close": 7344.73,
      "change": -131.49,
      "change_percent": -1.79,
      "display_price": "7,213.24",
      "status": "down",
      "history": [
        7404.2,
        7401.26,
        7405.98,
        7297.07,
        7222.54,
        7257.08,
        7213.24
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EGSPC/",
      "updated_at": "2026-12-09 20:00:46"
    },
    {
      "id": "nasdaq",
      "symbol": "^NDX",
      "name_ko": "나스닥 100 지수",
      "name_en": "Nasdaq 100",
      "group": "us_market",
      "unit": "pt",
      "format": "{:,.2f}",
      "description": "빅테크 및 성장주 중심의 글로벌 기술주 지표",
      "price": 26635.438,
      "previous_close": 27065.43,
      "change": -429.992,
      "change_percent": -1.59,
      "display_price": "26,635.44",
      "status": "down",
      "history": [
        27523.77,
        27367.561,
        27610.99,
        26895.391,
        26454.18,
        26691.381,
        26635.438
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ENDX/",
      "updated_at": "2026-12-09 20:00:46"
    },
    {
      "id": "sox",
      "symbol": "^SOX",
      "name_ko": "필라델피아 반도체 지수",
      "name_en": "PHLX Semiconductor",
      "group": "us_market",
      "unit": "pt",
      "format": "{:,.2f}",
      "description": "글로벌 AI/반도체 밸류체인 및 삼성전자/SK하이닉스 외국인 수급 직결",
      "price": 9058.226,
      "previous_close": 9438.71,
      "change": -380.484,
      "change_percent": -4.03,
      "display_price": "9,058.23",
      "status": "down",
      "history": [
        9883.19,
        9626.8,
        10002.29,
        9362.48,
        8991.85,
        8933.82,
        9058.226
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ESOX/",
      "updated_at": "2026-12-09 20:00:46"
    },
    {
      "id": "vix",
      "symbol": "^VIX",
      "name_ko": "VIX 변동성 지수 (공포지수)",
      "name_en": "CBOE Volatility",
      "group": "us_market",
      "unit": "pt",
      "format": "{:.2f}",
      "description": "월가 S&P500 옵션 내재 변동성 및 투자자 공포/탐욕 심리",
      "price": 22.03,
      "previous_close": 19.26,
      "change": 2.77,
      "change_percent": 14.38,
      "display_price": "22.03",
      "status": "up",
      "history": [
        19.26,
        18.38,
        18.46,
        21.67,
        23.26,
        21.83,
        22.03
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EVIX/",
      "updated_at": "2026-12-09 20:00:47"
    },
    {
      "id": "usdkrw",
      "symbol": "KRW=X",
      "name_ko": "달러 / 원 환율",
      "name_en": "USD / KRW",
      "group": "korea_market",
      "unit": "원",
      "has_fx_averages": true,
      "format": "{:,.2f}원",
      "description": "원화 가치 및 외인 수급의 핵심 변수 (1년 평균 및 3년 평균 기준선 제공)",
      "price": 1319.38,
      "previous_close": 1323.98,
      "change": -4.6,
      "change_percent": -0.35,
      "display_price": "1,319.38원",
      "status": "down",
      "history": [
        1323.98,
        1327.48,
        1325.58,
        1316.39,
        1315.91,
        1311.71,
        1319.38
      ],
      "chart_url": "https://finance.yahoo.com/quote/KRW%3DX/",
      "updated_at": "2026-12-09 20:00:47",
      "fx_averages": {
        "avg_1y": 1430.8,
        "avg_3y": 1401.8
      }
    },
    {
      "id": "kospi",
      "symbol": "^KS11",
      "name_ko": "코스피 종합지수 (KOSPI)",
      "name_en": "KOSPI Composite",
      "group": "korea_market",
      "unit": "pt",
      "format": "{:,.2f}",
      "description": "국내 대형주/제조업 중심 유가증권시장 대표 벤치마크",
      "price": 5260.88,
      "previous_close": 5221.17,
      "change": 39.71,
      "change_percent": 0.76,
      "display_price": "5,260.88",
      "status": "up",
      "history": [
        5284.58,
        5348.86,
        5518.27,
        5241.55,
        5223.94,
        5328.41
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKS11/",
      "updated_at": "2026-12-09 20:00:47"
    },
    {
      "id": "kosdaq",
      "symbol": "^KQ11",
      "name_ko": "코스닥 종합지수 (KOSDAQ)",
      "name_en": "KOSDAQ Composite",
      "group": "korea_market",
      "unit": "pt",
      "format": "{:,.2f}",
      "description": "국내 IT, 바이오, 2차전지, 중소형 성장주 대표 벤치마크",
      "price": 724.63,
      "previous_close": 736.55,
      "change": -11.92,
      "change_percent": -1.62,
      "display_price": "724.63",
      "status": "down",
      "history": [
        731.72,
        732.2,
        756.13,
        711.39,
        707.27,
        729.53
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKQ11/",
      "updated_at": "2026-12-09 20:00:47"
    },
    {
      "id": "kr_bond3y",
      "symbol": "KR-BOND 3Y",
      "name_ko": "한국 국고채 3년물 금리",
      "name_en": "Korea Treasury 3Y",
      "group": "korea_market",
      "unit": "%",
      "is_kr_bond": true,
      "format": "{:.2f}%",
      "description": "국내 채권시장 단기 기준물, 한국은행 통화정책 및 기업 자금조달 금리 벤치마크",
      "price": 3.81,
      "previous_close": 3.79,
      "change": 0.02,
      "change_percent": 0.53,
      "display_price": "3.81%",
      "status": "up",
      "history": [
        3.75,
        3.78,
        3.79,
        3.84,
        3.79,
        3.81
      ],
      "chart_url": "https://finance.naver.com/marketindex/interestDetail.naver?marketindexCd=IRR_GOVT03Y",
      "updated_at": "2026-12-09 20:00:47"
    },
    {
      "id": "kr_bond10y",
      "symbol": "KR-BOND 10Y",
      "name_ko": "한국 국고채 10년물 금리",
      "name_en": "Korea Treasury 10Y",
      "group": "korea_market",
      "unit": "%",
      "is_kr_bond10y": true,
      "has_kr_yield_signal": true,
      "format": "{:.3f}%",
      "description": "국내 장기 무위험 금리 벤치마크 (4.0% 경계 / 4.5% 대피 / 5.0% 위기)",
      "price": 3.777,
      "previous_close": 3.819,
      "change": -0.042,
      "change_percent": -1.1,
      "display_price": "3.777%",
      "status": "down",
      "history": [
        3.86,
        3.84,
        3.83,
        3.81,
        3.79,
        3.78
      ],
      "chart_url": "https://kr.investing.com/rates-bonds/south-korea-10-year-bond-yield",
      "updated_at": "2026-12-09 20:00:49",
      "yield_signal": {
        "level": "safe",
        "tag": "🟢 안정 (< 4.0%)",
        "desc": "정상 채권 금리"
      }
    },
    {
      "id": "ewy",
      "symbol": "EWY",
      "name_ko": "MSCI 한국 ETF (EWY)",
      "name_en": "iShares MSCI S.Korea",
      "group": "korea_market",
      "unit": "$",
      "format": "${:.2f}",
      "description": "뉴욕 야간 외국인 한국물 거래 (익일 아침 코스피 시초가 선행 지표)",
      "price": 148.59,
      "previous_close": 144.75,
      "change": 3.84,
      "change_percent": 2.65,
      "display_price": "$148.59",
      "status": "up",
      "history": [
        149.04,
        148.3,
        155.19,
        148.08,
        144.15,
        146.53,
        148.59
      ],
      "chart_url": "https://finance.yahoo.com/quote/EWY/",
      "updated_at": "2026-12-09 20:00:49"
    }
  ],
  "news": [
    {
      "source": "CNBC",
      "title_ko": "연준(Fed)의 소개가 모기지 및 저렴한 대출 기관에 영향을 미쳐 저축을 돕는 방법",
      "title_en": "How the Fed rate hike can affect mortgages and affordable lenders to help you save",
      "summary_ko": "연준(Fed)의 소개가 모기지 및 저렴한 대출 기관에 영향을 미쳐 CNBC를 절약하는 데 도움이 되는 방법. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. CNBC뿐만 아니라 MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9USklFRlIzWVZ1b09pZkZFcExQMEZ4UmEwZjYwODYtQkJYanlFMF8tTWNxSjIwVGktSlVVYmtZRWJwWGJyOWxrU3V4Wi1tYTh4OFZ0bUNQcHJZb2xzNHZsdmZBbk4zUmlPTGZFcnQ5NDMtWnozZWfSAXtBVV95cUxNbTI0NWRzWHo1ZmQzR2lHUlltOGdYYURjbjRaSmIxWEFuUEtDYzlhVEVkRER3NmRiY0F6dXE4aWVvNjJxanVLakF2WDhxaC1aak5aV05UZDhEUEtZTkY3UnNjMk9IY012d0lDbER0NUxXRmNVdHlFTUo0WUU?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMidkFVX3lxTE9USklFRlIzWVZ1b09pZkZFcExQMEZ4UmEwZjYwODYtQkJYanlFMF8tTWNxSjIwVGktSlVVYmtZRWJwWGJyOWxrU3V4Wi1tYTh4OFZ0bUNQcHJZb2xzNHZsdmZBbk4zUmlPTGZFcnQ5NDMtWnozZWfSAXtBVV95cUxNbTI0NWRzWHo1ZmQzR2lHUlltOGdYYURjbjRaSmIxWEFuUEtDYzlhVEVkRER3NmRiY0F6dXE4aWVvNjJxanVLakF2WDhxaC1aak5aV05UZDhEUEtZTkY3UnNjMk9IY012d0lDbER0NUxXRmNVdHlFTUo0WUU%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 15:16:30 GMT",
      "related_articles": [
        {
          "source": "MarketWatch",
          "title_ko": "연준(Fed)이 이달 금리를 인상할 것으로 예상된다. 그 전에 모기지 대출을 시도해야 합니까?",
          "original_url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxPbjRMaG1pRGlncUVzekRpWkNJMGdORi1BSEdvYTRoX2FFM3J3b2lJUTdBNzc5X3JnZHdneGFmYmdGS3psaktCc0I5SG9zOUxnNUItbHVScGhaMlVkRE9iWHhCLVN2SGJTeEVjdDNWc1Q4ZmIzUmpwalFFS0RKd0pMeUlaRFVDQkt3dUVhQmlpYk56b2hTRHFqX05vdVdqUFMzR202RG5SWXFBSWRCZFNTVWZlR1phUnd2Mkl1bS16cXhvbC1ZUEU5cFNfTQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiywFBVV95cUxPbjRMaG1pRGlncUVzekRpWkNJMGdORi1BSEdvYTRoX2FFM3J3b2lJUTdBNzc5X3JnZHdneGFmYmdGS3psaktCc0I5SG9zOUxnNUItbHVScGhaMlVkRE9iWHhCLVN2SGJTeEVjdDNWc1Q4ZmIzUmpwalFFS0RKd0pMeUlaRFVDQkt3dUVhQmlpYk56b2hTRHFqX05vdVdqUFMzR202RG5SWXFBSWRCZFNTVWZlR1phUnd2Mkl1bS16cXhvbC1ZUEU5cFNfTQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:02"
    },
    {
      "source": "Mortgage Professional America",
      "title_ko": "연준(Fed) 금리 인상, 봄까지 연장될 수도",
      "title_en": "Fed rate hikes may extend to spring",
      "summary_ko": "연준(Fed) 금리 인상, 봄까지 연장될 수도 Mortgage Professional America. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Mortgage Professional America뿐만 아니라 MarketWatch, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxOS2ZCMUg0UjRQb2VQOHhtRXNFLTQ1ZzlfSDVaQjBtSFF3U2tZcWRnd2Vld3pwLU4zSDJSaGFFVHFrZGFaWHR0RjB5d0RDS1lSSE1SRE91LTQ2X0ZHcXVaNjA2bGlEdUw5NTNOMl9zbTJIMjVKeDNsMkwtS0lzelpIM0RPYUFzd1d4cE1nMkZuUjhGZ1ptLWJzRUs1amZhOFlnVmdiMA?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipAFBVV95cUxOS2ZCMUg0UjRQb2VQOHhtRXNFLTQ1ZzlfSDVaQjBtSFF3U2tZcWRnd2Vld3pwLU4zSDJSaGFFVHFrZGFaWHR0RjB5d0RDS1lSSE1SRE91LTQ2X0ZHcXVaNjA2bGlEdUw5NTNOMl9zbTJIMjVKeDNsMkwtS0lzelpIM0RPYUFzd1d4cE1nMkZuUjhGZ1ptLWJzRUs1amZhOFlnVmdiMA%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 08 Dec 2026 17:37:52 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "연준(Fed) 쿡 \"높은 인플레이션 낮추려면 금리 인상 필요\"",
          "original_url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxNV0pwMURCc1diYXRGTmtCaC0tNnZac3RIMEtTT1BCMGxpZ093OTRFdVJpRGx4TW5YRENNTWxpN0dYLTZpQ0ZXOC1sby1jNUtYbVNseHFWN2J3MGFuQjNwa3lOR2F4S1JicENRMzQ1ZWlDMkRyRzk5eG5IcVFpQXkyS0kzYU15a1RCWXNwWERBVFRmbUFZbE80WHhKUmVoejA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMinwFBVV95cUxNV0pwMURCc1diYXRGTmtCaC0tNnZac3RIMEtTT1BCMGxpZ093OTRFdVJpRGx4TW5YRENNTWxpN0dYLTZpQ0ZXOC1sby1jNUtYbVNseHFWN2J3MGFuQjNwa3lOR2F4S1JicENRMzQ1ZWlDMkRyRzk5eG5IcVFpQXkyS0kzYU15a1RCWXNwWERBVFRmbUFZbE80WHhKUmVoejA%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "J.P. Morgan, 연준(Fed)이 인플레이션 지속으로 향후 3차례 회의에서 금리 인상할 것으로 예상",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNWkZwc3MzeGxPMldOWGxwZnk4UFBSWGtfVC1pTnBnQXVRZzBrNTBzdGxCc05WSU5KNjVoTk1XSm82Q2UxSms1WnhkT05tTG5xU3JULWRtUTVOSlpmeXgyNTFWRVVOX1BTS3ZNaDZEendqbkJJNXlMSndLb0JiQjJ0dEhnMWs3bm5RX0hDNTZ4SVlaamJTU2ZDZVJ1VG8ycVpNdXR3NFdKMHhDVjdlUWMyWmhwVQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxNWkZwc3MzeGxPMldOWGxwZnk4UFBSWGtfVC1pTnBnQXVRZzBrNTBzdGxCc05WSU5KNjVoTk1XSm82Q2UxSms1WnhkT05tTG5xU3JULWRtUTVOSlpmeXgyNTFWRVVOX1BTS3ZNaDZEendqbkJJNXlMSndLb0JiQjJ0dEhnMWs3bm5RX0hDNTZ4SVlaamJTU2ZDZVJ1VG8ycVpNdXR3NFdKMHhDVjdlUWMyWmhwVQ%3Foc%3D5"
        },
        {
          "source": "MarketWatch",
          "title_ko": "연준(Fed)의 월러는 시스템에서 인플레이션을 '충격'시키려면 금리 인상이 필요할 수 있다고 말했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMi2wFBVV95cUxNMURESHotYzFzck1UMzlCXzNKdkthQUVJNVFZOHNlaExhR3IxSjhsazlZSHphalJnMlQ2VjNqWkVnRm1OTWFfSHl5ZkRiQ2dQLTF3SVpua18yMXp1cWhyWnNEdWZGcmFZczd6MmRxTDhsc0xPRnprd0tLUjhLWGprdWVyUnNKMEFDZWxJM0tfQmdaQm1QT2FGMlU1eE5iRUl2TzZENVZtNHpJTUJ6ckhHbEljXzJfXzctdjR4Rl9UQ0tvUzhSTk9IX29KYkdvNlFBbHFWNzNpbXFIa3M?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi2wFBVV95cUxNMURESHotYzFzck1UMzlCXzNKdkthQUVJNVFZOHNlaExhR3IxSjhsazlZSHphalJnMlQ2VjNqWkVnRm1OTWFfSHl5ZkRiQ2dQLTF3SVpua18yMXp1cWhyWnNEdWZGcmFZczd6MmRxTDhsc0xPRnprd0tLUjhLWGprdWVyUnNKMEFDZWxJM0tfQmdaQm1QT2FGMlU1eE5iRUl2TzZENVZtNHpJTUJ6ckhHbEljXzJfXzctdjR4Rl9UQ0tvUzhSTk9IX29KYkdvNlFBbHFWNzNpbXFIa3M%3Foc%3D5"
        },
        {
          "source": "PrimeXBT",
          "title_ko": "CNBC 연준(Fed) 조사에서 12월과 봄까지 또 다른 삽입이 나올 것으로 보인다",
          "original_url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxPaDNBTzRqS3VYNG4zQWVHT3RsTFZaSzNjTlk5b1lsVEttTFdSSGRfWUVxRHRTSHZTQnpSV3JDOGppSU15UGN1NGx4VUZkMEJhVjBnN3FmSXlhNzJ1SFF2OVJxVV8wSHB3LTJyTE5reVRieUtVSXU1TWhTRU5XaFZoT1ZPSFIzRGxNMEkxTFpyMGN2Zw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMikgFBVV95cUxPaDNBTzRqS3VYNG4zQWVHT3RsTFZaSzNjTlk5b1lsVEttTFdSSGRfWUVxRHRTSHZTQnpSV3JDOGppSU15UGN1NGx4VUZkMEJhVjBnN3FmSXlhNzJ1SFF2OVJxVV8wSHB3LTJyTE5reVRieUtVSXU1TWhTRU5XaFZoT1ZPSFIzRGxNMEkxTFpyMGN2Zw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:10"
    },
    {
      "source": "Reuters",
      "title_ko": "연준(Fed), 업데이트된 정책 입안자들의 전망을 공개할 예정",
      "title_en": "Fed poised to unveil rate hike, updated policymakers' projections",
      "summary_ko": "연준(Fed), 업데이트된 정책 입안자들의 전망을 공개할 예정 Reuters. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 Bloomberg, MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxNa0RHcS00ZkNJeWRWMlpTN1kzUnpYT1U1WHJtLWtmdDVKcEpyVXl0dk1xUllKajVtMjNhbmI1ZGlWX1RIVEpYQmppWGpVaThGaXQ1aEtKVTdnWG1ONDR0UGJfYmhick56NmZXdHd0OTBCbDFLZnU0aS1ZUDZ4OG1PMnFKUjZqMTFzR3oxdU1saU5mOFJZS1cwWnhFd2liVUhtQXBZT3EzQQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipwFBVV95cUxNa0RHcS00ZkNJeWRWMlpTN1kzUnpYT1U1WHJtLWtmdDVKcEpyVXl0dk1xUllKajVtMjNhbmI1ZGlWX1RIVEpYQmppWGpVaThGaXQ1aEtKVTdnWG1ONDR0UGJfYmhick56NmZXdHd0OTBCbDFLZnU0aS1ZUDZ4OG1PMnFKUjZqMTFzR3oxdU1saU5mOFJZS1cwWnhFd2liVUhtQXBZT3EzQQ%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 16:59:44 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "연준(Fed)이 만든 'Shock' 피규어? 이 경제에서?",
          "original_url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxQQ1N1UEpzQUo3X0NFTW1tdEhiWlRtQzFzVEdCa1R4V1hJbjc4VUo4cWxZdHZEdHVUT0JZWkIyMHdfSThfVUNPeFRKanpxTndYTnA2d1BwN0hyVWtCamhiYVRMYW1qTWxNMDkwa1ZMcF9pY0xWVHBxUDBrTWItX2trcTZxOHZiOWhGVVBSLWZNREh0QVJBRFhONThHRUs0WHhpNmZhTlFlSEJoaWRzU04xRzJKS0ZCYjFvSkZ0dQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivAFBVV95cUxQQ1N1UEpzQUo3X0NFTW1tdEhiWlRtQzFzVEdCa1R4V1hJbjc4VUo4cWxZdHZEdHVUT0JZWkIyMHdfSThfVUNPeFRKanpxTndYTnA2d1BwN0hyVWtCamhiYVRMYW1qTWxNMDkwa1ZMcF9pY0xWVHBxUDBrTWItX2trcTZxOHZiOWhGVVBSLWZNREh0QVJBRFhONThHRUs0WHhpNmZhTlFlSEJoaWRzU04xRzJKS0ZCYjFvSkZ0dQ%3Foc%3D5"
        },
        {
          "source": "MarketWatch",
          "title_ko": "연준(Fed), 월가 경고에도 금리인상 강행할 듯",
          "original_url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxQcnRlTUNNYmpULXFCYjJuLUpkVFJra1RtSDc3NlpoamVGZE5kcDg1ZkQyNF9jM0ZSUnVsOWQ2QjAyS1ZmYTNjaFl3bS1fT3VEcDA3MWpJanRJSC1kWVpLaVVTaXRGRTdqaHlmNVpQVUx6SkNRZDBFTTFWMnJmcHMwZGhkXzBmc2wwZi0zdFFlU3MxaXlCbVBnYTZISlpLVXJPX2xLdHcxZEFRaXFXMC1wSGV6SXdwekg2R0E?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiugFBVV95cUxQcnRlTUNNYmpULXFCYjJuLUpkVFJra1RtSDc3NlpoamVGZE5kcDg1ZkQyNF9jM0ZSUnVsOWQ2QjAyS1ZmYTNjaFl3bS1fT3VEcDA3MWpJanRJSC1kWVpLaVVTaXRGRTdqaHlmNVpQVUx6SkNRZDBFTTFWMnJmcHMwZGhkXzBmc2wwZi0zdFFlU3MxaXlCbVBnYTZISlpLVXJPX2xLdHcxZEFRaXFXMC1wSGV6SXdwekg2R0E%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:14"
    },
    {
      "source": "Reuters",
      "title_ko": "연준(Fed) 정책입안자들은 2027년에 두 차례 더 금리 인상을 할 것으로 전망된다.",
      "title_en": "Fed policymakers see two more rate hikes in 2027, forecasts show",
      "summary_ko": "연준(Fed) 정책입안자들은 2027년에 두 차례 더 금리 인상이 있을 것으로 전망하고 있다. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 Bloomberg, MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxQRjlTN2lGRGw5TG9RVFJhX1VVbmN1NElUemx5U3NDUU05dFFvN1R4UlB0bmo3VWVoQkR5cExqQ3dud1JaM2t3d0dGXy1hVmxuSWVILVRXV2tYWFQtUzVTR21iemtRQU1fLWRQamt0dUw0RlpJaVk3bFZiV0l5aWhkY1BSejJyaVkzNjIzV20tbHJDYmx4Q3pmV29XZnJod1dIUHozWlBLbXY?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqAFBVV95cUxQRjlTN2lGRGw5TG9RVFJhX1VVbmN1NElUemx5U3NDUU05dFFvN1R4UlB0bmo3VWVoQkR5cExqQ3dud1JaM2t3d0dGXy1hVmxuSWVILVRXV2tYWFQtUzVTR21iemtRQU1fLWRQamt0dUw0RlpJaVk3bFZiV0l5aWhkY1BSejJyaVkzNjIzV20tbHJDYmx4Q3pmV29XZnJod1dIUHozWlBLbXY%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 19:05:05 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "연준(Fed) 정책입안자들은 10월 인플레이션 위험에 초점을 맞추었으며, 일부에서는 더 큰 변화가 필요하다고 보고 있습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxOQWp0U1B6TG9KQU5oY25mQTRtbk5hTUZxNnI3azdIZDNNcU9iN1hzSndVckt3eU5ReUZockwxa1JOMVYyNTQ5d281c3NnU1pEU3pKaEZMSUZEdFQ3bG9DaXk4Umx1NG5WQ3ZvMko2VzBYdlgwYUI0Rm9ud1kzU1VMeWdZNXlkd3FJWTBvc25qV1ROWDZubGV4SF9QUk1EcG9BWGprZzRxcU9xa2g5TmRiUDRqR0FoYmNreUNicmFiWQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivwFBVV95cUxOQWp0U1B6TG9KQU5oY25mQTRtbk5hTUZxNnI3azdIZDNNcU9iN1hzSndVckt3eU5ReUZockwxa1JOMVYyNTQ5d281c3NnU1pEU3pKaEZMSUZEdFQ3bG9DaXk4Umx1NG5WQ3ZvMko2VzBYdlgwYUI0Rm9ud1kzU1VMeWdZNXlkd3FJWTBvc25qV1ROWDZubGV4SF9QUk1EcG9BWGprZzRxcU9xa2g5TmRiUDRqR0FoYmNreUNicmFiWQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "연준(Fed)의 윌리엄스 \"인플레이션은 여전히 ​​너무 높아 추가 금리 인상 가능성 신호\"",
          "original_url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxNa3lvbHFTMGFKUm9paUJYVzFoQzd1QnQtSzAtTlZmSlFyRW5Sc1hic3p2MVV0VWVrYjFkNDdQZlFTUWMzZGFueG5yMTVMcGhLWUxwQi16Ujk5b2ppMVRWTGowaHlMZDQ4Z19xbWpCQTRFVzFHSHhxeW9kbG80OTVtSEZsb3REX29FRFFPR0xzTnFjYXh6?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMilAFBVV95cUxNa3lvbHFTMGFKUm9paUJYVzFoQzd1QnQtSzAtTlZmSlFyRW5Sc1hic3p2MVV0VWVrYjFkNDdQZlFTUWMzZGFueG5yMTVMcGhLWUxwQi16Ujk5b2ppMVRWTGowaHlMZDQ4Z19xbWpCQTRFVzFHSHhxeW9kbG80OTVtSEZsb3REX29FRFFPR0xzTnFjYXh6%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "연준(Fed) 회의록에 따르면 거의 모든 관료들이 추가 금리 인상을 예상하고 있습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxNT3JhS0Q0alA5RWNIWGxURDlLSWhic0NQQmY1MTJkTXlCclZDMWh4Z18xRGdhWXRsdWp2OTJjRExiSHZqRXFqSHU5VFB3WnNSV2hFWnNHdlRmRENzaDBsVGpWeTNGQU5ZRlJ0MzQza2tkUDFDdmxqMVlYNGlnM0dqajdnWVI3eVUxNVhibGhSXzZsQ2gxYlZuTk9MQ1VPUzV3ZWNxQ0NkRlZqOE9DUGpCbA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxNT3JhS0Q0alA5RWNIWGxURDlLSWhic0NQQmY1MTJkTXlCclZDMWh4Z18xRGdhWXRsdWp2OTJjRExiSHZqRXFqSHU5VFB3WnNSV2hFWnNHdlRmRENzaDBsVGpWeTNGQU5ZRlJ0MzQza2tkUDFDdmxqMVlYNGlnM0dqajdnWVI3eVUxNVhibGhSXzZsQ2gxYlZuTk9MQ1VPUzV3ZWNxQ0NkRlZqOE9DUGpCbA%3Foc%3D5"
        },
        {
          "source": "MarketWatch",
          "title_ko": "이러한 인플레이션 수치는 연준(Fed)의 2027년 금리 인상의 핵심이 될 것입니다. 알아야 할 사항은 다음과 같습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxNZVdGelVUQkZpS3RxYnh4d1JVMmdwOHhjN214NGNFNFBVcHQySjVVaFpaTHRjUmRiZ19zTThvc1NvaGUtd05nN1FIdm5ETWhCYUhGeUQ5MFpzOHFuN3JOLXFrTnRRTHQ0dnNReFFjUUxGeEoxaWRnWHpOal8xS1FzVXF6VWxQTjNGRGNvUkR4N2V0LUdydW9PTUxmbU54WHZCc0MxQlNKRVE4dnZnT09CNkZPLVFnNHNmRnpkaktydFFvZ1FnOENyZzMwdVVHZlBwT2xV?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi0wFBVV95cUxNZVdGelVUQkZpS3RxYnh4d1JVMmdwOHhjN214NGNFNFBVcHQySjVVaFpaTHRjUmRiZ19zTThvc1NvaGUtd05nN1FIdm5ETWhCYUhGeUQ5MFpzOHFuN3JOLXFrTnRRTHQ0dnNReFFjUUxGeEoxaWRnWHpOal8xS1FzVXF6VWxQTjNGRGNvUkR4N2V0LUdydW9PTUxmbU54WHZCc0MxQlNKRVE4dnZnT09CNkZPLVFnNHNmRnpkaktydFFvZ1FnOENyZzMwdVVHZlBwT2xV%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:21"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Watch의 안드로이드는 연준(Fed)이 인플레이션 목표를 달성하는 데 도움이 될 것이라고 Warsh는 말합니다.",
      "title_en": "Watch Rate Hike Will Help Fed Hit Inflation Goal, Warsh Says",
      "summary_ko": "Watch의 안드로이드는 연준(Fed)이 인플레이션 목표를 달성하는 데 도움이 될 것이라고 Warsh는 Bloomberg에 말했습니다. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg뿐만 아니라 Bloomberg, CNBC 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxPREQtU2Jiei1GS2RKZnE1aW5WZ3F3R0xHUm9YVnRfOEpSaVNnLTZadENVRXdOVDBDdldGdzdtTHVHWGpfbUxMY1hCem5adE9US0FRU3FvUXVyaVNwRkNmWUlDTlpfU3ZMYzdJZ1hzYnloOFBkSTJzZ3dlYjNaVkVZVVFZTGJZck0yckZmWHBxRkZvaXIzb3hZYnhJamxBcTFPdnNBd21obDEzbjdCclc4UFQ1eThIZnNtUGRTMFBoQVliZlFQc3Mw?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixwFBVV95cUxPREQtU2Jiei1GS2RKZnE1aW5WZ3F3R0xHUm9YVnRfOEpSaVNnLTZadENVRXdOVDBDdldGdzdtTHVHWGpfbUxMY1hCem5adE9US0FRU3FvUXVyaVNwRkNmWUlDTlpfU3ZMYzdJZ1hzYnloOFBkSTJzZ3dlYjNaVkVZVVFZTGJZck0yckZmWHBxRkZvaXIzb3hZYnhJamxBcTFPdnNBd21obDEzbjdCclc4UFQ1eThIZnNtUGRTMFBoQVliZlFQc3Mw%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 19:54:25 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "시계 공개시장 위원회(FOMC) 결정: 연준(Fed)은 금융 조건을 엄격하게 유지해야 한다고 JPM의 Berro는 말합니다.",
          "original_url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxOWnEtOF8yM0UwVllOcHFYd3Fpa1NhbHpIZW5GUFV3a2xvSnhoUm5lUnBPVWV4dkcySVh0MzRIY0RqSWpQQ0pTX1hhY3l0VG1rSEtRN1hvOThDb09TajNqbFFIaXpnRExac3YyNmZxeUgyb1lMYUVMUXF4Si1CR1EyekltcFY2cFZYSzg2YU1iYlVjbHhaa3pGc1Zqc3lFMXhfVXpzTFczVGVGdlU?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqwFBVV95cUxOWnEtOF8yM0UwVllOcHFYd3Fpa1NhbHpIZW5GUFV3a2xvSnhoUm5lUnBPVWV4dkcySVh0MzRIY0RqSWpQQ0pTX1hhY3l0VG1rSEtRN1hvOThDb09TajNqbFFIaXpnRExac3YyNmZxeUgyb1lMYUVMUXF4Si1CR1EyekltcFY2cFZYSzg2YU1iYlVjbHhaa3pGc1Zqc3lFMXhfVXpzTFczVGVGdlU%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "위의 지속성",
          "original_url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxQc2NsdTRVR0FOMFZJLVRZeGpaNmZ3SmwyQVdKVEp4a1FEbHc3TjhZaGZjUVRCU3g4Um9xUTNfMUswLWhBa3VYQzNSeGVMNEszS0NyMDdFczUxQkxEQjFLR2hpQ1JCdm9yQ284WGtUYmREQ3dWa2ItRXEzSUJ1aGhlWWdtR2NWeXhvR2pBbkZZWkZVdGJWUHJtWm9qZ2U3TUowM2xqOHUwTVB4bDloMVljNlJRU0FCNFBxOEZHWEZ3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivgFBVV95cUxQc2NsdTRVR0FOMFZJLVRZeGpaNmZ3SmwyQVdKVEp4a1FEbHc3TjhZaGZjUVRCU3g4Um9xUTNfMUswLWhBa3VYQzNSeGVMNEszS0NyMDdFczUxQkxEQjFLR2hpQ1JCdm9yQ284WGtUYmREQ3dWa2ItRXEzSUJ1aGhlWWdtR2NWeXhvR2pBbkZZWkZVdGJWUHJtWm9qZ2U3TUowM2xqOHUwTVB4bDloMVljNlJRU0FCNFBxOEZHWEZ3%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "연준(Fed)의 Goolsbee, 뜨거운 인플레이션 속에 FOMC 테이블에 모든 옵션 언급",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxQNXR0LTlxSDlZclBKRURtajdwUHZPcUhwcHhvNC1zYi1NWVhkamc2QURJYmNjWW1UcjlPSmNCVTBqX2ZXRjc0Z3p4NU5nQWJzYk5CZzd6RGFlOFdQTmxrZDlIOEdIdGNBQVV6R1FTcUgta3ZWakpoMFV2QkVOSHJHYkMtRVAyNjAtT0NMVVhuUDhTcTBQc0FtekRWRTRqVWE4aDlvM09mUDJkR3FDRVhCXzBkaV8ydw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxQNXR0LTlxSDlZclBKRURtajdwUHZPcUhwcHhvNC1zYi1NWVhkamc2QURJYmNjWW1UcjlPSmNCVTBqX2ZXRjc0Z3p4NU5nQWJzYk5CZzd6RGFlOFdQTmxrZDlIOEdIdGNBQVV6R1FTcUgta3ZWakpoMFV2QkVOSHJHYkMtRVAyNjAtT0NMVVhuUDhTcTBQc0FtekRWRTRqVWE4aDlvM09mUDJkR3FDRVhCXzBkaV8ydw%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "유로존 인플레이션은 3년래 최고치에서 완화되었으나 여전히 흥미로운 삽입",
          "original_url": "https://news.google.com/rss/articles/CBMie0FVX3lxTE84d1hIVXNDN2MwUDVJWkc0bGdyZFlxT0doc3M2Q1RVRVo5aVhwdFdHVFZQTFJveVBGSUxIdnRDMWhETXlkaUpLYWNiN3JSMjdGRFJHWWlLbWVtVTVjdTUtcDN4dFY0QzFreDB3TTVPSExSM29sY1FvbWlZQdIBgAFBVV95cUxNNnVmaTlRTW5hR0tac01zNFA5VXN6dFl1VmotR0FFNzNJNWRMVjBMMXRCQjd6Y3NhaTJ0SFRXcWp4N3gyekp5RzFUM3VlWlFlTkUwNFZlTS1UWkFhLW9NSlp3THA2Q3V2dl9hbXBUMjQtaFRiRHNGU2RZeGpaVjU1aQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMie0FVX3lxTE84d1hIVXNDN2MwUDVJWkc0bGdyZFlxT0doc3M2Q1RVRVo5aVhwdFdHVFZQTFJveVBGSUxIdnRDMWhETXlkaUpLYWNiN3JSMjdGRFJHWWlLbWVtVTVjdTUtcDN4dFY0QzFreDB3TTVPSExSM29sY1FvbWlZQdIBgAFBVV95cUxNNnVmaTlRTW5hR0tac01zNFA5VXN6dFl1VmotR0FFNzNJNWRMVjBMMXRCQjd6Y3NhaTJ0SFRXcWp4N3gyekp5RzFUM3VlWlFlTkUwNFZlTS1UWkFhLW9NSlp3THA2Q3V2dl9hbXBUMjQtaFRiRHNGU2RZeGpaVjU1aQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:28"
    },
    {
      "source": "Bloomberg",
      "title_ko": "베센트, 미국이 이란의 보복 위험을 자극하고 경고한다고 암시",
      "title_en": "Bessent Hints US Moves Spur Iran Retaliation Risk, Gives Warning",
      "summary_ko": "베센트, 미국이 이란의 보복 위험을 조장하고 경고를 전하다 Bloomberg.com. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxQdFMwcmFZUGdPR1ZZTjl6b3YzQ0MwaDVtN0RDZlRzeG9FQW1lME1Hb2dMTVJmVjNuS25MNWx5WHBmZlB5ZDRTMGZaU1FsUC00Z2pwSk9lR0ZENEozb3F3VTNmYUw1eVNuYTRFMkdIVDRKem5kaG5PRUNpNERwSmVEZWZwVlhEVEJWNExnSm5SV0tCRU8zdVBtaGFUY2VGTWo2a3FWQ2otN3p1eGhpTXp2ekNZZUs?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxQdFMwcmFZUGdPR1ZZTjl6b3YzQ0MwaDVtN0RDZlRzeG9FQW1lME1Hb2dMTVJmVjNuS25MNWx5WHBmZlB5ZDRTMGZaU1FsUC00Z2pwSk9lR0ZENEozb3F3VTNmYUw1eVNuYTRFMkdIVDRKem5kaG5PRUNpNERwSmVEZWZwVlhEVEJWNExnSm5SV0tCRU8zdVBtaGFUY2VGTWo2a3FWQ2otN3p1eGhpTXp2ekNZZUs%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Tue, 08 Dec 2026 15:59:44 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Bessent, 이란 공격 시 '파괴적 대응' 경고",
          "original_url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxNYm5sRlZiRmFRcGhMdkdTWmxGX3dWWEtGVlU2SFhTN1lCRmdDdUlsUXpndDNVbGFiS011UUc1c1NuSFVlNVZSUFVIZUdPY0szQTd3T1R1OF9CaTVQcjMtbXlqSnV1MkNaOWtHQmM3OF9sQ0J0QkJNLUZCcUZ3NTFuaGJXcTlNQWUySmFjMTBzVXBuSkNFbmwyc1BDOGhfM2FFai1lQ1pRYmE3NHlKZGhMMjFfU1NPejlHUnc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiugFBVV95cUxNYm5sRlZiRmFRcGhMdkdTWmxGX3dWWEtGVlU2SFhTN1lCRmdDdUlsUXpndDNVbGFiS011UUc1c1NuSFVlNVZSUFVIZUdPY0szQTd3T1R1OF9CaTVQcjMtbXlqSnV1MkNaOWtHQmM3OF9sQ0J0QkJNLUZCcUZ3NTFuaGJXcTlNQWUySmFjMTBzVXBuSkNFbmwyc1BDOGhfM2FFai1lQ1pRYmE3NHlKZGhMMjFfU1NPejlHUnc%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "미 국채/재무부장관 베센트가 이란의 위협 이후 군사기지로 이동했다고 소식통이 전했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxPT3lYOEw5X1FaSkpweDhiUmp3d0QybFR3ZU4xRl8wYXRRMS1CbzFFWENqLXNBVDZhOHBvSHdXSFh3NW5oNXEyUjRfWmFMT0g1bkV2NXRWWDc5UUpsaXVWLWxwQ0RLSkRkTW5jSWlkQ1p1dzFRa2pySzFVTklVb0k3TFo1bmZPb0lZTXVId1oyN2hCZGxkRmZua2R1ay1LN3VkNE1zb1FFNHUwNGNwSlBVdE5aMzFocFlGWTNINElWV3BvY21lOWRNTmxaNHB2dw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMizgFBVV95cUxPT3lYOEw5X1FaSkpweDhiUmp3d0QybFR3ZU4xRl8wYXRRMS1CbzFFWENqLXNBVDZhOHBvSHdXSFh3NW5oNXEyUjRfWmFMT0g1bkV2NXRWWDc5UUpsaXVWLWxwQ0RLSkRkTW5jSWlkQ1p1dzFRa2pySzFVTklVb0k3TFo1bmZPb0lZTXVId1oyN2hCZGxkRmZua2R1ay1LN3VkNE1zb1FFNHUwNGNwSlBVdE5aMzFocFlGWTNINElWV3BvY21lOWRNTmxaNHB2dw%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "베센트 \"미국, 이번 주에 이란 은행 제재 발표할 것\"",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxQZEY5Z1hsMHdwMm1tT1QxU0JvSllPd1V0eFVXWTlTYlRHMHphTDFnbENycVpzeWcxUmFHZ3I3ZUhEdDNaYkJueWotd2h0ZUFySE9GUGthYzlfcFJxVzZiMlhGbXZSSDAwTlJiRlZEQXVCYks4UUUyVFdWSHItUDN0MDZLU1pKZzFFZ2l3X2dBVmVCNVpFRFFKS2lmNUxVeGdIcDBrbk90SDY1ZWNOM1E?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxQZEY5Z1hsMHdwMm1tT1QxU0JvSllPd1V0eFVXWTlTYlRHMHphTDFnbENycVpzeWcxUmFHZ3I3ZUhEdDNaYkJueWotd2h0ZUFySE9GUGthYzlfcFJxVzZiMlhGbXZSSDAwTlJiRlZEQXVCYks4UUUyVFdWSHItUDN0MDZLU1pKZzFFZ2l3X2dBVmVCNVpFRFFKS2lmNUxVeGdIcDBrbk90SDY1ZWNOM1E%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "베센트 \"미국, 이란에 본 적 없는 조치 적용할 것\"",
          "original_url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNT2p2QW55Tk9jcjF5Ti1OZmlpMGpLTEg0RU92RVEtMzFobXY2TmtNWjFJaUVZMl9RaWxWM09uV2xjVlQ0dnFHcGlEVi1Zc3ZnRHpFMkZ5VExoeTdzSVE0cmYzMVRFQUExRHA2RHNhZFpFMFZnNnIySjh3RTBRSXVtX3ZqVTJjVWhGSmdpTHVmY19QRE9ieWNmaDdaM2hmOHZfRFE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiogFBVV95cUxNT2p2QW55Tk9jcjF5Ti1OZmlpMGpLTEg0RU92RVEtMzFobXY2TmtNWjFJaUVZMl9RaWxWM09uV2xjVlQ0dnFHcGlEVi1Zc3ZnRHpFMkZ5VExoeTdzSVE0cmYzMVRFQUExRHA2RHNhZFpFMFZnNnIySjh3RTBRSXVtX3ZqVTJjVWhGSmdpTHVmY19QRE9ieWNmaDdaM2hmOHZfRFE%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:34"
    },
    {
      "source": "Reuters",
      "title_ko": "중동 위험, 기술 대패로 인해 아시아 주식에서 해외 유출 급증",
      "title_en": "Foreign outflows from Asian equities surge on Middle East risks, tech rout",
      "summary_ko": "중동 리스크로 인해 아시아 주식에서 해외 자금 유출 급증 Reuters. 중동 및 동유럽 지정학적 긴장 고조에 따른 국제 유가·원자재 공급망 충격과 인플레이션 재점화 가능성에 유의할 필요가 있습니다. Reuters뿐만 아니라 CNBC, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNTGJ4TlQ4d0l6VmNkTzh6eWIxbmt1TDhrZy1TMVRmRWRqOGRfb2FRdENoeVUwM1V4bmVMWjc3ZENoV2hDX1hrbTEtVXpibi1zbUJhR3BxRXVwd0JrWjdzSGZoZ21VMkFFeE9kTzJEWjdCRzRtY1hVWE5SeXVMYWZSUVJIcEFKc05LYWY0M21KSktSV2Q3dHVVazd3bWlrT0JQRGdGRWkyX0NtOGhRZi1uZ2UtWQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxNTGJ4TlQ4d0l6VmNkTzh6eWIxbmt1TDhrZy1TMVRmRWRqOGRfb2FRdENoeVUwM1V4bmVMWjc3ZENoV2hDX1hrbTEtVXpibi1zbUJhR3BxRXVwd0JrWjdzSGZoZ21VMkFFeE9kTzJEWjdCRzRtY1hVWE5SeXVMYWZSUVJIcEFKc05LYWY0M21KSktSV2Q3dHVVazd3bWlrT0JQRGdGRWkyX0NtOGhRZi1uZ2UtWQ%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Wed, 10 Jun 2026 07:00:00 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "이란 전쟁으로 인한 오일 쇼크 우려로 해외 자금 유출로 아시아 증시 타격",
          "original_url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxQQ0NNSG5uNFRpYXM5SDFrSlFaM1ZhaFdGU1FTbjRmaEZiVmI2NEFEWHZTXzlBX2dtY3g2RmE5WjM1eHdITERKVDEwWTJHQmNpem1sQkZFQnBKMTlFNG15Q2I1Y1E3NEJocWszaXI2b3Rsa1g4T3VSbHp0YzM2ODBrRmpjZDZpOS1NZGIxWTlGXy13bVNGYjNVWjZ2bzVMOXo5dk9OZ3lYVEtWemlKOXhYMnZEOW5waW9R?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiuAFBVV95cUxQQ0NNSG5uNFRpYXM5SDFrSlFaM1ZhaFdGU1FTbjRmaEZiVmI2NEFEWHZTXzlBX2dtY3g2RmE5WjM1eHdITERKVDEwWTJHQmNpem1sQkZFQnBKMTlFNG15Q2I1Y1E3NEJocWszaXI2b3Rsa1g4T3VSbHp0YzM2ODBrRmpjZDZpOS1NZGIxWTlGXy13bVNGYjNVWjZ2bzVMOXo5dk9OZ3lYVEtWemlKOXhYMnZEOW5waW9R%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "미국채/재무부수익(금리)이 다년간 최고치로의 급등이 식으면서 하락했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMieEFVX3lxTE5JN3hlTGd4VlZhb0g2Y1AzdHJ3ZVZYOHJ3UDI3X1NpekdCemxHTlpsbVl2NUxLTmdUU2dmTFB2QlFWQmJXN2syaVh3OHdMR294SzRUMUhzRktsbk50UG9JMks1dWZqQldIYmllQUpyWjhHRFZERVVhVtIBfkFVX3lxTFBiS2VYTXRVaXVCQXUzd0VTNXZSYXQxRWl5V18xSXVlZVBXeEdjMkIwWGloZlVKalh5SjU2RmF3dGxfNEpzd05SMjczOXNmQTFZTGloaUdOdzAxMVRuWXc1ME9mb0RCYThITTZrQnNKM3NuQ1NKUDBsY1lEVU1PUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMieEFVX3lxTE5JN3hlTGd4VlZhb0g2Y1AzdHJ3ZVZYOHJ3UDI3X1NpekdCemxHTlpsbVl2NUxLTmdUU2dmTFB2QlFWQmJXN2syaVh3OHdMR294SzRUMUhzRktsbk50UG9JMks1dWZqQldIYmllQUpyWjhHRFZERVVhVtIBfkFVX3lxTFBiS2VYTXRVaXVCQXUzd0VTNXZSYXQxRWl5V18xSXVlZVBXeEdjMkIwWGloZlVKalh5SjU2RmF3dGxfNEpzd05SMjczOXNmQTFZTGloaUdOdzAxMVRuWXc1ME9mb0RCYThITTZrQnNKM3NuQ1NKUDBsY1lEVU1PUQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "아시아 채권으로의 외국인 유입이 6건을 기록했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxOeXJuTERwN0d6Y2tTZG5Ra214UmhVa29SRHRzSG9kdFY3QThsTXlPUWlTT1VyRGgxbVJ2TnpTcWJCa1RMaGZJUDVfUVVlWUJJZUVBYU1Ba0haNFRuUHhqN2d2b0Z6NUdHdDRVcUk5eDRDa0s3WmJxRGF3NmpUN2N5dThKWHdtWTRrazBBeENTM0FNdnhXTm9FeUw0Uzdma2FNYk1oVXhUbzU3bEM5azItNlJZTkxYUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxOeXJuTERwN0d6Y2tTZG5Ra214UmhVa29SRHRzSG9kdFY3QThsTXlPUWlTT1VyRGgxbVJ2TnpTcWJCa1RMaGZJUDVfUVVlWUJJZUVBYU1Ba0haNFRuUHhqN2d2b0Z6NUdHdDRVcUk5eDRDa0s3WmJxRGF3NmpUN2N5dThKWHdtWTRrazBBeENTM0FNdnhXTm9FeUw0Uzdma2FNYk1oVXhUbzU3bEM5azItNlJZTkxYUQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:39"
    },
    {
      "source": "Reuters",
      "title_ko": "베센트는 석유 수송을 겨냥한 새로운 제재로 이란 경제가 붕괴되고 있다고 말했습니다.",
      "title_en": "Bessent says Iran's economy is collapsing as fresh sanctions target oil transport",
      "summary_ko": "베센트 \"석유 운송을 겨냥한 새로운 제재로 이란 경제가 붕괴되고 있다\". 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. Reuters뿐만 아니라 Bloomberg, CNBC 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxQUzU1QkpLWmhfNFNMSUl3QXhOdktjNHVWX2ZqZ3BlQmFxM3VzX3FQellUTWpaalJTZFoxcE4tR1Y5M3pGVTNDYmZXbkxOLXE0RUY3cTJLZWNoVHJBYko1dnJvMlBvOVVPWWNWTDlDc2ZlS0lPRXBiQ1o0T2RuQ3JhY1lqSlMwaXBwa2tJUg?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMijAFBVV95cUxQUzU1QkpLWmhfNFNMSUl3QXhOdktjNHVWX2ZqZ3BlQmFxM3VzX3FQellUTWpaalJTZFoxcE4tR1Y5M3pGVTNDYmZXbkxOLXE0RUY3cTJLZWNoVHJBYko1dnJvMlBvOVVPWWNWTDlDc2ZlS0lPRXBiQ1o0T2RuQ3JhY1lqSlMwaXBwa2tJUg%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 08 Dec 2026 20:54:29 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "미국, 이란의 무역 파트너들에게 관계를 끊지 않으면 제재를 가하라고 지시",
          "original_url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxPMDBjUWhER2FqdU1MVFF6MVR6QWZEY194a29CcWRvZUtjQUtzcUM3M1RqRlpDbTFjRXVSTGZ6d3RQb3JZanNieDRMSS1qRHRqQ29PVzk2bUdob1RmX2ZXRXZITnVxb2ktNnA2WXRWVVZWRmthY1lLeWwxOTJobDhXV2pWZ0JvUUNKQkJpUUtjN2NYQXNySi1nSWdtSi1wVDY4SFdNdA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipAFBVV95cUxPMDBjUWhER2FqdU1MVFF6MVR6QWZEY194a29CcWRvZUtjQUtzcUM3M1RqRlpDbTFjRXVSTGZ6d3RQb3JZanNieDRMSS1qRHRqQ29PVzk2bUdob1RmX2ZXRXZITnVxb2ktNnA2WXRWVVZWRmthY1lLeWwxOTJobDhXV2pWZ0JvUUNKQkJpUUtjN2NYQXNySi1nSWdtSi1wVDY4SFdNdA%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "베센트 \"미국, 경제적 압박 강화로 이란은 불황\"",
          "original_url": "https://news.google.com/rss/articles/CBMifEFVX3lxTFBVbEVuWEVVenZLUUU3bE4tQnE0aUdKYkFnTEZuNDFPY0tYVkRMTmJFUjNXbl9jYTFuaTZCQlpYS2ZSbXZQZUVOQzdZOEg0QmNJQ29iRllyUG9sX0pOdkk4ZS1tcExOQzh2eV9lZVU2WXhNTEEzaXJrUnljRzLSAYIBQVVfeXFMUGdvU2VUNTAwV3Q3emlNZnVlVFdPOUxpM2RCdGlmSmxKRTRoaGpzd2RyaWlrTWJyNENwMTU0UHFJbGkxWmJsSjgxTlV2bVVHTE9XU05KZ1F1LUp6bU9TWnVrbzZidkg1SzVyZHplV1RsVXE4TzgycU5qQjBzUGZIcHJTZw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMifEFVX3lxTFBVbEVuWEVVenZLUUU3bE4tQnE0aUdKYkFnTEZuNDFPY0tYVkRMTmJFUjNXbl9jYTFuaTZCQlpYS2ZSbXZQZUVOQzdZOEg0QmNJQ29iRllyUG9sX0pOdkk4ZS1tcExOQzh2eV9lZVU2WXhNTEEzaXJrUnljRzLSAYIBQVVfeXFMUGdvU2VUNTAwV3Q3emlNZnVlVFdPOUxpM2RCdGlmSmxKRTRoaGpzd2RyaWlrTWJyNENwMTU0UHFJbGkxWmJsSjgxTlV2bVVHTE9XU05KZ1F1LUp6bU9TWnVrbzZidkg1SzVyZHplV1RsVXE4TzgycU5qQjBzUGZIcHJTZw%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "게이머들이 Grand Theft Auto에 몰려들고 있음에도 불구하고 영국 소비자 지출은 인플레이션보다 뒤처집니다.",
          "original_url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxQUWpvSFpGR2V3SkZPcDdVaVV5QlRYQmtQWDM4Y0lxbk5fLWNIdkZZT2VEN01rclZGbDZ5UFdqWGR4YlkxX2xCY3ZaaUZ4VVdjeE1nOHhoWUh1MF9oaS1DVGdQZzZIQTJ0MzFNSnZ5aU9fVm5abHF3cFhIQUFBR0pMem0xSmQtZjlTa3BlUzVqbGJ5N19mckxsOWM2UHhLZFJGZk5BZkhmVTU2dkJ3SEFla0lwVnltdlR5TnZGWWdDSTZkSmVvN2d0V3JnMA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiywFBVV95cUxQUWpvSFpGR2V3SkZPcDdVaVV5QlRYQmtQWDM4Y0lxbk5fLWNIdkZZT2VEN01rclZGbDZ5UFdqWGR4YlkxX2xCY3ZaaUZ4VVdjeE1nOHhoWUh1MF9oaS1DVGdQZzZIQTJ0MzFNSnZ5aU9fVm5abHF3cFhIQUFBR0pMem0xSmQtZjlTa3BlUzVqbGJ5N19mckxsOWM2UHhLZFJGZk5BZkhmVTU2dkJ3SEFla0lwVnltdlR5TnZGWWdDSTZkSmVvN2d0V3JnMA%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Bessent는 민주당이 승리하면 트럼프가 적자 감축 계획을 가속화할 수 있다고 말했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxQYkVHOWtaZ3BxTzZuaERNSGRGYzhheFUtOFQwVjBSbGpaVWhwdnluYTVkb3JNZ1NsWHFCUi1LeG11ejVkUFFhMnhmeEk0TUlZN1pEeG1Qckdib2pYS2dpNFRKNnMxb0tvQU1fWkV0UmpPanlPNXJNQ0FnSlhBS0lMeXFmbExSXzhZcURSU0d1ZGJrWmIwN3FuUW56Qk1wUXhrZGdVWTc5eWlfSHU0eUdMeVlEa3c?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxQYkVHOWtaZ3BxTzZuaERNSGRGYzhheFUtOFQwVjBSbGpaVWhwdnluYTVkb3JNZ1NsWHFCUi1LeG11ejVkUFFhMnhmeEk0TUlZN1pEeG1Qckdib2pYS2dpNFRKNnMxb0tvQU1fWkV0UmpPanlPNXJNQ0FnSlhBS0lMeXFmbExSXzhZcURSU0d1ZGJrWmIwN3FuUW56Qk1wUXhrZGdVWTc5eWlfSHU0eUdMeVlEa3c%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:42"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Bessent, 이란 공격 시 '파괴적' 대응 위협",
      "title_en": "Watch Bessent Threatens 'Devastating' Response If Iran Attacks",
      "summary_ko": "Bessent, 이란이 Bloomberg.com을 공격할 경우 '파괴적인' 대응 위협. 중동 및 동유럽 지정학적 긴장 고조에 따른 국제 유가·원자재 공급망 충격과 인플레이션 재점화 가능성에 유의할 필요가 있습니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOc0hRbEF4R2FVQUJRNmY5UXdiYjRCYjRDanBNTFEwalRTRkdyUC14ZmdTY3ltcms1cTFBeUhMRWRnNFduTDNvTjNVU2xsak85YlE0YXNTXzFzcDhCdDduVDFwUWNta2RCME4xTnc1Zi1wRjIwTE12Q1RtVGloMUtYTE92N1ExZHRkakRaY0FOZnRLU2VGRml4WFhYcUxlMGJKc05kTlBKWlVwWUFYckE?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxOc0hRbEF4R2FVQUJRNmY5UXdiYjRCYjRDanBNTFEwalRTRkdyUC14ZmdTY3ltcms1cTFBeUhMRWRnNFduTDNvTjNVU2xsak85YlE0YXNTXzFzcDhCdDduVDFwUWNta2RCME4xTnc1Zi1wRjIwTE12Q1RtVGloMUtYTE92N1ExZHRkakRaY0FOZnRLU2VGRml4WFhYcUxlMGJKc05kTlBKWlVwWUFYckE%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 08 Dec 2026 00:00:00 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "트럼프, 이민자 막지 않으면 멕시코에 관세 두 배로 부과하겠다고 위협",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxNSzJwLS0tdmxjdGp1T3RFY29PR2JyaXRQVkVUREtlUkYzSWVfZ3ZwYlV0anNiTGc2VDlvQ2Y2UC1WZ1ZiTC1zOHJqYjRRcE9rVG0wSXpEUTZlN1E2Q0F3WmZsX1dDdG82NmtHYVpCNXJTTklFd05kMldLRGg0YktvX200bmZxSjJWZWVlUURielBYU0wtTTBRVjBKNEx4dWhrUjRndEQ2eHB0R2xvTmdZZQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxNSzJwLS0tdmxjdGp1T3RFY29PR2JyaXRQVkVUREtlUkYzSWVfZ3ZwYlV0anNiTGc2VDlvQ2Y2UC1WZ1ZiTC1zOHJqYjRRcE9rVG0wSXpEUTZlN1E2Q0F3WmZsX1dDdG82NmtHYVpCNXJTTklFd05kMldLRGg0YktvX200bmZxSjJWZWVlUURielBYU0wtTTBRVjBKNEx4dWhrUjRndEQ2eHB0R2xvTmdZZQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "베센트는 무질서한 엔화 움직임이 글로벌 시장을 불안정하게 만들 수 있다고 말했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxNZHBpa0Q1ZFFoeUswNkhnRWtLZEdNVmpSNU5Qd19FY2ZseVEtLTJNQ0J4SVNLUU83RDRWa0VyWWlhQlNUdXoxMldCa0VTXzlhZllsbnh6LXVPbDNSYW1rVmFyY0VNRHljVUlPZGR2MTFZTWotZ0drc2hoNHJJTDZzVEpUZW9ieEt2Ny15QmktV0l0MWx1Rnd4Y00xc2pIQ0FLZkxtdzlkUTZXMDYxOVBXX3lrMUtpN0d6?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiuAFBVV95cUxNZHBpa0Q1ZFFoeUswNkhnRWtLZEdNVmpSNU5Qd19FY2ZseVEtLTJNQ0J4SVNLUU83RDRWa0VyWWlhQlNUdXoxMldCa0VTXzlhZllsbnh6LXVPbDNSYW1rVmFyY0VNRHljVUlPZGR2MTFZTWotZ0drc2hoNHJJTDZzVEpUZW9ieEt2Ny15QmktV0l0MWx1Rnd4Y00xc2pIQ0FLZkxtdzlkUTZXMDYxOVBXX3lrMUtpN0d6%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Scott Bessent의 장밋빛 예측이 그의 신뢰성을 위험에 빠뜨리고 있습니다",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNY25CXzVxMHRPX0JJamVGZDRsdUZqNmowMzd1bVcwdVFnUG9TSVV2cDRsMkhPQWN5TVRYUV9WRGZHWDl4ZXdzVGthSWMyUW5tSkpqc2lWd0hReU5EZUtIMmxsNl9NRWpHNnBUOXFMRzBnZFpGRXhWenduVXpkeTlfY0VILUhPUWs5X2hmYWI4WlpFeUF5clhCN2l3MjBFSEJROXk2QWFJcmFYR1k0LTBJQ2RBTQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxNY25CXzVxMHRPX0JJamVGZDRsdUZqNmowMzd1bVcwdVFnUG9TSVV2cDRsMkhPQWN5TVRYUV9WRGZHWDl4ZXdzVGthSWMyUW5tSkpqc2lWd0hReU5EZUtIMmxsNl9NRWpHNnBUOXFMRzBnZFpGRXhWenduVXpkeTlfY0VILUhPUWs5X2hmYWI4WlpFeUF5clhCN2l3MjBFSEJROXk2QWFJcmFYR1k0LTBJQ2RBTQ%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Bessent가 엔화 거래자들에게 '지금은 내가 집이다'라고 말하는 모습을 시청하세요",
          "original_url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOZ1B3cFZWOUUwMk13UVpxbldvcXd5WE5STnM0N0NDaF9iZThyRS1xeHFzR0VoQmpYZzhvVGd0ekd6LUM5Vk9qZENFMlNEQzItcHFZblQzMmkwbzVId2RGVVc4MEoxTE5mZHBDRW9oRzdrVko5cEtweDRHM0s5aDVxdHNUaHlvcktfN1gzelVWdTFrRE9PUTZqSFhma3REZHU5?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMioAFBVV95cUxOZ1B3cFZWOUUwMk13UVpxbldvcXd5WE5STnM0N0NDaF9iZThyRS1xeHFzR0VoQmpYZzhvVGd0ekd6LUM5Vk9qZENFMlNEQzItcHFZblQzMmkwbzVId2RGVVc4MEoxTE5mZHBDRW9oRzdrVko5cEtweDRHM0s5aDVxdHNUaHlvcktfN1gzelVWdTFrRE9PUTZqSFhma3REZHU5%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:48"
    },
    {
      "source": "시사저널e",
      "title_ko": "글로벌 시상 석권 ‘붉은사막·아크 레이더스’···'TGA 최고상'은 언제?",
      "title_en": "",
      "summary_ko": "글로벌 시상 석권 ‘붉은사막·아크 레이더스’···'TGA 최고상'은 언제? 시사저널e. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. 시사저널e에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9VSU9xNERNSDJkWUxaZUJhTUpONUdReHhQU2Y5Skx3UjdqS05WM1RZUkx3WnFnbVRrTDcyNUthQmRxRHhwRHBySWI3MHVPNkQ3cFBrNTdXWTNfU29rN3UyX2d1OVJJRmh4V3E5SVk4ejB4Z9IBdkFVX3lxTFBjTXVYejZPUkY5aDRsLUsxalA5bXJ0Tk9mb044QTBGZk10MmJVQ3JrUjM3bzI1aU5XX0s0SlpHXzY3MTE1cHo1eUc1WW9aS0dLd1A4QWNDNW1zYW9UcmJMLV9CczBhWmkzYTEwc19KVzFWSXNFd0E?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9VSU9xNERNSDJkWUxaZUJhTUpONUdReHhQU2Y5Skx3UjdqS05WM1RZUkx3WnFnbVRrTDcyNUthQmRxRHhwRHBySWI3MHVPNkQ3cFBrNTdXWTNfU29rN3UyX2d1OVJJRmh4V3E5SVk4ejB4Z9IBdkFVX3lxTFBjTXVYejZPUkY5aDRsLUsxalA5bXJ0Tk9mb044QTBGZk10MmJVQ3JrUjM3bzI1aU5XX0s0SlpHXzY3MTE1cHo1eUc1WW9aS0dLd1A4QWNDNW1zYW9UcmJMLV9CczBhWmkzYTEwc19KVzFWSXNFd0E?oc=5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 35,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 09 Dec 2026 05:55:25 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-09 20:01:48"
    },
    {
      "source": "Bloomberg",
      "title_ko": "이란 휴전으로 안도감을 느낀 한국 증시 급등",
      "title_en": "Korean Stocks, Won Surge After Iran Ceasefire Brings Relief",
      "summary_ko": "이란 휴전으로 안도감을 느낀 한국 증시 급등 관련 핵심 동향이 발표되었습니다. 중동 및 동유럽 지정학적 긴장 고조에 따른 국제 유가·원자재 공급망 충격과 인플레이션 재점화 가능성에 유의할 필요가 있습니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOY3RHazFvc09TOVE1OVZMM0RoQVY1LWIxRkFwOFVpNHlFUXV3clZNU2MtV25vWS1NRURGYnROaGxETFhlQkNaYjVhR0VUeHZOLVJJS2NabF9yZnVKWDJLMjZDSWJVd1gzTmY0V2R1U1Zrak51dHpwd3doTVYtMlY4cjd4YnlPeExPME1yMW1TZUp0em81dWM1SFF4U3RjM2F2YXpKbTI4WkJqeXlrdEE?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxOY3RHazFvc09TOVE1OVZMM0RoQVY1LWIxRkFwOFVpNHlFUXV3clZNU2MtV25vWS1NRURGYnROaGxETFhlQkNaYjVhR0VUeHZOLVJJS2NabF9yZnVKWDJLMjZDSWJVd1gzTmY0V2R1U1Zrak51dHpwd3doTVYtMlY4cjd4YnlPeExPME1yMW1TZUp0em81dWM1SFF4U3RjM2F2YXpKbTI4WkJqeXlrdEE%3Foc%3D5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Wed, 08 Apr 2026 07:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "한국 주식 하락, 작성자 작성자 Dump Hot Chip Shares",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxOS2pnVzJJVVhkZ2FRUTBDajFLUHdhUFM0aXM2eU5IQTIyaFdVRUJ6UndKc083cy1zcnJUVEo5dzBtQTFsb2s4R09HQVNMYUZuQS1pZkdzSDZOMmpJeFRreHpoMEhkaFE0NWJpYTFnVXJKR1lCTnpwMnVUS1RDb2I2cVU2dHNkZTQxdnNtSWdfUTFubUlabEZKZEpVOWZCVVExS2ZrdU1sZUNGYmQ0aGNKdA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxOS2pnVzJJVVhkZ2FRUTBDajFLUHdhUFM0aXM2eU5IQTIyaFdVRUJ6UndKc083cy1zcnJUVEo5dzBtQTFsb2s4R09HQVNMYUZuQS1pZkdzSDZOMmpJeFRreHpoMEhkaFE0NWJpYTFnVXJKR1lCTnpwMnVUS1RDb2I2cVU2dHNkZTQxdnNtSWdfUTFubUlabEZKZEpVOWZCVVExS2ZrdU1sZUNGYmQ0aGNKdA%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:51"
    },
    {
      "source": "Bloomberg",
      "title_ko": "97년 참사로 상처 입은 한국, 초조하게 24회 개막",
      "title_en": "Scarred by ‘97 Crash, Korea Nervously Opens 24-Hour Won Trading",
      "summary_ko": "97년 참사로 상처 입은 한국, 초조하게 24회 개막 관련 핵심 동향이 발표되었습니다. 국내 금융시장에 대한 외국인 자본 유출입 및 환율 안정성에 영향을 주는 주요 요인입니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxPY1RpQVROZFFqTGdqZ0UySERVM3pQUENOanJQRWtvcUxsNUpORVFjTHB1bjhjNVR4MXhJV3E3R1RQazV5NnZ2SXZXdWpQTXVMd1Q3djdfRHhfRWxjMDhJUGZvY3RNR2dzeFJkcVJ4ZEFWVk5zWVpIR3NoUzl4aW9UOU1DTTN2eXoySmVtMGVXRlJrUURnS2h4Y1hpZU1nbGZpbGF6RGZJSXBTVm9V?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirAFBVV95cUxPY1RpQVROZFFqTGdqZ0UySERVM3pQUENOanJQRWtvcUxsNUpORVFjTHB1bjhjNVR4MXhJV3E3R1RQazV5NnZ2SXZXdWpQTXVMd1Q3djdfRHhfRWxjMDhJUGZvY3RNR2dzeFJkcVJ4ZEFWVk5zWVpIR3NoUzl4aW9UOU1DTTN2eXoySmVtMGVXRlJrUURnS2h4Y1hpZU1nbGZpbGF6RGZJSXBTVm9V%3Foc%3D5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 02 Jul 2026 07:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "한국 은행들, 24일까지 거래장 확대",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxQOWpILWluNWZQd1lMODlsbS1EY1BjMTViZ1N4MGQyTjlEMHMtUWVBRjdlNDRwY1hiTjRhcjM1ZkhwdEhsYnJRU1lib21ORFBBYmpRNm1DUmJWa3N4eTJpWWFjal8wU0tRTWJDS09hMHVLRl9vVmZWMmtoU0NQeE5KbjhUQ01uRE4yZUYtQjhNbE5ST0NrVnV4bGhFSEdQRTR2eEFwMDdPVldxa1lNdDdHeF9rODk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxQOWpILWluNWZQd1lMODlsbS1EY1BjMTViZ1N4MGQyTjlEMHMtUWVBRjdlNDRwY1hiTjRhcjM1ZkhwdEhsYnJRU1lib21ORFBBYmpRNm1DUmJWa3N4eTJpWWFjal8wU0tRTWJDS09hMHVLRl9vVmZWMmtoU0NQeE5KbjhUQ01uRE4yZUYtQjhNbE5ST0NrVnV4bGhFSEdQRTR2eEFwMDdPVldxa1lNdDdHeF9rODk%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "KRW/USD: 한국 준비중",
          "original_url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxNQlNreXZGaGRndzJEbXV0ZXdMVFJ3RTNzbHpsZ3loSVJQQ3B2NjZrYkNfUDNrbE83Y241T1V3WEVfR25PaFZuWDBDdVlWSnhQZjlNalVqX0JobGxFdTk4YUtMWFRya3hKZ1dsRUZ4bE9QUnczUklVV2dFT01pSnU4cTZJclpLWGQteEhlOW1DWXBja3diVWlMN1NUazZiWkpWQnFRSmVUZEJyNVhkcGN4bnhkbzVNVEFXbVhpbg?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivAFBVV95cUxNQlNreXZGaGRndzJEbXV0ZXdMVFJ3RTNzbHpsZ3loSVJQQ3B2NjZrYkNfUDNrbE83Y241T1V3WEVfR25PaFZuWDBDdVlWSnhQZjlNalVqX0JobGxFdTk4YUtMWFRya3hKZ1dsRUZ4bE9QUnczUklVV2dFT01pSnU4cTZJclpLWGQteEhlOW1DWXBja3diVWlMN1NUazZiWkpWQnFRSmVUZEJyNVhkcGN4bnhkbzVNVEFXbVhpbg%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "한국 계획 24",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPMWVpZE85RGUzVkdGWnJvTjkwbkQxV0VoNUV6Q2lvNFA0emh2WGxJYnJRS0MwOVcyZ2pZUTcxb2Z1MTJkUTR0N1lkQkhEZG5YYmZPUkZzNGNJdTRMWDA3MU9jajR4ZVU5MFhmTllOaFBlRDh2Q3Q0VTcxNk0wcVROa1NrTlNVbUVtbHNKckNkdUpZS0pIa0x5RmFJLVVsTFJrNmhmUDZ3UzhEemRSNml6RWhSSUM?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxPMWVpZE85RGUzVkdGWnJvTjkwbkQxV0VoNUV6Q2lvNFA0emh2WGxJYnJRS0MwOVcyZ2pZUTcxb2Z1MTJkUTR0N1lkQkhEZG5YYmZPUkZzNGNJdTRMWDA3MU9jajR4ZVU5MFhmTllOaFBlRDh2Q3Q0VTcxNk0wcVROa1NrTlNVbUVtbHNKckNkdUpZS0pIa0x5RmFJLVVsTFJrNmhmUDZ3UzhEemRSNml6RWhSSUM%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "한국이 원화 거래를 더 쉽게 만드는 이유",
          "original_url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxPQVRXSXVMVXpWa1hDWHNHQmh0dU5EZkZqRlR4S2FETDhqQVRwcHJvQjd3U01POUZoQ1JqLU5QWFJWTGJndjBxUERNX2tkQlI2djlJakRUVVF2X2cwcnhTQnBCTWgyQzdaWW8tWXdDaDhhVFhXbE1OeC1fV1Z6M2VhTjVlTnhGZmliVEhkYkZnbER1RG5LNk9xREE4Z0VwX1gtcUxtMkxKUWZ1ajRRUzBJTGIyRmxVTDJmMndBaW5Oek5TMWFTMlE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixgFBVV95cUxPQVRXSXVMVXpWa1hDWHNHQmh0dU5EZkZqRlR4S2FETDhqQVRwcHJvQjd3U01POUZoQ1JqLU5QWFJWTGJndjBxUERNX2tkQlI2djlJakRUVVF2X2cwcnhTQnBCTWgyQzdaWW8tWXdDaDhhVFhXbE1OeC1fV1Z6M2VhTjVlTnhGZmliVEhkYkZnbER1RG5LNk9xREE4Z0VwX1gtcUxtMkxKUWZ1ajRRUzBJTGIyRmxVTDJmMndBaW5Oek5TMWFTMlE%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:56"
    },
    {
      "source": "매일경제",
      "title_ko": "원/달러 환율 5.8원 오른 1,320.2원…미국 FOMC 경계감",
      "title_en": "",
      "summary_ko": "원/달러 환율 5.8원 오른 1,320.2원…미국 FOMC 경계감 매일경제 마켓. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 매일경제뿐만 아니라 뉴스1, 연합뉴스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFBvdFQzRmhjUHZXUVZyRzNWUTMxOHE5UTFBT2F5QnVXdkh1ZExNX2RKTHBBMXRiQU5NdmxrYzR1LVN1NEY3SmJGVThrUzE3Vm1IOWc?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFBvdFQzRmhjUHZXUVZyRzNWUTMxOHE5UTFBT2F5QnVXdkh1ZExNX2RKTHBBMXRiQU5NdmxrYzR1LVN1NEY3SmJGVThrUzE3Vm1IOWc?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 08 Dec 2026 07:25:28 GMT",
      "related_articles": [
        {
          "source": "연합뉴스",
          "title_ko": "원/달러 환율 1,319.9원…미국 금리 결정 앞두고 소폭 하락",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBEbXNidVMwWUZXVHJPVWt0dTFnYXhjd0ZLRk9aeEs5YTdKR1hWRU14cFNVNDA3d2ZHWXc1c2hPMGlib3VObldNOXFyVHFqY1A2aUlveENFajhxY1nSAWBBVV95cUxQazByNW1YaktGd04xNXJpNi1MaVFTekRRcVZ2Smt2SndMR2JLc09GWWtqRWx5Z3FiSnNpWmVSXzVoY2lMYzZuaU9rRzM0RmZiTGVoSHpqQVVZbTFDNVdaSms?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBEbXNidVMwWUZXVHJPVWt0dTFnYXhjd0ZLRk9aeEs5YTdKR1hWRU14cFNVNDA3d2ZHWXc1c2hPMGlib3VObldNOXFyVHFqY1A2aUlveENFajhxY1nSAWBBVV95cUxQazByNW1YaktGd04xNXJpNi1MaVFTekRRcVZ2Smt2SndMR2JLc09GWWtqRWx5Z3FiSnNpWmVSXzVoY2lMYzZuaU9rRzM0RmZiTGVoSHpqQVVZbTFDNVdaSms?oc=5"
        },
        {
          "source": "뉴스1",
          "title_ko": "달러·원 환율, FOMC 경계감 속 0.3원 내린 1319.9원(종합)",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5XeXYxdkl3Rng0VE1samdFVndFd1RqNzZkajNUN0ZXbnA2alJURFZfTXJwa2ZiZVhUQWx3Sy1kaVpXdldnNWFLbVVjeEF4Z3dDSnBLdGltSVNlUkU?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5XeXYxdkl3Rng0VE1samdFVndFd1RqNzZkajNUN0ZXbnA2alJURFZfTXJwa2ZiZVhUQWx3Sy1kaVpXdldnNWFLbVVjeEF4Z3dDSnBLdGltSVNlUkU?oc=5"
        },
        {
          "source": "OBC 뉴스",
          "title_ko": "외환｜달러-원 환율, 연준 FOMC 앞두고 뉴욕장서 1,320원 초반 거래",
          "original_url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5Uem1LRjAxMzZGSG1lNlA4T2xqRklZZnNobldEOU90ZmdoOC1WTl9JVkNLMzg0X1QwWmJwczJsdDJoaUs3Wk9vczltdHBmRmJoU0xsdlRFaHJpeTBSZTdxSWVhU1BSNTMzU3c?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5Uem1LRjAxMzZGSG1lNlA4T2xqRklZZnNobldEOU90ZmdoOC1WTl9JVkNLMzg0X1QwWmJwczJsdDJoaUs3Wk9vczltdHBmRmJoU0xsdlRFaHJpeTBSZTdxSWVhU1BSNTMzU3c?oc=5"
        },
        {
          "source": "조세일보",
          "title_ko": "원·달러 환율, 1319.0원…달러, 美 FOMC 경계 속 강보합",
          "original_url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTFBlT3NrZ2M1eFBqRnhDNms2R3JCTFdrMGtRYjhDY1V5b19QdGVORThwX1ZkUXJwWXl3dm45TDFfQkpnaHhaMXNfYW5KT2pva1hJVGhmTFIySVFCOTcyaWlJ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTFBlT3NrZ2M1eFBqRnhDNms2R3JCTFdrMGtRYjhDY1V5b19QdGVORThwX1ZkUXJwWXl3dm45TDFfQkpnaHhaMXNfYW5KT2pva1hJVGhmTFIySVFCOTcyaWlJ?oc=5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:56"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "\"네고에 맞서는 외국인 주식 매도…연말 달러-원 하단은 1,300원\"",
      "title_en": "",
      "summary_ko": "\"네고에 맞서는 외국인 주식 매도…연말 달러-원 하단은 1,300원\" 연합인포맥스. 외국인 투자자의 국내 증시(코스피/반도체 대형주) 순매수 유입 및 원/달러 환율 1년·3년 평균선 회복 여부를 가늠하는 핵심 대외 지표입니다. 연합인포맥스뿐만 아니라 인포스탁데일리, www.ebn.co.kr 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9tLWxuUVJtcGpNUXB0WTNJRFp5M2NsakJHMEUxTEhVYVVreTZ0MzA3bi13aENXUEd5V1pWd3QtR090YVN0OGk0Y2t0YlJyY25INk9QQUFqdjJTNDhIOENUZFFQMmQ5V1I2TGk0c3BMRlXSAXRBVV95cUxPekI4YzE4U0RCSWRJRDlya2FHVTB5ZUgySk9ONHo5SDlpVy1KQnhXVWtyYkprRUx4djJlRE1NbHd1LUFUQm5JSVFuU0ljSTVJRTdPTzNxbVRoVF9Pd2txTzA0RUJaVXZGUzhXY3hzUVp1SWRBLQ?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9tLWxuUVJtcGpNUXB0WTNJRFp5M2NsakJHMEUxTEhVYVVreTZ0MzA3bi13aENXUEd5V1pWd3QtR090YVN0OGk0Y2t0YlJyY25INk9QQUFqdjJTNDhIOENUZFFQMmQ5V1I2TGk0c3BMRlXSAXRBVV95cUxPekI4YzE4U0RCSWRJRDlya2FHVTB5ZUgySk9ONHo5SDlpVy1KQnhXVWtyYkprRUx4djJlRE1NbHd1LUFUQm5JSVFuU0ljSTVJRTdPTzNxbVRoVF9Pd2txTzA0RUJaVXZGUzhXY3hzUVp1SWRBLQ?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Sat, 05 Dec 2026 00:55:01 GMT",
      "related_articles": [
        {
          "source": "매일경제",
          "title_ko": "코스피, 외국인·기관 매도에 5300 회복 실패…삼전닉스 1%대 하락",
          "original_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9BTWszZVRhdG5jQ1dkQTBiVFlXUXZSUE9zMktQS3VGaTdiNm1ONGZROGVwaXoyOWFMd0UxaUc2emZBUkxNVlJMSHZKRmRvMkpQcXc?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9BTWszZVRhdG5jQ1dkQTBiVFlXUXZSUE9zMktQS3VGaTdiNm1ONGZROGVwaXoyOWFMd0UxaUc2emZBUkxNVlJMSHZKRmRvMkpQcXc?oc=5"
        },
        {
          "source": "인더스트리뉴스",
          "title_ko": "코스피, 외국인·기관 동반 매도에 1.27% 하락…5300선 내줘",
          "original_url": "https://news.google.com/rss/articles/CBMickFVX3lxTE52ZzN2QVVLd3FQdldxMFN0WllvY3ZoV3JlODRCU295RjJDTXlMRUFjTHRBaGg3T0Q0OGVycFF3SWljOWdEUHhhb1AxcVFrbVJ0OC1MNi1HZHduNzBwMG5pd1dYWjR1dllZVzF0V2lQaG04QQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMickFVX3lxTE52ZzN2QVVLd3FQdldxMFN0WllvY3ZoV3JlODRCU295RjJDTXlMRUFjTHRBaGg3T0Q0OGVycFF3SWljOWdEUHhhb1AxcVFrbVJ0OC1MNi1HZHduNzBwMG5pd1dYWjR1dllZVzF0V2lQaG04QQ?oc=5"
        },
        {
          "source": "인포스탁데일리",
          "title_ko": "[1208마감체크] 코스피, 외국인 1조 매도에도 2% 상승... 5300선 회복",
          "original_url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE5GaXFrM1M1YUtQNk9ZV0JaREtiN1RjRzdOcnpTeTZZTGxjalNsckt6M2M0WGZIMjhnZ0RfbEc2STFRT20xSVV3UzVWMFltdFZPY3lkc3NnUWZkZWJBUC1Ud2J5SHNUYmFrVWhUNVBsQjNvX28tMGc?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE5GaXFrM1M1YUtQNk9ZV0JaREtiN1RjRzdOcnpTeTZZTGxjalNsckt6M2M0WGZIMjhnZ0RfbEc2STFRT20xSVV3UzVWMFltdFZPY3lkc3NnUWZkZWJBUC1Ud2J5SHNUYmFrVWhUNVBsQjNvX28tMGc?oc=5"
        },
        {
          "source": "www.ebn.co.kr",
          "title_ko": "코스피, 외국인 1조 매도에도 2% 반등…코스닥 3.15% 상승",
          "original_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9FV3lDbmlWMmZsa3Z5VFBuZUtQVW5nSW9YeG9aWGZoeUJHaGs3UUdOVE5TMUZmSHRwYlN2aFVDQjgtVnN1aDVJd0JTSllDbmtTdzJkN1QxcW54ZUZJOGVoOE11VUtoSmx2?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9FV3lDbmlWMmZsa3Z5VFBuZUtQVW5nSW9YeG9aWGZoeUJHaGs3UUdOVE5TMUZmSHRwYlN2aFVDQjgtVnN1aDVJd0JTSllDbmtTdzJkN1QxcW54ZUZJOGVoOE11VUtoSmx2?oc=5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:56"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "국채선물 강보합 출발…美 금리 연동 속 외국인 순매도",
      "title_en": "",
      "summary_ko": "국채선물 강보합 출발…美 금리 연동 속 외국인 순매도 연합인포맥스. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. 연합인포맥스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE8wa25NNS1pVEVSMDR3VTBLbWotTDhBeDNmZDVQeEJ4dFozSExoTnRxZ0tPTVp3UkF1d1pEVC02cm1rVDhsdHVPU0dfYWJqWG16MW1uYTR2RE9KdHhhZW9WQzdZLS1EMDNnaUxGTWN4SlA?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE8wa25NNS1pVEVSMDR3VTBLbWotTDhBeDNmZDVQeEJ4dFozSExoTnRxZ0tPTVp3UkF1d1pEVC02cm1rVDhsdHVPU0dfYWJqWG16MW1uYTR2RE9KdHhhZW9WQzdZLS1EMDNnaUxGTWN4SlA?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 07 Dec 2026 02:09:47 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-09 20:01:56"
    },
    {
      "source": "연합뉴스",
      "title_ko": "미국 내일 기준금리 결정…인상은 기정사실·점도표 주목",
      "title_en": "",
      "summary_ko": "미국 내일 기준금리 결정…인상은 기정사실·점도표 주목 연합뉴스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 연합뉴스뿐만 아니라 KBS 뉴스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9tS01ldUlxQVRRSlFTdXhySE9TYm1jeWxVc1FzS0NHLWRhQzQ3X1hoYmREbDBnR05sTmgtbjlYSW5aX2NRM0ZFOFRsZ0hMNTdrY0QwSUFJdzExUnPSAWBBVV95cUxPV1h0MTY2VnZmMktBN3Q4aFBsN2M1UkRIN2l1d0lPRXg0THdiUTd0cEFLSlhSM2N6dkR1LXBKMVVqU2Jsd00yNXVZZzFFaEF5dk1TRGpWZ1E2WFFwOHBBQ04?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9tS01ldUlxQVRRSlFTdXhySE9TYm1jeWxVc1FzS0NHLWRhQzQ3X1hoYmREbDBnR05sTmgtbjlYSW5aX2NRM0ZFOFRsZ0hMNTdrY0QwSUFJdzExUnPSAWBBVV95cUxPV1h0MTY2VnZmMktBN3Q4aFBsN2M1UkRIN2l1d0lPRXg0THdiUTd0cEFLSlhSM2N6dkR1LXBKMVVqU2Jsd00yNXVZZzFFaEF5dk1TRGpWZ1E2WFFwOHBBQ04?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Tue, 08 Dec 2026 23:09:30 GMT",
      "related_articles": [
        {
          "source": "KBS 뉴스",
          "title_ko": "미국 내일 기준금리 결정…“0.25%p 인상 확률 95.2%”",
          "original_url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTFBkNjRRS0hqT3ZOS3M4bHFXOS1lczZCRWdMb0tTNjNCeTRTV3habm9nTGI4WXNIaVJCVXRLbm5UeFl3blM4SXBPcGhmemU1TFVuSzNsamFVYXcyTDQzdmp6ZFItT3Q2Zw?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTFBkNjRRS0hqT3ZOS3M4bHFXOS1lczZCRWdMb0tTNjNCeTRTV3habm9nTGI4WXNIaVJCVXRLbm5UeFl3blM4SXBPcGhmemU1TFVuSzNsamFVYXcyTDQzdmp6ZFItT3Q2Zw?oc=5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:56"
    },
    {
      "source": "Chosunbiz",
      "title_ko": "뉴욕증시, ‘연준 기준금리 결정’ 앞두고 하락 출발… 나스닥 0.06%↓",
      "title_en": "",
      "summary_ko": "뉴욕증시, ‘연준 기준금리 결정’ 앞두고 하락 출발… 나스닥 0.06%↓ Chosunbiz. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Chosunbiz에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMingFBVV95cUxQeUdSM3FQdkY0YTJoSUxGUm0yODhIT3hmN0x6Wkk5bWlUYlRMcWhoTTNOUVQ2VmxOSUNsSzBXSF82alc0Q3U4bFhLZHdmb1JGaGFUYzZDWnVWY3VxOE9xRG9Ba2h5bm5IOXVJZzd2OC1ZQXl0OFNPQlBTRzR1UG4ydEp3Ym1DdlVKc01wcHhvMS1CWm5vMXpKNVFqYnNtZ9IBsgFBVV95cUxNVUpUcUtid25GaC1kaGV3S3pfbnF0SlR4Y3VtbTh0Z20tUWVFZjhMcVl3MGFxRTFYS2E4akRheHc0aUVVMUZBWGNTaVU2SlVmTHN4d3RoSGlaU3loSzBEckNaaEhpY0Nva0FwUkl0VTNzc3lEZWRmaURobTFpTEF2WXBCM0NiZXhQY2NHaXBSZEtyeVVNY1oxUHBZOGlmS2RvXy1QRlA3a3hEWDgzYlhvNkJn?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMingFBVV95cUxQeUdSM3FQdkY0YTJoSUxGUm0yODhIT3hmN0x6Wkk5bWlUYlRMcWhoTTNOUVQ2VmxOSUNsSzBXSF82alc0Q3U4bFhLZHdmb1JGaGFUYzZDWnVWY3VxOE9xRG9Ba2h5bm5IOXVJZzd2OC1ZQXl0OFNPQlBTRzR1UG4ydEp3Ym1DdlVKc01wcHhvMS1CWm5vMXpKNVFqYnNtZ9IBsgFBVV95cUxNVUpUcUtid25GaC1kaGV3S3pfbnF0SlR4Y3VtbTh0Z20tUWVFZjhMcVl3MGFxRTFYS2E4akRheHc0aUVVMUZBWGNTaVU2SlVmTHN4d3RoSGlaU3loSzBEckNaaEhpY0Nva0FwUkl0VTNzc3lEZWRmaURobTFpTEF2WXBCM0NiZXhQY2NHaXBSZEtyeVVNY1oxUHBZOGlmS2RvXy1QRlA3a3hEWDgzYlhvNkJn?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 09 Dec 2026 15:08:00 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-09 20:01:56"
    },
    {
      "source": "매일경제",
      "title_ko": "[2보] 美연준, 기준금리 0.25%p 인상…3개월만에 추가 긴축",
      "title_en": "",
      "summary_ko": "[2보] 美연준, 기준금리 0.25%p 인상…3개월만에 추가 긴축 매일경제 마켓. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 매일경제뿐만 아니라 연합인포맥스, 한국경제 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE5rRXRmN05hWTkyUkpPS1I3NzR3SjFfUklXdEhDMFBlWW43V3BVV1IzUmZMME5pUWNwT2xhZklPdEU2THFVWDRDSWhGbExGZlp5UVE?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE5rRXRmN05hWTkyUkpPS1I3NzR3SjFfUklXdEhDMFBlWW43V3BVV1IzUmZMME5pUWNwT2xhZklPdEU2THFVWDRDSWhGbExGZlp5UVE?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 25,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 09 Dec 2026 19:03:28 GMT",
      "related_articles": [
        {
          "source": "한국경제",
          "title_ko": "[속보] 美 기준금리 연 4~4.25%로 인상…내년 2번 추가인상 전망 [Fed 워치]",
          "original_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFB2OG5tazNpVzdrUFF5YS15ZFZSY0RIc05jWW54QTN4Q1FRVnFQdktqcXVWdkxqYzJPMDJFT1pnX1ZFVmQtTTFIN0d5aDVYZlNTLXhwalBaLWoyZw?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFB2OG5tazNpVzdrUFF5YS15ZFZSY0RIc05jWW54QTN4Q1FRVnFQdktqcXVWdkxqYzJPMDJFT1pnX1ZFVmQtTTFIN0d5aDVYZlNTLXhwalBaLWoyZw?oc=5"
        },
        {
          "source": "연합인포맥스",
          "title_ko": "캐나다 중앙은행, 기준금리 25bp 인상…2회 연속으로 2.75%",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBDcmdOMGpfS3VWVDdwVnpuMklGWWE0aVpzRXBHSHltS21XcklEaGdtdVVJeEVGYjRCc1NuN1pOaE9nOVBudEtuNGdRdWJOc3BZTzJ6SDZIYWozU2ppcFJITHR3ZWFLSEtoUDJGdVFSRETSAXRBVV95cUxQUTFvTGRoZG9ZUWFOVVlOa2RGc1FGMGdxOWNFOUZGamRUM0JIYXdkQTg4eHJZV0lXUVFPR053RzlZWFI0amVDVU5MVFYxSVVwMkdYdXBIQnF3UWlIX0duTHNDc0syYi1rbmRJTy1CSV9Hb3BwVA?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBDcmdOMGpfS3VWVDdwVnpuMklGWWE0aVpzRXBHSHltS21XcklEaGdtdVVJeEVGYjRCc1NuN1pOaE9nOVBudEtuNGdRdWJOc3BZTzJ6SDZIYWozU2ppcFJITHR3ZWFLSEtoUDJGdVFSRETSAXRBVV95cUxQUTFvTGRoZG9ZUWFOVVlOa2RGc1FGMGdxOWNFOUZGamRUM0JIYXdkQTg4eHJZV0lXUVFPR053RzlZWFI0amVDVU5MVFYxSVVwMkdYdXBIQnF3UWlIX0duTHNDc0syYi1rbmRJTy1CSV9Hb3BwVA?oc=5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:56"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "[2027 가계대출②] 가계부채 비율 70%대 눈앞…GDP 증가 효과 걷어보니",
      "title_en": "",
      "summary_ko": "[2027 가계대출②] 가계부채 비율 70%대 눈앞…GDP 증가 효과 걷어보니 연합인포맥스. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. 연합인포맥스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5aOXhVOWRmNzJtVU5YbTlucGZtc2NMTEpkN0lQTEZkVzdIV3pZZmxya0EtTUtFS3F5cDJkb3NfdWRNV21SX0NkNVEyZzdFcGtZeGVVX2psREpHMjl1cGNGblRSM3UxMFpCS2cwUnUxMVY?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5aOXhVOWRmNzJtVU5YbTlucGZtc2NMTEpkN0lQTEZkVzdIV3pZZmxya0EtTUtFS3F5cDJkb3NfdWRNV21SX0NkNVEyZzdFcGtZeGVVX2psREpHMjl1cGNGblRSM3UxMFpCS2cwUnUxMVY?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 25,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 09 Dec 2026 00:00:11 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-09 20:01:56"
    },
    {
      "source": "매일경제",
      "title_ko": "한은 금통위원 “높은 불확실성 아래 양날의 검”…점도표 개선 필요성 검토",
      "title_en": "",
      "summary_ko": "한은 금통위원 “높은 불확실성 아래 양날의 검”…점도표 개선 필요성 검토 매일경제 마켓. 한국은행의 금리 결정 및 국내 수출입 펀더멘털, 가계부채와 부동산 경기에 미치는 파급 효과를 주목할 필요가 있습니다. 매일경제뿐만 아니라 한국경제 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE04aTc3TnA5WVdYZ3JUaTRZMWRwV09UWFVTZXpvVjZOTlF1ZUd1S1ZVelFHVW81TU9VbVRtOWJQWFpMUkYxcW8weU1HTFBlQ0NHMEE?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE04aTc3TnA5WVdYZ3JUaTRZMWRwV09UWFVTZXpvVjZOTlF1ZUd1S1ZVelFHVW81TU9VbVRtOWJQWFpMUkYxcW8weU1HTFBlQ0NHMEE?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 25,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Mon, 07 Dec 2026 06:56:38 GMT",
      "related_articles": [
        {
          "source": "한국경제",
          "title_ko": "김진일 금통위원 \"포워드 가이던스, 양날의 검...지속적 개선 추진\"",
          "original_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9JMVVULWhwMXJHb1Z1YURxZzl6V1pnVVRmWDVKR3gxOU1RQ29ZUTNpbXkxTVJhcFFwUTlUZndwZHd2a29JYzZKYnJmcDRxVFZpUnF2a01pRUZxQQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9JMVVULWhwMXJHb1Z1YURxZzl6V1pnVVRmWDVKR3gxOU1RQ29ZUTNpbXkxTVJhcFFwUTlUZndwZHd2a29JYzZKYnJmcDRxVFZpUnF2a01pRUZxQQ?oc=5"
        }
      ],
      "crawled_at": "2026-12-09 20:01:56"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Nvidia의 두려움이 FOMC(공개시장위원회)를 무색하게 만드는 것을 지켜보세요: 시장 분석",
      "title_en": "Watch Nvidia Fears Overshadow the FOMC: Market Analysis",
      "summary_ko": "Nvidia의 우려로 인해 FOMC(공개시장위원회): 시장 분석 Bloomberg.com. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxPN25MU1FJTGxYUk1tYkZ6eWZ5TkZBbThhUXk5c1BBcDM2OFVzUGZJckMxREZVRURSbnA5Wm1UeVRJR0k1TnlGWUdLQjlNLTNWVExKNVNGZHpuQmltdHJhLTdKbnhzeGZiclczTXVyR0tHeEI3dlZ4SlVMTFNwRFY5TkFTZlBianNQYlplTWVTRkxqZ05rM1dTNnNrY2lZV0ZQamM4Vg?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipAFBVV95cUxPN25MU1FJTGxYUk1tYkZ6eWZ5TkZBbThhUXk5c1BBcDM2OFVzUGZJckMxREZVRURSbnA5Wm1UeVRJR0k1TnlGWUdLQjlNLTNWVExKNVNGZHpuQmltdHJhLTdKbnhzeGZiclczTXVyR0tHeEI3dlZ4SlVMTFNwRFY5TkFTZlBianNQYlplTWVTRkxqZ05rM1dTNnNrY2lZV0ZQamM4Vg%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Wed, 09 Dec 2026 08:18:32 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "엔비디아, 오픈AI, 마이크로소프트, AI 에이전트 상호운용성을 위한 컨소시엄 구성",
          "original_url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxOc3RJUlU5eUV5YkNyVmMxTUVyd2FYOUh4SE1IVXp1bm9RMlB0OHQxRFJjVG1tbU9hbXBLb1JQc3ZseVBzU2p2WThsR2s5bHlIM2xNSEZMeDBYaGhvT0RUV2Q2MTU1elByb1FaWVA2QlExN2hxWU1Fc2pwS0FYLUNCWG5uTHdlUk1nQ1FOT211UTFxYU5YOURMNE94aGp6NjAyZE1xeFM3NFFQck1Fb3d4T1lGUHRKTVVsMENLNktfckM?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiwAFBVV95cUxOc3RJUlU5eUV5YkNyVmMxTUVyd2FYOUh4SE1IVXp1bm9RMlB0OHQxRFJjVG1tbU9hbXBLb1JQc3ZseVBzU2p2WThsR2s5bHlIM2xNSEZMeDBYaGhvT0RUV2Q2MTU1elByb1FaWVA2QlExN2hxWU1Fc2pwS0FYLUNCWG5uTHdlUk1nQ1FOT211UTFxYU5YOURMNE94aGp6NjAyZE1xeFM3NFFQck1Fb3d4T1lGUHRKTVVsMENLNktfckM%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "AI 지출 성장이 둔화됨에 따라 Nvidia 투자자가 지분을 줄이는 모습을 시청하세요",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOWXB1MVIwZngzVEpqYjlrQ0VCWDB3QUZsRWN4SjBsSFV1RWhtN1prQ2FDejRPX0Y2VWFWWFh0aDdUNkdoQ1FnWTk4V2cyc1VzbkNoY2E3cGREN3lCci02bWZRbXFUY3pXWEttY1M2dzZKRFZZOHljYzA0cnFqRU5KQTZzeV9tT3BPUDA5S2FnYXRWM0VhX21mMmVoNmc1eGpMS1lPVU5URkF2YW1QZVE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxOWXB1MVIwZngzVEpqYjlrQ0VCWDB3QUZsRWN4SjBsSFV1RWhtN1prQ2FDejRPX0Y2VWFWWFh0aDdUNkdoQ1FnWTk4V2cyc1VzbkNoY2E3cGREN3lCci02bWZRbXFUY3pXWEttY1M2dzZKRFZZOHljYzA0cnFqRU5KQTZzeV9tT3BPUDA5S2FnYXRWM0VhX21mMmVoNmc1eGpMS1lPVU5URkF2YW1QZVE%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "엔비디아의 중국 칩 스캔들이 심화되는 것을 지켜보세요",
          "original_url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxQUV9kZGxaWS1zMC1lR2pud2FXTk1WY1NJM2M3bF84aFh3dzNMcUZmb1A3Z042b1RzQXQtanZkYzRnNm1jOGVCeHZ5SFpGTGx4c1BXSm9DUjRDbFY4VG0zcEFrTE5GN3V5SG9UUkExM0dlbnJ4TVhzV1Z6ZnYyd1BGZHRaRzJDaVk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMihwFBVV95cUxQUV9kZGxaWS1zMC1lR2pud2FXTk1WY1NJM2M3bF84aFh3dzNMcUZmb1A3Z042b1RzQXQtanZkYzRnNm1jOGVCeHZ5SFpGTGx4c1BXSm9DUjRDbFY4VG0zcEFrTE5GN3V5SG9UUkExM0dlbnJ4TVhzV1Z6ZnYyd1BGZHRaRzJDaVk%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia Scrutiny가 AI 거래에 성공하고 Bloomberg의 Women, Money & Power가 시작되는 모습을 시청하세요",
          "original_url": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxNN2MxZ2hXRUdtajlqOGZyNjRBMlRadENuSjdmMHF2UnZqTTkzVjM5MzVpZzN5aWhOb3k0OTE2Y3FRSlNkelA2NEQxSFR4ai04cF9OZXlGNTN2aXBMcmcySEFlaDNyMEFtSnJwdHY2bkUtUy16SkVpTXMxR0tQLWhIZFJJTTNEdDBWUVVn?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiiwFBVV95cUxNN2MxZ2hXRUdtajlqOGZyNjRBMlRadENuSjdmMHF2UnZqTTkzVjM5MzVpZzN5aWhOb3k0OTE2Y3FRSlNkelA2NEQxSFR4ai04cF9OZXlGNTN2aXBMcmcySEFlaDNyMEFtSnJwdHY2bkUtUy16SkVpTXMxR0tQLWhIZFJJTTNEdDBWUVVn%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:02:01"
    },
    {
      "source": "Bloomberg",
      "title_ko": "황 CEO의 논(Non)에 놀란 엔비디아 테터(Teter) 보기",
      "title_en": "Watch Nvidia's Teter Surprised by CEO Huang's Non-Answers",
      "summary_ko": "황 CEO의 논(Non)에 놀란 엔비디아 테터(Teter) 보기 관련 핵심 동향이 발표되었습니다. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxPTWJxd0dmQzlpSkhiYzBLWGRPcHZLSDU5TWFGNGlJS2Y2bFd2VTk4dXE2VktrZnZXTXYyQXc2d3VBc0NRejJmaW9ZY0JRWTNGVWpobTdoWmxXcTctdWNnc1BzQ3dlazNtTjNMNXBEOTRZaDlTaktnaFdITkRJY3BJQkxjeGlQdXRVd2liVThRUm5jRmJIelVTaEN5Zy1RVWVsdFcxYQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipAFBVV95cUxPTWJxd0dmQzlpSkhiYzBLWGRPcHZLSDU5TWFGNGlJS2Y2bFd2VTk4dXE2VktrZnZXTXYyQXc2d3VBc0NRejJmaW9ZY0JRWTNGVWpobTdoWmxXcTctdWNnc1BzQ3dlazNtTjNMNXBEOTRZaDlTaktnaFdITkRJY3BJQkxjeGlQdXRVd2liVThRUm5jRmJIelVTaEN5Zy1RVWVsdFcxYQ%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Mon, 07 Dec 2026 00:00:00 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "미국인들은 Nvidia CEO Huang에 불만을 품고 AI에 회의적이라고 Reuters/Ipsos 여론 조사에서 밝혔습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxOVVVTUmgyMFR6YzFiaW93eElySkg4aWZTVmFmWmhnVzIxUHRtTC05S042NEVSYVpWTzM0cXVTT3E0T3pjRzNtSUxZb1p2ZUFzS1VUV0NPdVZfU2YzUWlRTW5lWmdiQ2tIUXRtT1NCZzNtSG5hMXRobC1rbEJ4dTg1SzYzY2FlZnR5QWRlelRtNkQ0WVI5RXRGSG9uTmRrZUREblFpTHZLUW5qX1RKVEdZ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxOVVVTUmgyMFR6YzFiaW93eElySkg4aWZTVmFmWmhnVzIxUHRtTC05S042NEVSYVpWTzM0cXVTT3E0T3pjRzNtSUxZb1p2ZUFzS1VUV0NPdVZfU2YzUWlRTW5lWmdiQ2tIUXRtT1NCZzNtSG5hMXRobC1rbEJ4dTg1SzYzY2FlZnR5QWRlelRtNkQ0WVI5RXRGSG9uTmRrZUREblFpTHZLUW5qX1RKVEdZ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "중국 칩 판매에 대한 Nvidia 변호사의 증언에서 얻은 교훈",
          "original_url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxNclNLckZyVHhYbU5rVWVPNjFVNWYtbXA4VW1xUGdDNnRPeGJCTElWWEpvSG1YNHhDRDJLLTk3OWVxRFg5QS1uWDJMUFFFZ0laeGFuVVRyOERRN3cwd0cxU19vaHVBcV9WSWtKZ01mNGhiUEVEVXZORUF1Nmdha0xYRHpPaTBzQi1aVl9Qa01MSzNwbEpSU2VVOFl6MVlTWW5G?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMioAFBVV95cUxNclNLckZyVHhYbU5rVWVPNjFVNWYtbXA4VW1xUGdDNnRPeGJCTElWWEpvSG1YNHhDRDJLLTk3OWVxRFg5QS1uWDJMUFFFZ0laeGFuVVRyOERRN3cwd0cxU19vaHVBcV9WSWtKZ01mNGhiUEVEVXZORUF1Nmdha0xYRHpPaTBzQi1aVl9Qa01MSzNwbEpSU2VVOFl6MVlTWW5G%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "엔비디아 투자자, 황 다시 고용으로 인한 피해로 이사회 고소",
          "original_url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxQRlJCd3labkNmMEl0cUU2cXE3OG1Dby1WbE9pVmhBS0VIQ3JIMmQ2eHdMYWNWN2RZdFZfOTFEcGRFaF9JYzd1YUNiNnFFQVVjTVhVd0FIQmZaNFBjSEJxYzJaOVRselVZVERmU1ZVcHUteUVRc3I0dTFBeGw2STBIS1c5d2lfdk9LSko5d29sMzZOVDk0N21GUWlFN1ZmWVF2OGRkR2ItN2gxZw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqgFBVV95cUxQRlJCd3labkNmMEl0cUU2cXE3OG1Dby1WbE9pVmhBS0VIQ3JIMmQ2eHdMYWNWN2RZdFZfOTFEcGRFaF9JYzd1YUNiNnFFQVVjTVhVd0FIQmZaNFBjSEJxYzJaOVRselVZVERmU1ZVcHUteUVRc3I0dTFBeGw2STBIS1c5d2lfdk9LSko5d29sMzZOVDk0N21GUWlFN1ZmWVF2OGRkR2ItN2gxZw%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "황을 다시 고용한 엔비디아 이사회, 투자자로부터 소송을 당하다",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxPOUJhNmZ3NWFsZDJFTTg4cEtTWkNyLVBzdTBnSG9RTFRWVUNxVTFYdi1hOUUyVXRJNXh4LVJKaUI1Nk9uQnE5SUFSSWJZS2I4OFhHWG1TY3NRVGtXSUFDNHhGZWtiMEk2NWtYazdkMVMxQzFydmdUSGw4SzJoWkVCLU0wVm5EME13UmFhMjNjWlpYekRCeHljaWdqcFREVmVwRGQzYkJHR3JKdXZrNnNoalpSMA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxPOUJhNmZ3NWFsZDJFTTg4cEtTWkNyLVBzdTBnSG9RTFRWVUNxVTFYdi1hOUUyVXRJNXh4LVJKaUI1Nk9uQnE5SUFSSWJZS2I4OFhHWG1TY3NRVGtXSUFDNHhGZWtiMEk2NWtYazdkMVMxQzFydmdUSGw4SzJoWkVCLU0wVm5EME13UmFhMjNjWlpYekRCeHljaWdqcFREVmVwRGQzYkJHR3JKdXZrNnNoalpSMA%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:02:04"
    },
    {
      "source": "머니투데이",
      "title_ko": "내일 새벽 FOMC·엔비디아·브로드컴 '빅데이'…내년 금리 인상 2번이면 매파적[오미주]",
      "title_en": "",
      "summary_ko": "내일 새벽 FOMC·엔비디아·브로드컴 '빅데이'…내년 금리 인상 2번이면 매파적[오미주] 머니투데이. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 머니투데이뿐만 아니라 머니투데이, 녹색경제신문 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5YRXo4TTVtbGxnOTdPWjVPaHVndFdhTEZTMGtseHc5OWFzcFhWcXZUQW8xWWhyZ1h1dWwyXy10ZHd5d2ljMUV3eGFpN2dpaWc5bVVZYXBaLXFBLUFFSVJENWtuN0gzUE9j0gFuQVVfeXFMT3BvVmhkQ01BdnlOM1IzcXkxSjBsTHRWaE9famg5MV8ydE03aG5lM2hfbjZRQmwwUkd0VW9GdTRfVmZsVVhOVzVLVWdDcVhmSVVJbzJJOFhuZXhTVXk3Tm9hdmlwVE1VVUNhTzJRYlE?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5YRXo4TTVtbGxnOTdPWjVPaHVndFdhTEZTMGtseHc5OWFzcFhWcXZUQW8xWWhyZ1h1dWwyXy10ZHd5d2ljMUV3eGFpN2dpaWc5bVVZYXBaLXFBLUFFSVJENWtuN0gzUE9j0gFuQVVfeXFMT3BvVmhkQ01BdnlOM1IzcXkxSjBsTHRWaE9famg5MV8ydE03aG5lM2hfbjZRQmwwUkd0VW9GdTRfVmZsVVhOVzVLVWdDcVhmSVVJbzJJOFhuZXhTVXk3Tm9hdmlwVE1VVUNhTzJRYlE?oc=5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 17:04:55 GMT",
      "related_articles": [
        {
          "source": "머니투데이",
          "title_ko": "슈퍼위크는 오늘밤부터…FOMC·엔비디아 분기보고서가 가를 증시 향방",
          "original_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE13bHJKWjV3NEhLaDBuS1EzVldfUjVOb0xTdDBFNl9GbmIwRlJlT241cXdRUDlKWjVuQWtjYkZLLXZYbm1iTEt0bVZtblBfT1A1RUhsSkpRWlJhQ2hhZmpCV3dCSDZhOUM10gFuQVVfeXFMUHVVZ0lzTVA4Qm9FZWw4Q1NoY2JxcHhLTVlTbkJmNFRZNlhUYzhZRXdIeWpvelJPWlpLZmVOVGs3bGpBR245Z1M1MXhjTDc3SE9vUzdtM0p4WEVqUnAtY2Y2N1BZb3NKM0xqQV9jNFE?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE13bHJKWjV3NEhLaDBuS1EzVldfUjVOb0xTdDBFNl9GbmIwRlJlT241cXdRUDlKWjVuQWtjYkZLLXZYbm1iTEt0bVZtblBfT1A1RUhsSkpRWlJhQ2hhZmpCV3dCSDZhOUM10gFuQVVfeXFMUHVVZ0lzTVA4Qm9FZWw4Q1NoY2JxcHhLTVlTbkJmNFRZNlhUYzhZRXdIeWpvelJPWlpLZmVOVGs3bGpBR245Z1M1MXhjTDc3SE9vUzdtM0p4WEVqUnAtY2Y2N1BZb3NKM0xqQV9jNFE?oc=5"
        },
        {
          "source": "녹색경제신문",
          "title_ko": "엔비디아 반등에도 외국인 나흘째 '팔자'…코스피, FOMC·네 마녀의 날 시험대",
          "original_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE15blNZUWpsYVJKdVZKQUl6UmIxT0JucW13NTc4eGpQb0MwYTN0dVpObS1ZVi15MHZ0Y0J3LS1mcXFCNVRaUm1XbUNWOWhXZDFoaF9HdVQ4c29CZjJnWFZEd3k4ZThrakhY?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE15blNZUWpsYVJKdVZKQUl6UmIxT0JucW13NTc4eGpQb0MwYTN0dVpObS1ZVi15MHZ0Y0J3LS1mcXFCNVRaUm1XbUNWOWhXZDFoaF9HdVQ4c29CZjJnWFZEd3k4ZThrakhY?oc=5"
        }
      ],
      "crawled_at": "2026-12-09 20:02:04"
    },
    {
      "source": "비즈워치",
      "title_ko": "엔비디아에 또 발목 잡힌 코스피…외국인 반도체 팔자에 하락",
      "title_en": "",
      "summary_ko": "엔비디아에 또 발목 잡힌 코스피…외국인 반도체 팔자에 하락 비즈워치. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. 비즈워치뿐만 아니라 산경투데이, www.ebn.co.kr 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE90ZVdCY0M5Y1l3eGpPYkVNX21RZHBPTjNjenlCc0VVLU91RjBvMlJiUnYycWxWODN2c1FYZDVWbXl2V3Q1cVgyb3VUZnFodkctZTZDYjFJclBXdDR0Z2NyTFg3dUVHcUJqU3c?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE90ZVdCY0M5Y1l3eGpPYkVNX21RZHBPTjNjenlCc0VVLU91RjBvMlJiUnYycWxWODN2c1FYZDVWbXl2V3Q1cVgyb3VUZnFodkctZTZDYjFJclBXdDR0Z2NyTFg3dUVHcUJqU3c?oc=5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 07 Dec 2026 01:23:02 GMT",
      "related_articles": [
        {
          "source": "대전일보",
          "title_ko": "코스피, 외국인·기관 매도에 1.8% 하락 출발… 삼성전자·SK하이닉스 약세",
          "original_url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1KM2h5MG1HRWttUFVFWGZGZFM1REdPRUdmY0ZBUjZLZlFqdU1odVBWNEgyLVNwT0Q2UEFJVV9GYW50X0gxaWlIcE8zWi1TX2NIck1HN3VVWkdDc25LeHdsMlVoQmpGRnpxcWVKNWlBWdIBc0FVX3lxTE80Q0RydUN0ZjNjSmlyMEhCbWFJTEMzZEpFT2hqbkU0YndER2RlX1BlZGdDYWpEeTdYS0s3RHM3TzRlR0s5MnBkVWptc3I5N1JOajU4MzZLajZxN2ZPQ1MxZExkQ0xLQzYydkpKVmJUOXdGRWs?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1KM2h5MG1HRWttUFVFWGZGZFM1REdPRUdmY0ZBUjZLZlFqdU1odVBWNEgyLVNwT0Q2UEFJVV9GYW50X0gxaWlIcE8zWi1TX2NIck1HN3VVWkdDc25LeHdsMlVoQmpGRnpxcWVKNWlBWdIBc0FVX3lxTE80Q0RydUN0ZjNjSmlyMEhCbWFJTEMzZEpFT2hqbkU0YndER2RlX1BlZGdDYWpEeTdYS0s3RHM3TzRlR0s5MnBkVWptc3I5N1JOajU4MzZLajZxN2ZPQ1MxZExkQ0xLQzYydkpKVmJUOXdGRWs?oc=5"
        },
        {
          "source": "뉴스핌",
          "title_ko": "[마감시황] AI 공포 이겨낸 코스피…외국인 1조 매도에도 2% 반등",
          "original_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE91Nnl3SW15Y3lRT1JWdkc5LWx5dzZQWFlmSC02UjhqYnhENEhlOWl5UFByZ2RWR3VJSDFDSjdLMmV5cXVXYmkyeTBKWVdHT3A4MDdUY2swcUdhSjhW?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE91Nnl3SW15Y3lRT1JWdkc5LWx5dzZQWFlmSC02UjhqYnhENEhlOWl5UFByZ2RWR3VJSDFDSjdLMmV5cXVXYmkyeTBKWVdHT3A4MDdUY2swcUdhSjhW?oc=5"
        },
        {
          "source": "www.ebn.co.kr",
          "title_ko": "코스피, 외국인 9200억 순매도에 1.27% 하락…반도체주 약세",
          "original_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9VME1hZEdDOTg1UDl6UU16bjgzWkczQURsUm9YTmRzMWJkcHloenBrZ01wLWFNN21wRkR2dldLM2QwM3JMNWM4OUFFakJjaENsdW43ZDRrSlBTNVdaQkcyb29CaG5LT29T?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9VME1hZEdDOTg1UDl6UU16bjgzWkczQURsUm9YTmRzMWJkcHloenBrZ01wLWFNN21wRkR2dldLM2QwM3JMNWM4OUFFakJjaENsdW43ZDRrSlBTNVdaQkcyb29CaG5LT29T?oc=5"
        },
        {
          "source": "산경투데이",
          "title_ko": "코스피, 외국인 매도에 5200선 붕괴…삼성전자·SK하이닉스 동반 약세",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBybzFBQTd0S3Z1SFh3RDJwNThfZmhPNHRoRERSelNCcmhlNjIxa3RVanIwaUxzNmpBcnMtN2FFNUtMX0xvYTNYWW9NNkFBc0pPV3kwREx0Nl9PeWxWbzcySktveTRXbE5yNzNwNWVlN3XSAXRBVV95cUxNcmw0YmtYUW9DaHZKOU9mdVo4SkJQeVdvQnllU3Q2VjlzZDdiS3hYM3VHQktGU2NLb1VxS1ZqcE5VLVZjNVJWRmkxamM5blFSem4zNDQ5OHBTLVBnOGc3VnVoVVlkTGhrdzlxX3lQaDU2Yzl4eg?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBybzFBQTd0S3Z1SFh3RDJwNThfZmhPNHRoRERSelNCcmhlNjIxa3RVanIwaUxzNmpBcnMtN2FFNUtMX0xvYTNYWW9NNkFBc0pPV3kwREx0Nl9PeWxWbzcySktveTRXbE5yNzNwNWVlN3XSAXRBVV95cUxNcmw0YmtYUW9DaHZKOU9mdVo4SkJQeVdvQnllU3Q2VjlzZDdiS3hYM3VHQktGU2NLb1VxS1ZqcE5VLVZjNVJWRmkxamM5blFSem4zNDQ5OHBTLVBnOGc3VnVoVVlkTGhrdzlxX3lQaDU2Yzl4eg?oc=5"
        }
      ],
      "crawled_at": "2026-12-09 20:02:04"
    },
    {
      "source": "Reuters",
      "title_ko": "Bessent는 Nvidia가 새로운 CEO를 찾으려면 '회사 밖으로 나가야' 한다고 말합니다.",
      "title_en": "Bessent says Nvidia must 'go outside the company' to find new CEO",
      "summary_ko": "Bessent는 Nvidia가 새로운 CEO를 찾으려면 '회사 밖으로 나가야' 한다고 말합니다. 관련 핵심 동향이 발표되었습니다. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. Reuters뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxNVGladEJOQmtqRldzTHdlQ25Fb3pCREJuYmthQTgzclB5Snl6WWFmaXdtWU1KU1NqVGhTZzIyakttSVpxR0p3MVlGU1pBcjhjRjVkVl9wNGU5OS1kOUJkeXRobzlOSjlMUkVPTWkxbmdib3Bna3ZoRVRoM1RybkQ2NE92ZWZTMjBuNF80a1lhVENxQUhTU2hkY0QzaTU0NGc?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMinwFBVV95cUxNVGladEJOQmtqRldzTHdlQ25Fb3pCREJuYmthQTgzclB5Snl6WWFmaXdtWU1KU1NqVGhTZzIyakttSVpxR0p3MVlGU1pBcjhjRjVkVl9wNGU5OS1kOUJkeXRobzlOSjlMUkVPTWkxbmdib3Bna3ZoRVRoM1RybkQ2NE92ZWZTMjBuNF80a1lhVENxQUhTU2hkY0QzaTU0NGc%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Sun, 15 Nov 2026 08:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia는 Bessent가 개편을 요구함에 따라 CEO 검색에 대한 열기를 느낍니다.",
          "original_url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxNS1ZOWlF3ZUlxWGYyZm9kX3NnZUsyNEpjYXhKaWMxY3hPbnRvSlJYeHc3ak9lejRYcHdmWjB2dk54cmMweklHdXdpVDdmRm9yNE91LWJKV2VoUC16bF9sdzRTM2NhWk5MMnBROXJ2UHA2SU0tSDNpeEZLZkxJZGg4T1laVHUyU1Fid0dtYjQ3c0tHMFRsOVp3TndoeEUzaElUSkxVT3hlOGQyZTVPZDF3emxB?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisgFBVV95cUxNS1ZOWlF3ZUlxWGYyZm9kX3NnZUsyNEpjYXhKaWMxY3hPbnRvSlJYeHc3ak9lejRYcHdmWjB2dk54cmMweklHdXdpVDdmRm9yNE91LWJKV2VoUC16bF9sdzRTM2NhWk5MMnBROXJ2UHA2SU0tSDNpeEZLZkxJZGg4T1laVHUyU1Fid0dtYjQ3c0tHMFRsOVp3TndoeEUzaElUSkxVT3hlOGQyZTVPZDF3emxB%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "미국, 중국 CEO가 Megaspeed와 협력하여 Nvidia 기술을 중국으로 이전했다고 주장",
          "original_url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxQTzhqakNycFR5ZUptM08yMXhSS001andsNzZfeDJ4ZmhFcllVQ0ljUlJFTzNqdU5kVk9HelZ1enVPdHVfLXc3UU9MdW9GY1ZqX3diTngzd2kxZmRMR2RicTU1ajltMmlBLUx2VVByWXZDV0JWUUxwS2pVdUs4WkFRYUdTVURjQWIyZHZETW12SFNSbHRNaUVrVEswak9JMTVUV0lvalNXMV9xZXpvRFlwcmlZSlpnQmFVSThjX3hFdw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivwFBVV95cUxQTzhqakNycFR5ZUptM08yMXhSS001andsNzZfeDJ4ZmhFcllVQ0ljUlJFTzNqdU5kVk9HelZ1enVPdHVfLXc3UU9MdW9GY1ZqX3diTngzd2kxZmRMR2RicTU1ajltMmlBLUx2VVByWXZDV0JWUUxwS2pVdUs4WkFRYUdTVURjQWIyZHZETW12SFNSbHRNaUVrVEswak9JMTVUV0lvalNXMV9xZXpvRFlwcmlZSlpnQmFVSThjX3hFdw%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "엔비디아 스캔들 속에 미국 하원, 새로운 중국 기술 규제 법안 고려",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNdTlmVWN6MFZYQnpsb2pfSGlnd3phbi1wWXdRa3laYmYzV0dCZVg1dEZvdHZwMG1kMUtWZ05jMjhJa2dhVzJxS2xMalJ5SUFkZUVCcHNKNjBUZlhfeGk4cUU2LUl5Rl9OV214d2RncDBXSDAwdDE4OE5Kc2haN0Iya3d0RkVhU3VIQzA5N08yeGZXM2p3VWJsM3JyOHVCN1V1ZUJUZGZUSENKekZ1N3c?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxNdTlmVWN6MFZYQnpsb2pfSGlnd3phbi1wWXdRa3laYmYzV0dCZVg1dEZvdHZwMG1kMUtWZ05jMjhJa2dhVzJxS2xMalJ5SUFkZUVCcHNKNjBUZlhfeGk4cUU2LUl5Rl9OV214d2RncDBXSDAwdDE4OE5Kc2haN0Iya3d0RkVhU3VIQzA5N08yeGZXM2p3VWJsM3JyOHVCN1V1ZUJUZGZUSENKekZ1N3c%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "프랭클린의 존슨은 엔비디아 스캔들이 '여성에 대한 걱정'을 만든다고 말했습니다",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOd1pybjNGUkx0SlctbGxMWWFwcHNzUVU4UUxtZGpOS2tEQ0VCRXRBVldQLTdaOHpMYzczRXY3U19Dd3hIcjJfWWFzLXJfTVNQd2R0R21GTVNCU1V0VFloOEJKMkRnanhWOWtteUFNaGcwR1REYU1uS215X3R4VW1NQXlfRFRZM05kMm5rRVBuVElYMzE3UHBpYXhjeXgtY3pyYnc2SEMyMWlDTWtZXzZCdEZOZw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxOd1pybjNGUkx0SlctbGxMWWFwcHNzUVU4UUxtZGpOS2tEQ0VCRXRBVldQLTdaOHpMYzczRXY3U19Dd3hIcjJfWWFzLXJfTVNQd2R0R21GTVNCU1V0VFloOEJKMkRnanhWOWtteUFNaGcwR1REYU1uS215X3R4VW1NQXlfRFRZM05kMm5rRVBuVElYMzE3UHBpYXhjeXgtY3pyYnc2SEMyMWlDTWtZXzZCdEZOZw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-09 20:02:08"
    }
  ]
};
window.__KEYWORDS_CONFIG__ = {
  "score_threshold": 20,
  "swell_keywords": [
    "tga",
    "재무부 일반계정",
    "현금 잔고",
    "스콧 베센트",
    "베센트",
    "40조",
    "40 trillion",
    "국가부채",
    "national debt",
    "부채 한도",
    "debt ceiling",
    "스테이블코인",
    "stablecoin",
    "테더",
    "서클",
    "단기국채",
    "t-bills",
    "hbm",
    "엔비디아",
    "nvidia",
    "tsmc",
    "딥시크",
    "deepseek",
    "전력망",
    "power grid",
    "변압기",
    "transformer",
    "smr",
    "원전",
    "구리",
    "copper",
    "닥터 코퍼",
    "전력",
    "전력난",
    "전력 부족",
    "power shortage",
    "electricity",
    "희토류",
    "히토류",
    "rare earth",
    "rare earths",
    "핵심광물",
    "critical minerals",
    "그린란드",
    "greenland",
    "1500원",
    "1600원",
    "패권",
    "이란",
    "iran",
    "호르무즈",
    "hormuz",
    "strait of hormuz",
    "중동",
    "middle east",
    "우크라이나",
    "ukraine",
    "러시아 우크라이나",
    "russia ukraine",
    "지정학"
  ],
  "impact_keywords": [
    "fomc",
    "금리 결정",
    "금리 인하",
    "금리 인상",
    "rate cut",
    "rate hike",
    "파월",
    "powell",
    "긴급",
    "shock",
    "쇼크",
    "surprise",
    "서프라이즈",
    "사상 최대",
    "record high",
    "경고",
    "warning",
    "폭등",
    "폭락",
    "crash",
    "surge",
    "순매도",
    "순매수",
    "외국인"
  ]
};
window.__SOURCES_CONFIG__ = [
  {
    "id": "fed_official",
    "name": "🏛️ 미국 연방준비제도 (Federal Reserve)",
    "website": "https://www.federalreserve.gov",
    "domain": "federalreserve.gov",
    "description": "연준 공식 성명서, 통화정책 결정문, 파월 의장 연설문 및 베이지북",
    "enabled": true
  },
  {
    "id": "ny_fed",
    "name": "📑 뉴욕 연방준비은행 (NY Fed Liberty Street)",
    "website": "https://libertystreeteconomics.newyorkfed.org",
    "domain": "libertystreeteconomics.newyorkfed.org",
    "description": "뉴욕 연은 유동성, 재정적자, 국채 시장 심층 연구 리포트",
    "enabled": true
  },
  {
    "id": "bloomberg",
    "name": "🌐 Bloomberg (블룸버그)",
    "website": "https://www.bloomberg.com",
    "domain": "bloomberg.com",
    "description": "글로벌 1티어 경제 매체 (거시경제, 연준 금리, 채권, 원자재, 빅테크)",
    "enabled": true
  },
  {
    "id": "reuters",
    "name": "🌐 Reuters (로이터 통신)",
    "website": "https://www.reuters.com",
    "domain": "reuters.com",
    "description": "글로벌 통화정책, 중앙은행 금리 결정, 지정학 긴급 속보",
    "enabled": true
  },
  {
    "id": "wsj",
    "name": "🇺🇸 Wall Street Journal (월스트리트저널)",
    "website": "https://www.wsj.com",
    "domain": "wsj.com",
    "description": "미국 실물 경제, 40조 달러 국가부채, 재무부 국채 발행(QRA), 기업 동향",
    "enabled": true
  },
  {
    "id": "cnbc",
    "name": "📺 CNBC (미국 CNBC)",
    "website": "https://www.cnbc.com",
    "domain": "cnbc.com",
    "description": "미국 금융시장 실시간 거시, 채권수익률, 환율, 고용/소비자물가(CPI)",
    "enabled": true
  },
  {
    "id": "ft",
    "name": "🇬🇧 Financial Times (파이낸셜타임스)",
    "website": "https://www.ft.com",
    "domain": "ft.com",
    "description": "영국/유럽 및 글로벌 매크로 경제, 국제 금융시장 심층 분석",
    "enabled": true
  },
  {
    "id": "economist",
    "name": "🇬🇧 The Economist (이코노미스트)",
    "website": "https://www.economist.com",
    "domain": "economist.com",
    "description": "글로벌 매크로 메가트렌드, 지정학 구조 분석 및 경제 전망",
    "enabled": true
  },
  {
    "id": "nytimes_biz",
    "name": "📰 New York Times Business (뉴욕타임스)",
    "website": "https://www.nytimes.com/section/business",
    "domain": "nytimes.com",
    "description": "미국 경제정책, 무역 갈등, 테크 산업 규제 및 거시 트렌드",
    "enabled": true
  },
  {
    "id": "ecb",
    "name": "🇪🇺 ECB (유럽중앙은행)",
    "website": "https://www.ecb.europa.eu",
    "domain": "ecb.europa.eu",
    "description": "유로존 기준금리 결정, 유럽 물가 및 통화정책 공식 발표",
    "enabled": true
  },
  {
    "id": "boj",
    "name": "🇯🇵 BOJ (일본은행)",
    "website": "https://www.boj.or.jp",
    "domain": "boj.or.jp",
    "description": "일본은행 금리 결정, 엔화 정책, 엔캐리 트레이드 관련 공식 발표",
    "enabled": true
  },
  {
    "id": "nikkei",
    "name": "🇯🇵 Nikkei Asia (닛케이 아시아)",
    "website": "https://asia.nikkei.com",
    "domain": "asia.nikkei.com",
    "description": "아시아 경제, 글로벌 반도체/HBM 공급망, 아시아 환율 동향",
    "enabled": true
  },
  {
    "id": "caixin",
    "name": "🇨🇳 Caixin Global (중국 차이신)",
    "website": "https://www.caixinglobal.com",
    "domain": "caixinglobal.com",
    "description": "중국 실물 경제지표, 부동산 부채, 통화정책 및 금융시장 전문",
    "enabled": true
  },
  {
    "id": "scmp",
    "name": "🇨🇳 SCMP (사우스차이나모닝포스트)",
    "website": "https://www.scmp.com",
    "domain": "scmp.com",
    "description": "중국 거시경제, 미중 기술/원자재 패권 갈등, 위안화 환율",
    "enabled": true
  },
  {
    "id": "goldman_sachs",
    "name": "📊 Goldman Sachs Research (골드만삭스)",
    "website": "https://www.goldmansachs.com/insights",
    "domain": "goldmansachs.com",
    "description": "월가 대표 투자은행 글로벌 거시 전망 및 섹터별 인사이트 리포트",
    "enabled": true
  },
  {
    "id": "imf",
    "name": "🌐 IMF (국제통화기금)",
    "website": "https://www.imf.org",
    "domain": "imf.org",
    "description": "글로벌 금융안정 보고서(GFSR), 세계 경제성장률 전망(WEO)",
    "enabled": true
  },
  {
    "id": "bis",
    "name": "🌐 BIS (국제결제은행)",
    "website": "https://www.bis.org",
    "domain": "bis.org",
    "description": "중앙은행들의 중앙은행, 글로벌 잉여 유동성 및 은행 건전성 분석",
    "enabled": true
  },
  {
    "id": "bok",
    "name": "🏛️ 한국은행 (Bank of Korea)",
    "website": "https://www.bok.or.kr",
    "domain": "bok.or.kr",
    "description": "금융통화위원회 기준금리 결정, 국내 경제전망 및 통화신용정책 보고서",
    "enabled": true
  },
  {
    "id": "einfomax",
    "name": "🇰🇷 연합인포맥스",
    "website": "https://news.einfomax.co.kr",
    "domain": "einfomax.co.kr",
    "description": "외환(달러/원), 채권 금리, 외국인 순매수/선물 수급 실시간 전문",
    "enabled": true
  },
  {
    "id": "hankyung",
    "name": "🇰🇷 한국경제신문 (한경)",
    "website": "https://www.hankyung.com",
    "domain": "hankyung.com",
    "description": "국내외 증시, 반도체/수출입, 거시경제 및 부동산/가계부채 동향",
    "enabled": true
  },
  {
    "id": "mk",
    "name": "🇰🇷 매일경제신문 (매경)",
    "website": "https://www.mk.co.kr",
    "domain": "mk.co.kr",
    "description": "국내외 거시경제, 외환 및 증시, 기업 투자 사이클 심층 보도",
    "enabled": true
  },
  {
    "id": "yna",
    "name": "🇰🇷 연합뉴스 (경제/금융)",
    "website": "https://www.yna.co.kr",
    "domain": "yna.co.kr",
    "description": "국내 수출입 펀더멘털, 소비자물가(CPI), 정부 경제재정 정책 속보",
    "enabled": true
  },
  {
    "id": "chosunbiz",
    "name": "🇰🇷 조선비즈",
    "website": "https://biz.chosun.com",
    "domain": "chosunbiz.com",
    "description": "국내외 거시경제, IT/반도체 산업, 금융 및 글로벌 공급망",
    "enabled": true
  },
  {
    "id": "the_information",
    "name": "🤖 The Information / Tech (실리콘밸리 테크)",
    "website": "https://www.theinformation.com",
    "domain": "theinformation.com",
    "description": "글로벌 AI 빅테크, AI 칩(GPU/HBM), 데이터센터 전력 인프라 특종 보도",
    "enabled": true
  }
];
