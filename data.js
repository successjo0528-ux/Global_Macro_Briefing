window.__BRIEFING_DATA__ = {
  "metadata": {
    "title": "글로벌 매크로 & 경제 모닝 브리핑",
    "updated_at": "2026-12-01 05:05:46",
    "date_str": "2026년 12월 01일 (화)",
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
      "price": 4.153,
      "previous_close": 4.147,
      "change": 0.006,
      "change_percent": 0.14,
      "display_price": "4.153%",
      "status": "up",
      "history": [
        4.147,
        4.122,
        4.147,
        4.168,
        4.155,
        4.153,
        4.153
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EIRX/",
      "updated_at": "2026-11-30 20:00:42"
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
      "price": 4.932,
      "previous_close": 5.052,
      "change": -0.12,
      "change_percent": -2.38,
      "display_price": "4.932%",
      "status": "down",
      "history": [
        5.052,
        4.912,
        4.918,
        4.904,
        4.848,
        4.936,
        4.932
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETNX/",
      "updated_at": "2026-11-30 20:00:42",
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
      "price": 5.306,
      "previous_close": 5.401,
      "change": -0.095,
      "change_percent": -1.76,
      "display_price": "5.306%",
      "status": "down",
      "history": [
        5.401,
        5.303,
        5.294,
        5.292,
        5.235,
        5.325,
        5.306
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETYX/",
      "updated_at": "2026-11-30 20:00:42"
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
      "price": 104.386,
      "previous_close": 104.32,
      "change": 0.066,
      "change_percent": 0.06,
      "display_price": "104.39 pt",
      "status": "up",
      "history": [
        104.32,
        103.81,
        103.67,
        104.01,
        104.386
      ],
      "chart_url": "https://finance.yahoo.com/quote/DX-Y.NYB/",
      "updated_at": "2026-11-30 20:00:43"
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
      "price": 159.486,
      "previous_close": 159.707,
      "change": -0.221,
      "change_percent": -0.14,
      "display_price": "159.49엔",
      "status": "down",
      "history": [
        159.707,
        158.931,
        159.009,
        159.262,
        159.215,
        159.281,
        159.486
      ],
      "chart_url": "https://finance.yahoo.com/quote/JPY%3DX/",
      "updated_at": "2026-11-30 20:00:43"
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
      "price": 3657.8,
      "previous_close": 3651.4,
      "change": 6.4,
      "change_percent": 0.18,
      "display_price": "$3,657.80",
      "status": "up",
      "history": [
        3651.4,
        3561.9,
        3535.8,
        3639.6,
        3657.8
      ],
      "chart_url": "https://finance.yahoo.com/quote/GC%3DF/",
      "updated_at": "2026-11-30 20:00:43"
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
      "price": 82.52,
      "previous_close": 80.17,
      "change": 2.35,
      "change_percent": 2.93,
      "display_price": "$82.52",
      "status": "up",
      "history": [
        80.17,
        82.05,
        83.68,
        83.08,
        82.52
      ],
      "chart_url": "https://finance.yahoo.com/quote/CL%3DF/",
      "updated_at": "2026-11-30 20:00:43"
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
      "price": 58067.17,
      "previous_close": 59747.766,
      "change": -1680.596,
      "change_percent": -2.81,
      "display_price": "$58,067",
      "status": "down",
      "history": [
        59747.766,
        60378.199,
        60494.711,
        59866.371,
        59321.422,
        59959.484,
        58067.172
      ],
      "chart_url": "https://finance.yahoo.com/quote/BTC-USD/",
      "updated_at": "2026-11-30 20:00:43"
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
      "price": 958.4,
      "previous_close": 22.6,
      "change": 935.8,
      "change_percent": 0.0,
      "display_price": "$958.4B (약 9,584억$)",
      "status": "up",
      "history": [
        308.9,
        368.5,
        898.8,
        923.6,
        57.5,
        22.6,
        958.4
      ],
      "chart_url": "https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance",
      "updated_at": "2026-11-30 20:00:43"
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
      "price": 7351.27,
      "previous_close": 7323.63,
      "change": 27.64,
      "change_percent": 0.38,
      "display_price": "7,351.27",
      "status": "up",
      "history": [
        7175.83,
        6910.39,
        7237.17,
        7201.09,
        7182.78,
        7297.49,
        7351.27
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EGSPC/",
      "updated_at": "2026-11-30 20:00:44"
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
      "price": 27088.965,
      "previous_close": 27116.26,
      "change": -27.295,
      "change_percent": -0.1,
      "display_price": "27,088.97",
      "status": "down",
      "history": [
        26517.051,
        25028.98,
        26746.1,
        26214.17,
        26046.9,
        26726.391,
        27088.965
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ENDX/",
      "updated_at": "2026-11-30 20:00:44"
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
      "price": 9495.776,
      "previous_close": 9652.8,
      "change": -157.024,
      "change_percent": -1.63,
      "display_price": "9,495.78",
      "status": "down",
      "history": [
        9419.72,
        8408.59,
        9588.05,
        8832.5,
        8774.86,
        9186.71,
        9495.776
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ESOX/",
      "updated_at": "2026-11-30 20:00:44"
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
      "price": 22.08,
      "previous_close": 35.89,
      "change": -13.81,
      "change_percent": -38.48,
      "display_price": "22.08",
      "status": "down",
      "history": [
        35.89,
        26.62,
        26.36,
        28.29,
        26.8,
        23.81,
        22.08
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EVIX/",
      "updated_at": "2026-11-30 20:00:44"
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
      "price": 1324.65,
      "previous_close": 1334.79,
      "change": -10.14,
      "change_percent": -0.76,
      "display_price": "1,324.65원",
      "status": "down",
      "history": [
        1334.79,
        1344.31,
        1341.02,
        1342.65,
        1342.97,
        1343.53,
        1324.65
      ],
      "chart_url": "https://finance.yahoo.com/quote/KRW%3DX/",
      "updated_at": "2026-11-30 20:00:44",
      "fx_averages": {
        "avg_1y": 1437.0,
        "avg_3y": 1402.3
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
      "price": 5221.17,
      "previous_close": 5137.89,
      "change": 83.28,
      "change_percent": 1.62,
      "display_price": "5,221.17",
      "status": "up",
      "history": [
        4869.96,
        4708.54,
        5006.03,
        4697.51,
        4711.21,
        4915.68
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKS11/",
      "updated_at": "2026-11-30 20:00:45"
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
      "price": 736.55,
      "previous_close": 684.81,
      "change": 51.74,
      "change_percent": 7.56,
      "display_price": "736.55",
      "status": "up",
      "history": [
        645.68,
        635.45,
        665.88,
        650.64,
        655.71,
        708.99
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKQ11/",
      "updated_at": "2026-11-30 20:00:45"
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
      "updated_at": "2026-11-30 20:00:45"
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
      "price": 4.366,
      "previous_close": 4.334,
      "change": 0.032,
      "change_percent": 0.74,
      "display_price": "4.366%",
      "status": "up",
      "history": [
        4.28,
        4.3,
        4.32,
        4.34,
        4.35,
        4.366
      ],
      "chart_url": "https://kr.investing.com/rates-bonds/south-korea-10-year-bond-yield",
      "updated_at": "2026-11-30 20:00:46"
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
      "price": 144.83,
      "previous_close": 136.73,
      "change": 8.1,
      "change_percent": 5.92,
      "display_price": "$144.83",
      "status": "up",
      "history": [
        134.59,
        123.26,
        135.72,
        130.7,
        129.19,
        135.86,
        144.83
      ],
      "chart_url": "https://finance.yahoo.com/quote/EWY/",
      "updated_at": "2026-11-30 20:00:46"
    }
  ],
  "news": [
    {
      "source": "www.tmgm.com",
      "title_ko": "금값, 연준 금리 인상 기대와 지정학적 위험에 따른 달러 강세에 3,700달러 부근 돌파 실패",
      "title_en": "",
      "summary_ko": "금값, 연준 금리 인상 기대와 지정학적 위험에 따른 달러 강세에 3,700달러 부근 돌파 실패 www.tmgm.com. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. www.tmgm.com뿐만 아니라 연합인포맥스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxOeGFzbUlzdGFzMVBjYVVkZXFnTk5oMEhnUUtDQ0pZb1JHSTN6LWZoNjlKcFAydE1jSm5VMDBWTDk4RDVXRC1Xay1FM25hTG5xaEo2QU9qR2xIUldvdVlZOXRmWHVUc0dfeWkzSm01WTlDSWppOWlfZkU4b2YwbU1uV2pHSTlQVXd2OUJzTFB6LUh2SnYtMU1vUjREa1dGWlpjSy05d0pBaVJjWFoyRzRrejBuMG43SVZCeDZOdV9wVlNjQUN2WTk1VUVYUmpqOGd3ZUFGZ3NB?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxOeGFzbUlzdGFzMVBjYVVkZXFnTk5oMEhnUUtDQ0pZb1JHSTN6LWZoNjlKcFAydE1jSm5VMDBWTDk4RDVXRC1Xay1FM25hTG5xaEo2QU9qR2xIUldvdVlZOXRmWHVUc0dfeWkzSm01WTlDSWppOWlfZkU4b2YwbU1uV2pHSTlQVXd2OUJzTFB6LUh2SnYtMU1vUjREa1dGWlpjSy05d0pBaVJjWFoyRzRrejBuMG43SVZCeDZOdV9wVlNjQUN2WTk1VUVYUmpqOGd3ZUFGZ3NB?oc=5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 30 Nov 2026 05:02:15 GMT",
      "related_articles": [
        {
          "source": "연합인포맥스",
          "title_ko": "SG \"연준 금리 인상 종료되는 내년 3월전까지 증시 상승 어려워\"",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5aMlFfUVhGUEd1VjV1RjE0NDZMdTdRVHQwMndGbVFKNmVRVFM3UXBpOEw0aHVPeGcxb0RQOUJQSUJUUTA4akhoY0JMQW8zWVlON2lsTzlNbXlWVkhrdmZ6TjhIWXdtX29wbk42bWo1dng?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5aMlFfUVhGUEd1VjV1RjE0NDZMdTdRVHQwMndGbVFKNmVRVFM3UXBpOEw0aHVPeGcxb0RQOUJQSUJUUTA4akhoY0JMQW8zWVlON2lsTzlNbXlWVkhrdmZ6TjhIWXdtX29wbk42bWo1dng?oc=5"
        },
        {
          "source": "연합인포맥스",
          "title_ko": "BNP파리바 \"연준, 12월부터 세 차례 연속 금리 인상 전망\"",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE84a3JlM2NXd2ludmg5dmlNYWJ5cnA2V2ZwTWE3QzNKakp4NTR3QnZRUXR1Wjg3SHVnVkxjdHlrOGptcVVzMUM5MUdaT1gzclFUM211U2dfX0hVRWV1S2RyVlZ1ZFR0dFFIQTNYdTA5Rl8?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE84a3JlM2NXd2ludmg5dmlNYWJ5cnA2V2ZwTWE3QzNKakp4NTR3QnZRUXR1Wjg3SHVnVkxjdHlrOGptcVVzMUM5MUdaT1gzclFUM211U2dfX0hVRWV1S2RyVlZ1ZFR0dFFIQTNYdTA5Rl8?oc=5"
        },
        {
          "source": "연합인포맥스",
          "title_ko": "달러-원, 한은 금리 인상·성장률 상향에도 보합권(상보)",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9LWVlGOTVhV3ZIUmxIdmlDZWhWbFpZV0xrSV9IVG5VckJNSVVGUzh4WHZWV2ZVRU9obFZNTE8yRm9faDN2WVhFRnBRaXNienhaSm93VU9TV1JpMHFjb1JiRnhTd1M4dHh5SDBXWGgtdTXSAXRBVV95cUxOYzlQTE1KVktjYWhvWE5BbC0zZjRHcGY1YUtmdG9aLUFHRDN4d3ppbXFTZVdxOFFUYVZ5V3Vnd3o4THRtNzBwcFJiQU5IdDMzN015cVVvdU1ZRTVhanRFMHRXOFgxZGdLN0VtdVBRakhsSXhMLQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9LWVlGOTVhV3ZIUmxIdmlDZWhWbFpZV0xrSV9IVG5VckJNSVVGUzh4WHZWV2ZVRU9obFZNTE8yRm9faDN2WVhFRnBRaXNienhaSm93VU9TV1JpMHFjb1JiRnhTd1M4dHh5SDBXWGgtdTXSAXRBVV95cUxOYzlQTE1KVktjYWhvWE5BbC0zZjRHcGY1YUtmdG9aLUFHRDN4d3ppbXFTZVdxOFFUYVZ5V3Vnd3o4THRtNzBwcFJiQU5IdDMzN015cVVvdU1ZRTVhanRFMHRXOFgxZGdLN0VtdVBRakhsSXhMLQ?oc=5"
        },
        {
          "source": "연합인포맥스",
          "title_ko": "달러-원, 한은 금리 인상·성장률 상향에도 보합권…1,343원선 유지",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE4tN3pKWUgxbng3VHpRVmRsTlVzSVFrQWtyS3RGR2loazZCaGp6OVNDaXFVY2dsZVBIRU5nZEhOSGh6WUdhS2JLU2VZUnhBXzZCSUpRRGtnU1h4VWdURU5Jd055ZDVLcXBPQzR3N2xBSmrSAXRBVV95cUxOeW9hLWdEOE5oOFJ6WE11N19VMlBlV0h6NTZJTy1JWFM5MG0xWFB5LU1DbjJYV09MUllUWjVhY1U1Yl9DUkxHeHRJS0JJZ3FqYWtCQjZuUjBDbHlKOGp0UnN2aW1rZnZwWVNIV1h6SnJ4ckhqWQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE4tN3pKWUgxbng3VHpRVmRsTlVzSVFrQWtyS3RGR2loazZCaGp6OVNDaXFVY2dsZVBIRU5nZEhOSGh6WUdhS2JLU2VZUnhBXzZCSUpRRGtnU1h4VWdURU5Jd055ZDVLcXBPQzR3N2xBSmrSAXRBVV95cUxOeW9hLWdEOE5oOFJ6WE11N19VMlBlV0h6NTZJTy1JWFM5MG0xWFB5LU1DbjJYV09MUllUWjVhY1U1Yl9DUkxHeHRJS0JJZ3FqYWtCQjZuUjBDbHlKOGp0UnN2aW1rZnZwWVNIV1h6SnJ4ckhqWQ?oc=5"
        }
      ],
      "crawled_at": "2026-11-30 20:00:55"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Polish Inflation Slows on Price Cap, Easing 금리 인상 Chance",
      "title_en": "Polish Inflation Slows on Price Cap, Easing Rate Hike Chance",
      "summary_ko": "Polish Inflation Slows on Price Cap, Easing 금리 인상 Chance Bloomberg.com. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNT1RkelVPUFN1YnlaM2pTaTk0dF9VWkZPanAwR2NIZ25RcHFndGdyUWJRRFhzeUo0dHk5NUxqMVVhSTVNNFFvYUhxaDBnZzdnU2UxM2ZGMGtNV3J6dXFOOGYxcGdmVkEzMWVoVU5HVTMyZlZ6dnIzUEtEYUhMTmtaRU1TTTZsZlhvYTZLMm5VbHE0R0x1ZGZMSi1oZlJUazd5UEJ5bWFTS19zcmZMT3Nn?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxNT1RkelVPUFN1YnlaM2pTaTk0dF9VWkZPanAwR2NIZ25RcHFndGdyUWJRRFhzeUo0dHk5NUxqMVVhSTVNNFFvYUhxaDBnZzdnU2UxM2ZGMGtNV3J6dXFOOGYxcGdmVkEzMWVoVU5HVTMyZlZ6dnIzUEtEYUhMTmtaRU1TTTZsZlhvYTZLMm5VbHE0R0x1ZGZMSi1oZlJUazd5UEJ5bWFTS19zcmZMT3Nn%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 30 Nov 2026 11:21:42 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "BOJ chief signals strong chance of December 금리 인상",
          "original_url": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxOSjhTY21VMDNRY3c3N2NlZGZRMkZ5UW0weldRM2g3Ukt0YjVEV2RDdFFiV3hFa0FSRC0tWTJMX1pLYVlIcEtxMjVYdG53MTBOaUM5bUhmV3NNbENUZGxCOEtFNl9nS2pRekpNdnJnT2I3R0RSdmhlT05wVDN3TUdJMGNncTVha3B2eHl1bk9Kd0NjZkNNc2gyUnRXLW16NGdrbEJxU3dfNEpNVzh4VGRoOTNnb2N5WDFYbGN3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiuwFBVV95cUxOSjhTY21VMDNRY3c3N2NlZGZRMkZ5UW0weldRM2g3Ukt0YjVEV2RDdFFiV3hFa0FSRC0tWTJMX1pLYVlIcEtxMjVYdG53MTBOaUM5bUhmV3NNbENUZGxCOEtFNl9nS2pRekpNdnJnT2I3R0RSdmhlT05wVDN3TUdJMGNncTVha3B2eHl1bk9Kd0NjZkNNc2gyUnRXLW16NGdrbEJxU3dfNEpNVzh4VGRoOTNnb2N5WDFYbGN3%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Goldman adds another 금리 인상 to 연준(Fed) outlook after hot inflation data",
          "original_url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxPaGZrcC11RmpmMVp3a09iZl9aR2N6TDVFV2d1eE50MzBMT0hkZFMtbXFteWFvcDBnSEM0MXdhWFJmM0d4eXZNVFMtNDA2VHozS0UyeEdWcGtQanctN3pxdVVVeWRacnFxS2d3N1I1MktUbUVISWhwZ0VibFgtTWVUX0ZtelYwSmJMQXdUbDJqZmxPMklpS2c?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMilgFBVV95cUxPaGZrcC11RmpmMVp3a09iZl9aR2N6TDVFV2d1eE50MzBMT0hkZFMtbXFteWFvcDBnSEM0MXdhWFJmM0d4eXZNVFMtNDA2VHozS0UyeEdWcGtQanctN3pxdVVVeWRacnFxS2d3N1I1MktUbUVISWhwZ0VibFgtTWVUX0ZtelYwSmJMQXdUbDJqZmxPMklpS2c%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "연준(Fed) policymakers forecast one more 금리 인상 this year",
          "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPQm5zRF9jbzFRTVF1RkwxbTBpNGJmeHhRR3RNZU9DMHk5c1pndDJveEhwd2RrZHhRMXBFMGV3cHR4OXlJZUJBdWtjRXhFVkUyYUpRd0F5QWs2Y1NtTllTQzJGdkM4UFBVSzRfa01FQjFuS1Ixc2E0NGJ6Q3Z3a2owYUowN21RM0QwWDBuQzJsZW13bVJzTkJqNGE5aklZWWwzbHBERGNBdWUxZE1BT1M4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxPQm5zRF9jbzFRTVF1RkwxbTBpNGJmeHhRR3RNZU9DMHk5c1pndDJveEhwd2RrZHhRMXBFMGV3cHR4OXlJZUJBdWtjRXhFVkUyYUpRd0F5QWs2Y1NtTllTQzJGdkM4UFBVSzRfa01FQjFuS1Ixc2E0NGJ6Q3Z3a2owYUowN21RM0QwWDBuQzJsZW13bVJzTkJqNGE5aklZWWwzbHBERGNBdWUxZE1BT1M4%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "연준(Fed) Split on Rate Hikes Deepens as Five Years of High Inflation Tests Patience",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxNbURVRnIzOTk4WTgyZTctUnpFS0h5YlozanY2eHFKVHVQREVrYkpvbk1qZTk1cUE5Qm91S19PS0FwV3ZWampuUHAwanowcFJuOTdHd19pT1dhXzRpWjJUcUhwRXB1SmV2cEZINnpNZjZZbnZXeVdMaGNtRTJFc2JYR1ItdkY4SVVVTF9IdnQ2MW5hRjQyeEstc3B2TGVVRkJWTk85bEk5NlZrRnRDVUhyZmVRM3FrZw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxNbURVRnIzOTk4WTgyZTctUnpFS0h5YlozanY2eHFKVHVQREVrYkpvbk1qZTk1cUE5Qm91S19PS0FwV3ZWampuUHAwanowcFJuOTdHd19pT1dhXzRpWjJUcUhwRXB1SmV2cEZINnpNZjZZbnZXeVdMaGNtRTJFc2JYR1ItdkY4SVVVTF9IdnQ2MW5hRjQyeEstc3B2TGVVRkJWTk85bEk5NlZrRnRDVUhyZmVRM3FrZw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:01:16"
    },
    {
      "source": "Bloomberg",
      "title_ko": "BOJ’s Ueda Gives Speech That Reinforces December 금리 인상 View",
      "title_en": "BOJ’s Ueda Gives Speech That Reinforces December Rate Hike View",
      "summary_ko": "BOJ’s Ueda Gives Speech That Reinforces December 금리 인상 View Bloomberg.com. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPTWp6RWVzZlJDcjQzVUtDcm1jVnZGMVoyUUFqakxNbFc5OTJXMW9IZmxYMHA2OVNfakpuMkR5VGsxMDFMWHVQcXBCMmRMOHhLZTUzVktvOE1BckduSHlpandkWHdfc1d5U1pRUk9tdTN4YWxwSnMtcEdiUXJiOGpkOG1TdVM0M252QkdqZ0ZiM1NfWmFic1lveWJlTnNNdXJocG5KeEN6c051NmtFMXlZV29FTEs?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxPTWp6RWVzZlJDcjQzVUtDcm1jVnZGMVoyUUFqakxNbFc5OTJXMW9IZmxYMHA2OVNfakpuMkR5VGsxMDFMWHVQcXBCMmRMOHhLZTUzVktvOE1BckduSHlpandkWHdfc1d5U1pRUk9tdTN4YWxwSnMtcEdiUXJiOGpkOG1TdVM0M252QkdqZ0ZiM1NfWmFic1lveWJlTnNNdXJocG5KeEN6c051NmtFMXlZV29FTEs%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 30 Nov 2026 06:18:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "ECB’s Nagel Signals Need for Another 금리 인상 in December",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxPRlpPOVV2bmRKNmQ0WFI0TlNOS3haQzFnOFJ6R2Y1ME5YUURJV2RMTldFTXBpenJzWWR5UkdfdGc4ZW02aGJFQV80V3RvMDl5S2FTaXdCZ09zS1RUMm15V19HV3FkbXZkMjVkOFJMbTVwbEFxSjNHRjFlZEZ2U3FTaEhyUGtkVFEwNzFVR1c4SGpIcEFWVlhqMERqelBUSWJDbGo5NHNGdzF1d1dPdnc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxPRlpPOVV2bmRKNmQ0WFI0TlNOS3haQzFnOFJ6R2Y1ME5YUURJV2RMTldFTXBpenJzWWR5UkdfdGc4ZW02aGJFQV80V3RvMDl5S2FTaXdCZ09zS1RUMm15V19HV3FkbXZkMjVkOFJMbTVwbEFxSjNHRjFlZEZ2U3FTaEhyUGtkVFEwNzFVR1c4SGpIcEFWVlhqMERqelBUSWJDbGo5NHNGdzF1d1dPdnc%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "연준(Fed)'s Williams sees no urgency for next 금리 인상",
          "original_url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxNQW15c0ZrS2lrMUlHZDZjZlpxRG5GazRlendBenpXeWZSR3NCaXBFLXA5LVBlbWNEeDNsWnRnS25CYWwxc3AzRDhrTjhUZTNZcl8xN2VDT3JtZHk1eVpHUzFaaXpVVy1HbUk1Y3hKOEtoTmxpNTVwWkJHZXVvTWl1cm5QdWVpWXhFQkxBdmt4enRJRkF3NUlxTQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMimAFBVV95cUxNQW15c0ZrS2lrMUlHZDZjZlpxRG5GazRlendBenpXeWZSR3NCaXBFLXA5LVBlbWNEeDNsWnRnS25CYWwxc3AzRDhrTjhUZTNZcl8xN2VDT3JtZHk1eVpHUzFaaXpVVy1HbUk1Y3hKOEtoTmxpNTVwWkJHZXVvTWl1cm5QdWVpWXhFQkxBdmt4enRJRkF3NUlxTQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "연준(Fed)'s table is set for a 금리 인상, a first under Warsh",
          "original_url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxOTmR4eUlzVVZXLUFSSEpiLUs3UkxJMDYwVVpsU2o1REJIOUFSTlN3U2VBV2NRZ3hUTUNzSy1KRTNlODFaTmh6bGgtTFpCM3BCWE13c250dlBDTW5XaS1rWHpUMjV0cFJiSkxqN3g4OTVVZmJKN1dKSXZhRHZ2bW1Lbndrc3UxRGhjNG9LY01lZklaajE4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMilAFBVV95cUxOTmR4eUlzVVZXLUFSSEpiLUs3UkxJMDYwVVpsU2o1REJIOUFSTlN3U2VBV2NRZ3hUTUNzSy1KRTNlODFaTmh6bGgtTFpCM3BCWE13c250dlBDTW5XaS1rWHpUMjV0cFJiSkxqN3g4OTVVZmJKN1dKSXZhRHZ2bW1Lbndrc3UxRGhjNG9LY01lZklaajE4%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "India’s economy expands 7.9%, making room for a central bank 금리 인상",
          "original_url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5EMElOMUoteTJaNnppWEpsN3lEdEpjNXVfczQySWFvM0FxNDJINFliNVYtVDM1blM3djh5VzJIaTNFX3pjSUJyeExJbVZRZFVGMV83LXRvY1JYdFpfM0U5bnZiNDl6bmtwVWFGWGxrNVFxQdIBd0FVX3lxTE5YN2dvODdUdndYZm5hVVpERXdJajBUdkF1WldqZmNNMFlXdnNXVk1QVkdzZ25JaENEcE5VU1BOTG5VdWctYktsczBmRmg1UzhqRjVNazUtajhTbTVseWVaMW16X1JPLUR6bFV3QWMtOHBFUmZabWg0?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMickFVX3lxTE5EMElOMUoteTJaNnppWEpsN3lEdEpjNXVfczQySWFvM0FxNDJINFliNVYtVDM1blM3djh5VzJIaTNFX3pjSUJyeExJbVZRZFVGMV83LXRvY1JYdFpfM0U5bnZiNDl6bmtwVWFGWGxrNVFxQdIBd0FVX3lxTE5YN2dvODdUdndYZm5hVVpERXdJajBUdkF1WldqZmNNMFlXdnNXVk1QVkdzZ25JaENEcE5VU1BOTG5VdWctYktsczBmRmg1UzhqRjVNazUtajhTbTVseWVaMW16X1JPLUR6bFV3QWMtOHBFUmZabWg0%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:01:38"
    },
    {
      "source": "Reuters",
      "title_ko": "연준(Fed)'s Cook says rate hikes needed to lower high inflation",
      "title_en": "Fed's Cook says rate hikes needed to lower high inflation",
      "summary_ko": "연준(Fed)'s Cook says rate hikes needed to lower high inflation Reuters. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 Reuters, CNBC 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxNV0pwMURCc1diYXRGTmtCaC0tNnZac3RIMEtTT1BCMGxpZ093OTRFdVJpRGx4TW5YRENNTWxpN0dYLTZpQ0ZXOC1sby1jNUtYbVNseHFWN2J3MGFuQjNwa3lOR2F4S1JicENRMzQ1ZWlDMkRyRzk5eG5IcVFpQXkyS0kzYU15a1RCWXNwWERBVFRmbUFZbE80WHhKUmVoejA?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMinwFBVV95cUxNV0pwMURCc1diYXRGTmtCaC0tNnZac3RIMEtTT1BCMGxpZ093OTRFdVJpRGx4TW5YRENNTWxpN0dYLTZpQ0ZXOC1sby1jNUtYbVNseHFWN2J3MGFuQjNwa3lOR2F4S1JicENRMzQ1ZWlDMkRyRzk5eG5IcVFpQXkyS0kzYU15a1RCWXNwWERBVFRmbUFZbE80WHhKUmVoejA%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Fri, 20 Nov 2026 08:00:00 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "연준(Fed) policymakers consider 금리 인상 after strong jobs report",
          "original_url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxQMF93ekZ4N2wtdW4zX1llS2FoZWpNVlhMLTRNOGVJTUktZmpLQUNBSzY2bW16Mm9mb3lrZERqNFZ6WkRmYkhBTG00Z2k2NFYyNTVLcmVBSkV5eVJRU1RwZFc5blM4MkRmcUxYU2hadXRWbVh0VXpjektqM1BGS3ZlZlNMeW43VWxmeE5TQm13d0E3bTVwUnp5dzFFNA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMimwFBVV95cUxQMF93ekZ4N2wtdW4zX1llS2FoZWpNVlhMLTRNOGVJTUktZmpLQUNBSzY2bW16Mm9mb3lrZERqNFZ6WkRmYkhBTG00Z2k2NFYyNTVLcmVBSkV5eVJRU1RwZFc5blM4MkRmcUxYU2hadXRWbVh0VXpjektqM1BGS3ZlZlNMeW43VWxmeE5TQm13d0E3bTVwUnp5dzFFNA%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Bank of England shifts tone toward rate hikes as inflation set to top 4%",
          "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPVWQxa3d0cG05Tmpfck4tZm5ZLTRLMUQ1bzRpVUNlbDg0ZDlNemp5d0hPbDVkcjBJdENvbFdldlA3a0h1VkZfOUt2NUE5eVNSaHlMbWZLUTBhNGZoOWEzNDZ6QVFYR095Wmt1dndTak1SaDJHbXBTZzdwWWlmZW16MjBRV3ZTanNaQm00M1VxdXE2OE5JUkdKczBSWTNVNkpJQzl6dTlXaGtHRXNWS21z?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxPVWQxa3d0cG05Tmpfck4tZm5ZLTRLMUQ1bzRpVUNlbDg0ZDlNemp5d0hPbDVkcjBJdENvbFdldlA3a0h1VkZfOUt2NUE5eVNSaHlMbWZLUTBhNGZoOWEzNDZ6QVFYR095Wmt1dndTak1SaDJHbXBTZzdwWWlmZW16MjBRV3ZTanNaQm00M1VxdXE2OE5JUkdKczBSWTNVNkpJQzl6dTlXaGtHRXNWS21z%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "연준(Fed) approves interest 금리 인상, signals one more to come this year",
          "original_url": "https://news.google.com/rss/articles/CBMieEFVX3lxTFB2d21SUXhkazRGZk1QSTgxb2lQME5TUzdVNEZ0bWVxdWRENm96dUNfU040Rnc4Skl5MnZwcXlKLXh0c1NzYVhrNDZHY0F2M2otb0ZEZmRyd0N2Vlk1WjZ1a1FpZk9jaEtBV25HejlPUE5LVWllZDN2TtIBfkFVX3lxTE5MbUliaWM2Nm1nSDRQU0ZEUmdZUXVNVjRZeXpzRWlaY2pMRzMwdGFUb09jaWhqUFNJZEo5OUxJenR2aEtkcWR0MnVYR3VmdndJWlJTNGlPWmUzNmJYLS1oZ29fMW5PR0dzY3JYUkUzaGdfemtIQjBqc1hjMjNtZw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMieEFVX3lxTFB2d21SUXhkazRGZk1QSTgxb2lQME5TUzdVNEZ0bWVxdWRENm96dUNfU040Rnc4Skl5MnZwcXlKLXh0c1NzYVhrNDZHY0F2M2otb0ZEZmRyd0N2Vlk1WjZ1a1FpZk9jaEtBV25HejlPUE5LVWllZDN2TtIBfkFVX3lxTE5MbUliaWM2Nm1nSDRQU0ZEUmdZUXVNVjRZeXpzRWlaY2pMRzMwdGFUb09jaWhqUFNJZEo5OUxJenR2aEtkcWR0MnVYR3VmdndJWlJTNGlPWmUzNmJYLS1oZ29fMW5PR0dzY3JYUkUzaGdfemtIQjBqc1hjMjNtZw%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "The likelihood of a 연준(Fed) interest 금리 인상 next week just got a lot higher",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxONjAwZFZ6bi16bV9pV1FMWDdfMzlhZUVicnJQaThwYjZySUZTbGhMQkNscFdkdHB1ME1Hc0RsaWYzVDM1SEk0ZmNSX3czTmlESXR1U0R1Zy1DMnU0cWU4REpYYWNVMHdBYlp3TjRkRHAyQ0pqLXdTZ2hoUUlkYnlPMHFCeUhZb2hEYmRVenQ1bWxpT0E1anFMT2NCRDFIdmlUaUlPVUtJX05idUVJa3lCd9IBtgFBVV95cUxNb09kWUpPaTFYX1J3T0ZYVDM1YjZURW4zVnh3R29VUWU2bzlsTWQxZ051RElKY1BzZmZ0X2RNT3BUWFR6TUpEV3pIOURqamZmMDM0YlJVSWpELXRJOUJhYkI1RU9xc2hvdFdiRHZNOWVVVXB0SFFfWG5NMFIwdXlwZ0ZsUUtfS1FsVGJBQ3RBZzJQbEx1NFNiN196NmNTdW5rZDB3TkpYbS1Ld3AwRThybGt5VjVEUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxONjAwZFZ6bi16bV9pV1FMWDdfMzlhZUVicnJQaThwYjZySUZTbGhMQkNscFdkdHB1ME1Hc0RsaWYzVDM1SEk0ZmNSX3czTmlESXR1U0R1Zy1DMnU0cWU4REpYYWNVMHdBYlp3TjRkRHAyQ0pqLXdTZ2hoUUlkYnlPMHFCeUhZb2hEYmRVenQ1bWxpT0E1anFMT2NCRDFIdmlUaUlPVUtJX05idUVJa3lCd9IBtgFBVV95cUxNb09kWUpPaTFYX1J3T0ZYVDM1YjZURW4zVnh3R29VUWU2bzlsTWQxZ051RElKY1BzZmZ0X2RNT3BUWFR6TUpEV3pIOURqamZmMDM0YlJVSWpELXRJOUJhYkI1RU9xc2hvdFdiRHZNOWVVVXB0SFFfWG5NMFIwdXlwZ0ZsUUtfS1FsVGJBQ3RBZzJQbEx1NFNiN196NmNTdW5rZDB3TkpYbS1Ld3AwRThybGt5VjVEUQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:01:59"
    },
    {
      "source": "Reuters",
      "title_ko": "Instant View: 연방공개시장위원회(FOMC) holds rates steady, markets rise modestly",
      "title_en": "Instant View: FOMC holds rates steady, markets rise modestly",
      "summary_ko": "Instant View: 연방공개시장위원회(FOMC) holds rates steady, markets rise modestly Reuters. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 CNBC, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNR3M1cWh6azZyTHVTWV9qanQ0LXVsVHVNRzdLeUlSbEx3aVYta0xwa3VPODBoc1JvUEZMRVNGQ045ZkZZajVCTmhzZGdPcmFOaHhJelg0OHRIMjQyZnlXemdNbU42cWFhS3dQaExlT3RtLWpiTmxlVUMtYzZ4dHhYNGdFc1FtRlJ4SUtZQlFjWUE3N2JqNUtHdHctdUFtWWZBd1E?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiogFBVV95cUxNR3M1cWh6azZyTHVTWV9qanQ0LXVsVHVNRzdLeUlSbEx3aVYta0xwa3VPODBoc1JvUEZMRVNGQ045ZkZZajVCTmhzZGdPcmFOaHhJelg0OHRIMjQyZnlXemdNbU42cWFhS3dQaExlT3RtLWpiTmxlVUMtYzZ4dHhYNGdFc1FtRlJ4SUtZQlFjWUE3N2JqNUtHdHctdUFtWWZBd1E%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 28 Oct 2026 07:00:00 GMT",
      "related_articles": [
        {
          "source": "CNBC",
          "title_ko": "Analysis: Everyone expects the 연준(Fed) to hold rates in October. Kevin Warsh could surprise us all",
          "original_url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxNZFl6VlNnRU5TX2V4NEx3eEEwWDhfZGMxS3FsUVd2Z0FMZzJLcnNfOEQ1Z2xxYmc5Nk1SYVNFQkhQeFZiX21fdFJTOWZ4aEhvTU1mQTRIdEFYMms2Q093RS0xMURjb3RwTVNfQXp0cVhjTHpGUEdENzBHeERCYW84dnRkRE1DVjRuTXo5c3M5aEkzOXNkMnlFX9IBngFBVV95cUxQUjQ0SjZBMDNsSDI4cDdJVTgtUFlVdnlhQXN4ZjViU2R2bWdobHQ4RDM2cDVIc1J5RGJwOXZsNnRUQTh6QkFyVEFjbUc0blFvNUE4M2tZN1NnRTJhbnVLa1AxYkk3R0xCTUpQN1dRV0dNckx2NzFXZktaLW1QOXlCMVJmN1FfWjJNZmJma3hQcGZvQUF6NkNaZGwySWtmQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMimAFBVV95cUxNZFl6VlNnRU5TX2V4NEx3eEEwWDhfZGMxS3FsUVd2Z0FMZzJLcnNfOEQ1Z2xxYmc5Nk1SYVNFQkhQeFZiX21fdFJTOWZ4aEhvTU1mQTRIdEFYMms2Q093RS0xMURjb3RwTVNfQXp0cVhjTHpGUEdENzBHeERCYW84dnRkRE1DVjRuTXo5c3M5aEkzOXNkMnlFX9IBngFBVV95cUxQUjQ0SjZBMDNsSDI4cDdJVTgtUFlVdnlhQXN4ZjViU2R2bWdobHQ4RDM2cDVIc1J5RGJwOXZsNnRUQTh6QkFyVEFjbUc0blFvNUE4M2tZN1NnRTJhbnVLa1AxYkk3R0xCTUpQN1dRV0dNckx2NzFXZktaLW1QOXlCMVJmN1FfWjJNZmJma3hQcGZvQUF6NkNaZGwySWtmQQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Warsh",
          "original_url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxPMWE0UWlwemdYNE5CaEZPSVBqZVNuSmlVSmIxWHV6R1hXa3lua1RReGpYaTEtZGttNzZoTU1XT3VGbjZWUmxFSWxnN21mMGlHVW1fazREOXdRZVk1ek9ya1JVMVNWM0NoVEVzRHY2bWJSYy1JRUtrNElLb3BPSjJzNm9wWmpmYTU3OXRIQ0E1dG82TkU2emF4QVoxTEJJU01ydzF5cHZHRVlnbGp6T3JESUtzV0ZZYjZUc2c?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiugFBVV95cUxPMWE0UWlwemdYNE5CaEZPSVBqZVNuSmlVSmIxWHV6R1hXa3lua1RReGpYaTEtZGttNzZoTU1XT3VGbjZWUmxFSWxnN21mMGlHVW1fazREOXdRZVk1ek9ya1JVMVNWM0NoVEVzRHY2bWJSYy1JRUtrNElLb3BPSjJzNm9wWmpmYTU3OXRIQ0E1dG82TkU2emF4QVoxTEJJU01ydzF5cHZHRVlnbGp6T3JESUtzV0ZZYjZUc2c%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "연준(Fed) to hold rates steady in rest of 2026; rising number of analysts see at least one hike: Reuters poll",
          "original_url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxOZ0NreUFoTnFxX3ZzQnd3YU9FNFVkQmhfZlBrSVBUUm12Q0lCckxRTHdWcUVHbmJpcDZKbVhNZG5RektYQlpqaUZGMjl2TnJ0amhPMGJBWnB6OG9FVTB5dVJPTlc1ZjJaa2djUl9HR3VhYzIxODJjVEx1NUswdkVkblYxNVNSY1dYWlpUdzlEQU9UNTNzaUtVWXVtdXljVEUzSnVOQTV2bTJHSXN6Q2E3U0pzcVk5U19qUmc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiugFBVV95cUxOZ0NreUFoTnFxX3ZzQnd3YU9FNFVkQmhfZlBrSVBUUm12Q0lCckxRTHdWcUVHbmJpcDZKbVhNZG5RektYQlpqaUZGMjl2TnJ0amhPMGJBWnB6OG9FVTB5dVJPTlc1ZjJaa2djUl9HR3VhYzIxODJjVEx1NUswdkVkblYxNVNSY1dYWlpUdzlEQU9UNTNzaUtVWXVtdXljVEUzSnVOQTV2bTJHSXN6Q2E3U0pzcVk5U19qUmc%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:02:17"
    },
    {
      "source": "Reuters",
      "title_ko": "Foreign outflows hit Asian stocks as Iran war drives oil shock fears",
      "title_en": "Foreign outflows hit Asian stocks as Iran war drives oil shock fears",
      "summary_ko": "Foreign outflows hit Asian stocks as Iran war drives oil shock fears Reuters. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Reuters뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxQQ0NNSG5uNFRpYXM5SDFrSlFaM1ZhaFdGU1FTbjRmaEZiVmI2NEFEWHZTXzlBX2dtY3g2RmE5WjM1eHdITERKVDEwWTJHQmNpem1sQkZFQnBKMTlFNG15Q2I1Y1E3NEJocWszaXI2b3Rsa1g4T3VSbHp0YzM2ODBrRmpjZDZpOS1NZGIxWTlGXy13bVNGYjNVWjZ2bzVMOXo5dk9OZ3lYVEtWemlKOXhYMnZEOW5waW9R?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiuAFBVV95cUxQQ0NNSG5uNFRpYXM5SDFrSlFaM1ZhaFdGU1FTbjRmaEZiVmI2NEFEWHZTXzlBX2dtY3g2RmE5WjM1eHdITERKVDEwWTJHQmNpem1sQkZFQnBKMTlFNG15Q2I1Y1E3NEJocWszaXI2b3Rsa1g4T3VSbHp0YzM2ODBrRmpjZDZpOS1NZGIxWTlGXy13bVNGYjNVWjZ2bzVMOXo5dk9OZ3lYVEtWemlKOXhYMnZEOW5waW9R%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Tue, 24 Mar 2026 07:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Korean Stocks Suffer Worst Selloff Since 2024 on Iran War Risks",
          "original_url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPOFNxZXN1QTZBR0ZzNXJJRWxhdXpaTGlPejRWRGxtX19WWjdQejB2UHdDVnhaY3NWVlV5U1N1N0lNdlZEVFFwQlBnTlFPWVJNRndYUmJGdjFnUGszb3Fjemd4aUQzdmpNM0hJdkw5NGdpREVtRzVVSF95OFhETlJpU3B6RWdRVnZ2VkRwVEFUUk0xWHh1dXFSNG1ZYmN3SVdTaGpzRmxGT08wMUk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqwFBVV95cUxPOFNxZXN1QTZBR0ZzNXJJRWxhdXpaTGlPejRWRGxtX19WWjdQejB2UHdDVnhaY3NWVlV5U1N1N0lNdlZEVFFwQlBnTlFPWVJNRndYUmJGdjFnUGszb3Fjemd4aUQzdmpNM0hJdkw5NGdpREVtRzVVSF95OFhETlJpU3B6RWdRVnZ2VkRwVEFUUk0xWHh1dXFSNG1ZYmN3SVdTaGpzRmxGT08wMUk%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "US could cut key tariffs as part of proposed Canada deal, source says",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxPQnRyZExVRkFxVGJqQkpSZk83d1pCbkQ1elJqVURZSjl6TTEyZUZtdURWYWhMRldiTWpiRUFXWW1nSExxeE10cXJWMndsbl9QLXJwVDZqVTllUTNUV2s2M3pJZ3U5WExpbHh4MHpYNGE5OXpMeGU0cFlUVEdwM3IwdmtNbHRYOE5hSFRzWDF6ODBLczdqbDllaTRlamRySDlLREFqNi1UTnJuTk9uZFFmUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxPQnRyZExVRkFxVGJqQkpSZk83d1pCbkQ1elJqVURZSjl6TTEyZUZtdURWYWhMRldiTWpiRUFXWW1nSExxeE10cXJWMndsbl9QLXJwVDZqVTllUTNUV2s2M3pJZ3U5WExpbHh4MHpYNGE5OXpMeGU0cFlUVEdwM3IwdmtNbHRYOE5hSFRzWDF6ODBLczdqbDllaTRlamRySDlLREFqNi1UTnJuTk9uZFFmUQ%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Korean Stocks’ 116% Run Gives Way to a Bust With Few Parallels",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxNTHZZYTVLR3B2WE1oVXJ5VXFDc1lPZzhvTzktOUpGa2ktTENxZVd2REU3ZGduUHJ5M2pmaGZQMzFOQUxYMV9iQ2tfT3g0aHlJQW1MS2Z2bEphQnhiTjlfNHVxWktZXzBiTWdMOTFIU0ZYMm82M21XU2tJU1dnR2NvcDJLU3luUGF6N19tYnRBSTFfRVdFQTVvdlJiWWFubzB4b184NDAxNENGM2FoMWozRg?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxNTHZZYTVLR3B2WE1oVXJ5VXFDc1lPZzhvTzktOUpGa2ktTENxZVd2REU3ZGduUHJ5M2pmaGZQMzFOQUxYMV9iQ2tfT3g0aHlJQW1MS2Z2bEphQnhiTjlfNHVxWktZXzBiTWdMOTFIU0ZYMm82M21XU2tJU1dnR2NvcDJLU3luUGF6N19tYnRBSTFfRVdFQTVvdlJiWWFubzB4b184NDAxNENGM2FoMWozRg%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Foreign inflows into Asian bonds hit six",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxOeXJuTERwN0d6Y2tTZG5Ra214UmhVa29SRHRzSG9kdFY3QThsTXlPUWlTT1VyRGgxbVJ2TnpTcWJCa1RMaGZJUDVfUVVlWUJJZUVBYU1Ba0haNFRuUHhqN2d2b0Z6NUdHdDRVcUk5eDRDa0s3WmJxRGF3NmpUN2N5dThKWHdtWTRrazBBeENTM0FNdnhXTm9FeUw0Uzdma2FNYk1oVXhUbzU3bEM5azItNlJZTkxYUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxOeXJuTERwN0d6Y2tTZG5Ra214UmhVa29SRHRzSG9kdFY3QThsTXlPUWlTT1VyRGgxbVJ2TnpTcWJCa1RMaGZJUDVfUVVlWUJJZUVBYU1Ba0haNFRuUHhqN2d2b0Z6NUdHdDRVcUk5eDRDa0s3WmJxRGF3NmpUN2N5dThKWHdtWTRrazBBeENTM0FNdnhXTm9FeUw0Uzdma2FNYk1oVXhUbzU3bEM5azItNlJZTkxYUQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:02:39"
    },
    {
      "source": "Reuters",
      "title_ko": "Iran rial hits record low near 3 million per dollar as inflation, sanctions bite",
      "title_en": "Iran rial hits record low near 3 million per dollar as inflation, sanctions bite",
      "summary_ko": "Iran rial hits record low near 3 million per dollar as inflation, sanctions bite Reuters. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Reuters뿐만 아니라 CNBC, Wall Street Journal 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxOVlV3UUQ5MlRjNWZ3b0VrRGVEa05LYXA4NEtwUjMyMTZlZlVLdWZtZWpkdUViLWNvem9QZU5kN2JuNnhwWHhCNmVuRU1xcllPV2FqZGlhbVRwVHItZ1BsMkNZR25FMXFnVXFrR1hVS0hVLUw4c3lleFp1NlM4RU5lTHRoUldFVE4zbllNbmtadFhuOEJ0ZmwxR09ob3pmY0VOWWF0MTYzdTNFUDB0Ml9HSXhDUllEd0g2c0hr?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiuwFBVV95cUxOVlV3UUQ5MlRjNWZ3b0VrRGVEa05LYXA4NEtwUjMyMTZlZlVLdWZtZWpkdUViLWNvem9QZU5kN2JuNnhwWHhCNmVuRU1xcllPV2FqZGlhbVRwVHItZ1BsMkNZR25FMXFnVXFrR1hVS0hVLUw4c3lleFp1NlM4RU5lTHRoUldFVE4zbllNbmtadFhuOEJ0ZmwxR09ob3pmY0VOWWF0MTYzdTNFUDB0Ml9HSXhDUllEd0g2c0hr%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Sat, 28 Nov 2026 19:34:42 GMT",
      "related_articles": [
        {
          "source": "CNBC",
          "title_ko": "Bank of England hikes 기준금리 for the first time since Iran war, warns inflation will near 5%",
          "original_url": "https://news.google.com/rss/articles/CBMickFVX3lxTFA2ekdpTXhxc3k5elptZTdDcmhfTy1PNGlRZ19pM3VCeVFCbXItX0ZpZzM4UHJlbEx2NkFmaTBrVmduNUJtWm5tWDJnXzd5RlYzalpEU0taeUtWRHNXVTNoNWJHUlZtNjhBTGw3ak9mY2Yxdw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMickFVX3lxTFA2ekdpTXhxc3k5elptZTdDcmhfTy1PNGlRZ19pM3VCeVFCbXItX0ZpZzM4UHJlbEx2NkFmaTBrVmduNUJtWm5tWDJnXzd5RlYzalpEU0taeUtWRHNXVTNoNWJHUlZtNjhBTGw3ak9mY2Yxdw%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Cyber Monday sales to top $15 billion in US despite inflation woes, buoyed by new gadgets",
          "original_url": "https://news.google.com/rss/articles/CBMi0gFBVV95cUxOeWhxMmNsbWJWSEh3UWZEWHFFckt6Vk55b3NmbzRsT21oZmFTMHdJeXFOSXlYVmJzaWYwcEdxUzNxMFg1T0U0ZGxTSDExQWhPTHR4Rm9ZRWVlZEpoSk9hTlU3QklNSVc1ckdwZmpjWjlNYTRVakcxSVUwaWlxVkM4dm9JLVloLXE2azlkNkFsN1FRdjRYSzliNkJWN0hIeWZLZnd1ZlNmTkdzcFJBbDdSajVYX2tPckR0TWtaTEx2aTZrZFFBWURVTENNNF8tT3M4UEE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi0gFBVV95cUxOeWhxMmNsbWJWSEh3UWZEWHFFckt6Vk55b3NmbzRsT21oZmFTMHdJeXFOSXlYVmJzaWYwcEdxUzNxMFg1T0U0ZGxTSDExQWhPTHR4Rm9ZRWVlZEpoSk9hTlU3QklNSVc1ckdwZmpjWjlNYTRVakcxSVUwaWlxVkM4dm9JLVloLXE2azlkNkFsN1FRdjRYSzliNkJWN0hIeWZLZnd1ZlNmTkdzcFJBbDdSajVYX2tPckR0TWtaTEx2aTZrZFFBWURVTENNNF8tT3M4UEE%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "China, US pledge tariff cuts on $60 billion of goods including agriculture, toys, toasters",
          "original_url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxPaTBqVzRGcGNNZ2M5YWVLbUQxanlOVWhxYU5lWjNuYzJSWmtHV2lQTWdSUXlpTGM3M1UzU2JUckNLUGxIc3dFVWx5WlExNnotSmtQblE4UnM0Sk1OVnQycjVkR0ozUlpzMW5MMExHNll4NDR2dXpfWTNCMVpQT0docjI1SHFDeFdwYnZGVlVocXhzTy10WWViRk54VklyNzNiRFczXy04aURCdVdmSEdNbjNrRHpXNXM5LWRCZzJQajZVMVBx?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixAFBVV95cUxPaTBqVzRGcGNNZ2M5YWVLbUQxanlOVWhxYU5lWjNuYzJSWmtHV2lQTWdSUXlpTGM3M1UzU2JUckNLUGxIc3dFVWx5WlExNnotSmtQblE4UnM0Sk1OVnQycjVkR0ozUlpzMW5MMExHNll4NDR2dXpfWTNCMVpQT0docjI1SHFDeFdwYnZGVlVocXhzTy10WWViRk54VklyNzNiRFczXy04aURCdVdmSEdNbjNrRHpXNXM5LWRCZzJQajZVMVBx%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "Health Insurance Is the Sleeper Inflation Issue",
          "original_url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxNVkNIUGQxaFZPd19FNTdLcVY1VjdSenlrMmt1VjNROXU1ZW4zWWZBUTI0V0JSWmhvUmVoTUhmcTFiRGN2MDQ5WTduam43STRnMDh2U0pVeDkyNUc1Zy01QW1oVGZxTExYYkVMZVJ3eFVlNGhlZnA0amlad29WUWh6OGFfQUlRQ3ZGRTdNRlp0cGw5V0Iwb1I5U3h3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMimgFBVV95cUxNVkNIUGQxaFZPd19FNTdLcVY1VjdSenlrMmt1VjNROXU1ZW4zWWZBUTI0V0JSWmhvUmVoTUhmcTFiRGN2MDQ5WTduam43STRnMDh2U0pVeDkyNUc1Zy01QW1oVGZxTExYYkVMZVJ3eFVlNGhlZnA0amlad29WUWh6OGFfQUlRQ3ZGRTdNRlp0cGw5V0Iwb1I5U3h3%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:03:00"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Watch Diesel Prices for Any Signs of Shock Inflation",
      "title_en": "Watch Diesel Prices for Any Signs of Shock Inflation",
      "summary_ko": "Watch Diesel Prices for Any Signs of Shock Inflation Bloomberg. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxNQl9yVE5rdVZqcGE5SHZWczRtTDVsZjE1LVVjRFBnTksyZjJwY0dLdTlSSmJ3WWxvWS0wclJGTEFJZ0dnYlhadWMwVlA5dWcybUR4SWxNdGpBdTVKWlQtNHhFQXN1dVE2azZvODZhOU9GRm5iNEdiVmljMWNabi1VZ3E2OXJOLWtNVFJIOWVRVG9LRkZJQlZkV2lmX3pNTS1wZEs5WVpGWnlyUUI1b295WjFTeTU4X1VseEFueA?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivAFBVV95cUxNQl9yVE5rdVZqcGE5SHZWczRtTDVsZjE1LVVjRFBnTksyZjJwY0dLdTlSSmJ3WWxvWS0wclJGTEFJZ0dnYlhadWMwVlA5dWcybUR4SWxNdGpBdTVKWlQtNHhFQXN1dVE2azZvODZhOU9GRm5iNEdiVmljMWNabi1VZ3E2OXJOLWtNVFJIOWVRVG9LRkZJQlZkV2lmX3pNTS1wZEs5WVpGWnlyUUI1b295WjFTeTU4X1VseEFueA%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 30 Nov 2026 05:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Bank Indonesia Says 2027 Focus to Be on Stability, Inflation",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPb0RJRE1YanZVdmlEZlVQbzJXTnNneldUS3F0ZW1yOXN6eGQzNF9RcGxIdXVlaEZLbXpnaEdYdUtWZmpNaFY3UHRBNk5CeWtwUURkSmFCOUNNN1FFWXRyNUlOdURyVHlhOUNmU0tWRlBRVjFPQWhDT2xMQjBjTjhGTzlCeWE4MWoyRWhBSnJTdUplY00zR180c2pnOEE3cHVadUZ3bXNJUlN5YlNETXR2ekliaFY?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxPb0RJRE1YanZVdmlEZlVQbzJXTnNneldUS3F0ZW1yOXN6eGQzNF9RcGxIdXVlaEZLbXpnaEdYdUtWZmpNaFY3UHRBNk5CeWtwUURkSmFCOUNNN1FFWXRyNUlOdURyVHlhOUNmU0tWRlBRVjFPQWhDT2xMQjBjTjhGTzlCeWE4MWoyRWhBSnJTdUplY00zR180c2pnOEE3cHVadUZ3bXNJUlN5YlNETXR2ekliaFY%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Inflation",
          "original_url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxOY2NMUlJ4ZEVIMmtBakxhN2x1Z1pPZ2VvMFc0V1VqMldIMEpiZ09FejAtUjJaemw2SDR5dEdpSnNZaXpZY1dUWHlvQ040UjFNWEFySUhWWkZQbGE4bFNYdjRfVjI5ODZqWm5KSHJRN1JwRXo3Nm1ZN0txS1RJT2E5S1J3Mnp3OXpLY0FmWnJjUU9DUW56RG82LXJTMmdIVWVza3YtaTRB?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipgFBVV95cUxOY2NMUlJ4ZEVIMmtBakxhN2x1Z1pPZ2VvMFc0V1VqMldIMEpiZ09FejAtUjJaemw2SDR5dEdpSnNZaXpZY1dUWHlvQ040UjFNWEFySUhWWkZQbGE4bFNYdjRfVjI5ODZqWm5KSHJRN1JwRXo3Nm1ZN0txS1RJT2E5S1J3Mnp3OXpLY0FmWnJjUU9DUW56RG82LXJTMmdIVWVza3YtaTRB%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch US Plans for Tariffs Face Pushback",
          "original_url": "https://news.google.com/rss/articles/CBMikwFBVV95cUxPTDlUMTlLa2EtNGxnWjdyelI3YlliVFl1cENOZ1lqOV9PeHZzc2pFVktib1pURVRPRllFcEZKdEVOZDNoME5zazlpUVRFc3UzaGNYTXFxV1JjMTJnblZoS1hCVS1kX0R1WXNrMUE0VGVOR2ZXTEgxTW11TlNuTlhJSWNSUWtncVBHZjlDaVljLVZleWs?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMikwFBVV95cUxPTDlUMTlLa2EtNGxnWjdyelI3YlliVFl1cENOZ1lqOV9PeHZzc2pFVktib1pURVRPRllFcEZKdEVOZDNoME5zazlpUVRFc3UzaGNYTXFxV1JjMTJnblZoS1hCVS1kX0R1WXNrMUE0VGVOR2ZXTEgxTW11TlNuTlhJSWNSUWtncVBHZjlDaVljLVZleWs%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Bessent Tells Yen Traders 'I Am the House Now'",
          "original_url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOZ1B3cFZWOUUwMk13UVpxbldvcXd5WE5STnM0N0NDaF9iZThyRS1xeHFzR0VoQmpYZzhvVGd0ekd6LUM5Vk9qZENFMlNEQzItcHFZblQzMmkwbzVId2RGVVc4MEoxTE5mZHBDRW9oRzdrVko5cEtweDRHM0s5aDVxdHNUaHlvcktfN1gzelVWdTFrRE9PUTZqSFhma3REZHU5?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMioAFBVV95cUxOZ1B3cFZWOUUwMk13UVpxbldvcXd5WE5STnM0N0NDaF9iZThyRS1xeHFzR0VoQmpYZzhvVGd0ekd6LUM5Vk9qZENFMlNEQzItcHFZblQzMmkwbzVId2RGVVc4MEoxTE5mZHBDRW9oRzdrVko5cEtweDRHM0s5aDVxdHNUaHlvcktfN1gzelVWdTFrRE9PUTZqSFhma3REZHU5%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:03:21"
    },
    {
      "source": "Bloomberg",
      "title_ko": "미 국채/재무부 수익률(금리) Surge as Oil, Buyback Results Fuel Selloff",
      "title_en": "Treasury Yields Surge as Oil, Buyback Results Fuel Selloff",
      "summary_ko": "미 국채/재무부 수익률(금리) Surge as Oil, Buyback Results Fuel Selloff Bloomberg.com. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. Bloomberg뿐만 아니라 Reuters, Wall Street Journal 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPVDFoMGQwT1RfV280cU11T0IxcTFHbEVSaXkxLXJyaGVaVG1MRGowVWFXSC0xVDNTRDc5cGx1dUlXM3dfbmZxRE1xVmpTclpRQ0gxOVRJX1c5QzR5czd5WDJpWktpdGx3Q0JPcmVQdGs3VU1tS0x4R1FxbHYwMTBwdXlHdEpZM3RtdEJyTjRvbVBxVElLLU02ZGtJbmRpc1B3R0tnc0lSSVR6b0xSalhNcWRZMWxPQQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxPVDFoMGQwT1RfV280cU11T0IxcTFHbEVSaXkxLXJyaGVaVG1MRGowVWFXSC0xVDNTRDc5cGx1dUlXM3dfbmZxRE1xVmpTclpRQ0gxOVRJX1c5QzR5czd5WDJpWktpdGx3Q0JPcmVQdGs3VU1tS0x4R1FxbHYwMTBwdXlHdEpZM3RtdEJyTjRvbVBxVElLLU02ZGtJbmRpc1B3R0tnc0lSSVR6b0xSalhNcWRZMWxPQQ%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 10 Sep 2026 07:00:00 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "As 5% 미 국채/재무부 수익률(금리) lose shock value, investors start worrying about 6%",
          "original_url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxOZGNNand1cUh2bEZfdjZSUEI0TTRsbTRmc3kyRk9ZdGNMZ1VWdEMwWDVFTVpmUjFnUFNwRlhXQklrUWR6UEc2QUhaWFBKQUQ0M04xRjBjck5tWTA1cS0yRmNNN1BJV2JvYTBnLVpsczZzazN5alR0OW5hdDVNMW1majRMcFdCcXpYQzFWVjlsbGM?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMikAFBVV95cUxOZGNNand1cUh2bEZfdjZSUEI0TTRsbTRmc3kyRk9ZdGNMZ1VWdEMwWDVFTVpmUjFnUFNwRlhXQklrUWR6UEc2QUhaWFBKQUQ0M04xRjBjck5tWTA1cS0yRmNNN1BJV2JvYTBnLVpsczZzazN5alR0OW5hdDVNMW1majRMcFdCcXpYQzFWVjlsbGM%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "미 국채/재무부 수익률(금리) rise as investors weigh midterm vote, jobs data and Iran tensions",
          "original_url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1TM0lMaGtzaDFiQWsxYWh1Tm1pWnZ1c1FlSzF6OXFsUXVnV0s2RDM0aVFQVEY5Z0hMTHZnV1VER0RXZ2NoNzJzaEhYd1NILXNnVHJPYTdnMGxwWENQbkJyNmlveWkzREg0cWcwSWxB0gFzQVVfeXFMTmphanNOR2U3amR0WWtFZVg4b2p3Q0x6d294TW9Iam0wWGZtTFJMNndXUWE4TURRbWlieS1FaE5TN2dLbmgydk9JZUYzSVpHLTFqclFXSThuTXdzNkxkeTJLQVVTcE1wOVlRSl9qLTRZTG1lbw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMibkFVX3lxTE1TM0lMaGtzaDFiQWsxYWh1Tm1pWnZ1c1FlSzF6OXFsUXVnV0s2RDM0aVFQVEY5Z0hMTHZnV1VER0RXZ2NoNzJzaEhYd1NILXNnVHJPYTdnMGxwWENQbkJyNmlveWkzREg0cWcwSWxB0gFzQVVfeXFMTmphanNOR2U3amR0WWtFZVg4b2p3Q0x6d294TW9Iam0wWGZtTFJMNndXUWE4TURRbWlieS1FaE5TN2dLbmgydk9JZUYzSVpHLTFqclFXSThuTXdzNkxkeTJLQVVTcE1wOVlRSl9qLTRZTG1lbw%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "미 국채/재무부, Eurozone Bond 수익률(금리) Rise",
          "original_url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxOby1pbWxYT3lPeVBsNGVsUFNBVFNxWURxZWxKOVduVEpPODdES1pDdkhxU1F4ZHdidlpEVnBfSC1pbk5TNTBDMnkzMTg3VTY0Q093S2JmYkpncFNhYURzbkZoWHdmdEhkcWktYi1HVFhkNVFUNEY3VEJiMm05SFRsLXNwRXdjQlhuV1lVaVlOWHRLTG5pdEpvOVQwWFhLQ0p1eVViakFIMm9xZlpx?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirAFBVV95cUxOby1pbWxYT3lPeVBsNGVsUFNBVFNxWURxZWxKOVduVEpPODdES1pDdkhxU1F4ZHdidlpEVnBfSC1pbk5TNTBDMnkzMTg3VTY0Q093S2JmYkpncFNhYURzbkZoWHdmdEhkcWktYi1HVFhkNVFUNEY3VEJiMm05SFRsLXNwRXdjQlhuV1lVaVlOWHRLTG5pdEpvOVQwWFhLQ0p1eVViakFIMm9xZlpx%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "US 미국 국채: Who owns US debt?",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9xcTBrcGhPbmpaV0UtZ1BfaGNuY0VaOWxXSGdvOXJLZHRCWEtjRHZtVzJaQzRGRXpLOExoSklSVUZkSE5QYTV4NGdBOWFyRjRCNzhpNk9BcjZEN1BtRUFKdEsyWEllajZORXo1ME5HLXo?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMicEFVX3lxTE9xcTBrcGhPbmpaV0UtZ1BfaGNuY0VaOWxXSGdvOXJLZHRCWEtjRHZtVzJaQzRGRXpLOExoSklSVUZkSE5QYTV4NGdBOWFyRjRCNzhpNk9BcjZEN1BtRUFKdEsyWEllajZORXo1ME5HLXo%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:03:43"
    },
    {
      "source": "Wall Street Journal",
      "title_ko": "How Tariffs Could Shock America’s Power System",
      "title_en": "How Tariffs Could Shock America’s Power System",
      "summary_ko": "How Tariffs Could Shock America’s Power System WSJ. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Wall Street Journal뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxNUzRhb1lDV2xPaUtUNGhMZDRtX212cV9kaFpzX3FWMGRFb2NzMTRoVTR1cDBpMlNwUW9ydjdyZ0VYNUt5aTRPbW43aDVlVmVlZlFoUnN2aFVUaW00bmp0T2lLV1MyZzllZXBiRHRNZUdLSDNzbzRNVHlEREZFTDVWY0xYNktlS2RtYW16M3hmb0Z2dw?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMikgFBVV95cUxNUzRhb1lDV2xPaUtUNGhMZDRtX212cV9kaFpzX3FWMGRFb2NzMTRoVTR1cDBpMlNwUW9ydjdyZ0VYNUt5aTRPbW43aDVlVmVlZlFoUnN2aFVUaW00bmp0T2lLV1MyZzllZXBiRHRNZUdLSDNzbzRNVHlEREZFTDVWY0xYNktlS2RtYW16M3hmb0Z2dw%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 20 Feb 2025 08:00:00 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "New Trump tariffs would likely increase sugar prices in the US",
          "original_url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNOUJSZDlKMEI2OHVpZjlzVFhrbXlSVFpZRHFCMWFSSVVHRmZhcG9WVHlObTdFVGhUdjROUmRCYWYyRmFMQjNaMTlsOEktdVcyYlR6YjlMQUtiTXhPRm8wSTVRWGNLbllNVTVxR3VocFcxa1ZEQlZyeEpOTXk2ZUdENjczRl9zYnA4ODJQaEM4eHo4ZnNZdWZGOGdneVZ0ZjFDMGc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiogFBVV95cUxNOUJSZDlKMEI2OHVpZjlzVFhrbXlSVFpZRHFCMWFSSVVHRmZhcG9WVHlObTdFVGhUdjROUmRCYWYyRmFMQjNaMTlsOEktdVcyYlR6YjlMQUtiTXhPRm8wSTVRWGNLbllNVTVxR3VocFcxa1ZEQlZyeEpOTXk2ZUdENjczRl9zYnA4ODJQaEM4eHo4ZnNZdWZGOGdneVZ0ZjFDMGc%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Trump’s Latest Tariffs Undercut the ‘China Plus One’ Idea",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxQRlZxT2c1ekdQZ3lIOXg3OW1kakF5bnFLMHhYLWluR2EyVUlvSGc0R2d4TmgzSUsyTlRWdVo4M0NLdTU5YmpDbnNWOEpIQWtGSE1ORFhuZE0xaTFYQ3pFR0JmR1ozMnFZc3lyZ0Y2T3dRckRIWE51ZjhnODR5cVlzSFJDaXlmNVpzOUd0TXZBQlJHZ1JSNU5CeG5ZdG9lTEJCTmZQQlZQcFVEWGI3c0E?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxQRlZxT2c1ekdQZ3lIOXg3OW1kakF5bnFLMHhYLWluR2EyVUlvSGc0R2d4TmgzSUsyTlRWdVo4M0NLdTU5YmpDbnNWOEpIQWtGSE1ORFhuZE0xaTFYQ3pFR0JmR1ozMnFZc3lyZ0Y2T3dRckRIWE51ZjhnODR5cVlzSFJDaXlmNVpzOUd0TXZBQlJHZ1JSNU5CeG5ZdG9lTEJCTmZQQlZQcFVEWGI3c0E%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:03:57"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Korean Stocks, Won Surge After Iran Ceasefire Brings Relief",
      "title_en": "Korean Stocks, Won Surge After Iran Ceasefire Brings Relief",
      "summary_ko": "Korean Stocks, Won Surge After Iran Ceasefire Brings Relief Bloomberg.com. 국내 금융시장에 대한 외국인 자본 유출입 및 환율 안정성에 영향을 주는 주요 요인입니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "Korean Stocks Drop as 외국인 투자자 Dump Hot Chip Shares",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxOS2pnVzJJVVhkZ2FRUTBDajFLUHdhUFM0aXM2eU5IQTIyaFdVRUJ6UndKc083cy1zcnJUVEo5dzBtQTFsb2s4R09HQVNMYUZuQS1pZkdzSDZOMmpJeFRreHpoMEhkaFE0NWJpYTFnVXJKR1lCTnpwMnVUS1RDb2I2cVU2dHNkZTQxdnNtSWdfUTFubUlabEZKZEpVOWZCVVExS2ZrdU1sZUNGYmQ0aGNKdA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxOS2pnVzJJVVhkZ2FRUTBDajFLUHdhUFM0aXM2eU5IQTIyaFdVRUJ6UndKc083cy1zcnJUVEo5dzBtQTFsb2s4R09HQVNMYUZuQS1pZkdzSDZOMmpJeFRreHpoMEhkaFE0NWJpYTFnVXJKR1lCTnpwMnVUS1RDb2I2cVU2dHNkZTQxdnNtSWdfUTFubUlabEZKZEpVOWZCVVExS2ZrdU1sZUNGYmQ0aGNKdA%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:04:08"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Scarred by ‘97 Crash, Korea Nervously Opens 24",
      "title_en": "Scarred by ‘97 Crash, Korea Nervously Opens 24-Hour Won Trading",
      "summary_ko": "Scarred by ‘97 Crash, Korea Nervously Opens 24 관련 핵심 동향이 발표되었습니다. 국내 금융시장에 대한 외국인 자본 유출입 및 환율 안정성에 영향을 주는 주요 요인입니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "KRW/USD: Korea Readies On",
          "original_url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxNQlNreXZGaGRndzJEbXV0ZXdMVFJ3RTNzbHpsZ3loSVJQQ3B2NjZrYkNfUDNrbE83Y241T1V3WEVfR25PaFZuWDBDdVlWSnhQZjlNalVqX0JobGxFdTk4YUtMWFRya3hKZ1dsRUZ4bE9QUnczUklVV2dFT01pSnU4cTZJclpLWGQteEhlOW1DWXBja3diVWlMN1NUazZiWkpWQnFRSmVUZEJyNVhkcGN4bnhkbzVNVEFXbVhpbg?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivAFBVV95cUxNQlNreXZGaGRndzJEbXV0ZXdMVFJ3RTNzbHpsZ3loSVJQQ3B2NjZrYkNfUDNrbE83Y241T1V3WEVfR25PaFZuWDBDdVlWSnhQZjlNalVqX0JobGxFdTk4YUtMWFRya3hKZ1dsRUZ4bE9QUnczUklVV2dFT01pSnU4cTZJclpLWGQteEhlOW1DWXBja3diVWlMN1NUazZiWkpWQnFRSmVUZEJyNVhkcGN4bnhkbzVNVEFXbVhpbg%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "South Korea Plans 24",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPMWVpZE85RGUzVkdGWnJvTjkwbkQxV0VoNUV6Q2lvNFA0emh2WGxJYnJRS0MwOVcyZ2pZUTcxb2Z1MTJkUTR0N1lkQkhEZG5YYmZPUkZzNGNJdTRMWDA3MU9jajR4ZVU5MFhmTllOaFBlRDh2Q3Q0VTcxNk0wcVROa1NrTlNVbUVtbHNKckNkdUpZS0pIa0x5RmFJLVVsTFJrNmhmUDZ3UzhEemRSNml6RWhSSUM?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxPMWVpZE85RGUzVkdGWnJvTjkwbkQxV0VoNUV6Q2lvNFA0emh2WGxJYnJRS0MwOVcyZ2pZUTcxb2Z1MTJkUTR0N1lkQkhEZG5YYmZPUkZzNGNJdTRMWDA3MU9jajR4ZVU5MFhmTllOaFBlRDh2Q3Q0VTcxNk0wcVROa1NrTlNVbUVtbHNKckNkdUpZS0pIa0x5RmFJLVVsTFJrNmhmUDZ3UzhEemRSNml6RWhSSUM%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Why South Korea’s Making It Easier to Trade the Won Currency",
          "original_url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxPQVRXSXVMVXpWa1hDWHNHQmh0dU5EZkZqRlR4S2FETDhqQVRwcHJvQjd3U01POUZoQ1JqLU5QWFJWTGJndjBxUERNX2tkQlI2djlJakRUVVF2X2cwcnhTQnBCTWgyQzdaWW8tWXdDaDhhVFhXbE1OeC1fV1Z6M2VhTjVlTnhGZmliVEhkYkZnbER1RG5LNk9xREE4Z0VwX1gtcUxtMkxKUWZ1ajRRUzBJTGIyRmxVTDJmMndBaW5Oek5TMWFTMlE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixgFBVV95cUxPQVRXSXVMVXpWa1hDWHNHQmh0dU5EZkZqRlR4S2FETDhqQVRwcHJvQjd3U01POUZoQ1JqLU5QWFJWTGJndjBxUERNX2tkQlI2djlJakRUVVF2X2cwcnhTQnBCTWgyQzdaWW8tWXdDaDhhVFhXbE1OeC1fV1Z6M2VhTjVlTnhGZmliVEhkYkZnbER1RG5LNk9xREE4Z0VwX1gtcUxtMkxKUWZ1ajRRUzBJTGIyRmxVTDJmMndBaW5Oek5TMWFTMlE%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:04:26"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "달러-원, 1,320원대로 돌연 하락…外人 달러선물 순매도·증시 강세(상보)",
      "title_en": "",
      "summary_ko": "달러-원, 1,320원대로 돌연 하락…外人 달러선물 순매도·증시 강세(상보) 연합인포맥스. 외국인 투자자의 국내 증시(코스피/반도체 대형주) 순매수 유입 및 원/달러 환율 1년·3년 평균선 회복 여부를 가늠하는 핵심 대외 지표입니다. 연합인포맥스뿐만 아니라 뉴스1 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1QNmUtZUNhZy1QMFR3VTlZSVZIWGFvTjd6YTZTMDZqYVlhTTM4VUtxVnkteVNOVTFWeWZnWl9TeUlHdlFxbmZsRGtjN1AweFp1NlY3azhUVkxyTHFFWWdHN25zcXNZRTNiMU12YmdTRVk?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1QNmUtZUNhZy1QMFR3VTlZSVZIWGFvTjd6YTZTMDZqYVlhTTM4VUtxVnkteVNOVTFWeWZnWl9TeUlHdlFxbmZsRGtjN1AweFp1NlY3azhUVkxyTHFFWWdHN25zcXNZRTNiMU12YmdTRVk?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 30 Nov 2026 06:36:58 GMT",
      "related_articles": [
        {
          "source": "뉴스1",
          "title_ko": "달러·원 환율 13.1원 급락, 1324.8원 마감…외인 2,9조 순매수(종합)",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5kaS0zY0JOVUZxYnFUWVhYcjJFamFPamkyWWtPRHpkVmZvNTdHQS1oTUpTRS1PZF8ycFd2c0FmRWJqa1N5Z2hxalhlUlpjOUM1Zlp6ZTB6ckxFc1U?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5kaS0zY0JOVUZxYnFUWVhYcjJFamFPamkyWWtPRHpkVmZvNTdHQS1oTUpTRS1PZF8ycFd2c0FmRWJqa1N5Z2hxalhlUlpjOUM1Zlp6ZTB6ckxFc1U?oc=5"
        },
        {
          "source": "뉴스1",
          "title_ko": "달러·원 환율 1342.7원 '소폭 하락'…한은 금리 인상·수출업체 네고(종합)",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE01TkZUODJlZnBrUmF4QW9iRVJSLWsxLUlmeF9QNmhCRmhKTlZtT1kzcnhEakh3c09RbUZHdlVPYkdrbFlMNkdNTDBVQnRVYnZVSVg2MmRJM3pja2c?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE01TkZUODJlZnBrUmF4QW9iRVJSLWsxLUlmeF9QNmhCRmhKTlZtT1kzcnhEakh3c09RbUZHdlVPYkdrbFlMNkdNTDBVQnRVYnZVSVg2MmRJM3pja2c?oc=5"
        }
      ],
      "crawled_at": "2026-11-30 20:04:26"
    },
    {
      "source": "한국경제",
      "title_ko": "외국인 순매수에 코스피 5000선 재진입…장초반 2%↑",
      "title_en": "",
      "summary_ko": "외국인 순매수에 코스피 5000선 재진입…장초반 2%↑ 대한경제. 외국인 투자자의 국내 증시(코스피/반도체 대형주) 순매수 유입 및 원/달러 환율 1년·3년 평균선 회복 여부를 가늠하는 핵심 대외 지표입니다. 한국경제뿐만 아니라 KBS 뉴스, 한겨레 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9PYm41c0NORjJEWDZ5ZUxUYWRuYmo3WlludElmR2VuUVp1NVc3N01mZUFZNFhVeW9ORkt6aC12LVhfM2xIaVk5Ykx4UEU0RTllTmJqQ0VVM2Z1WEZJdUFFUlgyMmdVSUtfSkFWYnNJYm0zT0dm?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9PYm41c0NORjJEWDZ5ZUxUYWRuYmo3WlludElmR2VuUVp1NVc3N01mZUFZNFhVeW9ORkt6aC12LVhfM2xIaVk5Ykx4UEU0RTllTmJqQ0VVM2Z1WEZJdUFFUlgyMmdVSUtfSkFWYnNJYm0zT0dm?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 30 Nov 2026 00:13:30 GMT",
      "related_articles": [
        {
          "source": "한겨레",
          "title_ko": "코스피, ‘증안펀드 증액’에 외국인 순매수…5천선 훌쩍 넘겨",
          "original_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBxWHRnLUVzMzdObGEwcWZNZENLbzB5RVJhVkhPTWcwdGhuTzFhU2trUml2RlpyUElTTFUtRnVIYVdaTEtMN3VKb21aVUlVZXJ6YUROanVKak44bE9OT2VxNmM0Wm1DcEE?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBxWHRnLUVzMzdObGEwcWZNZENLbzB5RVJhVkhPTWcwdGhuTzFhU2trUml2RlpyUElTTFUtRnVIYVdaTEtMN3VKb21aVUlVZXJ6YUROanVKak44bE9OT2VxNmM0Wm1DcEE?oc=5"
        },
        {
          "source": "한양경제",
          "title_ko": "[마감시황] 코스피, 외국인 매수에 6.21% 급등…5200선 회복",
          "original_url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9DUG1lRUpNNjBtMkpZdXI0c1NFWDdwaVJTYzRTSjlzbGFxQ0JVVE9aYWlXUXpRQnlwc2hRYkpKSG1XUGZfc2h6elVXQ2k3R05idE9kWDY1OGMzb2ZSUjdSSUtQdHVCZ21ZM1BjQWV1ZjhPQQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMickFVX3lxTE9DUG1lRUpNNjBtMkpZdXI0c1NFWDdwaVJTYzRTSjlzbGFxQ0JVVE9aYWlXUXpRQnlwc2hRYkpKSG1XUGZfc2h6elVXQ2k3R05idE9kWDY1OGMzb2ZSUjdSSUtQdHVCZ21ZM1BjQWV1ZjhPQQ?oc=5"
        },
        {
          "source": "KBS 뉴스",
          "title_ko": "코스피·코스닥 동반 급등…외국인 순매수",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBBYllXV2ZfNUJoNjFGS0JtNkc3dVlKSzRsb00ycl8zaGR5dHFWVzVMSXJlZExQZFRKeDdIVlZUcUxSRVY0UzY1OWF3SUFmWldXb1FkSWpRZkY5VmM?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBBYllXV2ZfNUJoNjFGS0JtNkc3dVlKSzRsb00ycl8zaGR5dHFWVzVMSXJlZExQZFRKeDdIVlZUcUxSRVY0UzY1OWF3SUFmWldXb1FkSWpRZkY5VmM?oc=5"
        },
        {
          "source": "뉴스핌",
          "title_ko": "\"증안펀드 규모 확대\"…코스피, 외국인 '사자'에 5100선 넘겨",
          "original_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE9Qb2pYSXpKQUJwNXNKZ3M2b0RVTkJ2eHgzN3l6RmZGVzF2VmRxNlRpNE1uMVl4UWhrWC1QT3Nva1ZENEdaRUtlSzB3MnMzcEVoYVVwc1RCRWd0Q0lq?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE9Qb2pYSXpKQUJwNXNKZ3M2b0RVTkJ2eHgzN3l6RmZGVzF2VmRxNlRpNE1uMVl4UWhrWC1QT3Nva1ZENEdaRUtlSzB3MnMzcEVoYVVwc1RCRWd0Q0lq?oc=5"
        }
      ],
      "crawled_at": "2026-11-30 20:04:26"
    },
    {
      "source": "뉴스핌",
      "title_ko": "[베트남 증시] 유동성 위축·외국인 순매도에 3개월 연속 하락...VN지수 1년간 박스권까지 밀려",
      "title_en": "",
      "summary_ko": "[베트남 증시] 유동성 위축·외국인 순매도에 3개월 연속 하락...VN지수 1년간 박스권까지 밀려 뉴스핌. 외국인 투자자의 국내 증시(코스피/반도체 대형주) 순매수 유입 및 원/달러 환율 1년·3년 평균선 회복 여부를 가늠하는 핵심 대외 지표입니다. 뉴스핌에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE1hdEY1UFdiamVBQmt0Y1cyMzg4QjNJNWNZLTIwQmxkcjVoS0RRYUcyX29weV9LLS1UUHRqd1JOdkZOTDdLakVIU0J6cGVqdXViVEJUMVpZdHVubjd4?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE1hdEY1UFdiamVBQmt0Y1cyMzg4QjNJNWNZLTIwQmxkcjVoS0RRYUcyX29weV9LLS1UUHRqd1JOdkZOTDdLakVIU0J6cGVqdXViVEJUMVpZdHVubjd4?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Mon, 30 Nov 2026 10:18:00 GMT",
      "related_articles": [],
      "crawled_at": "2026-11-30 20:04:26"
    },
    {
      "source": "한국경제",
      "title_ko": "'이 시나리오면 2028년 먹구름'…한국은행이 보낸 경고 [분석+]",
      "title_en": "",
      "summary_ko": "'이 시나리오면 2028년 먹구름'…한국은행이 보낸 경고 [분석+] 한국경제. 한국은행의 금리 결정 및 국내 수출입 펀더멘털, 가계부채와 부동산 경기에 미치는 파급 효과를 주목할 필요가 있습니다. 한국경제에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5IemJGWkRqX1VIWmo2cmI2Y1pCTXh5bi1CV2tzYzM0VU83MVZSVUdzUHpzSFh1RHVsV0FzbkpfWHB4VWlPS2pvN2FwOFAyZklvNVZVM3d1WVQtQQ?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5IemJGWkRqX1VIWmo2cmI2Y1pCTXh5bi1CV2tzYzM0VU83MVZSVUdzUHpzSFh1RHVsV0FzbkpfWHB4VWlPS2pvN2FwOFAyZklvNVZVM3d1WVQtQQ?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 26 Nov 2026 13:00:03 GMT",
      "related_articles": [],
      "crawled_at": "2026-11-30 20:04:26"
    },
    {
      "source": "한겨레",
      "title_ko": "기준금리 인상에 예금금리 줄인상…연 4%대 등장",
      "title_en": "",
      "summary_ko": "기준금리 인상에 예금금리 줄인상…연 4%대 등장 한겨레. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 한겨레뿐만 아니라 KBC광주방송, 글로벌이코노믹 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5KMS0wYzZESUloMTNuUVRGU0tpQWJuYmxHQnYtT3NKRGxLSmFaZTVCdFFjQ3NlVHl4djhLOUtWdmFOWS14b2F1N08wWnVnTE9xSm1TcmFVdVJnUElCLV9LYnEzdzdJelU?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5KMS0wYzZESUloMTNuUVRGU0tpQWJuYmxHQnYtT3NKRGxLSmFaZTVCdFFjQ3NlVHl4djhLOUtWdmFOWS14b2F1N08wWnVnTE9xSm1TcmFVdVJnUElCLV9LYnEzdzdJelU?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Mon, 30 Nov 2026 05:10:00 GMT",
      "related_articles": [
        {
          "source": "서울특별시 미디어재단 TBS",
          "title_ko": "기준금리 인상에 은행 예금금리 줄인상…연 4％대 속속 등장",
          "original_url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxNSHVEOUhIVjFYaWpKa3FJV0ZKNHlKWlE0anlpR3lkYmtuUWkwQ0h3cEpjNS14eDBkUENib216LVNVTld5VkwwSzUzcHZUSGRLV2RUNnFzRlBBN3ZlT3lZRllqeFBWVFBCbTVCVkwxUmlPcmFjVndLeUNEellyWFpydC1USkJsd0RX?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxNSHVEOUhIVjFYaWpKa3FJV0ZKNHlKWlE0anlpR3lkYmtuUWkwQ0h3cEpjNS14eDBkUENib216LVNVTld5VkwwSzUzcHZUSGRLV2RUNnFzRlBBN3ZlT3lZRllqeFBWVFBCbTVCVkwxUmlPcmFjVndLeUNEellyWFpydC1USkJsd0RX?oc=5"
        },
        {
          "source": "글로벌이코노믹",
          "title_ko": "기준금리 인상·가계부채 관리… 은행 주담대, 기업대출보다 더 옥죈다",
          "original_url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxOTWJDVENFbTNXa2o5UDFiYXpIaFpCdmpEZzhLeDdBc2xPN3M2Rm02TkdlSG41RU1ES1ppZ1N3UTJGVDB2VWk1QVoycnFFWWZ4eFJoRTl0a2NDdVJ4R2FzVGVVeVA4TjdCSVhmZ0tXdHZicjZ4TkxtNzlNckdyRVlhMUdzT0Y?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxOTWJDVENFbTNXa2o5UDFiYXpIaFpCdmpEZzhLeDdBc2xPN3M2Rm02TkdlSG41RU1ES1ppZ1N3UTJGVDB2VWk1QVoycnFFWWZ4eFJoRTl0a2NDdVJ4R2FzVGVVeVA4TjdCSVhmZ0tXdHZicjZ4TkxtNzlNckdyRVlhMUdzT0Y?oc=5"
        },
        {
          "source": "SBS Biz",
          "title_ko": "'연 4%' 예적금 속속 등장…기준금리 인상에 은행 예금금리도 줄인상",
          "original_url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTFBpODZ4NEM0ZkUyZXBoWWlDUF9HdENZaThEV2pvWlNPdDlpUXhINV9PLU9wYmxMVlJUQW94bEFBR0NqSHZ5WE4wUDc3WklqYVQ5Y09R0gFYQVVfeXFMTWVWSlduNWNEeHNJMnVVYkZnR2c2NW1STlhZeDZaeHhZVV9PNC1LQnZWZTNLWDJ1MEVOMDNzOXBZejVwSTdCWUcxWmcwUFFNaTJtRlNQUThjag?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTFBpODZ4NEM0ZkUyZXBoWWlDUF9HdENZaThEV2pvWlNPdDlpUXhINV9PLU9wYmxMVlJUQW94bEFBR0NqSHZ5WE4wUDc3WklqYVQ5Y09R0gFYQVVfeXFMTWVWSlduNWNEeHNJMnVVYkZnR2c2NW1STlhZeDZaeHhZVV9PNC1LQnZWZTNLWDJ1MEVOMDNzOXBZejVwSTdCWUcxWmcwUFFNaTJtRlNQUThjag?oc=5"
        },
        {
          "source": "KBC광주방송",
          "title_ko": "기준금리 인상에 연 4%대 정기예금 속속 등장",
          "original_url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE15eEw3Z29UX3h0UFdmNXA4anVsdDhtSXBLQ3Z1RnA0ME5yWkZHOWtTOXNUQkNNVmFaMGdKeURvNWtKZmxZN2ozaUZlYTdZQmpZTEVHWkVKZWVKTGZCYzR3Mw?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE15eEw3Z29UX3h0UFdmNXA4anVsdDhtSXBLQ3Z1RnA0ME5yWkZHOWtTOXNUQkNNVmFaMGdKeURvNWtKZmxZN2ozaUZlYTdZQmpZTEVHWkVKZWVKTGZCYzR3Mw?oc=5"
        }
      ],
      "crawled_at": "2026-11-30 20:04:27"
    },
    {
      "source": "네이버 프리미엄콘텐츠",
      "title_ko": "12월 10일 미국 기준금리 결정, 우리 계획은?",
      "title_en": "",
      "summary_ko": "12월 10일 미국 기준금리 결정, 우리 계획은? 네이버 프리미엄콘텐츠. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 네이버 프리미엄콘텐츠에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE9jTmxtMGhZQTFqNXVGMldrWmxfVUM5TmYxM1lVY18zd1FkR1dNWnR3aTJtaTItSTN6ZjRLREV2Yjk5Zi1SMnRBcGJ6M1hkd3o5QTdEOHNueHlrNFhiUVdXLWJhWVNLaTVkV0FQbGNjWGoxREg3Q1dROWE0NUVTelU?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE9jTmxtMGhZQTFqNXVGMldrWmxfVUM5TmYxM1lVY18zd1FkR1dNWnR3aTJtaTItSTN6ZjRLREV2Yjk5Zi1SMnRBcGJ6M1hkd3o5QTdEOHNueHlrNFhiUVdXLWJhWVNLaTVkV0FQbGNjWGoxREg3Q1dROWE0NUVTelU?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Sat, 28 Nov 2026 02:17:00 GMT",
      "related_articles": [],
      "crawled_at": "2026-11-30 20:04:27"
    },
    {
      "source": "중앙일보",
      "title_ko": "“고용 탄탄, 물가는 여전”…연준, 12월 기준금리 인상 무게｜Global Money Club",
      "title_en": "",
      "summary_ko": "“고용 탄탄, 물가는 여전”…연준, 12월 기준금리 인상 무게｜Global Money Club 중앙일보. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 중앙일보뿐만 아니라 연합뉴스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9lQ1JNWUdNMm95WnhOc1otZUdSVHdfdDlNSTlHXy0ySWo5Rm1KVEJHQjgzUTVjNHhFb0JuUVM5eXoyQjB0Q3VkY19la2NBYkZfYVhhNy16OWp5QVk?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9lQ1JNWUdNMm95WnhOc1otZUdSVHdfdDlNSTlHXy0ySWo5Rm1KVEJHQjgzUTVjNHhFb0JuUVM5eXoyQjB0Q3VkY19la2NBYkZfYVhhNy16OWp5QVk?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Sun, 29 Nov 2026 23:15:53 GMT",
      "related_articles": [
        {
          "source": "연합뉴스",
          "title_ko": "목표 2배 가까운 미국 물가…12월 기준금리 인상 무게",
          "original_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE8tMmMwRFhuVnY3TEd3b043RG9lN3lFUWpxWF83MWQ3eVgtOFRFNWlqM2tycXNJMW5BdXpNT1hGMUFFOHR0RXBnMTBMQkI4S3Q1MkplenVQSkM4UDh0eDU2S3hXRzZ6VEE?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE8tMmMwRFhuVnY3TEd3b043RG9lN3lFUWpxWF83MWQ3eVgtOFRFNWlqM2tycXNJMW5BdXpNT1hGMUFFOHR0RXBnMTBMQkI4S3Q1MkplenVQSkM4UDh0eDU2S3hXRzZ6VEE?oc=5"
        }
      ],
      "crawled_at": "2026-11-30 20:04:27"
    },
    {
      "source": "아시아타임즈",
      "title_ko": "예고된 추가 기준금리 인상…변동·고정형 주담대 차주 '악몽'",
      "title_en": "",
      "summary_ko": "예고된 추가 기준금리 인상…변동·고정형 주담대 차주 '악몽' 아시아타임즈. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 아시아타임즈뿐만 아니라 한겨레, 연합인포맥스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1uWjhmTEoxaXZhbE5vUEJma1BnbXVxQ05XaTc1S1dycEpYaW5KSHdTR0tuU0tVb3FoZFpLYU5jcTlMOENMdzF4UF9XVlYxREREMURfVk5hc2pGSGFnUnc?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1uWjhmTEoxaXZhbE5vUEJma1BnbXVxQ05XaTc1S1dycEpYaW5KSHdTR0tuU0tVb3FoZFpLYU5jcTlMOENMdzF4UF9XVlYxREREMURfVk5hc2pGSGFnUnc?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Mon, 30 Nov 2026 05:11:00 GMT",
      "related_articles": [
        {
          "source": "한겨레",
          "title_ko": "금통위원 2명, 금리 인상에 반대…“유지가 바람직”",
          "original_url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5JTkdHN2hDTHlDZ0EzdnJabGR5bzE1cHowakFkQl9yS3FwX2t6UXpjTU9NbEh0aWI4Q3R0SzRlajdqSmZFUjFCZVVOUkhOalFsRU9KeDVrZ0N0bzlRZlpwQ2ttdk1SLTJ3cW9oTE1LQ2ZHZw?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5JTkdHN2hDTHlDZ0EzdnJabGR5bzE1cHowakFkQl9yS3FwX2t6UXpjTU9NbEh0aWI4Q3R0SzRlajdqSmZFUjFCZVVOUkhOalFsRU9KeDVrZ0N0bzlRZlpwQ2ttdk1SLTJ3cW9oTE1LQ2ZHZw?oc=5"
        },
        {
          "source": "연합인포맥스",
          "title_ko": "금통위, 기준금리 3.25%로 인상…\"가파른 성장 속 수요 압력 우려\"",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBLUlF6TUF2WVJUUU9YMTBwcGhLNnRQTURWSHFnSnVPRWFPb09rdXN1MWF5T2lnaS1NQ3J5ODNBMzFzQWVOanhyRkRwcXJsc014M2NjeWpnZm02dWp5Y2xicnF0NFI0OHpKNDNTWHJ4aGjSAXRBVV95cUxOM1hTbk9US2RQZVhoTGI0Znk2aFJLT2p6azBWLUIyX0ZoeFBXY194amZBbWFpYWRzbFA1SjJGZFVWMHB2a3NhS092endTd0RjVnNqWlc3QnU3bVRlcnZVRzRiS3ZYY0FTZmdxM2RNMFN0YXlzRQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBLUlF6TUF2WVJUUU9YMTBwcGhLNnRQTURWSHFnSnVPRWFPb09rdXN1MWF5T2lnaS1NQ3J5ODNBMzFzQWVOanhyRkRwcXJsc014M2NjeWpnZm02dWp5Y2xicnF0NFI0OHpKNDNTWHJ4aGjSAXRBVV95cUxOM1hTbk9US2RQZVhoTGI0Znk2aFJLT2p6azBWLUIyX0ZoeFBXY194amZBbWFpYWRzbFA1SjJGZFVWMHB2a3NhS092endTd0RjVnNqWlc3QnU3bVRlcnZVRzRiS3ZYY0FTZmdxM2RNMFN0YXlzRQ?oc=5"
        }
      ],
      "crawled_at": "2026-11-30 20:04:27"
    },
    {
      "source": "베타뉴스",
      "title_ko": "\"12월 국내증시 향방은...엔비디아·FOMC에 갈릴 것\"",
      "title_en": "",
      "summary_ko": "\"12월 국내증시 향방은...엔비디아·FOMC에 갈릴 것\" 베타뉴스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 베타뉴스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5mTXUxc3hkYkM3Rm42cjZiQVpGMURNRUI0NmJfaWhITm1ORjQyU21KUVR0d042LXdvWUotbnlIUVpHcFhRMVpDOEZUWmZvaGxESlFNQVRSV0k1aWZWb0syTGd1QlA?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5mTXUxc3hkYkM3Rm42cjZiQVpGMURNRUI0NmJfaWhITm1ORjQyU21KUVR0d042LXdvWUotbnlIUVpHcFhRMVpDOEZUWmZvaGxESlFNQVRSV0k1aWZWb0syTGd1QlA?oc=5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 30 Nov 2026 08:11:26 GMT",
      "related_articles": [],
      "crawled_at": "2026-11-30 20:04:27"
    },
    {
      "source": "Reuters",
      "title_ko": "Bessent says Nvidia must 'go outside the company' to find new CEO",
      "title_en": "Bessent says Nvidia must 'go outside the company' to find new CEO",
      "summary_ko": "Bessent says Nvidia must 'go outside the company' to find new CEO Reuters. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. Reuters뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "Reuters",
          "title_ko": "Bessent blames Commerce Dept over lack of export controls for Nvidia partner Megaspeed",
          "original_url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxNLTRNS3BqaXcwNDJlOTNLZDU2NkdSbmtHUFFPNFJTRFBvdXVselAtVGkyU25RR3Q0Q1djS0N1TDM0VnpNRXNHWmxiVE15bVduU3BUMUlONURZUC1EbTNIa1FqX3liOHBiOUk2S0xKSDMtS0lnZjg3ajVZdTVtTnl3NC1vTWNDM0M4SEFKV3d4N3dieXdvaWhNdEtYc2pvdy0xcVI3VDBGQXM4N00?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqwFBVV95cUxNLTRNS3BqaXcwNDJlOTNLZDU2NkdSbmtHUFFPNFJTRFBvdXVselAtVGkyU25RR3Q0Q1djS0N1TDM0VnpNRXNHWmxiVE15bVduU3BUMUlONURZUC1EbTNIa1FqX3liOHBiOUk2S0xKSDMtS0lnZjg3ajVZdTVtTnl3NC1vTWNDM0M4SEFKV3d4N3dieXdvaWhNdEtYc2pvdy0xcVI3VDBGQXM4N00%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia Feels the Heat on CEO Search as Bessent Calls for Shakeup",
          "original_url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxNS1ZOWlF3ZUlxWGYyZm9kX3NnZUsyNEpjYXhKaWMxY3hPbnRvSlJYeHc3ak9lejRYcHdmWjB2dk54cmMweklHdXdpVDdmRm9yNE91LWJKV2VoUC16bF9sdzRTM2NhWk5MMnBROXJ2UHA2SU0tSDNpeEZLZkxJZGg4T1laVHUyU1Fid0dtYjQ3c0tHMFRsOVp3TndoeEUzaElUSkxVT3hlOGQyZTVPZDF3emxB?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisgFBVV95cUxNS1ZOWlF3ZUlxWGYyZm9kX3NnZUsyNEpjYXhKaWMxY3hPbnRvSlJYeHc3ak9lejRYcHdmWjB2dk54cmMweklHdXdpVDdmRm9yNE91LWJKV2VoUC16bF9sdzRTM2NhWk5MMnBROXJ2UHA2SU0tSDNpeEZLZkxJZGg4T1laVHUyU1Fid0dtYjQ3c0tHMFRsOVp3TndoeEUzaElUSkxVT3hlOGQyZTVPZDF3emxB%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Bessent expects new US secondary sanctions weekly, aiming to increase pressure on Iran",
          "original_url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxNdWJLRHJBSlpLeHYxNEtndmNRX19YTG9GWENmSEdTZXRTbnZnUFJITUtYcV83YnlPWmlpbC00WnZic3FMYVowRlA4Zzk5V2NKc2ZSSkxtUXl6N1A2MmdQbTI3cWhqbWxfMXVNekZQWFYwY2hPcENiOXR1N1JjRU4ydTRGTWZoV0U2Ul9KdmVZZ1pBQzVFTnR1MUl5YXRpTV9DWXE1bEtOc0FkVTRpNkFHOV9XZ2JOUGJ2eUQ0WFFqRDdLdlZlWWdQdlpjSHY?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMizAFBVV95cUxNdWJLRHJBSlpLeHYxNEtndmNRX19YTG9GWENmSEdTZXRTbnZnUFJITUtYcV83YnlPWmlpbC00WnZic3FMYVowRlA4Zzk5V2NKc2ZSSkxtUXl6N1A2MmdQbTI3cWhqbWxfMXVNekZQWFYwY2hPcENiOXR1N1JjRU4ydTRGTWZoV0U2Ul9KdmVZZ1pBQzVFTnR1MUl5YXRpTV9DWXE1bEtOc0FkVTRpNkFHOV9XZ2JOUGJ2eUQ0WFFqRDdLdlZlWWdQdlpjSHY%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Wanted: Nvidia compliance officer willing to stand up to the boss",
          "original_url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxPZXZMVThOUTBuendHSFM0TFluR29YdU5Zb18tZThvakVhZjlrX1AwMTF1Qmtoc09EbXFqSHNsOENNLU1SV0w1TzVGY0cyRzVJRzJha0gxOFhzVmM0NFRnaVV0bHIyRC1ERW5DR1NNSjFfRExwcWtYT1VQVzVqMEw2U0V0WExJdEtkS3V5bEZSVmxxRWdlMkhVOFlndWhlSFlPUi1Bcg?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipAFBVV95cUxPZXZMVThOUTBuendHSFM0TFluR29YdU5Zb18tZThvakVhZjlrX1AwMTF1Qmtoc09EbXFqSHNsOENNLU1SV0w1TzVGY0cyRzVJRzJha0gxOFhzVmM0NFRnaVV0bHIyRC1ERW5DR1NNSjFfRExwcWtYT1VQVzVqMEw2U0V0WExJdEtkS3V5bEZSVmxxRWdlMkhVOFlndWhlSFlPUi1Bcg%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:04:49"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Watch AI Rally Faces Fresh Test: Nvidia Curbs & Trump Tariffs",
      "title_en": "Watch AI Rally Faces Fresh Test: Nvidia Curbs & Trump Tariffs",
      "summary_ko": "Watch AI Rally Faces Fresh Test: Nvidia Curbs & Trump Tariffs Bloomberg.com. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxPa3NYckVYckpGRmotV2s4OU9QTjdQU3hka1A1YzdzSXhTRWlhbGhENGtWYW8zQWhaU2FiTkxLUlJjMDhnUFJjUFpwZ1IwWmRySXVITXE4dTBuN1dpLUlFTEEtX1p4UkJDelBfWGJVb2tpWVRBUU9iMU1DTmItSmo3QXpWZ0RYeEpzMWNBLWRzMmE3Y3FNWnJn?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMilwFBVV95cUxPa3NYckVYckpGRmotV2s4OU9QTjdQU3hka1A1YzdzSXhTRWlhbGhENGtWYW8zQWhaU2FiTkxLUlJjMDhnUFJjUFpwZ1IwWmRySXVITXE4dTBuN1dpLUlFTEEtX1p4UkJDelBfWGJVb2tpWVRBUU9iMU1DTmItSmo3QXpWZ0RYeEpzMWNBLWRzMmE3Y3FNWnJn%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Fri, 27 Nov 2026 00:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Amazon Angles to Take On Nvidia With Its Own AI Chip Business",
          "original_url": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxPTjB1TUFSQXdkZkNpMTJNR1Vpb1ptYk52WkpSVTlvVkloRVJoeDdrNHZkaHN4ak1UbXZRcUJRWUl4eEJWTlFRVlVIdDNMX0MzaEFqYmhGRWxjakpocW54LWM2QUdVSFMtWVMyX0wwWW1pRENjaUQ3NXNRRnBkc2IyT0liNnZpN2tvTDE5ZW9wVUt5Q0w2a3dRTDFZaGFud2J6c0g3X0RYOWdERTdLY1FMOE5kN0Z3N3hIRzgw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiuwFBVV95cUxPTjB1TUFSQXdkZkNpMTJNR1Vpb1ptYk52WkpSVTlvVkloRVJoeDdrNHZkaHN4ak1UbXZRcUJRWUl4eEJWTlFRVlVIdDNMX0MzaEFqYmhGRWxjakpocW54LWM2QUdVSFMtWVMyX0wwWW1pRENjaUQ3NXNRRnBkc2IyT0liNnZpN2tvTDE5ZW9wVUt5Q0w2a3dRTDFZaGFud2J6c0g3X0RYOWdERTdLY1FMOE5kN0Z3N3hIRzgw%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Nvidia's Huang Faces New Reckoning Before Congress",
          "original_url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxNYktkcFhNeFdLdF92bllIUm1UWDZCYm83MXBYdVFaZW9lajMtOTM2NHNCVktoLWtzOEhsRXd6MTgzYzZ3dmF3SjZIbkxTQW52Rlh1VHZYNjV5V2dRdzhsMmhjT2NKdGJaNDJRY1FiNlJiSjdxV1hSTDJhWUxtUmpXMS1TcE92Yi12SWRKN09OeHlVa3M1N3ppS3U0aWgyeWN1WmlaeHNHLVA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqAFBVV95cUxNYktkcFhNeFdLdF92bllIUm1UWDZCYm83MXBYdVFaZW9lajMtOTM2NHNCVktoLWtzOEhsRXd6MTgzYzZ3dmF3SjZIbkxTQW52Rlh1VHZYNjV5V2dRdzhsMmhjT2NKdGJaNDJRY1FiNlJiSjdxV1hSTDJhWUxtUmpXMS1TcE92Yi12SWRKN09OeHlVa3M1N3ppS3U0aWgyeWN1WmlaeHNHLVA%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Nvidia's Huang Heads to Congress this Week",
          "original_url": "https://news.google.com/rss/articles/CBMingFBVV95cUxPZ0FjOXFnODFITEczSkpSbVM1c1A3MndxSDhMVTZLZHROcUd6OWt5VjF4VlpaY3J6UHRiUC1hazhxYmgzMW9JaXVxU01VMGN4TlJaamdYVWNsRXI4dllnYWluYnNHTVptSTNGX1cwQmw0TnRCLTliYklEWVpkMm5QT2VMRUJkWlNIbGNvdTlaRVhhNnBjZERYY2x0bjNfUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMingFBVV95cUxPZ0FjOXFnODFITEczSkpSbVM1c1A3MndxSDhMVTZLZHROcUd6OWt5VjF4VlpaY3J6UHRiUC1hazhxYmgzMW9JaXVxU01VMGN4TlJaamdYVWNsRXI4dllnYWluYnNHTVptSTNGX1cwQmw0TnRCLTliYklEWVpkMm5QT2VMRUJkWlNIbGNvdTlaRVhhNnBjZERYY2x0bjNfUQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "EXCLUSIVE: Chinese AI firms rush to secure Nvidia chip capacity as spy scandal stirs fear of US curbs",
          "original_url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxPc1EtU18tWjZNZTZtOFBZNzdqZkRFMk1nbm9MTm9VWUQwUHlLc1dTdDNLWmNCcllESHVVYjFnXzlKcFJrSWpHUkY2S1lhcTFtWWdPVG9WdkcyTkFSaEpLanVzeWctM1hCTkdxUEJ6VnBrLXFYVnBsalpKUkJVUGQyUE5DOEJtaTctZlFEaV9VR1loQ1JrVlhyRmRxR25UMkI2MVgtZnBFU1pVaXhBcmw0ZV9jb0RPYlduY1ppbnpCTlc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiwAFBVV95cUxPc1EtU18tWjZNZTZtOFBZNzdqZkRFMk1nbm9MTm9VWUQwUHlLc1dTdDNLWmNCcllESHVVYjFnXzlKcFJrSWpHUkY2S1lhcTFtWWdPVG9WdkcyTkFSaEpLanVzeWctM1hCTkdxUEJ6VnBrLXFYVnBsalpKUkJVUGQyUE5DOEJtaTctZlFEaV9VR1loQ1JrVlhyRmRxR25UMkI2MVgtZnBFU1pVaXhBcmw0ZV9jb0RPYlduY1ppbnpCTlc%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:05:11"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Nvidia Enhances National Security, Export Control Compliance",
      "title_en": "Nvidia Enhances National Security, Export Control Compliance",
      "summary_ko": "Nvidia Enhances National Security, Export Control Compliance Bloomberg.com. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxOcG1iOWh5YVFLZEVqNk0tcGE0MWduTWxma3hXMDFsVVROME5MQ0xYc3c0VVhkNlhLNnUwZlVSMVhtUjYzaHFOMFdlRWtUa2JNdU13UXl5eHBSbmY4ZHBNcDItUE1fdExZRUZFSjFYZnZMZXRXTG90eGY4NEtNVUE2b29RZlAtcmtOTlZnal83WEtOSEd6bDhkdkhaX0k2M1VOZzQxMER6b3dmai0xY3o5Ng?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxOcG1iOWh5YVFLZEVqNk0tcGE0MWduTWxma3hXMDFsVVROME5MQ0xYc3c0VVhkNlhLNnUwZlVSMVhtUjYzaHFOMFdlRWtUa2JNdU13UXl5eHBSbmY4ZHBNcDItUE1fdExZRUZFSjFYZnZMZXRXTG90eGY4NEtNVUE2b29RZlAtcmtOTlZnal83WEtOSEd6bDhkdkhaX0k2M1VOZzQxMER6b3dmai0xY3o5Ng%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 30 Nov 2026 15:57:30 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Watch Nvidia Expands Export Controls Ahead of Huang Hearings",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxQQTI4bzM4ckpVQTNoS1pvSmdLX0JjWlRLYzRQWHpEVDhLUXhkVmZGcDJDZWVySWp4V1dWRDY4azJ1c2NHVG1paXRlNG5hbGFkd3dCQkRRRlphSUJTcXlJVGNpTGt5MXQ4WTRmazdBVldodFdpa3pDTHNEZy1rV05CSkZSRzkwTnFlNkRhTjA1UlNMSUFzaDdFRUlFWnFNUG9DYzBWSGVRV2hjQUVZaGc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxQQTI4bzM4ckpVQTNoS1pvSmdLX0JjWlRLYzRQWHpEVDhLUXhkVmZGcDJDZWVySWp4V1dWRDY4azJ1c2NHVG1paXRlNG5hbGFkd3dCQkRRRlphSUJTcXlJVGNpTGt5MXQ4WTRmazdBVldodFdpa3pDTHNEZy1rV05CSkZSRzkwTnFlNkRhTjA1UlNMSUFzaDdFRUlFWnFNUG9DYzBWSGVRV2hjQUVZaGc%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Nvidia Enhances National Security, Export Control Compliance",
          "original_url": "https://news.google.com/rss/articles/CBMingFBVV95cUxNTHJMMERHN29VZFliWkdUVldkWVdTQlZzMW1WX3ZtOHUtbmFSRXZSWllyZGdPNG9GR1M2blNBTUxIVUQ5My13SmJ1Y2lBZkNYdXRfRVFfbGlEQVpBTGxCZTBrc3AxTHJwZThQQ2RyMmFwRmsxYjMzdExRSFNFNHgxYXFtVmNRX1JBYlZrNmNVb1d1WGxYZF9hd3BQWURIdw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMingFBVV95cUxNTHJMMERHN29VZFliWkdUVldkWVdTQlZzMW1WX3ZtOHUtbmFSRXZSWllyZGdPNG9GR1M2blNBTUxIVUQ5My13SmJ1Y2lBZkNYdXRfRVFfbGlEQVpBTGxCZTBrc3AxTHJwZThQQ2RyMmFwRmsxYjMzdExRSFNFNHgxYXFtVmNRX1JBYlZrNmNVb1d1WGxYZF9hd3BQWURIdw%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia Board Reinstated CEO Without Consulting Management",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPQ0htTV9iRVRzOHBmZ2hqc1lYOGFnS19kb1VHdXZRc200Qk5oV0ZfZDVMV2tqejJBWWZyOTBmc0dlTW9HaWhSZjlQdkdQc2N2YXU3UV9GeEVVbUhNTEtzakFJUE4zQmE4WElTT18zaDc5b0VJb3hNX0lUWF8tbXp4cnNDdGh5cDZPaVhyZGduMlhLeXJPdXBlU2k5c1BRNVREOGlydFpfb3VrWjNtd2ptNjVMVUM?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxPQ0htTV9iRVRzOHBmZ2hqc1lYOGFnS19kb1VHdXZRc200Qk5oV0ZfZDVMV2tqejJBWWZyOTBmc0dlTW9HaWhSZjlQdkdQc2N2YXU3UV9GeEVVbUhNTEtzakFJUE4zQmE4WElTT18zaDc5b0VJb3hNX0lUWF8tbXp4cnNDdGh5cDZPaVhyZGduMlhLeXJPdXBlU2k5c1BRNVREOGlydFpfb3VrWjNtd2ptNjVMVUM%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia Lawyer Testimony Shows Corporate Counsels Under Scrutiny",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxNb2MwNUhQS1NqZGdINlJocjkxVGFMYXE1ZGRCWkN3QkFXbVRkdnE1bDNMNWtxVXhOdW1YWGZUSGhybWpKcEE0b0VSeEVWU0szbHFNQkZJbUVDXzA4eUlGUVo4M3ROU0Y4Y29WbVgwdXlPcDJ3akJNZ2ZVUHJWeFRkSHFaZWp6dGZSSDlQV0VuX2RGWVFLT0tzM1o4RHJBbVFBNWxBWE41MnJmcTAxZGUxYlJjR3hWZw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxNb2MwNUhQS1NqZGdINlJocjkxVGFMYXE1ZGRCWkN3QkFXbVRkdnE1bDNMNWtxVXhOdW1YWGZUSGhybWpKcEE0b0VSeEVWU0szbHFNQkZJbUVDXzA4eUlGUVo4M3ROU0Y4Y29WbVgwdXlPcDJ3akJNZ2ZVUHJWeFRkSHFaZWp6dGZSSDlQV0VuX2RGWVFLT0tzM1o4RHJBbVFBNWxBWE41MnJmcTAxZGUxYlJjR3hWZw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:05:32"
    },
    {
      "source": "Reuters",
      "title_ko": "Nvidia halts server shipments to four Southeast Asian countries, FT reports",
      "title_en": "Nvidia halts server shipments to four Southeast Asian countries, FT reports",
      "summary_ko": "Nvidia halts server shipments to four Southeast Asian countries, FT reports Reuters. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. Reuters뿐만 아니라 Reuters, Wall Street Journal 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxOM1ZtZ1FmQ3d0Nk9xZzFmaDNtd3ZURjZ1cm1sWkptUktqcm1aOUc3eWpIYjVpUGoxWGxWd2FjRTZiTzBGRGtaTTA3ZUFsTEJLNk5BV3VfV2VKNHJVbk1mTDJqYkZkdEFPQ09jdzVHRzBHazlKVko5bVp4WDZMSUpUaEpyZk5ZUUUxbm42MjBIRWJCaGZzVXRkNklKN2dfdDRES3RwazQ1UU55Q3Bf?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirAFBVV95cUxOM1ZtZ1FmQ3d0Nk9xZzFmaDNtd3ZURjZ1cm1sWkptUktqcm1aOUc3eWpIYjVpUGoxWGxWd2FjRTZiTzBGRGtaTTA3ZUFsTEJLNk5BV3VfV2VKNHJVbk1mTDJqYkZkdEFPQ09jdzVHRzBHazlKVko5bVp4WDZMSUpUaEpyZk5ZUUUxbm42MjBIRWJCaGZzVXRkNklKN2dfdDRES3RwazQ1UU55Q3Bf%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Fri, 27 Nov 2026 20:46:37 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "COMMENTARY: India File: India overtaken as South Korea, Taiwan ride AI wave",
          "original_url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxNbjlRWU1NdWwyZk91SmVaNkEtc3ZaWG9ySlpmajZoYUVoRFV5SFZGLTNUQ0ZtTU5PSG5BemN3b2FxMFc1aWlBYmJQRnNyVEJhTU90dFAyYWZpelhvQkdTM1pXVDVGaThOLWZudXhzbFdZdDZDbjdrMmQ0Sl8tYWVuLVdfTVVHRUU3Qll2SWR2QzZMb2t3SzNEc2g5TGFwMmFNN0FzWW52MDBsdw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqgFBVV95cUxNbjlRWU1NdWwyZk91SmVaNkEtc3ZaWG9ySlpmajZoYUVoRFV5SFZGLTNUQ0ZtTU5PSG5BemN3b2FxMFc1aWlBYmJQRnNyVEJhTU90dFAyYWZpelhvQkdTM1pXVDVGaThOLWZudXhzbFdZdDZDbjdrMmQ0Sl8tYWVuLVdfTVVHRUU3Qll2SWR2QzZMb2t3SzNEc2g5TGFwMmFNN0FzWW52MDBsdw%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "Inside China’s All",
          "original_url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1pRUk2aURfSTVLeUZzMEszM3JWUG9kS2JwWTRMSmxXT2RJRzBMaUhCZE84bElMWTNhV2ZJd3MxcmRrd0YxMWJEYTg0OE91TjAtRmxJUklfckJEVGJBWGhqXzJqQTVERFR6TTB3Mg?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMibEFVX3lxTE1pRUk2aURfSTVLeUZzMEszM3JWUG9kS2JwWTRMSmxXT2RJRzBMaUhCZE84bElMWTNhV2ZJd3MxcmRrd0YxMWJEYTg0OE91TjAtRmxJUklfckJEVGJBWGhqXzJqQTVERFR6TTB3Mg%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-11-30 20:05:46"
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
