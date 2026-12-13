window.__BRIEFING_DATA__ = {
  "metadata": {
    "title": "글로벌 매크로 & 경제 모닝 브리핑",
    "updated_at": "2026-12-14 05:05:06",
    "date_str": "2026년 12월 14일 (월)",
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
      "previous_close": 4.213,
      "change": 0.032,
      "change_percent": 0.76,
      "display_price": "4.245%",
      "status": "up",
      "history": [
        4.213,
        4.218,
        4.232,
        4.247,
        4.243,
        4.24,
        4.245
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EIRX/",
      "updated_at": "2026-12-13 20:00:36"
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
      "price": 4.883,
      "previous_close": 5.076,
      "change": -0.193,
      "change_percent": -3.8,
      "display_price": "4.883%",
      "status": "down",
      "history": [
        5.076,
        5.022,
        5.004,
        5.004,
        4.937,
        4.929,
        4.883
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETNX/",
      "updated_at": "2026-12-13 20:00:37",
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
      "price": 5.267,
      "previous_close": 5.418,
      "change": -0.151,
      "change_percent": -2.79,
      "display_price": "5.267%",
      "status": "down",
      "history": [
        5.418,
        5.378,
        5.366,
        5.367,
        5.312,
        5.303,
        5.267
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETYX/",
      "updated_at": "2026-12-13 20:00:37"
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
      "price": 105.493,
      "previous_close": 104.64,
      "change": 0.853,
      "change_percent": 0.82,
      "display_price": "105.49 pt",
      "status": "up",
      "history": [
        104.64,
        104.74,
        104.65,
        105.67,
        105.51
      ],
      "chart_url": "https://finance.yahoo.com/quote/DX-Y.NYB/",
      "updated_at": "2026-12-13 20:00:37"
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
      "price": 161.37,
      "previous_close": 160.578,
      "change": 0.792,
      "change_percent": 0.49,
      "display_price": "161.37엔",
      "status": "up",
      "history": [
        160.578,
        160.935,
        160.74,
        160.332,
        160.734,
        161.094,
        161.56
      ],
      "chart_url": "https://finance.yahoo.com/quote/JPY%3DX/",
      "updated_at": "2026-12-13 20:00:37"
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
      "price": 3743.7,
      "previous_close": 3784.8,
      "change": -41.1,
      "change_percent": -1.09,
      "display_price": "$3,743.70",
      "status": "down",
      "history": [
        3784.8,
        3797.1,
        3801.8,
        3745.8,
        3743.7
      ],
      "chart_url": "https://finance.yahoo.com/quote/GC%3DF/",
      "updated_at": "2026-12-13 20:00:37"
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
      "price": 77.2,
      "previous_close": 81.59,
      "change": -4.39,
      "change_percent": -5.38,
      "display_price": "$77.20",
      "status": "down",
      "history": [
        81.59,
        82.29,
        82.01,
        81.91,
        77.2
      ],
      "chart_url": "https://finance.yahoo.com/quote/CL%3DF/",
      "updated_at": "2026-12-13 20:00:37"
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
      "price": 47931.06,
      "previous_close": 47403.434,
      "change": 527.626,
      "change_percent": 1.11,
      "display_price": "$47,931",
      "status": "up",
      "history": [
        47403.434,
        47297.52,
        50420.129,
        46876.629,
        46930.445,
        47602.062,
        47931.059
      ],
      "chart_url": "https://finance.yahoo.com/quote/BTC-USD/",
      "updated_at": "2026-12-13 20:00:38"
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
      "price": 823.0,
      "previous_close": 301.8,
      "change": 521.2,
      "change_percent": 172.7,
      "display_price": "$823.0B (약 8,230억$)",
      "status": "up",
      "history": [
        56.1,
        18.5,
        860.6,
        805.5,
        319.3,
        301.8,
        823.0
      ],
      "chart_url": "https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance",
      "updated_at": "2026-12-13 20:00:38"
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
      "price": 7066.17,
      "previous_close": 7401.26,
      "change": -335.09,
      "change_percent": -4.53,
      "display_price": "7,066.17",
      "status": "down",
      "history": [
        7405.98,
        7297.07,
        7222.54,
        7257.08,
        7258.07,
        7046.57,
        7066.17
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EGSPC/",
      "updated_at": "2026-12-13 20:00:38"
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
      "price": 26312.846,
      "previous_close": 27367.56,
      "change": -1054.714,
      "change_percent": -3.85,
      "display_price": "26,312.85",
      "status": "down",
      "history": [
        27610.99,
        26895.391,
        26454.18,
        26691.381,
        26852.439,
        25980.119,
        26312.85
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ENDX/",
      "updated_at": "2026-12-13 20:00:38"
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
      "price": 9167.838,
      "previous_close": 9626.8,
      "change": -458.962,
      "change_percent": -4.77,
      "display_price": "9,167.84",
      "status": "down",
      "history": [
        10002.29,
        9362.48,
        8991.85,
        8933.82,
        9228.14,
        8794.95,
        9167.84
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ESOX/",
      "updated_at": "2026-12-13 20:00:38"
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
      "price": 23.25,
      "previous_close": 18.46,
      "change": 4.79,
      "change_percent": 25.95,
      "display_price": "23.25",
      "status": "up",
      "history": [
        18.46,
        21.67,
        23.26,
        21.83,
        20.73,
        26.23,
        23.25
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EVIX/",
      "updated_at": "2026-12-13 20:00:39"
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
      "price": 1324.97,
      "previous_close": 1325.58,
      "change": -0.61,
      "change_percent": -0.05,
      "display_price": "1,324.97원",
      "status": "down",
      "history": [
        1316.39,
        1315.91,
        1311.71,
        1317.26,
        1317.1,
        1325.91,
        1324.97
      ],
      "chart_url": "https://finance.yahoo.com/quote/KRW%3DX/",
      "updated_at": "2026-12-13 20:00:39",
      "fx_averages": {
        "avg_1y": 1431.2,
        "avg_3y": 1402.5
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
      "price": 5064.32,
      "previous_close": 5348.86,
      "change": -284.54,
      "change_percent": -5.32,
      "display_price": "5,064.32",
      "status": "down",
      "history": [
        5518.27,
        5241.55,
        5223.94,
        5328.41,
        5260.88,
        5351.09,
        5064.32
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKS11/",
      "updated_at": "2026-12-13 20:00:39"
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
      "price": 707.88,
      "previous_close": 732.2,
      "change": -24.32,
      "change_percent": -3.32,
      "display_price": "707.88",
      "status": "down",
      "history": [
        756.13,
        711.39,
        707.27,
        729.53,
        724.63,
        733.78,
        707.88
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKQ11/",
      "updated_at": "2026-12-13 20:00:39"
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
      "updated_at": "2026-12-13 20:00:39"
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
      "price": 3.645,
      "previous_close": 3.72,
      "change": -0.075,
      "change_percent": -2.02,
      "display_price": "3.645%",
      "status": "down",
      "history": [
        3.79,
        3.77,
        3.73,
        3.71,
        3.67,
        3.65
      ],
      "chart_url": "https://kr.investing.com/rates-bonds/south-korea-10-year-bond-yield",
      "updated_at": "2026-12-13 20:00:41",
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
      "price": 142.39,
      "previous_close": 148.3,
      "change": -5.91,
      "change_percent": -3.99,
      "display_price": "$142.39",
      "status": "down",
      "history": [
        155.19,
        148.08,
        144.15,
        146.53,
        150.86,
        142.93,
        142.39
      ],
      "chart_url": "https://finance.yahoo.com/quote/EWY/",
      "updated_at": "2026-12-13 20:00:41"
    }
  ],
  "news": [
    {
      "source": "MarketWatch",
      "title_ko": "The Iran war is costing American families $2,340 each. The 연준(Fed)’s rate hikes could make things worse.",
      "title_en": "The Iran war is costing American families $2,340 each. The Fed’s rate hikes could make things worse.",
      "summary_ko": "The Iran war is costing American families $2,340 each. The 연준(Fed)’s rate hikes could make things worse. MarketWatch. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. MarketWatch뿐만 아니라 MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxPWkRES3R6OE1KNDFiSGF3dlFMak90Ujl5TFNVN2lsRjRoWVhzQmF5T1JDVzNtbEhmZGJsRjVlZ0IxN2dFaVR4dHJSeGM5TFpwOHdvVU11eEJHTlNKbEU4OGNCZnpYNnZPbXdqaXlGUTZNUl9VRloxMzlQQ2JYRUYzWmtfTUp5V0phVFNHS2RlUzFLakFVU3lGXzFiUjR0cWNHZkZVWUJRb0RrUExDc01wNlJMV3hFaWN2MXZQMUtEVTc5czZiRldVMDI5cVRpLXpCMFdzOFVn?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi1gFBVV95cUxPWkRES3R6OE1KNDFiSGF3dlFMak90Ujl5TFNVN2lsRjRoWVhzQmF5T1JDVzNtbEhmZGJsRjVlZ0IxN2dFaVR4dHJSeGM5TFpwOHdvVU11eEJHTlNKbEU4OGNCZnpYNnZPbXdqaXlGUTZNUl9VRloxMzlQQ2JYRUYzWmtfTUp5V0phVFNHS2RlUzFLakFVU3lGXzFiUjR0cWNHZkZVWUJRb0RrUExDc01wNlJMV3hFaWN2MXZQMUtEVTc5czZiRldVMDI5cVRpLXpCMFdzOFVn%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Thu, 10 Dec 2026 19:21:00 GMT",
      "related_articles": [
        {
          "source": "MarketWatch",
          "title_ko": "These inflation numbers will be key to the 연준(Fed)’s interest-rate hikes in 2027. Here’s what to know.",
          "original_url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxNZVdGelVUQkZpS3RxYnh4d1JVMmdwOHhjN214NGNFNFBVcHQySjVVaFpaTHRjUmRiZ19zTThvc1NvaGUtd05nN1FIdm5ETWhCYUhGeUQ5MFpzOHFuN3JOLXFrTnRRTHQ0dnNReFFjUUxGeEoxaWRnWHpOal8xS1FzVXF6VWxQTjNGRGNvUkR4N2V0LUdydW9PTUxmbU54WHZCc0MxQlNKRVE4dnZnT09CNkZPLVFnNHNmRnpkaktydFFvZ1FnOENyZzMwdVVHZlBwT2xV?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi0wFBVV95cUxNZVdGelVUQkZpS3RxYnh4d1JVMmdwOHhjN214NGNFNFBVcHQySjVVaFpaTHRjUmRiZ19zTThvc1NvaGUtd05nN1FIdm5ETWhCYUhGeUQ5MFpzOHFuN3JOLXFrTnRRTHQ0dnNReFFjUUxGeEoxaWRnWHpOal8xS1FzVXF6VWxQTjNGRGNvUkR4N2V0LUdydW9PTUxmbU54WHZCc0MxQlNKRVE4dnZnT09CNkZPLVFnNHNmRnpkaktydFFvZ1FnOENyZzMwdVVHZlBwT2xV%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:01:01"
    },
    {
      "source": "CNBC",
      "title_ko": "How the 연준(Fed) 금리 인상 can affect mortgages and affordable lenders to help you save",
      "title_en": "How the Fed rate hike can affect mortgages and affordable lenders to help you save",
      "summary_ko": "How the 연준(Fed) 금리 인상 can affect mortgages and affordable lenders to help you save CNBC. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. CNBC뿐만 아니라 Reuters, CNBC 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9USklFRlIzWVZ1b09pZkZFcExQMEZ4UmEwZjYwODYtQkJYanlFMF8tTWNxSjIwVGktSlVVYmtZRWJwWGJyOWxrU3V4Wi1tYTh4OFZ0bUNQcHJZb2xzNHZsdmZBbk4zUmlPTGZFcnQ5NDMtWnozZWfSAXtBVV95cUxNbTI0NWRzWHo1ZmQzR2lHUlltOGdYYURjbjRaSmIxWEFuUEtDYzlhVEVkRER3NmRiY0F6dXE4aWVvNjJxanVLakF2WDhxaC1aak5aV05UZDhEUEtZTkY3UnNjMk9IY012d0lDbER0NUxXRmNVdHlFTUo0WUU?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMidkFVX3lxTE9USklFRlIzWVZ1b09pZkZFcExQMEZ4UmEwZjYwODYtQkJYanlFMF8tTWNxSjIwVGktSlVVYmtZRWJwWGJyOWxrU3V4Wi1tYTh4OFZ0bUNQcHJZb2xzNHZsdmZBbk4zUmlPTGZFcnQ5NDMtWnozZWfSAXtBVV95cUxNbTI0NWRzWHo1ZmQzR2lHUlltOGdYYURjbjRaSmIxWEFuUEtDYzlhVEVkRER3NmRiY0F6dXE4aWVvNjJxanVLakF2WDhxaC1aak5aV05UZDhEUEtZTkY3UnNjMk9IY012d0lDbER0NUxXRmNVdHlFTUo0WUU%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 08:00:00 GMT",
      "related_articles": [
        {
          "source": "MarketWatch",
          "title_ko": "The 연준(Fed) is expected to hike rates this month. Should you try for a mortgage ahead of that?",
          "original_url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxPbjRMaG1pRGlncUVzekRpWkNJMGdORi1BSEdvYTRoX2FFM3J3b2lJUTdBNzc5X3JnZHdneGFmYmdGS3psaktCc0I5SG9zOUxnNUItbHVScGhaMlVkRE9iWHhCLVN2SGJTeEVjdDNWc1Q4ZmIzUmpwalFFS0RKd0pMeUlaRFVDQkt3dUVhQmlpYk56b2hTRHFqX05vdVdqUFMzR202RG5SWXFBSWRCZFNTVWZlR1phUnd2Mkl1bS16cXhvbC1ZUEU5cFNfTQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiywFBVV95cUxPbjRMaG1pRGlncUVzekRpWkNJMGdORi1BSEdvYTRoX2FFM3J3b2lJUTdBNzc5X3JnZHdneGFmYmdGS3psaktCc0I5SG9zOUxnNUItbHVScGhaMlVkRE9iWHhCLVN2SGJTeEVjdDNWc1Q4ZmIzUmpwalFFS0RKd0pMeUlaRFVDQkt3dUVhQmlpYk56b2hTRHFqX05vdVdqUFMzR202RG5SWXFBSWRCZFNTVWZlR1phUnd2Mkl1bS16cXhvbC1ZUEU5cFNfTQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Here is how the latest 금리 인상 will impact your money",
          "original_url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxORUYxVVk1SWJrVmpZTmlLT1JSSGFnQVpxOGlqNTQ2UEpyZFZ1S1V3TG12elVOR0hCQTFKTWJEWmFTTVRkQjh2S2JjSWdiVGFzaHVCX1AwdGgtdUd0WmJmQ243dFZjOXN5aEpSbzJsb0ZIY3RCRnJXODZySkI0N3R5ZEFyZUlRWXJJTFBPcHY0RVNCVm4zOTV0MjgtMzZ1R1NGUWtuamxUWnYtWHhH?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirAFBVV95cUxORUYxVVk1SWJrVmpZTmlLT1JSSGFnQVpxOGlqNTQ2UEpyZFZ1S1V3TG12elVOR0hCQTFKTWJEWmFTTVRkQjh2S2JjSWdiVGFzaHVCX1AwdGgtdUd0WmJmQ243dFZjOXN5aEpSbzJsb0ZIY3RCRnJXODZySkI0N3R5ZEFyZUlRWXJJTFBPcHY0RVNCVm4zOTV0MjgtMzZ1R1NGUWtuamxUWnYtWHhH%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "Three 연준(Fed) rate hikes in 2027 is 'a bit excessive', says former Dallas 연준(Fed) President",
          "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPMWlSUVRxWkp6M29aaE5MQ2llSnZZTWN1YkxzRnAwczdoUkw3dUwyUHk0eWlfOHdRSHVzSFZLcFBZenJROVo4ckhiTmxPQXd6VElnclk3d292YlYyeWdMS0xGN2xmQTFPVFhPbnFhUDYxU2pVUGdpZGVxM2xONnhTTi1UZW44RUtvT1c5ck9pSWxDTVhNeFZNcVpVT3lCcEZZbGNhSjhLUTFrbnplb0VF?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxPMWlSUVRxWkp6M29aaE5MQ2llSnZZTWN1YkxzRnAwczdoUkw3dUwyUHk0eWlfOHdRSHVzSFZLcFBZenJROVo4ckhiTmxPQXd6VElnclk3d292YlYyeWdMS0xGN2xmQTFPVFhPbnFhUDYxU2pVUGdpZGVxM2xONnhTTi1UZW44RUtvT1c5ck9pSWxDTVhNeFZNcVpVT3lCcEZZbGNhSjhLUTFrbnplb0VF%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:01:18"
    },
    {
      "source": "Reuters",
      "title_ko": "Japan wholesale inflation accelerates, bolstering case for BOJ rate hikes",
      "title_en": "Japan wholesale inflation accelerates, bolstering case for BOJ rate hikes",
      "summary_ko": "Japan wholesale inflation accelerates, bolstering case for BOJ rate hikes Reuters. 중앙은행 통화정책 기조 및 글로벌 잉여 유동성 흐름의 변화를 나타내는 주요 매크로 시그널입니다. Reuters뿐만 아니라 Wall Street Journal, MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNbDBWdGp0bzZlWWNZaUlLckdvMkl5MENCR1RaT2ZJZlZZam9pV25LZzJwaFZtS1h3bDBhWm5Nb3g3R2x1U3diN2d3OWF0aHhNOU5ueTFmd3JhZmk2Ykx1VXVGQk9jSE9ia2hwaHFyeG5QVElHTnZ3X3RuNUFWdkVCdHB5YnB4eVNHUUNCVU9GYllaVXFtWVhhUXlqNjJEOU9UamZ5NFkzeFhrMHhhVzI4?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxNbDBWdGp0bzZlWWNZaUlLckdvMkl5MENCR1RaT2ZJZlZZam9pV25LZzJwaFZtS1h3bDBhWm5Nb3g3R2x1U3diN2d3OWF0aHhNOU5ueTFmd3JhZmk2Ykx1VXVGQk9jSE9ia2hwaHFyeG5QVElHTnZ3X3RuNUFWdkVCdHB5YnB4eVNHUUNCVU9GYllaVXFtWVhhUXlqNjJEOU9UamZ5NFkzeFhrMHhhVzI4%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 10 Dec 2026 00:06:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Asia’s World",
          "original_url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxPT1RheGxBaEdONzJTMUczQm9XSnlnYnFMZ21ha1Q2ekl6QnppQ2FTX2hRVUNsMHlKOFB3c1lBeTFqb2szR1lPZ1dWYThSSjBKS0ZkeDNKc2EzbTIwSUFzQnNXZUZNLVdNeDdGNTlUOFdXRjl4cFM3VjVGMF9vNWZzazE5S21kZzhoZjNFd2NSSjh3WFpBdzAwbWhxYVhndlVuWTRqd3FSLUtZZ0VGam1wblVmZks3VzNjMWRWZWVTMjNZMERz?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixAFBVV95cUxPT1RheGxBaEdONzJTMUczQm9XSnlnYnFMZ21ha1Q2ekl6QnppQ2FTX2hRVUNsMHlKOFB3c1lBeTFqb2szR1lPZ1dWYThSSjBKS0ZkeDNKc2EzbTIwSUFzQnNXZUZNLVdNeDdGNTlUOFdXRjl4cFM3VjVGMF9vNWZzazE5S21kZzhoZjNFd2NSSjh3WFpBdzAwbWhxYVhndlVuWTRqd3FSLUtZZ0VGam1wblVmZks3VzNjMWRWZWVTMjNZMERz%3Foc%3D5"
        },
        {
          "source": "MarketWatch",
          "title_ko": "Why stocks staged a late comeback, even after the 연준(Fed) warned of more rate hikes",
          "original_url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxPdW13RG8zc21WTDJ2M0szaU45Q1ROVk9IQmw5blJ0am04ZG02THVYT2dUVEI4bWdpYmotR2R2WkZaazYxdWhDbnZpUlQ4b2RmX0NqalROWWtCZGMtd0l6aElEdXgwUWZlQXZUMEhpNG5zYWg0U2ZfWTBJc2xhQXFPMDk3NG9nc2Fxd1ZiT2wxX01fRTlYTUF6MTIwZUU3YUl5MWN4aldyb2FLZEl0MUZhN3FIRVB1dTZLRVhxRUJ3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivgFBVV95cUxPdW13RG8zc21WTDJ2M0szaU45Q1ROVk9IQmw5blJ0am04ZG02THVYT2dUVEI4bWdpYmotR2R2WkZaazYxdWhDbnZpUlQ4b2RmX0NqalROWWtCZGMtd0l6aElEdXgwUWZlQXZUMEhpNG5zYWg0U2ZfWTBJc2xhQXFPMDk3NG9nc2Fxd1ZiT2wxX01fRTlYTUF6MTIwZUU3YUl5MWN4aldyb2FLZEl0MUZhN3FIRVB1dTZLRVhxRUJ3%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "연준(Fed) Signals a Longer Inflation Fight With Another 금리 인상",
          "original_url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxOeTFZRHNSWEVhZlh1MUxkN3g0bGFBVG5EZHB3eHNYSFRUd1R5N1k1SnpfdDZIaDV0RlAzMno4Wi1qNTh5ZTRiemp2RW80M1dlRUZoNldTNS1VVTNuZHRvb2g1eTA5aWo2Vmk4bmt6RkJqN09DNjBkdW5CZDB4NnQ3c0tYakpOV2RMYk15d2dsX2IxYkhrMGoyTFpLZi14VVZlbEhhU1NjOA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipwFBVV95cUxOeTFZRHNSWEVhZlh1MUxkN3g0bGFBVG5EZHB3eHNYSFRUd1R5N1k1SnpfdDZIaDV0RlAzMno4Wi1qNTh5ZTRiemp2RW80M1dlRUZoNldTNS1VVTNuZHRvb2g1eTA5aWo2Vmk4bmt6RkJqN09DNjBkdW5CZDB4NnQ3c0tYakpOV2RMYk15d2dsX2IxYkhrMGoyTFpLZi14VVZlbEhhU1NjOA%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "Americans are on a 'treadmill of high inflation' and more rate hikes are likely, 연준(Fed)'s Daly says",
          "original_url": "https://news.google.com/rss/articles/CBMiekFVX3lxTE83d09fT01uTmdIZ09Wb0pDYWg4VU5rRTF3MWstQ25hU2dDM011N3k3cVBzRFFOeGtuTjVSMHJVcy1zb25qY0Q4NERLSUIxN3JUN2tUbEZoZ2FLbVBDajRHUFktYVEtOTZ2cWxlX21NbF8xd1JxN25GNkNn0gF_QVVfeXFMUFM0YzVQazV4YXplRlQzdkpaM3ZtTGNVdlU3OG83N1o1ZmhtVFVGaEdvOC1WckhzNEQwNXdLb0hBQWptVjJuOVdNV2hrM0lCbmQzWk1veVdQTnJjbEZJRXJuZXByelRRWHJoakE1UktiTV90Zl90R1M1OHBBTXYxZw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiekFVX3lxTE83d09fT01uTmdIZ09Wb0pDYWg4VU5rRTF3MWstQ25hU2dDM011N3k3cVBzRFFOeGtuTjVSMHJVcy1zb25qY0Q4NERLSUIxN3JUN2tUbEZoZ2FLbVBDajRHUFktYVEtOTZ2cWxlX21NbF8xd1JxN25GNkNn0gF_QVVfeXFMUFM0YzVQazV4YXplRlQzdkpaM3ZtTGNVdlU3OG83N1o1ZmhtVFVGaEdvOC1WckhzNEQwNXdLb0hBQWptVjJuOVdNV2hrM0lCbmQzWk1veVdQTnJjbEZJRXJuZXByelRRWHJoakE1UktiTV90Zl90R1M1OHBBTXYxZw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:01:39"
    },
    {
      "source": "Reuters",
      "title_ko": "연준(Fed) policymakers see two more rate hikes in 2027, forecasts show",
      "title_en": "Fed policymakers see two more rate hikes in 2027, forecasts show",
      "summary_ko": "연준(Fed) policymakers see two more rate hikes in 2027, forecasts show Reuters. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 Reuters, MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "Bloomberg",
          "title_ko": "Charting the Global Economy: 연준(Fed) Signals More Rate Hikes in 2027",
          "original_url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxQbVdKTzNZME4wZWxGeVBKREh0WnJTN2R2bzdHajNVREZyUjJLb0ZOMVVWSG5WMG5fU3ZxUE5LSEhnV3Y4MTFJQlFIRUs4b2c5Q3E3TnRfS1pfdnBrOEtxcU5CRWJDcjZTSnh5R0lTS0xMVnYydEZTRWp6QWM1S1FvanZXdHpodXR1Mk8xMU5NWkl0aUNrLW5ES2FCa0tTU0lQXzdaWm5lT182dEstZHQwMWJEQ0oxZkJRenM3VElYNXRDREN3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixAFBVV95cUxQbVdKTzNZME4wZWxGeVBKREh0WnJTN2R2bzdHajNVREZyUjJLb0ZOMVVWSG5WMG5fU3ZxUE5LSEhnV3Y4MTFJQlFIRUs4b2c5Q3E3TnRfS1pfdnBrOEtxcU5CRWJDcjZTSnh5R0lTS0xMVnYydEZTRWp6QWM1S1FvanZXdHpodXR1Mk8xMU5NWkl0aUNrLW5ES2FCa0tTU0lQXzdaWm5lT182dEstZHQwMWJEQ0oxZkJRenM3VElYNXRDREN3%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "연준(Fed)'s Cook says central bank has more rate hikes ahead of it",
          "original_url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxQcTQ5ZEF2Um9jaUtiVVlNT0U1Nk8zUWN3aVhaV3BVVHlVcHNTODJUT2w0Rzk5dVl0YjZxTEI5NDBmc1Y1VFI4Z0hITzVVMTREUmlQek1KaVVvNnJXSEdzMjJDb3o0dW9adkJBV1cwZUVFenNSNVlyYVZBUVVhUkUxWHBNcl93SkxjeHQzWE16aDFSM1NNcWdWSHJxVGVUY2J0UVVXcw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipAFBVV95cUxQcTQ5ZEF2Um9jaUtiVVlNT0U1Nk8zUWN3aVhaV3BVVHlVcHNTODJUT2w0Rzk5dVl0YjZxTEI5NDBmc1Y1VFI4Z0hITzVVMTREUmlQek1KaVVvNnJXSEdzMjJDb3o0dW9adkJBV1cwZUVFenNSNVlyYVZBUVVhUkUxWHBNcl93SkxjeHQzWE16aDFSM1NNcWdWSHJxVGVUY2J0UVVXcw%3Foc%3D5"
        },
        {
          "source": "MarketWatch",
          "title_ko": "연준(Fed) likely to forge ahead with rate hikes despite warnings from 월가",
          "original_url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxQcnRlTUNNYmpULXFCYjJuLUpkVFJra1RtSDc3NlpoamVGZE5kcDg1ZkQyNF9jM0ZSUnVsOWQ2QjAyS1ZmYTNjaFl3bS1fT3VEcDA3MWpJanRJSC1kWVpLaVVTaXRGRTdqaHlmNVpQVUx6SkNRZDBFTTFWMnJmcHMwZGhkXzBmc2wwZi0zdFFlU3MxaXlCbVBnYTZISlpLVXJPX2xLdHcxZEFRaXFXMC1wSGV6SXdwekg2R0E?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiugFBVV95cUxQcnRlTUNNYmpULXFCYjJuLUpkVFJra1RtSDc3NlpoamVGZE5kcDg1ZkQyNF9jM0ZSUnVsOWQ2QjAyS1ZmYTNjaFl3bS1fT3VEcDA3MWpJanRJSC1kWVpLaVVTaXRGRTdqaHlmNVpQVUx6SkNRZDBFTTFWMnJmcHMwZGhkXzBmc2wwZi0zdFFlU3MxaXlCbVBnYTZISlpLVXJPX2xLdHcxZEFRaXFXMC1wSGV6SXdwekg2R0E%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "연준(Fed) approves interest 금리 인상, signals one more to come this year",
          "original_url": "https://news.google.com/rss/articles/CBMieEFVX3lxTFB2d21SUXhkazRGZk1QSTgxb2lQME5TUzdVNEZ0bWVxdWRENm96dUNfU040Rnc4Skl5MnZwcXlKLXh0c1NzYVhrNDZHY0F2M2otb0ZEZmRyd0N2Vlk1WjZ1a1FpZk9jaEtBV25HejlPUE5LVWllZDN2TtIBfkFVX3lxTE5MbUliaWM2Nm1nSDRQU0ZEUmdZUXVNVjRZeXpzRWlaY2pMRzMwdGFUb09jaWhqUFNJZEo5OUxJenR2aEtkcWR0MnVYR3VmdndJWlJTNGlPWmUzNmJYLS1oZ29fMW5PR0dzY3JYUkUzaGdfemtIQjBqc1hjMjNtZw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMieEFVX3lxTFB2d21SUXhkazRGZk1QSTgxb2lQME5TUzdVNEZ0bWVxdWRENm96dUNfU040Rnc4Skl5MnZwcXlKLXh0c1NzYVhrNDZHY0F2M2otb0ZEZmRyd0N2Vlk1WjZ1a1FpZk9jaEtBV25HejlPUE5LVWllZDN2TtIBfkFVX3lxTE5MbUliaWM2Nm1nSDRQU0ZEUmdZUXVNVjRZeXpzRWlaY2pMRzMwdGFUb09jaWhqUFNJZEo5OUxJenR2aEtkcWR0MnVYR3VmdndJWlJTNGlPWmUzNmJYLS1oZ29fMW5PR0dzY3JYUkUzaGdfemtIQjBqc1hjMjNtZw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:02:01"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Watch 연방공개시장위원회(FOMC) Dot Plot May Tip Balance for US Stocks",
      "title_en": "Watch FOMC Dot Plot May Tip Balance for US Stocks",
      "summary_ko": "Watch 연방공개시장위원회(FOMC) Dot Plot May Tip Balance for US Stocks Bloomberg. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQQXhtWEtxVWJIRXZWcUtrMjNGMm5nWGVJd0tWRUJDREhoeTllTjkxLVUtMUJRemFOX1NtUkNjM1YtdmVLd01WbUFSSmF5YmlKU2N5SHRDZDdKTUJMSkhxMVZrYVlGWFJaMU9wZXB6dXJ5V0ludncwLVF0akk2M2c2Umc3SzI5RDBzV2JkdXhCOXFyaDBVQk9SZ3VhN2ZDQ1E?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMinwFBVV95cUxQQXhtWEtxVWJIRXZWcUtrMjNGMm5nWGVJd0tWRUJDREhoeTllTjkxLVUtMUJRemFOX1NtUkNjM1YtdmVLd01WbUFSSmF5YmlKU2N5SHRDZDdKTUJMSkhxMVZrYVlGWFJaMU9wZXB6dXJ5V0ludncwLVF0akk2M2c2Umc3SzI5RDBzV2JkdXhCOXFyaDBVQk9SZ3VhN2ZDQ1E%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 00:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "How the 연준(Fed)’s Dot Plot Predicts 기준금리",
          "original_url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxPYzJNMGI2Tng0WkJiN3hNcERUWmNiWXpsbWpQZ3h0RHFZTUlHeE1PZ1ZacmJ5cjd1VDFOdHo4MkxINEQ4MTlHVVhxaHpyUm9pd3loS3BueG9GcXV2UXhPMXpnTUxOdm04M0o1SkRBX3Zpb1A5LWR5Tm9wbzdMcnZrOFNJVFVwNFVLTFJybjlWaEU0RklvNG8yZlJMcHM0OWQwOHpwVmJTQ0lweHQxMExmLTZxT2tSWk0?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitwFBVV95cUxPYzJNMGI2Tng0WkJiN3hNcERUWmNiWXpsbWpQZ3h0RHFZTUlHeE1PZ1ZacmJ5cjd1VDFOdHo4MkxINEQ4MTlHVVhxaHpyUm9pd3loS3BueG9GcXV2UXhPMXpnTUxOdm04M0o1SkRBX3Zpb1A5LWR5Tm9wbzdMcnZrOFNJVFVwNFVLTFJybjlWaEU0RklvNG8yZlJMcHM0OWQwOHpwVmJTQ0lweHQxMExmLTZxT2tSWk0%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "연준(Fed)'s Warsh signals dot plot's days are numbered",
          "original_url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxPNVJ0Yjl0ZGJwZmdzTkQ0V0pLQ2dTZXpYdzJBWEN2S0xYSGF0V0NHWW9ES1I4N0ZCTk41NEQ4aE1wWldEcWVMMWxya3RaWWNPN2RKN0I5LTUwcDF0T1FORmtTSDJJbkM1UWpXbGozOWV1WkhYTDhrTzFJNkxmMWRTY0pyTUhSUUdrSjRub2xIdkt4aHlKX2RxeTFYZXZBVEE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMinwFBVV95cUxPNVJ0Yjl0ZGJwZmdzTkQ0V0pLQ2dTZXpYdzJBWEN2S0xYSGF0V0NHWW9ES1I4N0ZCTk41NEQ4aE1wWldEcWVMMWxya3RaWWNPN2RKN0I5LTUwcDF0T1FORmtTSDJJbkM1UWpXbGozOWV1WkhYTDhrTzFJNkxmMWRTY0pyTUhSUUdrSjRub2xIdkt4aHlKX2RxeTFYZXZBVEE%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:02:15"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Bessent Hints US Moves Spur Iran Retaliation Risk, Gives Warning",
      "title_en": "Bessent Hints US Moves Spur Iran Retaliation Risk, Gives Warning",
      "summary_ko": "Bessent Hints US Moves Spur Iran Retaliation Risk, Gives Warning Bloomberg.com. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Bloomberg뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "Watch Bessent Warns Iran of 'Devastating Response' If Tehran Attacks",
          "original_url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxNYm5sRlZiRmFRcGhMdkdTWmxGX3dWWEtGVlU2SFhTN1lCRmdDdUlsUXpndDNVbGFiS011UUc1c1NuSFVlNVZSUFVIZUdPY0szQTd3T1R1OF9CaTVQcjMtbXlqSnV1MkNaOWtHQmM3OF9sQ0J0QkJNLUZCcUZ3NTFuaGJXcTlNQWUySmFjMTBzVXBuSkNFbmwyc1BDOGhfM2FFai1lQ1pRYmE3NHlKZGhMMjFfU1NPejlHUnc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiugFBVV95cUxNYm5sRlZiRmFRcGhMdkdTWmxGX3dWWEtGVlU2SFhTN1lCRmdDdUlsUXpndDNVbGFiS011UUc1c1NuSFVlNVZSUFVIZUdPY0szQTd3T1R1OF9CaTVQcjMtbXlqSnV1MkNaOWtHQmM3OF9sQ0J0QkJNLUZCcUZ3NTFuaGJXcTlNQWUySmFjMTBzVXBuSkNFbmwyc1BDOGhfM2FFai1lQ1pRYmE3NHlKZGhMMjFfU1NPejlHUnc%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "US 미 국채/재무부 chief Bessent moved to military base after Iranian threats, sources say",
          "original_url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxPT3lYOEw5X1FaSkpweDhiUmp3d0QybFR3ZU4xRl8wYXRRMS1CbzFFWENqLXNBVDZhOHBvSHdXSFh3NW5oNXEyUjRfWmFMT0g1bkV2NXRWWDc5UUpsaXVWLWxwQ0RLSkRkTW5jSWlkQ1p1dzFRa2pySzFVTklVb0k3TFo1bmZPb0lZTXVId1oyN2hCZGxkRmZua2R1ay1LN3VkNE1zb1FFNHUwNGNwSlBVdE5aMzFocFlGWTNINElWV3BvY21lOWRNTmxaNHB2dw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMizgFBVV95cUxPT3lYOEw5X1FaSkpweDhiUmp3d0QybFR3ZU4xRl8wYXRRMS1CbzFFWENqLXNBVDZhOHBvSHdXSFh3NW5oNXEyUjRfWmFMT0g1bkV2NXRWWDc5UUpsaXVWLWxwQ0RLSkRkTW5jSWlkQ1p1dzFRa2pySzFVTklVb0k3TFo1bmZPb0lZTXVId1oyN2hCZGxkRmZua2R1ay1LN3VkNE1zb1FFNHUwNGNwSlBVdE5aMzFocFlGWTNINElWV3BvY21lOWRNTmxaNHB2dw%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Bessent says US to apply measures never seen on Iran",
          "original_url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNT2p2QW55Tk9jcjF5Ti1OZmlpMGpLTEg0RU92RVEtMzFobXY2TmtNWjFJaUVZMl9RaWxWM09uV2xjVlQ0dnFHcGlEVi1Zc3ZnRHpFMkZ5VExoeTdzSVE0cmYzMVRFQUExRHA2RHNhZFpFMFZnNnIySjh3RTBRSXVtX3ZqVTJjVWhGSmdpTHVmY19QRE9ieWNmaDdaM2hmOHZfRFE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiogFBVV95cUxNT2p2QW55Tk9jcjF5Ti1OZmlpMGpLTEg0RU92RVEtMzFobXY2TmtNWjFJaUVZMl9RaWxWM09uV2xjVlQ0dnFHcGlEVi1Zc3ZnRHpFMkZ5VExoeTdzSVE0cmYzMVRFQUExRHA2RHNhZFpFMFZnNnIySjh3RTBRSXVtX3ZqVTJjVWhGSmdpTHVmY19QRE9ieWNmaDdaM2hmOHZfRFE%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Bessent says U.S. likely to announce Iran bank sanctions this week",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxQZEY5Z1hsMHdwMm1tT1QxU0JvSllPd1V0eFVXWTlTYlRHMHphTDFnbENycVpzeWcxUmFHZ3I3ZUhEdDNaYkJueWotd2h0ZUFySE9GUGthYzlfcFJxVzZiMlhGbXZSSDAwTlJiRlZEQXVCYks4UUUyVFdWSHItUDN0MDZLU1pKZzFFZ2l3X2dBVmVCNVpFRFFKS2lmNUxVeGdIcDBrbk90SDY1ZWNOM1E?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxQZEY5Z1hsMHdwMm1tT1QxU0JvSllPd1V0eFVXWTlTYlRHMHphTDFnbENycVpzeWcxUmFHZ3I3ZUhEdDNaYkJueWotd2h0ZUFySE9GUGthYzlfcFJxVzZiMlhGbXZSSDAwTlJiRlZEQXVCYks4UUUyVFdWSHItUDN0MDZLU1pKZzFFZ2l3X2dBVmVCNVpFRFFKS2lmNUxVeGdIcDBrbk90SDY1ZWNOM1E%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:02:37"
    },
    {
      "source": "Reuters",
      "title_ko": "Foreign outflows hit Asian stocks as Iran war drives oil shock fears",
      "title_en": "Foreign outflows hit Asian stocks as Iran war drives oil shock fears",
      "summary_ko": "Foreign outflows hit Asian stocks as Iran war drives oil shock fears Reuters. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Reuters뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "Reuters",
          "title_ko": "Bessent says Iran's economy is collapsing as fresh sanctions target oil transport",
          "original_url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxQUzU1QkpLWmhfNFNMSUl3QXhOdktjNHVWX2ZqZ3BlQmFxM3VzX3FQellUTWpaalJTZFoxcE4tR1Y5M3pGVTNDYmZXbkxOLXE0RUY3cTJLZWNoVHJBYko1dnJvMlBvOVVPWWNWTDlDc2ZlS0lPRXBiQ1o0T2RuQ3JhY1lqSlMwaXBwa2tJUg?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMijAFBVV95cUxQUzU1QkpLWmhfNFNMSUl3QXhOdktjNHVWX2ZqZ3BlQmFxM3VzX3FQellUTWpaalJTZFoxcE4tR1Y5M3pGVTNDYmZXbkxOLXE0RUY3cTJLZWNoVHJBYko1dnJvMlBvOVVPWWNWTDlDc2ZlS0lPRXBiQ1o0T2RuQ3JhY1lqSlMwaXBwa2tJUg%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Korean Stocks Suffer Worst Selloff Since 2024 on Iran War Risks",
          "original_url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPOFNxZXN1QTZBR0ZzNXJJRWxhdXpaTGlPejRWRGxtX19WWjdQejB2UHdDVnhaY3NWVlV5U1N1N0lNdlZEVFFwQlBnTlFPWVJNRndYUmJGdjFnUGszb3Fjemd4aUQzdmpNM0hJdkw5NGdpREVtRzVVSF95OFhETlJpU3B6RWdRVnZ2VkRwVEFUUk0xWHh1dXFSNG1ZYmN3SVdTaGpzRmxGT08wMUk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqwFBVV95cUxPOFNxZXN1QTZBR0ZzNXJJRWxhdXpaTGlPejRWRGxtX19WWjdQejB2UHdDVnhaY3NWVlV5U1N1N0lNdlZEVFFwQlBnTlFPWVJNRndYUmJGdjFnUGszb3Fjemd4aUQzdmpNM0hJdkw5NGdpREVtRzVVSF95OFhETlJpU3B6RWdRVnZ2VkRwVEFUUk0xWHh1dXFSNG1ZYmN3SVdTaGpzRmxGT08wMUk%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Foreign inflows into Asian bonds hit six",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxOeXJuTERwN0d6Y2tTZG5Ra214UmhVa29SRHRzSG9kdFY3QThsTXlPUWlTT1VyRGgxbVJ2TnpTcWJCa1RMaGZJUDVfUVVlWUJJZUVBYU1Ba0haNFRuUHhqN2d2b0Z6NUdHdDRVcUk5eDRDa0s3WmJxRGF3NmpUN2N5dThKWHdtWTRrazBBeENTM0FNdnhXTm9FeUw0Uzdma2FNYk1oVXhUbzU3bEM5azItNlJZTkxYUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxOeXJuTERwN0d6Y2tTZG5Ra214UmhVa29SRHRzSG9kdFY3QThsTXlPUWlTT1VyRGgxbVJ2TnpTcWJCa1RMaGZJUDVfUVVlWUJJZUVBYU1Ba0haNFRuUHhqN2d2b0Z6NUdHdDRVcUk5eDRDa0s3WmJxRGF3NmpUN2N5dThKWHdtWTRrazBBeENTM0FNdnhXTm9FeUw0Uzdma2FNYk1oVXhUbzU3bEM5azItNlJZTkxYUQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:02:54"
    },
    {
      "source": "CNBC",
      "title_ko": "Iran orders nationwide shutdown amid flu surge and fuel shortages",
      "title_en": "Iran orders nationwide shutdown amid flu surge and fuel shortages",
      "summary_ko": "Iran orders nationwide shutdown amid flu surge and fuel shortages CNBC. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. CNBC뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMid0FVX3lxTFBkNFVkY25USzhsMUQ0ZXJ4RHpwV0pNOW03b3FUWS1KejVUeGdXLU1Sa25WT3JpeUxob2Y5SnNiUWgzam40QWVrZnM3aThnNUd5VWt3SWwyYlh6MGR2U1REaFNOMUFJWDBEVHpQc01XTXAxNWZQYlJj0gF8QVVfeXFMTVdFSkZkaWtvQmtqdGMwOUVLY2IyeUl1dzhOalNLNkQ1ZWNfTmgwR001NndSY3VGYTlHVGRfME9BUS16cW5aNmpudkxnZXRuYllPQUFpUnJxMXVLYUp5OHY2bndRNzRPWk5tMDFPSzhWQl9WSURvV095emZyXw?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMid0FVX3lxTFBkNFVkY25USzhsMUQ0ZXJ4RHpwV0pNOW03b3FUWS1KejVUeGdXLU1Sa25WT3JpeUxob2Y5SnNiUWgzam40QWVrZnM3aThnNUd5VWt3SWwyYlh6MGR2U1REaFNOMUFJWDBEVHpQc01XTXAxNWZQYlJj0gF8QVVfeXFMTVdFSkZkaWtvQmtqdGMwOUVLY2IyeUl1dzhOalNLNkQ1ZWNfTmgwR001NndSY3VGYTlHVGRfME9BUS16cW5aNmpudkxnZXRuYllPQUFpUnJxMXVLYUp5OHY2bndRNzRPWk5tMDFPSzhWQl9WSURvV095emZyXw%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 14:06:17 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "Trump administration to sanction unnamed 'large' bank on Monday, Bessent says",
          "original_url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxPQ203a2pwbUU5aVVPVUtBUHB4dWRXa2YtM2pYZzMtVWU3SXJqZUNZTmtrTWt6dmFsMm82YzJzUERqeExQYzVhXzl4REJpRk54SEZIblVEckJ5M0pVWHhUdDNUUTZiNzdyUlc3b0h2SjBhZFFQRk5pOTlCZlYzeTJkeXhkQURpbnB6Z1JfcFB5bl9walRKZUdfekNPaGVETHc0aTFfb3pZdlBZaXB1SkRSSjFLaUp3aTBXeXgybWFR?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivgFBVV95cUxPQ203a2pwbUU5aVVPVUtBUHB4dWRXa2YtM2pYZzMtVWU3SXJqZUNZTmtrTWt6dmFsMm82YzJzUERqeExQYzVhXzl4REJpRk54SEZIblVEckJ5M0pVWHhUdDNUUTZiNzdyUlc3b0h2SjBhZFFQRk5pOTlCZlYzeTJkeXhkQURpbnB6Z1JfcFB5bl9walRKZUdfekNPaGVETHc0aTFfb3pZdlBZaXB1SkRSSjFLaUp3aTBXeXgybWFR%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Asia’s Savers Piled Into Stocks and Reshaped Their Home Markets",
          "original_url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxQNFZBQVA4N1cyQUM1UkQwYWQ5X0hNczdKdHpKc0I5dkRlWlZpdVdibGVibmFjMXpXeDJSSGJFR2N5WjdhcFZmUDJpcDMyMXgta2VvVngtdW5JWm1kV2didlNhQVpKYktnM2dBRFpQNGVVX3lKLXBJZFBrSkZyV0o0RlB5SWZGUjN3UmxxWFFhZjl5MFVOREo1c2VYRnV6eGs4SF95Um5RcW40NmxOT0lSR1daR2UzekRaTnlJWGc3WmtSbWdHMTdv?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixwFBVV95cUxQNFZBQVA4N1cyQUM1UkQwYWQ5X0hNczdKdHpKc0I5dkRlWlZpdVdibGVibmFjMXpXeDJSSGJFR2N5WjdhcFZmUDJpcDMyMXgta2VvVngtdW5JWm1kV2didlNhQVpKYktnM2dBRFpQNGVVX3lKLXBJZFBrSkZyV0o0RlB5SWZGUjN3UmxxWFFhZjl5MFVOREo1c2VYRnV6eGs4SF95Um5RcW40NmxOT0lSR1daR2UzekRaTnlJWGc3WmtSbWdHMTdv%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:03:08"
    },
    {
      "source": "Bloomberg",
      "title_ko": "UK to Build 100,000 Fewer Homes Than Prior Forecasts on Iran War",
      "title_en": "UK to Build 100,000 Fewer Homes Than Prior Forecasts on Iran War",
      "summary_ko": "UK to Build 100,000 Fewer Homes Than Prior Forecasts on Iran War Bloomberg.com. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Bloomberg뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxQeXhjWjMwc1hTMWt0elViM0ZGYXJ2RVR3cnBEdmFydVNQTHVrMTQ3aXBkTkZJYW9VY3NLcWVJT0dqd1pmNnUwQTU0cWJLR0w5cEVjT21ibnpDeklHbDAtcTZ3b1gyX01hMmp4UzZFUzdPbDZ3UkpScXR6X3NBdTV3R3FkZFNQRnVIVDNjM19tVlBfRmpmSXNrRWZhMF9Xc3JiRW4tTmZtb0ZGSXM2UTVKOTJ5QlU2QQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxQeXhjWjMwc1hTMWt0elViM0ZGYXJ2RVR3cnBEdmFydVNQTHVrMTQ3aXBkTkZJYW9VY3NLcWVJT0dqd1pmNnUwQTU0cWJLR0w5cEVjT21ibnpDeklHbDAtcTZ3b1gyX01hMmp4UzZFUzdPbDZ3UkpScXR6X3NBdTV3R3FkZFNQRnVIVDNjM19tVlBfRmpmSXNrRWZhMF9Xc3JiRW4tTmZtb0ZGSXM2UTVKOTJ5QlU2QQ%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 10 Dec 2026 10:21:51 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Here’s How Much You’re Paying for Trump’s Tariffs and Iran War",
          "original_url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxPZDBvaXE2U0Q5QTlPTUJTZnNPUnNZakNvVlB0QWgtbURJSDhJNUZzdzZRSUs0MGN0dmpBY0tnN2NSUDV4ZkV2NkZ2X28xSTVjQ1hiTU9SUEpqQnphUUhXMktXYUhFV2EwMkQwWF8xTHV2NWZDRkw0V1J6UzdWU2NiT2tyN2wyMWYzM0R6SzUzaUVHZHNyQlhjSEFiQ3lrdUp5Wlh3SUtR?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipgFBVV95cUxPZDBvaXE2U0Q5QTlPTUJTZnNPUnNZakNvVlB0QWgtbURJSDhJNUZzdzZRSUs0MGN0dmpBY0tnN2NSUDV4ZkV2NkZ2X28xSTVjQ1hiTU9SUEpqQnphUUhXMktXYUhFV2EwMkQwWF8xTHV2NWZDRkw0V1J6UzdWU2NiT2tyN2wyMWYzM0R6SzUzaUVHZHNyQlhjSEFiQ3lrdUp5Wlh3SUtR%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "France lowers growth forecast, complicating deficit target",
          "original_url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxOckJ5ekVaRUVfbU1OM3p4R3FsckF4dnJldVJCbzllMmpIT3BZTURWZl9ad1FGTzFMSmZhSzFpUVBZVmZ3LTZQZldXRTY3RVU2ZmlJOVUxRFNkWmdicFVrVVo1Sl9xMWtjRkJXTDBCZW5ua2ZIQkgxM01Hb1FpYmh4RmlGX3V5WFM4Y1lkb1A1RGpwNmQ3S1NCVlN1M1B0NHBQWWQ3cENDWFA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqAFBVV95cUxOckJ5ekVaRUVfbU1OM3p4R3FsckF4dnJldVJCbzllMmpIT3BZTURWZl9ad1FGTzFMSmZhSzFpUVBZVmZ3LTZQZldXRTY3RVU2ZmlJOVUxRFNkWmdicFVrVVo1Sl9xMWtjRkJXTDBCZW5ua2ZIQkgxM01Hb1FpYmh4RmlGX3V5WFM4Y1lkb1A1RGpwNmQ3S1NCVlN1M1B0NHBQWWQ3cENDWFA%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:03:23"
    },
    {
      "source": "매일경제",
      "title_ko": "시프트업, 신작 3종 TGA 2026서 최초 공개",
      "title_en": "",
      "summary_ko": "시프트업, 신작 3종 TGA 2026서 최초 공개 매경 게임진. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. 매일경제뿐만 아니라 이코리아 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiUEFVX3lxTFBPbmUxYTdiUlBra3JGSXlvd2Z4Tm53b2hUa21rcTVHVktPaXJJaExxZzVlR1RrNHgySndISGJNVTNlM1BoUlN0VGlwTlAzZlZo?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiUEFVX3lxTFBPbmUxYTdiUlBra3JGSXlvd2Z4Tm53b2hUa21rcTVHVktPaXJJaExxZzVlR1RrNHgySndISGJNVTNlM1BoUlN0VGlwTlAzZlZo?oc=5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Fri, 11 Dec 2026 03:07:40 GMT",
      "related_articles": [
        {
          "source": "이코리아",
          "title_ko": "[게임업계 소식] ‘TGA 2026’서 존재감 보인 국산 게임은?",
          "original_url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE5VZHU1ZnFZcTlVOTJIdG9lNnRvby1oczhvQWdpbWlZX2phY1Q2X3RiamNqU1BQTndFd2FIeXdEQ0xxUFhMUm1Pc3NCQ2U2VC1WU2xvdzdCQkN1ZWdVOUhVd05jSkRtRHduc2VDQXRWbw?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE5VZHU1ZnFZcTlVOTJIdG9lNnRvby1oczhvQWdpbWlZX2phY1Q2X3RiamNqU1BQTndFd2FIeXdEQ0xxUFhMUm1Pc3NCQ2U2VC1WU2xvdzdCQkN1ZWdVOUhVd05jSkRtRHduc2VDQXRWbw?oc=5"
        }
      ],
      "crawled_at": "2026-12-13 20:03:23"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Korean Stocks, Won Surge After Iran Ceasefire Brings Relief",
      "title_en": "Korean Stocks, Won Surge After Iran Ceasefire Brings Relief",
      "summary_ko": "Korean Stocks, Won Surge After Iran Ceasefire Brings Relief Bloomberg. 국내 금융시장에 대한 외국인 자본 유출입 및 환율 안정성에 영향을 주는 주요 요인입니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
        },
        {
          "source": "Bloomberg",
          "title_ko": "Korean Won to Rally on Easing Risks and Inflows, Strategists Say",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxOaHg5T0hOVUhHbkJvdV9YczItVlZJd3IyQjk2amhBT1plR1JXWXNlZW9pOTlVVTJ2R2RtZGlxMEVmT0JTNG5zY0xkWXBNYVNOZWFPRnYxRnVfY2ozWWRjcHFkM0NzMjNuQklKWWd3Ukx0bTk1eENOdldwZkFkYng3dUhsUFBNOGVLSHlSUWtWdXMwTFdoeUVkekxzWGc3WXdrVzFLMnlmS2h3anU5SEM3YzdGZm4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxOaHg5T0hOVUhHbkJvdV9YczItVlZJd3IyQjk2amhBT1plR1JXWXNlZW9pOTlVVTJ2R2RtZGlxMEVmT0JTNG5zY0xkWXBNYVNOZWFPRnYxRnVfY2ozWWRjcHFkM0NzMjNuQklKWWd3Ukx0bTk1eENOdldwZkFkYng3dUhsUFBNOGVLSHlSUWtWdXMwTFdoeUVkekxzWGc3WXdrVzFLMnlmS2h3anU5SEM3YzdGZm4%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:03:37"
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
      "crawled_at": "2026-12-13 20:03:51"
    },
    {
      "source": "MBC 뉴스",
      "title_ko": "코스피, 미 연준 금리 인상 경계감 속 1%대 하락 마감",
      "title_en": "",
      "summary_ko": "코스피, 미 연준 금리 인상 경계감 속 1%대 하락 마감 MBC 뉴스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. MBC 뉴스뿐만 아니라 연합뉴스, MBC 뉴스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5Eb19KMjFMRW1CZnRpT0ZRY0ttV2tSenRzSkxTWDRSZy1FcWdfaHZEZHd3bWt3WFdObUw0dDNjU3pkN3JQTlc2a3MzSmhoZy1pZGdTcWgzQ20yV1haV2dsTFdmdDNJRXlXNEZUUm5NdE1YYmcy0gF0QVVfeXFMTnlZTm9jeEMzSWlOdzBDVVpXWG1IUGV0LTRfbUcwUEppcl80Y2pST0JMNmdLdGYtei15YVYwSm9OY2hWR1YzM2J1QTY2R0dJYndZbWRQNEFmMU1tdlVEQUNVSm1sTTlqWkh4ZU1MQy1xMFMtUU4?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5Eb19KMjFMRW1CZnRpT0ZRY0ttV2tSenRzSkxTWDRSZy1FcWdfaHZEZHd3bWt3WFdObUw0dDNjU3pkN3JQTlc2a3MzSmhoZy1pZGdTcWgzQ20yV1haV2dsTFdmdDNJRXlXNEZUUm5NdE1YYmcy0gF0QVVfeXFMTnlZTm9jeEMzSWlOdzBDVVpXWG1IUGV0LTRfbUcwUEppcl80Y2pST0JMNmdLdGYtei15YVYwSm9OY2hWR1YzM2J1QTY2R0dJYndZbWRQNEFmMU1tdlVEQUNVSm1sTTlqWkh4ZU1MQy1xMFMtUU4?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 09 Dec 2026 07:03:20 GMT",
      "related_articles": [
        {
          "source": "연합뉴스",
          "title_ko": "국고채 금리 대체로 상승…FOMC 결과·코스피 상승 소화(종합)",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9SZURIMkhEMXF1QldodEluU2xmMERtSUVEOXVfWWFxbXctYVRXbzNPbnJxR0pyRWM3ajVwY2RWMmxRMGRkYnlkRUFVZTJCbi0yTWdITERXTHQyenM?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9SZURIMkhEMXF1QldodEluU2xmMERtSUVEOXVfWWFxbXctYVRXbzNPbnJxR0pyRWM3ajVwY2RWMmxRMGRkYnlkRUFVZTJCbi0yTWdITERXTHQyenM?oc=5"
        },
        {
          "source": "YTN",
          "title_ko": "속보 미국 기준금리 인상에도 반등...코스피 1.7% 상승",
          "original_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBYd3Q4REkzbFVJX1p2NEk3WXJTZkF4RTlXWV9uVjVBLWVNa3RjX2xYRHdJV2dqYnFaRUdrSXc3NkQ3TldlRzFpTC00a29ScTUtQ3hCV1JDdE44RmtfWUE?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBYd3Q4REkzbFVJX1p2NEk3WXJTZkF4RTlXWV9uVjVBLWVNa3RjX2xYRHdJV2dqYnFaRUdrSXc3NkQ3TldlRzFpTC00a29ScTUtQ3hCV1JDdE44RmtfWUE?oc=5"
        },
        {
          "source": "MBC 뉴스",
          "title_ko": "코스피, 예견된 미국 기준금리 인상에 '선방'‥1.7% 상승 5,300선서 마감",
          "original_url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5YTkZVVXNMZzBvTktMTzRhbVhlbTJvWlFoVXZDNXZfclNfMlBiYXJ0dHJSaVhJTmZHTG9GY2tPODJxOFp2c29JMTZMeDh5cjZ1ekI4YXVJLTJKckRfOHBYak5kcVo2MmxBZXBOQzdyeGlNV0lU0gF0QVVfeXFMUHJOclhwTnJtS01RaEREZUlrdE42MTBXQ0E2VmRRLXZ3Y1BBNE1ySlpxdmVGM0ZwZW9EU2dfbTZibmNzc1NPdGVELUswY1dqc3hyZ0xiNTBqZ3l4MkZXT0hnTlVPQWhQVW1GcnprQmR6VVBKelo?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5YTkZVVXNMZzBvTktMTzRhbVhlbTJvWlFoVXZDNXZfclNfMlBiYXJ0dHJSaVhJTmZHTG9GY2tPODJxOFp2c29JMTZMeDh5cjZ1ekI4YXVJLTJKckRfOHBYak5kcVo2MmxBZXBOQzdyeGlNV0lU0gF0QVVfeXFMUHJOclhwTnJtS01RaEREZUlrdE42MTBXQ0E2VmRRLXZ3Y1BBNE1ySlpxdmVGM0ZwZW9EU2dfbTZibmNzc1NPdGVELUswY1dqc3hyZ0xiNTBqZ3l4MkZXT0hnTlVPQWhQVW1GcnprQmR6VVBKelo?oc=5"
        },
        {
          "source": "연합뉴스",
          "title_ko": "원/달러 환율, 미국 금리 인상에도 소폭 상승…1,321.2원",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE03TFQ2dUtsT3ZWaDdWUVp4UHBKSTJpdXNZbUNuNjEtd2hjeGhXVGVoVXpuQWhWckFFX0loQ3BjOGhkcFFFODhUT3hYaUc4WHpJZzliMXVXajNlY3PSAWBBVV95cUxPengwd3d4eGlHQ3JHRElkckNnR2RuRC1ibkVLMjg2eWJzd1dybjJQa2hDZ3duZm9uQkZSbVhhc1pXV2VCdVU0Z0FTZWo5SEstenBsTFBWanlxWHZzWjBsR1M?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE03TFQ2dUtsT3ZWaDdWUVp4UHBKSTJpdXNZbUNuNjEtd2hjeGhXVGVoVXpuQWhWckFFX0loQ3BjOGhkcFFFODhUT3hYaUc4WHpJZzliMXVXajNlY3PSAWBBVV95cUxPengwd3d4eGlHQ3JHRElkckNnR2RuRC1ibkVLMjg2eWJzd1dybjJQa2hDZ3duZm9uQkZSbVhhc1pXV2VCdVU0Z0FTZWo5SEstenBsTFBWanlxWHZzWjBsR1M?oc=5"
        }
      ],
      "crawled_at": "2026-12-13 20:03:51"
    },
    {
      "source": "The Korea Herald",
      "title_ko": "Korea's surprise short selling ban still haunts 외국인 투자자",
      "title_en": "Korea's surprise short selling ban still haunts foreign investors",
      "summary_ko": "Korea's surprise short selling ban still haunts 외국인 투자자 The Korea Herald. 외국인 투자자의 국내 증시(코스피/반도체 대형주) 순매수 유입 및 원/달러 환율 1년·3년 평균선 회복 여부를 가늠하는 핵심 대외 지표입니다. The Korea Herald뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiV0FVX3lxTE1HNnVDSHJXZTNabVh3YUI1Z2FNSEhOd0ZsQjFfODFSOUoxQU5jcGMwZGh3TkdCc2V1ek5iNWlYNldoWlZJM3huNTJHbTlEZThWdncwX25ROA?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiV0FVX3lxTE1HNnVDSHJXZTNabVh3YUI1Z2FNSEhOd0ZsQjFfODFSOUoxQU5jcGMwZGh3TkdCc2V1ek5iNWlYNldoWlZJM3huNTJHbTlEZThWdncwX25ROA%3Foc%3D5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 11 Nov 2026 08:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Australia Sharpens Tax Focus on 외국인 투자자, Multinationals",
          "original_url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxNb0JoZUtQamtaNHh1dy1PbVB1NlVNVEdFR3JRQlE5VE8xdEhfWFJqdzV0djd3enM3ZXdJN1NGOFRSVWszVUVpNDVVNkJNbEY1XzdwMExQUFhiT1V3a19nZG1zTFltaVJ6NzB5QmVxTXVkdjVWY20tY29kaDRCMzA2RkhTSUNCb0xZeDFjaE1URmtuVmhBN3NGMnBwQkRCX0RUcmYtc1Iyd3RyWmQ4QVdzM2I1Rkd6dmQySkxBSEgwaw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivwFBVV95cUxNb0JoZUtQamtaNHh1dy1PbVB1NlVNVEdFR3JRQlE5VE8xdEhfWFJqdzV0djd3enM3ZXdJN1NGOFRSVWszVUVpNDVVNkJNbEY1XzdwMExQUFhiT1V3a19nZG1zTFltaVJ6NzB5QmVxTXVkdjVWY20tY29kaDRCMzA2RkhTSUNCb0xZeDFjaE1URmtuVmhBN3NGMnBwQkRCX0RUcmYtc1Iyd3RyWmQ4QVdzM2I1Rkd6dmQySkxBSEgwaw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:04:02"
    },
    {
      "source": "조선일보",
      "title_ko": "Foreigners Withdraw $70.8B Despite KOSPI Surge",
      "title_en": "Foreigners Withdraw $70.8B Despite KOSPI Surge",
      "summary_ko": "Foreigners Withdraw $70.8B Despite KOSPI Surge 조선일보. 국내 금융시장에 대한 외국인 자본 유출입 및 환율 안정성에 영향을 주는 주요 요인입니다. 조선일보에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMijgFBVV95cUxPVGJYWGR6SEdnT1dLMzRTbzRSd1QyUW9va2FMX3AwT2psVXdVWnFXT0J2NWZ1Ry1MY29KQXFfNWFYX3BuVnJ4MTFOZk1EOHVFbFBlT2M2WGt1WDZPNktCY0hVbDdvN21RWVd4VEdWbG9iOG8xeW9pRWdydElKSTg0bUJSdEFWOG9oRXVkZHdR?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMijgFBVV95cUxPVGJYWGR6SEdnT1dLMzRTbzRSd1QyUW9va2FMX3AwT2psVXdVWnFXT0J2NWZ1Ry1MY29KQXFfNWFYX3BuVnJ4MTFOZk1EOHVFbFBlT2M2WGt1WDZPNktCY0hVbDdvN21RWVd4VEdWbG9iOG8xeW9pRWdydElKSTg0bUJSdEFWOG9oRXVkZHdR%3Foc%3D5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Mon, 13 Jul 2026 07:00:00 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-13 20:04:08"
    },
    {
      "source": "KBS 뉴스",
      "title_ko": "미국 내일 기준금리 결정…“0.25%p 인상 확률 95.2%”",
      "title_en": "",
      "summary_ko": "미국 내일 기준금리 결정…“0.25%p 인상 확률 95.2%” KBS 뉴스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. KBS 뉴스뿐만 아니라 연합뉴스, YTN 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE4zampXNTRhSkR6S2dXcU85VGJtWThEVEhLYloxMHNCbWUtNG9rMUV3cXFUc3VrM1c3UUJwTUhpMFBhZGZ3b0lsSFl2SDZtcEFfS0poU3VLdUZfUFU?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE4zampXNTRhSkR6S2dXcU85VGJtWThEVEhLYloxMHNCbWUtNG9rMUV3cXFUc3VrM1c3UUJwTUhpMFBhZGZ3b0lsSFl2SDZtcEFfS0poU3VLdUZfUFU?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Tue, 08 Dec 2026 23:16:00 GMT",
      "related_articles": [
        {
          "source": "연합뉴스",
          "title_ko": "미국 내일 기준금리 결정…인상은 기정사실·점도표 주목",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9tS01ldUlxQVRRSlFTdXhySE9TYm1jeWxVc1FzS0NHLWRhQzQ3X1hoYmREbDBnR05sTmgtbjlYSW5aX2NRM0ZFOFRsZ0hMNTdrY0QwSUFJdzExUnPSAWBBVV95cUxPV1h0MTY2VnZmMktBN3Q4aFBsN2M1UkRIN2l1d0lPRXg0THdiUTd0cEFLSlhSM2N6dkR1LXBKMVVqU2Jsd00yNXVZZzFFaEF5dk1TRGpWZ1E2WFFwOHBBQ04?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9tS01ldUlxQVRRSlFTdXhySE9TYm1jeWxVc1FzS0NHLWRhQzQ3X1hoYmREbDBnR05sTmgtbjlYSW5aX2NRM0ZFOFRsZ0hMNTdrY0QwSUFJdzExUnPSAWBBVV95cUxPV1h0MTY2VnZmMktBN3Q4aFBsN2M1UkRIN2l1d0lPRXg0THdiUTd0cEFLSlhSM2N6dkR1LXBKMVVqU2Jsd00yNXVZZzFFaEF5dk1TRGpWZ1E2WFFwOHBBQ04?oc=5"
        },
        {
          "source": "연합뉴스",
          "title_ko": "미국 기준금리 인상…한은, 추가 긴축 나서나",
          "original_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBWUDJ5eHVpMGFLUXotYS1jNUtET3poS3RDNUhmY3Q5WGU4bGNaRnpRbHhtem0tT0tPOTMtczBtWmwycWR1T0RoYkdob1FCbzJhQmdnZlVtUVJ3TmhPTzNUM3hnUTJmREk?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBWUDJ5eHVpMGFLUXotYS1jNUtET3poS3RDNUhmY3Q5WGU4bGNaRnpRbHhtem0tT0tPOTMtczBtWmwycWR1T0RoYkdob1FCbzJhQmdnZlVtUVJ3TmhPTzNUM3hnUTJmREk?oc=5"
        },
        {
          "source": "YTN",
          "title_ko": "미국 연방준비제도, 기준금리 인상 단행...내년 2차례 인상 전망",
          "original_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5XTDNzVzVydUxoUThFQXVtTm9KNVJFZzI4alN2YVUtRjZlTUJIczlnSW9CTl9ZNW56bXpvQ1ktNllaaTRvM0dFMTY5NjNsdUxzVWEybF9PamRreFcwWXc?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5XTDNzVzVydUxoUThFQXVtTm9KNVJFZzI4alN2YVUtRjZlTUJIczlnSW9CTl9ZNW56bXpvQ1ktNllaaTRvM0dFMTY5NjNsdUxzVWEybF9PamRreFcwWXc?oc=5"
        },
        {
          "source": "YTN",
          "title_ko": "미국 연방준비제도, 기준금리 인상 단행...뉴욕 증시 하락",
          "original_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1mcmNMZjB4VHNoc2d2dVFHQ1dNUC0yX0Qxa3ZOWThWbDR1WTNGMmk1ZWhyM2JjTThKRU5hS1I2VUppQ0x5dHBmMHZkazNVUVVweUpIZzVvdy0tX0tQNGc?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1mcmNMZjB4VHNoc2d2dVFHQ1dNUC0yX0Qxa3ZOWThWbDR1WTNGMmk1ZWhyM2JjTThKRU5hS1I2VUppQ0x5dHBmMHZkazNVUVVweUpIZzVvdy0tX0tQNGc?oc=5"
        }
      ],
      "crawled_at": "2026-12-13 20:04:09"
    },
    {
      "source": "MBC 뉴스",
      "title_ko": "美 기준금리 올렸는데 국채 금리는 하락‥경기 둔화 '경고음'",
      "title_en": "",
      "summary_ko": "美 기준금리 올렸는데 국채 금리는 하락‥경기 둔화 '경고음' MBC 뉴스. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. MBC 뉴스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE1hWTRHcG9RS2tIekowN1pudVNBdk1oc0V4NHBjUWhGQWNDRVVnNlNycjE0TFdEZ1dzalJMWkltU21kbGlpcmtSeGVWeDhyLXNhNHc2RmVScURCY0FSbzE3bXh0U3AzQ0V3aEFtNmhVQVhqUmVD0gF0QVVfeXFMTnljRlpZUjdqY1VLdm4yZlJnNWpyUGVoNm1YVU45M0RwRkVFODFRTEI0UXdQLWZSMjY3b0FaeW1CY3l6R24yVFo4Wm9vYldTaVU0SndybXNBOHQ2bG5xRkJPNGx5alloQ3BhNDVvelVCQjhsYmQ?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE1hWTRHcG9RS2tIekowN1pudVNBdk1oc0V4NHBjUWhGQWNDRVVnNlNycjE0TFdEZ1dzalJMWkltU21kbGlpcmtSeGVWeDhyLXNhNHc2RmVScURCY0FSbzE3bXh0U3AzQ0V3aEFtNmhVQVhqUmVD0gF0QVVfeXFMTnljRlpZUjdqY1VLdm4yZlJnNWpyUGVoNm1YVU45M0RwRkVFODFRTEI0UXdQLWZSMjY3b0FaeW1CY3l6R24yVFo4Wm9vYldTaVU0SndybXNBOHQ2bG5xRkJPNGx5alloQ3BhNDVvelVCQjhsYmQ?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Thu, 10 Dec 2026 01:17:19 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-13 20:04:09"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "韓 최종 기준금리 어디까지…헤지펀드 등 설문·IRS·FRA의 세 가지 신호",
      "title_en": "",
      "summary_ko": "韓 최종 기준금리 어디까지…헤지펀드 등 설문·IRS·FRA의 세 가지 신호 연합인포맥스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 연합인포맥스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBRSnQyMHhJRHVZUVgyMFNYZUgtRmJQU0RTcHpiYjJSQkc5dnY2eG5mRUM1UjJuZmU2a2JaNDNoNWNHcERoSldDNFpIeDVJeF91ZGFSMW9BdWtJYWdDUnFBSU03d0d3TUZ0VGJTck45TzI?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBRSnQyMHhJRHVZUVgyMFNYZUgtRmJQU0RTcHpiYjJSQkc5dnY2eG5mRUM1UjJuZmU2a2JaNDNoNWNHcERoSldDNFpIeDVJeF91ZGFSMW9BdWtJYWdDUnFBSU03d0d3TUZ0VGJTck45TzI?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 25,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Fri, 11 Dec 2026 02:43:43 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-13 20:04:09"
    },
    {
      "source": "한국경제",
      "title_ko": "개편된 소비자물가 촉각…금통위 의사록도 공개",
      "title_en": "",
      "summary_ko": "개편된 소비자물가 촉각…금통위 의사록도 공개 한국경제. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 한국경제에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBGX2twWnhzS0tqc21yd2w0azhoZnZzTjk1bi01Y3NiWXpUVHhvMVhLR3dpdXVBdThFdWhoenBGV05nWVlybmtYUDBlQkZZQUNnWHZSSmZkSTNMdw?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBGX2twWnhzS0tqc21yd2w0azhoZnZzTjk1bi01Y3NiWXpUVHhvMVhLR3dpdXVBdThFdWhoenBGV05nWVlybmtYUDBlQkZZQUNnWHZSSmZkSTNMdw?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 25,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Sun, 13 Dec 2026 09:18:48 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-13 20:04:09"
    },
    {
      "source": "한국경제",
      "title_ko": "휘발유값이 끌어내린 美 소비자물가…시장은 '덤덤'",
      "title_en": "",
      "summary_ko": "휘발유값이 끌어내린 美 소비자물가…시장은 '덤덤' 한국경제. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 한국경제에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1hYkdjUXZ3UmtCeTZIdU1rRktFenlTT0dRRXMxbDYwVU92M0xPQWVtQ1dMaHJVb3pSUjJhcVkwaExrUVUxTENQeGVzTF9qVElwdlM1N0MxRmlFZw?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1hYkdjUXZ3UmtCeTZIdU1rRktFenlTT0dRRXMxbDYwVU92M0xPQWVtQ1dMaHJVb3pSUjJhcVkwaExrUVUxTENQeGVzTF9qVElwdlM1N0MxRmlFZw?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 25,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Thu, 10 Dec 2026 14:30:55 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-13 20:04:09"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Watch Nvidia Fears Overshadow the 연방공개시장위원회(FOMC): Market Analysis",
      "title_en": "Watch Nvidia Fears Overshadow the FOMC: Market Analysis",
      "summary_ko": "Watch Nvidia Fears Overshadow the 연방공개시장위원회(FOMC): Market Analysis Bloomberg. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "Nvidia filing calms investor fears over restatement, but worries linger",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxPdlc2NTdfVDlLcUQ2SERrLXVVbnh4WlV2Z0hERHhyazJnbFRqNUxKVTlSaTR3R19WNC11c2t0bXhFQzZveFZ2dndUZlRGeGs2LXRpeF9aZng4aUhnbUxiajhhQnFmODBOQ01wajRiWTNJb2V1ejhpT1RLMXl6cVludkhBZlladXQzR1VrNzNxZC1hRVhCbll1d2ljdFFLSjF3ZE9LemoyRHR5OHgzRHF1eg?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxPdlc2NTdfVDlLcUQ2SERrLXVVbnh4WlV2Z0hERHhyazJnbFRqNUxKVTlSaTR3R19WNC11c2t0bXhFQzZveFZ2dndUZlRGeGs2LXRpeF9aZng4aUhnbUxiajhhQnFmODBOQ01wajRiWTNJb2V1ejhpT1RLMXl6cVludkhBZlladXQzR1VrNzNxZC1hRVhCbll1d2ljdFFLSjF3ZE9LemoyRHR5OHgzRHF1eg%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia Warns of ‘Material’ Fines Tied to One Customer and Taiwan",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOYnVYaGMyazlZMWFqZHVoMFVCRWRSNlhRQTNGT2cxeXp2c2w5SWV3bk05bDA4Z2l3cmk0U2lzNnU3TGl3VzJrNTRlSFBLZmo1OEY1U1pkcjVTaG04eTBCb0dVOVRsN3gyTWFFNjFhRGhtVTNFcHc4NzJRODFBUlk4SmVCNHA1aVQ1RHNhNk5nSDNtRm0zSU1PVkF3THF3akRmdnA3aE5rSkZZLUYyZ0NFNHZDTQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxOYnVYaGMyazlZMWFqZHVoMFVCRWRSNlhRQTNGT2cxeXp2c2w5SWV3bk05bDA4Z2l3cmk0U2lzNnU3TGl3VzJrNTRlSFBLZmo1OEY1U1pkcjVTaG04eTBCb0dVOVRsN3gyTWFFNjFhRGhtVTNFcHc4NzJRODFBUlk4SmVCNHA1aVQ1RHNhNk5nSDNtRm0zSU1PVkF3THF3akRmdnA3aE5rSkZZLUYyZ0NFNHZDTQ%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia Chip Prices Jump 30% in China Black Market After US Curbs",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPdmc0TGJyVnJ5aWVJRWdrQTZ5a0l5RGlxbEhhNUM0YTB1ZHo2NTVsVWZ3emkteUJGbV92LXZYeV9reDRpbXpTdmRBZnJPRW5sMUhTQXBicnh3dFlRZF9NNEc5dTAyclFWb2Vla1czcXFvMUhkZHh6X3FvdGQ4WWFEUnNDbno5MEVldWVFc1NFc2UyZnE5VWlZZTdLWUpmTWRfbkNrM2E4QWdiQU9MRDI5X3hnVmI?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxPdmc0TGJyVnJ5aWVJRWdrQTZ5a0l5RGlxbEhhNUM0YTB1ZHo2NTVsVWZ3emkteUJGbV92LXZYeV9reDRpbXpTdmRBZnJPRW5sMUhTQXBicnh3dFlRZF9NNEc5dTAyclFWb2Vla1czcXFvMUhkZHh6X3FvdGQ4WWFEUnNDbno5MEVldWVFc1NFc2UyZnE5VWlZZTdLWUpmTWRfbkNrM2E4QWdiQU9MRDI5X3hnVmI%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Nvidia, OpenAI, Microsoft to form consortium to make AI agents interoperable",
          "original_url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxOc3RJUlU5eUV5YkNyVmMxTUVyd2FYOUh4SE1IVXp1bm9RMlB0OHQxRFJjVG1tbU9hbXBLb1JQc3ZseVBzU2p2WThsR2s5bHlIM2xNSEZMeDBYaGhvT0RUV2Q2MTU1elByb1FaWVA2QlExN2hxWU1Fc2pwS0FYLUNCWG5uTHdlUk1nQ1FOT211UTFxYU5YOURMNE94aGp6NjAyZE1xeFM3NFFQck1Fb3d4T1lGUHRKTVVsMENLNktfckM?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiwAFBVV95cUxOc3RJUlU5eUV5YkNyVmMxTUVyd2FYOUh4SE1IVXp1bm9RMlB0OHQxRFJjVG1tbU9hbXBLb1JQc3ZseVBzU2p2WThsR2s5bHlIM2xNSEZMeDBYaGhvT0RUV2Q2MTU1elByb1FaWVA2QlExN2hxWU1Fc2pwS0FYLUNCWG5uTHdlUk1nQ1FOT211UTFxYU5YOURMNE94aGp6NjAyZE1xeFM3NFFQck1Fb3d4T1lGUHRKTVVsMENLNktfckM%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:04:31"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Watch Nvidia Tightens Chip Controls, AI Safety Warnings Grow",
      "title_en": "Watch Nvidia Tightens Chip Controls, AI Safety Warnings Grow",
      "summary_ko": "Watch Nvidia Tightens Chip Controls, AI Safety Warnings Grow Bloomberg. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. Bloomberg뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxNSEI5dng2ejhRNEZMVjl5dzFmSXV4RjF4aGhTMUY4SFp1bkVHNHN5OS1Sb3R6M1VtdFZMbmhaeEoyVnNxMUktMTY1MzZGTDNNZzExZF8tc0tUMFp1NC02Zkk2bkxQV0NTM21iZERBckZDanVYanl5TTdqcFJKZDNVek9NX09kOHc?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMihwFBVV95cUxNSEI5dng2ejhRNEZMVjl5dzFmSXV4RjF4aGhTMUY4SFp1bkVHNHN5OS1Sb3R6M1VtdFZMbmhaeEoyVnNxMUktMTY1MzZGTDNNZzExZF8tc0tUMFp1NC02Zkk2bkxQV0NTM21iZERBckZDanVYanl5TTdqcFJKZDNVek9NX09kOHc%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Fri, 11 Dec 2026 19:38:03 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "VIEW Nvidia reinstates Jensen Huang as CEO, igniting tech surge",
          "original_url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxQWmN5QUFQSGxDSlRyR3gxZzZQczRFSC1SNjFtY0xtMkM4cjhwbnZndkNaSW5JVDNvVVYxMDdObkhjcVZIMVpVZ2FoVFdNZ3NGQU9hckJhZUx6M0dfMERucTNVZk9aamhpRU85TE96c1pEdGUyTlhyZVRMWlNPNUJ1TG1mLTJadHltZ1Utal85WFlTb09aTXF3MTBXNG1TZ0EzeHYzUFNadw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipwFBVV95cUxQWmN5QUFQSGxDSlRyR3gxZzZQczRFSC1SNjFtY0xtMkM4cjhwbnZndkNaSW5JVDNvVVYxMDdObkhjcVZIMVpVZ2FoVFdNZ3NGQU9hckJhZUx6M0dfMERucTNVZk9aamhpRU85TE96c1pEdGUyTlhyZVRMWlNPNUJ1TG1mLTJadHltZ1Utal85WFlTb09aTXF3MTBXNG1TZ0EzeHYzUFNadw%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Rep Quigley Seeks Nvidia National Security Assessment",
          "original_url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxNUk1tQ3QySEFYYms5ZHoyQjRzTkI0ZkVwaWNvRF9vSGhHNEVJMGEyU0ZEUkg3Q3JDNHpSZnJKb3pnaXRISzRETnFtcDR5cHRlOFFjZXViYWdCa25uYlpyakx4YmFqek1lRGltSEgwVWJjcFlsUHk3aEE1aTlWYzhTWjJYRG05WDBMM2xLajh0RnZ5N00wT29aQ2pSenhVZGRlNVpLbzZDei1mWjl2?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirAFBVV95cUxNUk1tQ3QySEFYYms5ZHoyQjRzTkI0ZkVwaWNvRF9vSGhHNEVJMGEyU0ZEUkg3Q3JDNHpSZnJKb3pnaXRISzRETnFtcDR5cHRlOFFjZXViYWdCa25uYlpyakx4YmFqek1lRGltSEgwVWJjcFlsUHk3aEE1aTlWYzhTWjJYRG05WDBMM2xLajh0RnZ5N00wT29aQ2pSenhVZGRlNVpLbzZDei1mWjl2%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Chanos Talks Nvidia, AI, & PE; Wealth Tax",
          "original_url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxNV1hmNC1oWDZGV2kzVmh0WjRTcjBaWG5jNG5XRjdvcDZHNW1tanlCZHNfdkYyZXI4UGRZazU1b2l4VTE5UlBjUFo3VVhxRDFsUjNyci0wUXVKaGJYaXRYWmRHMkpqYmRQSjVpWGpoeEJXTi1JMXBlcTJIR05yc21sYmgxY0VZVDlm?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiiAFBVV95cUxNV1hmNC1oWDZGV2kzVmh0WjRTcjBaWG5jNG5XRjdvcDZHNW1tanlCZHNfdkYyZXI4UGRZazU1b2l4VTE5UlBjUFo3VVhxRDFsUjNyci0wUXVKaGJYaXRYWmRHMkpqYmRQSjVpWGpoeEJXTi1JMXBlcTJIR05yc21sYmgxY0VZVDlm%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Nvidia's Huang Returns to Capitol Hill for Closed Hearing",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxPNklXWFF3Q1dIcDBlYVRVNk9oTE02WEVTMHM5bXBtMFEyNE9uU3laMks0NERqZVZvak16ZUNEMlNMQUU1Szg5SEx3MFUtZkpHOEQzY1I1bFQyU3RFdW9QcDU0M1NJOEtyRHJ6SXd5NlduQ2dFbTZ0azhZZzBVRlhrM1h4U3gyNUFrTzZpTFdVMzV3a1BnX0FwMVpzTnpWUzQtaG1FSEQxclgxSEE4cHc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxPNklXWFF3Q1dIcDBlYVRVNk9oTE02WEVTMHM5bXBtMFEyNE9uU3laMks0NERqZVZvak16ZUNEMlNMQUU1Szg5SEx3MFUtZkpHOEQzY1I1bFQyU3RFdW9QcDU0M1NJOEtyRHJ6SXd5NlduQ2dFbTZ0azhZZzBVRlhrM1h4U3gyNUFrTzZpTFdVMzV3a1BnX0FwMVpzTnpWUzQtaG1FSEQxclgxSEE4cHc%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:04:51"
    },
    {
      "source": "머니투데이",
      "title_ko": "내일 새벽 FOMC·엔비디아·브로드컴 '빅데이'…내년 금리 인상 2번이면 매파적[오미주]",
      "title_en": "",
      "summary_ko": "내일 새벽 FOMC·엔비디아·브로드컴 '빅데이'…내년 금리 인상 2번이면 매파적[오미주] 머니투데이. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 머니투데이에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5YRXo4TTVtbGxnOTdPWjVPaHVndFdhTEZTMGtseHc5OWFzcFhWcXZUQW8xWWhyZ1h1dWwyXy10ZHd5d2ljMUV3eGFpN2dpaWc5bVVZYXBaLXFBLUFFSVJENWtuN0gzUE9j0gFuQVVfeXFMT3BvVmhkQ01BdnlOM1IzcXkxSjBsTHRWaE9famg5MV8ydE03aG5lM2hfbjZRQmwwUkd0VW9GdTRfVmZsVVhOVzVLVWdDcVhmSVVJbzJJOFhuZXhTVXk3Tm9hdmlwVE1VVUNhTzJRYlE?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5YRXo4TTVtbGxnOTdPWjVPaHVndFdhTEZTMGtseHc5OWFzcFhWcXZUQW8xWWhyZ1h1dWwyXy10ZHd5d2ljMUV3eGFpN2dpaWc5bVVZYXBaLXFBLUFFSVJENWtuN0gzUE9j0gFuQVVfeXFMT3BvVmhkQ01BdnlOM1IzcXkxSjBsTHRWaE9famg5MV8ydE03aG5lM2hfbjZRQmwwUkd0VW9GdTRfVmZsVVhOVzVLVWdDcVhmSVVJbzJJOFhuZXhTVXk3Tm9hdmlwVE1VVUNhTzJRYlE?oc=5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 04:29:23 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-13 20:04:52"
    },
    {
      "source": "TradingView",
      "title_ko": "Why are Samsung and SK Hynix crashing after Nvidia and AMD's sharp losses?",
      "title_en": "Why are Samsung and SK Hynix crashing after Nvidia and AMD's sharp losses?",
      "summary_ko": "Why are Samsung and SK Hynix crashing after Nvidia and AMD's sharp losses? TradingView. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. TradingView뿐만 아니라 CNBC 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiygFBVV95cUxQTXZlLUpsSmMtU2NJa3FGWFFoZmpnRjhpQ0lhS1g2STMwLXcycC1UOXp6Qmdaa0FjVm1wQWpfcXp2VDZOeXBLVnY3VVh3WWllVDF4cm40Y0FiZ0tjTlNaMlhaS29iMXJXVFpvNnlyX0ZVUUJXVzUwS3ozQjk5eE55MkdGaUttQTNka2RCa3l3alBiLUdjSzNyZGZsWG94Nk1pb1FqdXg5c1Y1OXI5XzNkbUpINHJ6c2FObzl5Qnp2RktSLVJMZWcxV0hn?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiygFBVV95cUxQTXZlLUpsSmMtU2NJa3FGWFFoZmpnRjhpQ0lhS1g2STMwLXcycC1UOXp6Qmdaa0FjVm1wQWpfcXp2VDZOeXBLVnY3VVh3WWllVDF4cm40Y0FiZ0tjTlNaMlhaS29iMXJXVFpvNnlyX0ZVUUJXVzUwS3ozQjk5eE55MkdGaUttQTNka2RCa3l3alBiLUdjSzNyZGZsWG94Nk1pb1FqdXg5c1Y1OXI5XzNkbUpINHJ6c2FObzl5Qnp2RktSLVJMZWcxV0hn%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 19 Nov 2026 08:00:00 GMT",
      "related_articles": [
        {
          "source": "CNBC",
          "title_ko": "Favor Nvidia and Apple now as they are capex light, says G Squared's Victoria Greene",
          "original_url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxPQ2VBUkVlOUlaMkRnNXBUMFVEQVlSRjhiRWYtazhMVnJRQWlHLW85dGxTdlN4a0lpdUkyaXFPSE9sQWdUUHdNSUN5c3JIdGRXR2N2RUFweWZpUHh1OG1Pa0hacndGcmh0ajV1Wk5TU25ZT1BzRUhHZklrYXZqdEpHMmFYdlBNOU5pSlEtQlRkRjZfSzhJNjZLZjRmbEFnZUNxNWY3WjFHTENiUUhDOXBLRzFETmJldjNTSW9oOVZSUmdoVjQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiwwFBVV95cUxPQ2VBUkVlOUlaMkRnNXBUMFVEQVlSRjhiRWYtazhMVnJRQWlHLW85dGxTdlN4a0lpdUkyaXFPSE9sQWdUUHdNSUN5c3JIdGRXR2N2RUFweWZpUHh1OG1Pa0hacndGcmh0ajV1Wk5TU25ZT1BzRUhHZklrYXZqdEpHMmFYdlBNOU5pSlEtQlRkRjZfSzhJNjZLZjRmbEFnZUNxNWY3WjFHTENiUUhDOXBLRzFETmJldjNTSW9oOVZSUmdoVjQ%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "Meta rolls out in",
          "original_url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9YMXd4N2x1NTJ6NHVNYVBrMGU2M3pMUTR0OWxSTGpMcVBhWkh4WmZWRHFycVlXYUtYeDhMNHRDZXFzMGFlQVJ2ODFwY1BFVUQ3TUlxTVpMZUV1N3E5N3NnZWk5cEpBTnNVX200cTNBdm1sOHk50gF6QVVfeXFMTXFaeTZVb05qUGtpX2oxTmlUdWRVUTFlei04RXFSWXJ1aFpXUjY5bGg4azF6eUZaSUNMS29kcXZZWDZxVDFNc3FWdmZ0bENhRDZ4SV9nbzVfNUE3TUcta19lRDNYUGp3RE00MFIzSW1QX0E0cnlHbzBFR0E?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMidEFVX3lxTE9YMXd4N2x1NTJ6NHVNYVBrMGU2M3pMUTR0OWxSTGpMcVBhWkh4WmZWRHFycVlXYUtYeDhMNHRDZXFzMGFlQVJ2ODFwY1BFVUQ3TUlxTVpMZUV1N3E5N3NnZWk5cEpBTnNVX200cTNBdm1sOHk50gF6QVVfeXFMTXFaeTZVb05qUGtpX2oxTmlUdWRVUTFlei04RXFSWXJ1aFpXUjY5bGg4azF6eUZaSUNMS29kcXZZWDZxVDFNc3FWdmZ0bENhRDZ4SV9nbzVfNUE3TUcta19lRDNYUGp3RE00MFIzSW1QX0E0cnlHbzBFR0E%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-13 20:05:06"
    },
    {
      "source": "산경e뉴스",
      "title_ko": "[이정윤 칼럼] '거품' AI 전력수요 믿고 원전 짓자는 위험한 도박...텍사스 ‘고객 없는 데이터센터’의 경고",
      "title_en": "",
      "summary_ko": "[이정윤 칼럼] '거품' AI 전력수요 믿고 원전 짓자는 위험한 도박...텍사스 ‘고객 없는 데이터센터’의 경고 산경e뉴스. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. 산경e뉴스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE92cUlIeVB5R2xiNTQ0YnNKOXVCYkdqU0JvU05OYkoxcEJmUU9DcWFFRWs5VDFuYVQ0dVRWUklNS2t5MVhUOGpKajZKRjdaNERzX1pWUEF4Ym1ZYjFQUHBobEhwZVNuclU?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE92cUlIeVB5R2xiNTQ0YnNKOXVCYkdqU0JvU05OYkoxcEJmUU9DcWFFRWs5VDFuYVQ0dVRWUklNS2t5MVhUOGpKajZKRjdaNERzX1pWUEF4Ym1ZYjFQUHBobEhwZVNuclU?oc=5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Sun, 13 Dec 2026 11:01:52 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-13 20:05:06"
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
