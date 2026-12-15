window.__BRIEFING_DATA__ = {
  "metadata": {
    "title": "글로벌 매크로 & 경제 모닝 브리핑",
    "updated_at": "2026-12-16 05:05:39",
    "date_str": "2026년 12월 16일 (수)",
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
      "price": 4.272,
      "previous_close": 4.232,
      "change": 0.04,
      "change_percent": 0.95,
      "display_price": "4.272%",
      "status": "up",
      "history": [
        4.232,
        4.247,
        4.243,
        4.24,
        4.245,
        4.263,
        4.272
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EIRX/",
      "updated_at": "2026-12-15 20:00:41"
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
      "price": 4.839,
      "previous_close": 5.004,
      "change": -0.165,
      "change_percent": -3.3,
      "display_price": "4.839%",
      "status": "down",
      "history": [
        5.004,
        5.004,
        4.937,
        4.929,
        4.883,
        4.859,
        4.839
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETNX/",
      "updated_at": "2026-12-15 20:00:42",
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
      "price": 5.2400002,
      "previous_close": 5.366,
      "change": -0.126,
      "change_percent": -2.35,
      "display_price": "5.240%",
      "status": "down",
      "history": [
        5.366,
        5.367,
        5.312,
        5.303,
        5.267,
        5.242,
        5.24
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETYX/",
      "updated_at": "2026-12-15 20:00:42"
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
      "price": 105.729,
      "previous_close": 104.74,
      "change": 0.989,
      "change_percent": 0.94,
      "display_price": "105.73 pt",
      "status": "up",
      "history": [
        104.74,
        104.65,
        105.67,
        105.51,
        105.92,
        105.729
      ],
      "chart_url": "https://finance.yahoo.com/quote/DX-Y.NYB/",
      "updated_at": "2026-12-15 20:00:42"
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
      "price": 161.772,
      "previous_close": 160.74,
      "change": 1.032,
      "change_percent": 0.64,
      "display_price": "161.77엔",
      "status": "up",
      "history": [
        160.74,
        160.332,
        160.734,
        161.094,
        161.56,
        161.41,
        161.772
      ],
      "chart_url": "https://finance.yahoo.com/quote/JPY%3DX/",
      "updated_at": "2026-12-15 20:00:42"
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
      "price": 3734.2,
      "previous_close": 3797.1,
      "change": -62.9,
      "change_percent": -1.66,
      "display_price": "$3,734.20",
      "status": "down",
      "history": [
        3797.1,
        3801.8,
        3745.8,
        3743.7,
        3689.6,
        3734.2
      ],
      "chart_url": "https://finance.yahoo.com/quote/GC%3DF/",
      "updated_at": "2026-12-15 20:00:42"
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
      "price": 76.03,
      "previous_close": 82.29,
      "change": -6.26,
      "change_percent": -7.61,
      "display_price": "$76.03",
      "status": "down",
      "history": [
        82.29,
        82.01,
        81.91,
        77.2,
        77.52,
        76.03
      ],
      "chart_url": "https://finance.yahoo.com/quote/CL%3DF/",
      "updated_at": "2026-12-15 20:00:42"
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
      "price": 45478.82,
      "previous_close": 50420.13,
      "change": -4941.31,
      "change_percent": -9.8,
      "display_price": "$45,479",
      "status": "down",
      "history": [
        50420.129,
        46876.629,
        46930.445,
        47602.062,
        47585.773,
        45696.641,
        45478.82
      ],
      "chart_url": "https://finance.yahoo.com/quote/BTC-USD/",
      "updated_at": "2026-12-15 20:00:42"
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
      "price": 805.5,
      "previous_close": 24.5,
      "change": 781.0,
      "change_percent": 0.0,
      "display_price": "$805.5B (약 8,055억$)",
      "status": "up",
      "history": [
        319.3,
        301.8,
        823.0,
        811.4,
        18.6,
        24.5,
        805.5
      ],
      "chart_url": "https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance",
      "updated_at": "2026-12-15 20:00:43"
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
      "price": 6945.26,
      "previous_close": 7297.07,
      "change": -351.81,
      "change_percent": -4.82,
      "display_price": "6,945.26",
      "status": "down",
      "history": [
        7222.54,
        7257.08,
        7258.07,
        7046.57,
        7066.17,
        6984.58,
        6945.26
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EGSPC/",
      "updated_at": "2026-12-15 20:00:43"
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
      "price": 25968.18,
      "previous_close": 26895.39,
      "change": -927.21,
      "change_percent": -3.45,
      "display_price": "25,968.18",
      "status": "down",
      "history": [
        26454.18,
        26691.381,
        26852.439,
        25980.119,
        26312.85,
        25951.631,
        25968.18
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ENDX/",
      "updated_at": "2026-12-15 20:00:43"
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
      "price": 8978.423,
      "previous_close": 9362.48,
      "change": -384.057,
      "change_percent": -4.1,
      "display_price": "8,978.42",
      "status": "down",
      "history": [
        8991.85,
        8933.82,
        9228.14,
        8794.95,
        9167.84,
        8886.08,
        8978.423
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ESOX/",
      "updated_at": "2026-12-15 20:00:44"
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
      "price": 24.48,
      "previous_close": 23.26,
      "change": 1.22,
      "change_percent": 5.25,
      "display_price": "24.48",
      "status": "up",
      "history": [
        23.26,
        21.83,
        20.73,
        26.23,
        23.25,
        24.61,
        24.48
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EVIX/",
      "updated_at": "2026-12-15 20:00:44"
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
      "price": 1340.11,
      "previous_close": 1315.91,
      "change": 24.2,
      "change_percent": 1.84,
      "display_price": "1,340.11원",
      "status": "up",
      "history": [
        1315.91,
        1311.71,
        1317.26,
        1317.1,
        1325.91,
        1323.32,
        1340.11
      ],
      "chart_url": "https://finance.yahoo.com/quote/KRW%3DX/",
      "updated_at": "2026-12-15 20:00:44",
      "fx_averages": {
        "avg_1y": 1429.1,
        "avg_3y": 1402.0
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
      "price": 5010.04,
      "previous_close": 5241.55,
      "change": -231.51,
      "change_percent": -4.42,
      "display_price": "5,010.04",
      "status": "down",
      "history": [
        5223.94,
        5328.41,
        5260.88,
        5351.09,
        5064.32,
        5131.24
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKS11/",
      "updated_at": "2026-12-15 20:00:44"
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
      "price": 740.52,
      "previous_close": 711.39,
      "change": 29.13,
      "change_percent": 4.09,
      "display_price": "740.52",
      "status": "up",
      "history": [
        707.27,
        729.53,
        724.63,
        733.78,
        707.88,
        734.17
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKQ11/",
      "updated_at": "2026-12-15 20:00:44"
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
      "updated_at": "2026-12-15 20:00:44"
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
      "updated_at": "2026-12-15 20:00:45"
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
      "price": 119.75,
      "previous_close": 148.08,
      "change": -28.33,
      "change_percent": -19.13,
      "display_price": "$119.75",
      "status": "down",
      "history": [
        144.15,
        146.53,
        150.86,
        142.93,
        142.39,
        139.47,
        119.75
      ],
      "chart_url": "https://finance.yahoo.com/quote/EWY/",
      "updated_at": "2026-12-15 20:00:45"
    }
  ],
  "news": [
    {
      "source": "MarketWatch",
      "title_ko": "The Iran war is costing American families $2,340 each. The 연준(Fed)’s rate hikes could make things worse.",
      "title_en": "The Iran war is costing American families $2,340 each. The Fed’s rate hikes could make things worse.",
      "summary_ko": "The Iran war is costing American families $2,340 each. The 연준(Fed)’s rate hikes could make things worse. MarketWatch. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. MarketWatch뿐만 아니라 CNBC, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxPWkRES3R6OE1KNDFiSGF3dlFMak90Ujl5TFNVN2lsRjRoWVhzQmF5T1JDVzNtbEhmZGJsRjVlZ0IxN2dFaVR4dHJSeGM5TFpwOHdvVU11eEJHTlNKbEU4OGNCZnpYNnZPbXdqaXlGUTZNUl9VRloxMzlQQ2JYRUYzWmtfTUp5V0phVFNHS2RlUzFLakFVU3lGXzFiUjR0cWNHZkZVWUJRb0RrUExDc01wNlJMV3hFaWN2MXZQMUtEVTc5czZiRldVMDI5cVRpLXpCMFdzOFVn?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi1gFBVV95cUxPWkRES3R6OE1KNDFiSGF3dlFMak90Ujl5TFNVN2lsRjRoWVhzQmF5T1JDVzNtbEhmZGJsRjVlZ0IxN2dFaVR4dHJSeGM5TFpwOHdvVU11eEJHTlNKbEU4OGNCZnpYNnZPbXdqaXlGUTZNUl9VRloxMzlQQ2JYRUYzWmtfTUp5V0phVFNHS2RlUzFLakFVU3lGXzFiUjR0cWNHZkZVWUJRb0RrUExDc01wNlJMV3hFaWN2MXZQMUtEVTc5czZiRldVMDI5cVRpLXpCMFdzOFVn%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Sat, 12 Dec 2026 19:50:00 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "J.P. Morgan sees 연준(Fed) rate hikes at next three meetings as inflation persists",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNWkZwc3MzeGxPMldOWGxwZnk4UFBSWGtfVC1pTnBnQXVRZzBrNTBzdGxCc05WSU5KNjVoTk1XSm82Q2UxSms1WnhkT05tTG5xU3JULWRtUTVOSlpmeXgyNTFWRVVOX1BTS3ZNaDZEendqbkJJNXlMSndLb0JiQjJ0dEhnMWs3bm5RX0hDNTZ4SVlaamJTU2ZDZVJ1VG8ycVpNdXR3NFdKMHhDVjdlUWMyWmhwVQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxNWkZwc3MzeGxPMldOWGxwZnk4UFBSWGtfVC1pTnBnQXVRZzBrNTBzdGxCc05WSU5KNjVoTk1XSm82Q2UxSms1WnhkT05tTG5xU3JULWRtUTVOSlpmeXgyNTFWRVVOX1BTS3ZNaDZEendqbkJJNXlMSndLb0JiQjJ0dEhnMWs3bm5RX0hDNTZ4SVlaamJTU2ZDZVJ1VG8ycVpNdXR3NFdKMHhDVjdlUWMyWmhwVQ%3Foc%3D5"
        },
        {
          "source": "MarketWatch",
          "title_ko": "These inflation numbers will be key to the 연준(Fed)’s interest-rate hikes in 2027. Here’s what to know.",
          "original_url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxNZVdGelVUQkZpS3RxYnh4d1JVMmdwOHhjN214NGNFNFBVcHQySjVVaFpaTHRjUmRiZ19zTThvc1NvaGUtd05nN1FIdm5ETWhCYUhGeUQ5MFpzOHFuN3JOLXFrTnRRTHQ0dnNReFFjUUxGeEoxaWRnWHpOal8xS1FzVXF6VWxQTjNGRGNvUkR4N2V0LUdydW9PTUxmbU54WHZCc0MxQlNKRVE4dnZnT09CNkZPLVFnNHNmRnpkaktydFFvZ1FnOENyZzMwdVVHZlBwT2xV?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi0wFBVV95cUxNZVdGelVUQkZpS3RxYnh4d1JVMmdwOHhjN214NGNFNFBVcHQySjVVaFpaTHRjUmRiZ19zTThvc1NvaGUtd05nN1FIdm5ETWhCYUhGeUQ5MFpzOHFuN3JOLXFrTnRRTHQ0dnNReFFjUUxGeEoxaWRnWHpOal8xS1FzVXF6VWxQTjNGRGNvUkR4N2V0LUdydW9PTUxmbU54WHZCc0MxQlNKRVE4dnZnT09CNkZPLVFnNHNmRnpkaktydFFvZ1FnOENyZzMwdVVHZlBwT2xV%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "Analysis: Everyone expects the 연준(Fed) to hold rates in October. Kevin Warsh could surprise us all",
          "original_url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxNZFl6VlNnRU5TX2V4NEx3eEEwWDhfZGMxS3FsUVd2Z0FMZzJLcnNfOEQ1Z2xxYmc5Nk1SYVNFQkhQeFZiX21fdFJTOWZ4aEhvTU1mQTRIdEFYMms2Q093RS0xMURjb3RwTVNfQXp0cVhjTHpGUEdENzBHeERCYW84dnRkRE1DVjRuTXo5c3M5aEkzOXNkMnlFX9IBngFBVV95cUxQUjQ0SjZBMDNsSDI4cDdJVTgtUFlVdnlhQXN4ZjViU2R2bWdobHQ4RDM2cDVIc1J5RGJwOXZsNnRUQTh6QkFyVEFjbUc0blFvNUE4M2tZN1NnRTJhbnVLa1AxYkk3R0xCTUpQN1dRV0dNckx2NzFXZktaLW1QOXlCMVJmN1FfWjJNZmJma3hQcGZvQUF6NkNaZGwySWtmQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMimAFBVV95cUxNZFl6VlNnRU5TX2V4NEx3eEEwWDhfZGMxS3FsUVd2Z0FMZzJLcnNfOEQ1Z2xxYmc5Nk1SYVNFQkhQeFZiX21fdFJTOWZ4aEhvTU1mQTRIdEFYMms2Q093RS0xMURjb3RwTVNfQXp0cVhjTHpGUEdENzBHeERCYW84dnRkRE1DVjRuTXo5c3M5aEkzOXNkMnlFX9IBngFBVV95cUxQUjQ0SjZBMDNsSDI4cDdJVTgtUFlVdnlhQXN4ZjViU2R2bWdobHQ4RDM2cDVIc1J5RGJwOXZsNnRUQTh6QkFyVEFjbUc0blFvNUE4M2tZN1NnRTJhbnVLa1AxYkk3R0xCTUpQN1dRV0dNckx2NzFXZktaLW1QOXlCMVJmN1FfWjJNZmJma3hQcGZvQUF6NkNaZGwySWtmQQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:01:12"
    },
    {
      "source": "MarketWatch",
      "title_ko": "The 연준(Fed) is expected to hike rates this month. Should you try for a mortgage ahead of that?",
      "title_en": "The Fed is expected to hike rates this month. Should you try for a mortgage ahead of that?",
      "summary_ko": "The 연준(Fed) is expected to hike rates this month. Should you try for a mortgage ahead of that? MarketWatch. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. MarketWatch뿐만 아니라 MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxPbjRMaG1pRGlncUVzekRpWkNJMGdORi1BSEdvYTRoX2FFM3J3b2lJUTdBNzc5X3JnZHdneGFmYmdGS3psaktCc0I5SG9zOUxnNUItbHVScGhaMlVkRE9iWHhCLVN2SGJTeEVjdDNWc1Q4ZmIzUmpwalFFS0RKd0pMeUlaRFVDQkt3dUVhQmlpYk56b2hTRHFqX05vdVdqUFMzR202RG5SWXFBSWRCZFNTVWZlR1phUnd2Mkl1bS16cXhvbC1ZUEU5cFNfTQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiywFBVV95cUxPbjRMaG1pRGlncUVzekRpWkNJMGdORi1BSEdvYTRoX2FFM3J3b2lJUTdBNzc5X3JnZHdneGFmYmdGS3psaktCc0I5SG9zOUxnNUItbHVScGhaMlVkRE9iWHhCLVN2SGJTeEVjdDNWc1Q4ZmIzUmpwalFFS0RKd0pMeUlaRFVDQkt3dUVhQmlpYk56b2hTRHFqX05vdVdqUFMzR202RG5SWXFBSWRCZFNTVWZlR1phUnd2Mkl1bS16cXhvbC1ZUEU5cFNfTQ%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Fri, 04 Dec 2026 08:00:00 GMT",
      "related_articles": [
        {
          "source": "MarketWatch",
          "title_ko": "Amid the 연준(Fed)’s recent 금리 인상, here are the 10 best savings accounts — earn up to 4.6%",
          "original_url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxORXJrSlVLOUEtRkNINjdWcHpwc0kwLUFvVjBkbFQybkQ1bGFWMXNBQ1ZwUTVzOHRRR0VVSXNuR0loM3FTV2FxX1h6OE8wSjJnWEItNGUxU2lmVDRUY281Tld3RmRVV3FyOFJFb1lEX2xvYXZnQ19KMERsRTJYTFo2SjFpVTdTLXJJY1FiUk5OZXBaOERHbjNfOEV5XzZfS1NOU1d1YXlCbWg5S0g3NG8yWWt5cHBXeFREX0ZpM19GT2ZaXzU4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixAFBVV95cUxORXJrSlVLOUEtRkNINjdWcHpwc0kwLUFvVjBkbFQybkQ1bGFWMXNBQ1ZwUTVzOHRRR0VVSXNuR0loM3FTV2FxX1h6OE8wSjJnWEItNGUxU2lmVDRUY281Tld3RmRVV3FyOFJFb1lEX2xvYXZnQ19KMERsRTJYTFo2SjFpVTdTLXJJY1FiUk5OZXBaOERHbjNfOEV5XzZfS1NOU1d1YXlCbWg5S0g3NG8yWWt5cHBXeFREX0ZpM19GT2ZaXzU4%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:01:23"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Traders Trim South Africa 금리 인상 Bets on Mixed Inflation Data",
      "title_en": "Traders Trim South Africa Rate Hike Bets on Mixed Inflation Data",
      "summary_ko": "Traders Trim South Africa 금리 인상 Bets on Mixed Inflation Data Bloomberg.com. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxPM0J0bi1tall3X0MwbDRFS3VFNUxZYlZJTERTWHBSdl95V3lNWVgwMkRHOHhsNlJHM2R5cmFfRzdHUlhYT2VmeVFmWTJWaDN2clkyQlBXVmhpX0Q0RURJVTNsNDZXUlBGeG5FUmxtdWlxRTZKSWM2M1U0US1tNkRBbDhUX0toVGk3Y09zR18xMnJzQ0tIaEY4RnlrbllyVzk1YU82bThqMFRLV3Zxb2V2R294TQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxPM0J0bi1tall3X0MwbDRFS3VFNUxZYlZJTERTWHBSdl95V3lNWVgwMkRHOHhsNlJHM2R5cmFfRzdHUlhYT2VmeVFmWTJWaDN2clkyQlBXVmhpX0Q0RURJVTNsNDZXUlBGeG5FUmxtdWlxRTZKSWM2M1U0US1tNkRBbDhUX0toVGk3Y09zR18xMnJzQ0tIaEY4RnlrbllyVzk1YU82bThqMFRLV3Zxb2V2R294TQ%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 15 Dec 2026 09:42:57 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "India's inflation stays above tolerance band, backing RBI’s steep 금리 인상",
          "original_url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxQNzhiUHVDYjc5QXhaUUt1Z3FWN2hFWEJnVVlOWDdycFluN05weEdadmNlNDM0X3F0SXpjTWI4Y3I1N0ZTZi1zWUhCV1JQTjNmVloxY1VmdFNQX0hGQnJ1U2R6NDh5YWRKUGdvSjYwN1FoRGp3cU9VeS1raDRaNHk1c3JDZzdvSUdHMWZDNHo0bldLWkFBQXp3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMilwFBVV95cUxQNzhiUHVDYjc5QXhaUUt1Z3FWN2hFWEJnVVlOWDdycFluN05weEdadmNlNDM0X3F0SXpjTWI4Y3I1N0ZTZi1zWUhCV1JQTjNmVloxY1VmdFNQX0hGQnJ1U2R6NDh5YWRKUGdvSjYwN1FoRGp3cU9VeS1raDRaNHk1c3JDZzdvSUdHMWZDNHo0bldLWkFBQXp3%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Bank of Korea sees lingering inflation risks despite split on 금리 인상 pace, minutes show",
          "original_url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxOMUkwWmcyczFackZxMDNyS2hxQ2pvZmJ3Tk5oNWlFa0dlUVZEV3YyTWU1M2p3dDFxcGVrUThQT2ZneGV6YVVLVXdfclVubHVyLUdwcmxhQ293bEdzVUtGanc2X1VZZHh3bXA2Qkh4dDFZVktWSzFYMnFnVWRRek1oZUw4U3FrUno0RkxpTzl3d3NPSTlRdzRIVXhIRDFnRjhPSUhad1lVdVlEZS1xYTJQamgwNGdGZl9hZXJvOEpVMGJWdjY2di1wTndnRkpyUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMizgFBVV95cUxOMUkwWmcyczFackZxMDNyS2hxQ2pvZmJ3Tk5oNWlFa0dlUVZEV3YyTWU1M2p3dDFxcGVrUThQT2ZneGV6YVVLVXdfclVubHVyLUdwcmxhQ293bEdzVUtGanc2X1VZZHh3bXA2Qkh4dDFZVktWSzFYMnFnVWRRek1oZUw4U3FrUno0RkxpTzl3d3NPSTlRdzRIVXhIRDFnRjhPSUhad1lVdVlEZS1xYTJQamgwNGdGZl9hZXJvOEpVMGJWdjY2di1wTndnRkpyUQ%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Riksbank Set to Keep February 금리 인상 in Play: Decision Guide",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOc1ctd2dqRDBwcW96ZjdCZVA1Y1FwM215Y0kyMlEydnhjelo0OU1NUDNzY2RJbHJNajBoWllUSEJpNlgySU1WWDA5SzN1X1Fmb2RLVkh4Y192RV84SzlaSFZmcW8wb0E2S2x3bG5PWUNLNnNNTGRTUF81YWpoUmw4X1lTLS11ZHhzTXA1dldLZ0ZZcTNsTmlhNnhYd1daZWdVYV8zVFkyMTJCMkxPTzV0aDN3cw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxOc1ctd2dqRDBwcW96ZjdCZVA1Y1FwM215Y0kyMlEydnhjelo0OU1NUDNzY2RJbHJNajBoWllUSEJpNlgySU1WWDA5SzN1X1Fmb2RLVkh4Y192RV84SzlaSFZmcW8wb0E2S2x3bG5PWUNLNnNNTGRTUF81YWpoUmw4X1lTLS11ZHhzTXA1dldLZ0ZZcTNsTmlhNnhYd1daZWdVYV8zVFkyMTJCMkxPTzV0aDN3cw%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "연준(Fed)’s Musalem Says a ‘Few More’ Rate Hikes Needed to Tame Prices",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOUkZfU3pVTUhWUk90SHhnaWo0cWlCWWxyRFlKVi0tWEtLYTgwVmpzLVVoTmtMNW8wal9wUlFweHRpXzNyUWpNNWVYVXVsS3JTOWVPUy03cjlMX0ZrYWhua2NIdi0zVXhpUzdmUUxHU3BSYzFaUXpzdGVPYk1VU2tjckJSN3E5bWNWaGVwSkdwb2hIT0NvUFFEdmQwSFk1bFg1U3E0RTB0Rk0wdWMxWDA5VDNvWQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxOUkZfU3pVTUhWUk90SHhnaWo0cWlCWWxyRFlKVi0tWEtLYTgwVmpzLVVoTmtMNW8wal9wUlFweHRpXzNyUWpNNWVYVXVsS3JTOWVPUy03cjlMX0ZrYWhua2NIdi0zVXhpUzdmUUxHU3BSYzFaUXpzdGVPYk1VU2tjckJSN3E5bWNWaGVwSkdwb2hIT0NvUFFEdmQwSFk1bFg1U3E0RTB0Rk0wdWMxWDA5VDNvWQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:01:44"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Gold Holds Drop on Buoyant Dollar and Bets for More Rate Hikes",
      "title_en": "Gold Holds Drop on Buoyant Dollar and Bets for More Rate Hikes",
      "summary_ko": "Gold Holds Drop on Buoyant Dollar and Bets for More Rate Hikes Bloomberg.com. 중앙은행 통화정책 기조 및 글로벌 잉여 유동성 흐름의 변화를 나타내는 주요 매크로 시그널입니다. Bloomberg뿐만 아니라 Reuters, Wall Street Journal 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNWU12VWUxZ3ozTWVtckJWWThVNWJQbXdYTERrQUNUdHZJMFNZTnd2Q1gwNFhESE5LQlNqMlBybUZOaXAwRzZubXo4bDZfdERweUhsNmdOTFd0MUVvSFNfeExqSFlVcmVrS0doNkh4QjJBeXpuaHkySnFUSGZMTTdvVWFnTnI3Z0o2alktLV9sQnIwTUdfWlFLMzZlbkxwWi1idDRvZFhTYXlMOFZLQXQ2cUlyRQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxNWU12VWUxZ3ozTWVtckJWWThVNWJQbXdYTERrQUNUdHZJMFNZTnd2Q1gwNFhESE5LQlNqMlBybUZOaXAwRzZubXo4bDZfdERweUhsNmdOTFd0MUVvSFNfeExqSFlVcmVrS0doNkh4QjJBeXpuaHkySnFUSGZMTTdvVWFnTnI3Z0o2alktLV9sQnIwTUdfWlFLMzZlbkxwWi1idDRvZFhTYXlMOFZLQXQ2cUlyRQ%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 15 Dec 2026 04:14:00 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "Gold falls on dollar strength, higher energy prices stir hawkish 연준(Fed) bets",
          "original_url": "https://news.google.com/rss/articles/CBMilgFBVV95cUxNSXRObjVLaVl3djVRaFFNb2tlNm1ZM0hCNF9QN05aRVo4dk9FRGJlSmw2c3JqVUpuQzNzRUJyLVBmb3hTZzA4WkxqWEhDS0pOZjJoZXhJRU9SbDNaTVRwYjU1dUFnTEpobWl1WGtsWnJITEx1d1kweDBoSlFyanJTa0NYdGcyRUdteWZtNW1WMTdKcTBOenc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMilgFBVV95cUxNSXRObjVLaVl3djVRaFFNb2tlNm1ZM0hCNF9QN05aRVo4dk9FRGJlSmw2c3JqVUpuQzNzRUJyLVBmb3hTZzA4WkxqWEhDS0pOZjJoZXhJRU9SbDNaTVRwYjU1dUFnTEpobWl1WGtsWnJITEx1d1kweDBoSlFyanJTa0NYdGcyRUdteWZtNW1WMTdKcTBOenc%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Gold Steadies as Focus Turns to 미국 연방준비제도(연준)’s Rate",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPdjBpQWk2QUphMUdqWTRIQVNUSExIRXQ1VXJFSy1fMXRIeTZsODZDMjA2V001b1ctdzk2U3FWYXE4X3phV3pjcXoyTExHUjQ5SE1XWmFQWExRMXhJak5QWnpvOV9WYlR4UkF6bF9Tc253cjUzbXhXRlhFRE9weV9EOWZScDUxQ2JqRWdjRlJsdlpTWkxlU1BIUHdwMjhLYnFsM3VnSHVOOHptZ0JKZERyaGlvYXZPZw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxPdjBpQWk2QUphMUdqWTRIQVNUSExIRXQ1VXJFSy1fMXRIeTZsODZDMjA2V001b1ctdzk2U3FWYXE4X3phV3pjcXoyTExHUjQ5SE1XWmFQWExRMXhJak5QWnpvOV9WYlR4UkF6bF9Tc253cjUzbXhXRlhFRE9weV9EOWZScDUxQ2JqRWdjRlJsdlpTWkxlU1BIUHdwMjhLYnFsM3VnSHVOOHptZ0JKZERyaGlvYXZPZw%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "U.S. 미 국채/재무부 수익률(금리) Spread Narrows to Two",
          "original_url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxNdFpLSko1elFWcGx0Z2FKazVaWl9ad1FuMWhwaE9oclFaQzUtSkdudXhSUXR1eGl5SlkyUHRESzlBcFhaY0VicWViX09oLVlGNWVjQmpNNnA4Vk5qWGFuc2FyZ0lHSjRwQ0FGbGVTWWdYMEx2UzRwTkNVMHVoUHBQUk8yZERZNGhEZHgzV2RTbTVxWDVLSEhkQUhJQ3NHWVY2aDUxaTc0bkJ4eEdwN1p1WXU4emNBWWNLQVR4SjNwOA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivwFBVV95cUxNdFpLSko1elFWcGx0Z2FKazVaWl9ad1FuMWhwaE9oclFaQzUtSkdudXhSUXR1eGl5SlkyUHRESzlBcFhaY0VicWViX09oLVlGNWVjQmpNNnA4Vk5qWGFuc2FyZ0lHSjRwQ0FGbGVTWWdYMEx2UzRwTkNVMHVoUHBQUk8yZERZNGhEZHgzV2RTbTVxWDVLSEhkQUhJQ3NHWVY2aDUxaTc0bkJ4eEdwN1p1WXU4emNBWWNLQVR4SjNwOA%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:02:02"
    },
    {
      "source": "Reuters",
      "title_ko": "연준(Fed) 금리 인상 seen next week, with two on tap in 2027",
      "title_en": "Fed rate hike seen next week, with two on tap in 2027",
      "summary_ko": "연준(Fed) 금리 인상 seen next week, with two on tap in 2027 Reuters. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 CNBC, MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiigFBVV95cUxQbmR0bU1XcFhZTEdVbG1mMU9JSlJieDRSR3VHVUs5X2tQYXNBM2JXS0FLdk5mVDBpRklrRnFpcVFUcDdQY1lwMEo0WGpyeGZiSmFpZWkxd2JKM084QUdnd3gzUnVoNWFoVE1Xdjd1MTJIR2tHcUUtNlFsQlUyYlVUWktOY25BRTNDNHc?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiigFBVV95cUxQbmR0bU1XcFhZTEdVbG1mMU9JSlJieDRSR3VHVUs5X2tQYXNBM2JXS0FLdk5mVDBpRklrRnFpcVFUcDdQY1lwMEo0WGpyeGZiSmFpZWkxd2JKM084QUdnd3gzUnVoNWFoVE1Xdjd1MTJIR2tHcUUtNlFsQlUyYlVUWktOY25BRTNDNHc%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Fri, 04 Dec 2026 08:00:00 GMT",
      "related_articles": [
        {
          "source": "MarketWatch",
          "title_ko": "Amid the recent 연준(Fed) 금리 인상, this is the No. 1 CD of December 2026",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxQUDNsV0Fmd0NhWjFvWVhKQWl4bTNVc0pJdVZNdWphbHoyUXhpNlV0Z0NrcHlyYVBWc2xIMjJBd1gyNHAwSDJwQmdneWwxTDJBaFZkYzNlMVY1Q09jT2NYZURab2UwTE5wVEllS016aTlPcER4VG0yYkhYVDdXOUdWWmt0bnFKa0NYTGVmZlJGbTU3Qk52Z0YzcjRNUW1HXzNEY2RDSXhEVlZzcTFSN1dYT0FVYnA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxQUDNsV0Fmd0NhWjFvWVhKQWl4bTNVc0pJdVZNdWphbHoyUXhpNlV0Z0NrcHlyYVBWc2xIMjJBd1gyNHAwSDJwQmdneWwxTDJBaFZkYzNlMVY1Q09jT2NYZURab2UwTE5wVEllS016aTlPcER4VG0yYkhYVDdXOUdWWmt0bnFKa0NYTGVmZlJGbTU3Qk52Z0YzcjRNUW1HXzNEY2RDSXhEVlZzcTFSN1dYT0FVYnA%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "연준(Fed) rate hikes are coming, but not this week: CNBC survey",
          "original_url": "https://news.google.com/rss/articles/CBMiigFBVV95cUxPemFCemhRSnI2LTdtSk9nOGRqR3IyQVotVHh4YzEwZzJld3dqNTM4TmRpbHJZSlVRZWZlX0JJYzAtODd1a0lyVlVETlRkbmtWOHpZbzc0eXo2VUFBTzdZZ1ZrWFhKaklMN1JQcmNhaEpEVEpNa0JPRllsdUN0cU9kc1NLM3J0eHpLWHfSAY8BQVVfeXFMTml6aGtHdzhmakJjT00ya2VsRkpBbFpXNDU0YUFmQU96TFRvSFhMWDJhS1RkWG1yNjdWOW1zQTFEV1M3eEg3VEx6ZTM4Z1lSWEZxcnJ6ckQ5Skt2V1hLYUNkX1lZM2R0dklVaHd6dGdSR2lhZEhXVlA4MEphQ0lSTjBSeHp3M0IwMnc5eFhTelk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiigFBVV95cUxPemFCemhRSnI2LTdtSk9nOGRqR3IyQVotVHh4YzEwZzJld3dqNTM4TmRpbHJZSlVRZWZlX0JJYzAtODd1a0lyVlVETlRkbmtWOHpZbzc0eXo2VUFBTzdZZ1ZrWFhKaklMN1JQcmNhaEpEVEpNa0JPRllsdUN0cU9kc1NLM3J0eHpLWHfSAY8BQVVfeXFMTml6aGtHdzhmakJjT00ya2VsRkpBbFpXNDU0YUFmQU96TFRvSFhMWDJhS1RkWG1yNjdWOW1zQTFEV1M3eEg3VEx6ZTM4Z1lSWEZxcnJ6ckQ5Skt2V1hLYUNkX1lZM2R0dklVaHd6dGdSR2lhZEhXVlA4MEphQ0lSTjBSeHp3M0IwMnc5eFhTelk%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:02:16"
    },
    {
      "source": "Reuters",
      "title_ko": "Foreign outflows hit Asian stocks as Iran war drives oil shock fears",
      "title_en": "Foreign outflows hit Asian stocks as Iran war drives oil shock fears",
      "summary_ko": "Foreign outflows hit Asian stocks as Iran war drives oil shock fears Reuters. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Reuters뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
        }
      ],
      "crawled_at": "2026-12-15 20:02:27"
    },
    {
      "source": "Reuters",
      "title_ko": "US 미 국채/재무부 chief Bessent moved to military base after Iranian threats, sources say",
      "title_en": "US Treasury chief Bessent moved to military base after Iranian threats, sources say",
      "summary_ko": "US 미 국채/재무부 chief Bessent moved to military base after Iranian threats, sources say Reuters. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. Reuters뿐만 아니라 CNBC, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxPT3lYOEw5X1FaSkpweDhiUmp3d0QybFR3ZU4xRl8wYXRRMS1CbzFFWENqLXNBVDZhOHBvSHdXSFh3NW5oNXEyUjRfWmFMT0g1bkV2NXRWWDc5UUpsaXVWLWxwQ0RLSkRkTW5jSWlkQ1p1dzFRa2pySzFVTklVb0k3TFo1bmZPb0lZTXVId1oyN2hCZGxkRmZua2R1ay1LN3VkNE1zb1FFNHUwNGNwSlBVdE5aMzFocFlGWTNINElWV3BvY21lOWRNTmxaNHB2dw?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMizgFBVV95cUxPT3lYOEw5X1FaSkpweDhiUmp3d0QybFR3ZU4xRl8wYXRRMS1CbzFFWENqLXNBVDZhOHBvSHdXSFh3NW5oNXEyUjRfWmFMT0g1bkV2NXRWWDc5UUpsaXVWLWxwQ0RLSkRkTW5jSWlkQ1p1dzFRa2pySzFVTklVb0k3TFo1bmZPb0lZTXVId1oyN2hCZGxkRmZua2R1ay1LN3VkNE1zb1FFNHUwNGNwSlBVdE5aMzFocFlGWTNINElWV3BvY21lOWRNTmxaNHB2dw%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 11 Nov 2026 08:00:00 GMT",
      "related_articles": [
        {
          "source": "CNBC",
          "title_ko": "미 국채/재무부 수익률(금리) slide as surge to multiyear highs cools",
          "original_url": "https://news.google.com/rss/articles/CBMieEFVX3lxTE5JN3hlTGd4VlZhb0g2Y1AzdHJ3ZVZYOHJ3UDI3X1NpekdCemxHTlpsbVl2NUxLTmdUU2dmTFB2QlFWQmJXN2syaVh3OHdMR294SzRUMUhzRktsbk50UG9JMks1dWZqQldIYmllQUpyWjhHRFZERVVhVtIBfkFVX3lxTFBiS2VYTXRVaXVCQXUzd0VTNXZSYXQxRWl5V18xSXVlZVBXeEdjMkIwWGloZlVKalh5SjU2RmF3dGxfNEpzd05SMjczOXNmQTFZTGloaUdOdzAxMVRuWXc1ME9mb0RCYThITTZrQnNKM3NuQ1NKUDBsY1lEVU1PUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMieEFVX3lxTE5JN3hlTGd4VlZhb0g2Y1AzdHJ3ZVZYOHJ3UDI3X1NpekdCemxHTlpsbVl2NUxLTmdUU2dmTFB2QlFWQmJXN2syaVh3OHdMR294SzRUMUhzRktsbk50UG9JMks1dWZqQldIYmllQUpyWjhHRFZERVVhVtIBfkFVX3lxTFBiS2VYTXRVaXVCQXUzd0VTNXZSYXQxRWl5V18xSXVlZVBXeEdjMkIwWGloZlVKalh5SjU2RmF3dGxfNEpzd05SMjczOXNmQTFZTGloaUdOdzAxMVRuWXc1ME9mb0RCYThITTZrQnNKM3NuQ1NKUDBsY1lEVU1PUQ%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Bessent's Plans to Rein In US Deficit Met With Skepticism",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxNUXNIa0NyX0tHTXRKVHZoUlpGYW41c2ZxNk9UelVjNWtWUzFERzJsUlB3bkdCb3NsUUdQTFVZSzBIcnVqN1JUZ2dGbEVyN2N6Y3hZY3hOd1BQQ3BoOTBXaTVNV1dJLVl4Ni1qenVtWFJ0aXcxSnlvZHJfaW8xNzVGRzJhMHpSVkpLLWpKTGpWb2lDWjRJRGwxTy1sSmdqUHdhVE5QbkVSYlFwVmlfdzFXU2hONkgxQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxNUXNIa0NyX0tHTXRKVHZoUlpGYW41c2ZxNk9UelVjNWtWUzFERzJsUlB3bkdCb3NsUUdQTFVZSzBIcnVqN1JUZ2dGbEVyN2N6Y3hZY3hOd1BQQ3BoOTBXaTVNV1dJLVl4Ni1qenVtWFJ0aXcxSnlvZHJfaW8xNzVGRzJhMHpSVkpLLWpKTGpWb2lDWjRJRGwxTy1sSmdqUHdhVE5QbkVSYlFwVmlfdzFXU2hONkgxQQ%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Bessent Becomes Most Interventionist 미 국채/재무부 Chief in Decades",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxQQ0dQbnREekdKc3V2UjZiMzF5ZGRmMVhZWU5mdVNoNjNNdDFFLXdxQmFiSTA1YlhEM0ZCWk1wbk5ObjY2TnYzVXluT3RSdG1zWnpjRXZtMW1pSlg3ZTBaZG5WdVNmSEdxREdfeWlNY1p2NGZaUENpMTFPOThNUFp2ZFR6NVFVTHpwV3o4WWhiM1NVa2syZVl1VkdkQTJuaXVJOE5LeEtrbXFuWW1feW1VbG9xTQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxQQ0dQbnREekdKc3V2UjZiMzF5ZGRmMVhZWU5mdVNoNjNNdDFFLXdxQmFiSTA1YlhEM0ZCWk1wbk5ObjY2TnYzVXluT3RSdG1zWnpjRXZtMW1pSlg3ZTBaZG5WdVNmSEdxREdfeWlNY1p2NGZaUENpMTFPOThNUFp2ZFR6NVFVTHpwV3o4WWhiM1NVa2syZVl1VkdkQTJuaXVJOE5LeEtrbXFuWW1feW1VbG9xTQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "EXCLUSIVE: US 미 국채/재무부's Bessent to skip IMF",
          "original_url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxPS0Fvek5PSXlPRmt0Z3pZd2JXcHpwcC1VSkNUdFRKRFVvNkFpNEJtMXJkd3JSSk9BMmV1aXdLRlBnTjNGMXdxaFl3M0NXc0VlTV8yT3VjMHA2b3pRekZXblctZUVfeGtXNm1zUHBsWTBIMzgwV2xCU01ndm9NWWRwMXYzSy0zNFJvUERHUUNvVll3QktBYmdNN2dnYTh4ZlVOeVk1SElVUlFqVjBpdVhyTzJR?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisgFBVV95cUxPS0Fvek5PSXlPRmt0Z3pZd2JXcHpwcC1VSkNUdFRKRFVvNkFpNEJtMXJkd3JSSk9BMmV1aXdLRlBnTjNGMXdxaFl3M0NXc0VlTV8yT3VjMHA2b3pRekZXblctZUVfeGtXNm1zUHBsWTBIMzgwV2xCU01ndm9NWWRwMXYzSy0zNFJvUERHUUNvVll3QktBYmdNN2dnYTh4ZlVOeVk1SElVUlFqVjBpdVhyTzJR%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:02:49"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Here’s How Much You’re Paying for Trump’s Tariffs and Iran War",
      "title_en": "Here’s How Much You’re Paying for Trump’s Tariffs and Iran War",
      "summary_ko": "Here’s How Much You’re Paying for Trump’s Tariffs and Iran War Bloomberg. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Bloomberg뿐만 아니라 Bloomberg, Wall Street Journal 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxPZDBvaXE2U0Q5QTlPTUJTZnNPUnNZakNvVlB0QWgtbURJSDhJNUZzdzZRSUs0MGN0dmpBY0tnN2NSUDV4ZkV2NkZ2X28xSTVjQ1hiTU9SUEpqQnphUUhXMktXYUhFV2EwMkQwWF8xTHV2NWZDRkw0V1J6UzdWU2NiT2tyN2wyMWYzM0R6SzUzaUVHZHNyQlhjSEFiQ3lrdUp5Wlh3SUtR?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipgFBVV95cUxPZDBvaXE2U0Q5QTlPTUJTZnNPUnNZakNvVlB0QWgtbURJSDhJNUZzdzZRSUs0MGN0dmpBY0tnN2NSUDV4ZkV2NkZ2X28xSTVjQ1hiTU9SUEpqQnphUUhXMktXYUhFV2EwMkQwWF8xTHV2NWZDRkw0V1J6UzdWU2NiT2tyN2wyMWYzM0R6SzUzaUVHZHNyQlhjSEFiQ3lrdUp5Wlh3SUtR%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 29 Oct 2026 07:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "US, Vietnam Reach Trade Deal Cutting Tariffs on American Goods",
          "original_url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxPWnFJbXNRUDI2Vl9tS0NZQW5rTUNsSnVRYjVicVYycm9VMmx3SjllNDNyZ2lPRXdydEpjcFU4eHIxM0J5OGEyODRmOTJuMXF6bDJULVhuUjl4V1d2S1BJXzNwZENxY0Z1V2MwMkxlNlIwVFd6VUxhMnJmY0tReTJZZHNqd2JKazlveWdsM2xUTncyVkNxc01PLTJzWlZsS2ZoV2J2a3ZfU3Y1VmREMUtVaV9n?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisgFBVV95cUxPWnFJbXNRUDI2Vl9tS0NZQW5rTUNsSnVRYjVicVYycm9VMmx3SjllNDNyZ2lPRXdydEpjcFU4eHIxM0J5OGEyODRmOTJuMXF6bDJULVhuUjl4V1d2S1BJXzNwZENxY0Z1V2MwMkxlNlIwVFd6VUxhMnJmY0tReTJZZHNqd2JKazlveWdsM2xUTncyVkNxc01PLTJzWlZsS2ZoV2J2a3ZfU3Y1VmREMUtVaV9n%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Tracking Trump’s Tariffs Across the Global Economy",
          "original_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE44cWRvMnZYODk0SmduSElrclpzbDRtOF80VHhJRGpiWDJHTGJxNXM4TjEteEhqWGhGaGFPd3ZXWGE0cnFHQzBLdVhha2J3UXZWZkRwUENCMkduUENkb2w3WWd5VzZmLU14?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiaEFVX3lxTE44cWRvMnZYODk0SmduSElrclpzbDRtOF80VHhJRGpiWDJHTGJxNXM4TjEteEhqWGhGaGFPd3ZXWGE0cnFHQzBLdVhha2J3UXZWZkRwUENCMkduUENkb2w3WWd5VzZmLU14%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "Warsh’s Old Forecasts Show How He Formed His Views on Inflation",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPbFhYSmhyVUlMbWNjakhBazJaZGJLQU4zbUsyWXJCMmJORTJJQUhSZ3RleVh6bWR0WjRtZzNyQzdEanJjOU9Fai1Gd2Q0VVVqeHZRazNXZ3V2Y0J6NW94akkxNUhXUnFmdXBWSHBiME5hSFFNQ3M1dkJsMy10Z3BZR1dKZUFOSDgyeWNqSEZxR3pDOEVfZnotWXJvRnQ2M2VNd3lya0ktM3N2NjlhVlg4bWd4VWN2Zw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxPbFhYSmhyVUlMbWNjakhBazJaZGJLQU4zbUsyWXJCMmJORTJJQUhSZ3RleVh6bWR0WjRtZzNyQzdEanJjOU9Fai1Gd2Q0VVVqeHZRazNXZ3V2Y0J6NW94akkxNUhXUnFmdXBWSHBiME5hSFFNQ3M1dkJsMy10Z3BZR1dKZUFOSDgyeWNqSEZxR3pDOEVfZnotWXJvRnQ2M2VNd3lya0ktM3N2NjlhVlg4bWd4VWN2Zw%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Jensen Huang Puts Dario Amodei in a Tough Spot",
          "original_url": "https://news.google.com/rss/articles/CBMiwgFBVV95cUxQc3pXMGtHNVV5WVFvZHFSNWx0QWVBYmlCRjdMZF9NRktsbmNKQW52cC1ieDhIaHJIMHFfbVY2VTIycW9Jc0NYa1pHLXFaRlZ5NUp3YXRJMjllRi1WZlp5OWJTaU9EYnVoX0Z0NDhqcHk0WTZ0OXZuOVNhQV9ZV011aEFENUxUeVBVMkczNXNEODF6SWdERXZIMnZmNFlyZW1RdVJJS1FQcjduMzJNYmtqTUc2d2E3cVc5MkpqWmJBc1pDZw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiwgFBVV95cUxQc3pXMGtHNVV5WVFvZHFSNWx0QWVBYmlCRjdMZF9NRktsbmNKQW52cC1ieDhIaHJIMHFfbVY2VTIycW9Jc0NYa1pHLXFaRlZ5NUp3YXRJMjllRi1WZlp5OWJTaU9EYnVoX0Z0NDhqcHk0WTZ0OXZuOVNhQV9ZV011aEFENUxUeVBVMkczNXNEODF6SWdERXZIMnZmNFlyZW1RdVJJS1FQcjduMzJNYmtqTUc2d2E3cVc5MkpqWmJBc1pDZw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:03:10"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Qatar Has Widest Deficit in a Decade as Hormuz Ties Up Gas Trade",
      "title_en": "Qatar Has Widest Deficit in a Decade as Hormuz Ties Up Gas Trade",
      "summary_ko": "Qatar Has Widest Deficit in a Decade as Hormuz Ties Up Gas Trade Bloomberg. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxNR2lxbV9QaFNwYVZia0puRm9FTl9uUFV0Q3RWc0RYS3ZkUVdTaWo1ZkwxZGt1Rmpac3cxVHFEbjBBWERPVTByUTMwZ0gxQ1hkQmNaZG9aMnNJemY1TENfRjE1WjRpN2lXOG1SSjhuNmRZZS00bnVNeFgtUEk2TWpoR0w4cWM5UGVsNVpwdV9odHZvcV9QeWw1QWxyLXE4bVJnMFF0ZDNmWm1kaHlYaW9XaVFoWXhOdw?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxNR2lxbV9QaFNwYVZia0puRm9FTl9uUFV0Q3RWc0RYS3ZkUVdTaWo1ZkwxZGt1Rmpac3cxVHFEbjBBWERPVTByUTMwZ0gxQ1hkQmNaZG9aMnNJemY1TENfRjE1WjRpN2lXOG1SSjhuNmRZZS00bnVNeFgtUEk2TWpoR0w4cWM5UGVsNVpwdV9odHZvcV9QeWw1QWxyLXE4bVJnMFF0ZDNmWm1kaHlYaW9XaVFoWXhOdw%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 08 Sep 2026 07:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Qatar Energy Chief Says Bessent ‘Wrong’ About Hormuz Future",
          "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxOMXBsLWRYS0lhdGFNQkNoeW5EVEpxT1dITm9PQmxWMmRnamZUR3dKRUNtREZLYm91OXZ0SnZYUnM1RnZtSDJCZ1ktdklSN0lER05DLXg2Q1g1RW5sd0hQV2I0endqZzZGdFNhWXAtbGFOSUNaYnhrSW5RZ0FFekt6MUoxWlRyTjhGN3lCWEJpSUpMUGpuSWNNcHg1V0ZFLWVPalo5Z0Y1MUV0bnd6ZnVv?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxOMXBsLWRYS0lhdGFNQkNoeW5EVEpxT1dITm9PQmxWMmRnamZUR3dKRUNtREZLYm91OXZ0SnZYUnM1RnZtSDJCZ1ktdklSN0lER05DLXg2Q1g1RW5sd0hQV2I0endqZzZGdFNhWXAtbGFOSUNaYnhrSW5RZ0FFekt6MUoxWlRyTjhGN3lCWEJpSUpMUGpuSWNNcHg1V0ZFLWVPalo5Z0Y1MUV0bnd6ZnVv%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Pakistan Holds 기준금리 as Inflation Risks Persist",
          "original_url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPZzF3THZJaWFiYzJaZG1GWGJsT2NxQUVyV1FfdVZveFpGTF9kdG1YM2NUdGx5X292U2tZN3Y3bW5RdndmTmkweEthZXFxTl9RVUhtb296UzVRUlhyN1BocE10b3VMOE5XZXprd1RBU0lsby1jbEp5VDJzdG5SdWxJdXJZZVVvVlF1ZHA4OWVTemlEN3FVMDgxbkROMEdpNkxvUjJ5LUI1cDJoT00?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqwFBVV95cUxPZzF3THZJaWFiYzJaZG1GWGJsT2NxQUVyV1FfdVZveFpGTF9kdG1YM2NUdGx5X292U2tZN3Y3bW5RdndmTmkweEthZXFxTl9RVUhtb296UzVRUlhyN1BocE10b3VMOE5XZXprd1RBU0lsby1jbEp5VDJzdG5SdWxJdXJZZVVvVlF1ZHA4OWVTemlEN3FVMDgxbkROMEdpNkxvUjJ5LUI1cDJoT00%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Saudi Budget Deficit More Than Doubles on War, Aramco Fees",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxPbjRUOGlRYlNrUHVudVVKTnBFa295eTJ1bzJLOTA1cE1MTjZoR051dEV6aTVYd0p3dG5mcjVOa3hCQXRqN1RZMFh2VjYwaVhpRkM0amd3VnpKSFlyUEZqR1hDeFVsbzhFMFpKNkVnbmhxWldhZGJiM25UREt1Tl9SWkVPYmx1MzBJY0MyN2xsOVNHeEdWT0dTU1dFcFp4dXQ3XzVTWXZBTDBLeTRsdm5qUzJnQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxPbjRUOGlRYlNrUHVudVVKTnBFa295eTJ1bzJLOTA1cE1MTjZoR051dEV6aTVYd0p3dG5mcjVOa3hCQXRqN1RZMFh2VjYwaVhpRkM0amd3VnpKSFlyUEZqR1hDeFVsbzhFMFpKNkVnbmhxWldhZGJiM25UREt1Tl9SWkVPYmx1MzBJY0MyN2xsOVNHeEdWT0dTU1dFcFp4dXQ3XzVTWXZBTDBLeTRsdm5qUzJnQQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:03:29"
    },
    {
      "source": "CNBC",
      "title_ko": "Global bond 수익률(금리) soar to multi",
      "title_en": "Global bond yields soar to multi-decade highs as Middle East turmoil reignites inflation fears",
      "summary_ko": "Global bond 수익률(금리) soar to multi 관련 핵심 동향이 발표되었습니다. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. CNBC뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiigFBVV95cUxNSXE1amZIRWIwXzJ6NTVmZ1pLQVZIVThoQjI1QnRzUGtNX2UybVVGVFpDM01IenhCY1F0Z0lTNlphU1NNdF81RGk5XzFXWndRcVBRRkd6ZWJXeUM0RUpZc01yeTRCMXY0S25RblhDbXhNMHpVM0xmaVRsOHMxMGdkOVF0ckhBLU1SbkHSAY8BQVVfeXFMTlR1WGhmQWsyWlRVWGt1WkVxczJJdkpmSS1NOGUwUzFvY2xxaUdJOGpRbnMyYjV3YzIzR0MtMm9aMzFrOGJ5cGtYWnUzblotc2pfcE91Ym8zcF9PRGg5MDQwRWpfcDVocFotUlg1WWlCamE5TWlYS29Fd2hYNVNEYVBvVlA1QTJzVTVmVXZkZGc?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiigFBVV95cUxNSXE1amZIRWIwXzJ6NTVmZ1pLQVZIVThoQjI1QnRzUGtNX2UybVVGVFpDM01IenhCY1F0Z0lTNlphU1NNdF81RGk5XzFXWndRcVBRRkd6ZWJXeUM0RUpZc01yeTRCMXY0S25RblhDbXhNMHpVM0xmaVRsOHMxMGdkOVF0ckhBLU1SbkHSAY8BQVVfeXFMTlR1WGhmQWsyWlRVWGt1WkVxczJJdkpmSS1NOGUwUzFvY2xxaUdJOGpRbnMyYjV3YzIzR0MtMm9aMzFrOGJ5cGtYWnUzblotc2pfcE91Ym8zcF9PRGg5MDQwRWpfcDVocFotUlg1WWlCamE5TWlYS29Fd2hYNVNEYVBvVlA1QTJzVTVmVXZkZGc%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 35,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Tue, 01 Sep 2026 07:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Korean Stocks Tumble 10% as Extreme Volatility Rattles Investors",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxNaGd0UGwwaVdXVzZPcE5QVU9GbnQweWRyQzJ1VHJCam9OanU1eThmNHh1NUJRWGI3UjhHMG9HNW8zVm5Yc0R4QzNhLVpnUk51RU1lS0JZVHZ4Y3hvaDFnTVA1R1FIbVc4a1JHVEdfbDI3eVd4WjhBWTd1RllycW9tbDhRd3VOdllJMEk1RUVzQjhaTnR6ZGp6TDY3WUNKb2lkZlhoWjlDOS1fczcxRE52eksxYVM?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxNaGd0UGwwaVdXVzZPcE5QVU9GbnQweWRyQzJ1VHJCam9OanU1eThmNHh1NUJRWGI3UjhHMG9HNW8zVm5Yc0R4QzNhLVpnUk51RU1lS0JZVHZ4Y3hvaDFnTVA1R1FIbVc4a1JHVEdfbDI3eVd4WjhBWTd1RllycW9tbDhRd3VOdllJMEk1RUVzQjhaTnR6ZGp6TDY3WUNKb2lkZlhoWjlDOS1fczcxRE52eksxYVM%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:03:39"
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
          "title_ko": "Korean Won to Rally on Easing Risks and Inflows, Strategists Say",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxOaHg5T0hOVUhHbkJvdV9YczItVlZJd3IyQjk2amhBT1plR1JXWXNlZW9pOTlVVTJ2R2RtZGlxMEVmT0JTNG5zY0xkWXBNYVNOZWFPRnYxRnVfY2ozWWRjcHFkM0NzMjNuQklKWWd3Ukx0bTk1eENOdldwZkFkYng3dUhsUFBNOGVLSHlSUWtWdXMwTFdoeUVkekxzWGc3WXdrVzFLMnlmS2h3anU5SEM3YzdGZm4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxOaHg5T0hOVUhHbkJvdV9YczItVlZJd3IyQjk2amhBT1plR1JXWXNlZW9pOTlVVTJ2R2RtZGlxMEVmT0JTNG5zY0xkWXBNYVNOZWFPRnYxRnVfY2ozWWRjcHFkM0NzMjNuQklKWWd3Ukx0bTk1eENOdldwZkFkYng3dUhsUFBNOGVLSHlSUWtWdXMwTFdoeUVkekxzWGc3WXdrVzFLMnlmS2h3anU5SEM3YzdGZm4%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:03:51"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "신현송, FOMC 후 환율 안정에 한은 '호미질' 효과 묻자 \"어느 정도 작용\"",
      "title_en": "",
      "summary_ko": "신현송, FOMC 후 환율 안정에 한은 '호미질' 효과 묻자 \"어느 정도 작용\" 연합인포맥스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 연합인포맥스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9pQW02a3BkVjVLLVlUSHRWTXEzdTEwZFlKV1JubUh3emJ3R05NMlZpOEMxd1dUVzZWUndyeHFtX2tQSVZ2dmhIb0lhWm9xWW9XYXlnbG9HTVpWbWdlUzdPTnN5WGNHYkVhRkI4NF9nS0k?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9pQW02a3BkVjVLLVlUSHRWTXEzdTEwZFlKV1JubUh3emJ3R05NMlZpOEMxd1dUVzZWUndyeHFtX2tQSVZ2dmhIb0lhWm9xWW9XYXlnbG9HTVpWbWdlUzdPTnN5WGNHYkVhRkI4NF9nS0k?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 15 Dec 2026 08:37:17 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-15 20:03:51"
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
        }
      ],
      "crawled_at": "2026-12-15 20:04:02"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "달러-원, 장중 15원 이상 급등…外人 달러선물 올해 최대 순매수",
      "title_en": "",
      "summary_ko": "달러-원, 장중 15원 이상 급등…外人 달러선물 올해 최대 순매수 연합인포맥스. 외국인 투자자의 국내 증시(코스피/반도체 대형주) 순매수 유입 및 원/달러 환율 1년·3년 평균선 회복 여부를 가늠하는 핵심 대외 지표입니다. 연합인포맥스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5MMTJibXdDYjJjU0dwVWdaUU1YOHk0a1hsc1lZR3k4MEtJd0djaWNSb3ZNT1NfR2toTnIwYnZBZFVUMV9seGx3OHZJZmZWUVhHanF6OERlSklZbXZQVnJId3d4VDladTZZWVd6MlVsY0TSAXRBVV95cUxPY1lTVVI1c1pQQUlqS0NPSzliUmZ0eXVrM1BxWWJxaFdLNlN6RVZZN1ZaeWVBRXRUcFlLVmNpSFRBcXhQZExXaGhnbXUydGxsWXFiSVVsX1pnSEozSnJWcUxyWjNjSXRrcnJjWlFRTEdvVG44Rw?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5MMTJibXdDYjJjU0dwVWdaUU1YOHk0a1hsc1lZR3k4MEtJd0djaWNSb3ZNT1NfR2toTnIwYnZBZFVUMV9seGx3OHZJZmZWUVhHanF6OERlSklZbXZQVnJId3d4VDladTZZWVd6MlVsY0TSAXRBVV95cUxPY1lTVVI1c1pQQUlqS0NPSzliUmZ0eXVrM1BxWWJxaFdLNlN6RVZZN1ZaeWVBRXRUcFlLVmNpSFRBcXhQZExXaGhnbXUydGxsWXFiSVVsX1pnSEozSnJWcUxyWjNjSXRrcnJjWlFRTEdvVG44Rw?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 15 Dec 2026 06:32:35 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-15 20:04:02"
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
      "crawled_at": "2026-12-15 20:04:13"
    },
    {
      "source": "매일경제",
      "title_ko": "기준금리 인상에도 은행주 약세…",
      "title_en": "",
      "summary_ko": "기준금리 인상에도 은행주 약세… 관련 핵심 동향이 발표되었습니다. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 매일경제뿐만 아니라 메디컬투데이, 폴리뉴스 Polinews 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE5LN0V3SWhZMm5zaU9tdUxmT3Fuel9EYzd3UG1RUG5tUVkzX09hbHN5RVBKaUp1RVBBY3hqamkxMW13VE1JZlZHenU3Y1dkT2EzUGc?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE5LN0V3SWhZMm5zaU9tdUxmT3Fuel9EYzd3UG1RUG5tUVkzX09hbHN5RVBKaUp1RVBBY3hqamkxMW13VE1JZlZHenU3Y1dkT2EzUGc?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 14 Dec 2026 06:57:49 GMT",
      "related_articles": [
        {
          "source": "폴리뉴스 Polinews",
          "title_ko": "한미 기준금리 인상에도 은행주 약세…경기 둔화 우려·자본규제 강화 부담",
          "original_url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE56UUw0NVM4RGYybVhyZlpWWnJkTlF1WkhYSi1TQ3lXM2RPN1J2ZU5DT2xTa1M3NkNVeWJ0LVU3ZXdXVXNRcllMcU1wc0xTcGVtYU5aLTQxMGxZZFpsdS1kOWpadFBQWmgwMHFtRm1n?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE56UUw0NVM4RGYybVhyZlpWWnJkTlF1WkhYSi1TQ3lXM2RPN1J2ZU5DT2xTa1M3NkNVeWJ0LVU3ZXdXVXNRcllMcU1wc0xTcGVtYU5aLTQxMGxZZFpsdS1kOWpadFBQWmgwMHFtRm1n?oc=5"
        },
        {
          "source": "경향게임스",
          "title_ko": "미국 기준금리 인상 이후 비트코인 낙관론 ‘실종’",
          "original_url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE41Y3pHQ1liQ2l2MmZwcURhcFE2ZjFGUExXYkxLbjBoak1SWm1hUnVhN2JEdE5tVFBmcVExUUpBT1dLMEhCYmRYeVl0NUFTUmNSLUs4ekhQWWNyWHU2TUJYYXh1VXJ6LVlFMXZSNg?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE41Y3pHQ1liQ2l2MmZwcURhcFE2ZjFGUExXYkxLbjBoak1SWm1hUnVhN2JEdE5tVFBmcVExUUpBT1dLMEhCYmRYeVl0NUFTUmNSLUs4ekhQWWNyWHU2TUJYYXh1VXJ6LVlFMXZSNg?oc=5"
        },
        {
          "source": "메디컬투데이",
          "title_ko": "기준금리 인상에도 대출금리 내리는 은행권…예대금리차 1%p",
          "original_url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBfdVZsbWV1X1VyNkZWbFVfdlk4Tng3TDEwMTJMSUJQRE5mampfNW5RNTFwMG83LVlaX3dIaDlsbjdESDNLem1hREpIMUFERkppdFZGX3JNck5VVmxmbVc1Q0JnVUVCMmZaQnIxdQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBfdVZsbWV1X1VyNkZWbFVfdlk4Tng3TDEwMTJMSUJQRE5mampfNW5RNTFwMG83LVlaX3dIaDlsbjdESDNLem1hREpIMUFERkppdFZGX3JNck5VVmxmbVc1Q0JnVUVCMmZaQnIxdQ?oc=5"
        },
        {
          "source": "연합뉴스",
          "title_ko": "미국 기준금리 인상…한은, 추가 긴축 나서나",
          "original_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBWUDJ5eHVpMGFLUXotYS1jNUtET3poS3RDNUhmY3Q5WGU4bGNaRnpRbHhtem0tT0tPOTMtczBtWmwycWR1T0RoYkdob1FCbzJhQmdnZlVtUVJ3TmhPTzNUM3hnUTJmREk?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBWUDJ5eHVpMGFLUXotYS1jNUtET3poS3RDNUhmY3Q5WGU4bGNaRnpRbHhtem0tT0tPOTMtczBtWmwycWR1T0RoYkdob1FCbzJhQmdnZlVtUVJ3TmhPTzNUM3hnUTJmREk?oc=5"
        }
      ],
      "crawled_at": "2026-12-15 20:04:13"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "마크 잔디 \"연준 추가 금리 인상은 실수…부동산發 금융불안 우려\"",
      "title_en": "",
      "summary_ko": "마크 잔디 \"연준 추가 금리 인상은 실수…부동산發 금융불안 우려\" 연합인포맥스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 연합인포맥스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE15ZG54bzZTeDczbXo3QkNuNTBKNVg4eEREXy1Pc2pneDhCY0Z4R05MR0NYTnMxQ01OTjVLX250Qm5FVUtUckpBQng4SlZVekY4T3ExZkFpSVZoMDJLSTR6bW84aDEwaTlaOVl3M2RmNVU?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE15ZG54bzZTeDczbXo3QkNuNTBKNVg4eEREXy1Pc2pneDhCY0Z4R05MR0NYTnMxQ01OTjVLX250Qm5FVUtUckpBQng4SlZVekY4T3ExZkFpSVZoMDJLSTR6bW84aDEwaTlaOVl3M2RmNVU?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 14 Dec 2026 03:10:36 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-15 20:04:13"
    },
    {
      "source": "매일경제",
      "title_ko": "기업 34% “외부 수혈 없인 버티기 힘들어” … 한은, 기준금리 인상 후폭풍",
      "title_en": "",
      "summary_ko": "기업 34% “외부 수혈 없인 버티기 힘들어” … 한은, 기준금리 인상 후폭풍 매일경제. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 매일경제에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE9pVnl2VF81eGdNRHBxa29kVjJSR2p2eVhEcDZQTXE1QnhqTktHQmRITU9kY0lGUV9ETVlMMGdaR0tDejhrb3hKalJNaVQ3ckdmc1pOV2x3?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE9pVnl2VF81eGdNRHBxa29kVjJSR2p2eVhEcDZQTXE1QnhqTktHQmRITU9kY0lGUV9ETVlMMGdaR0tDejhrb3hKalJNaVQ3ckdmc1pOV2x3?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 15 Dec 2026 02:20:52 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-15 20:04:13"
    },
    {
      "source": "뉴닉",
      "title_ko": "중동 전쟁 후 생필품값 더 자주 오른다, 한국은행이 내년까지 인상 이어질 것으로 본 이유는? 🛒",
      "title_en": "",
      "summary_ko": "중동 전쟁 후 생필품값 더 자주 오른다, 한국은행이 내년까지 인상 이어질 것으로 본 이유는? 🛒 뉴닉. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 뉴닉에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1jSlNZUHVvZmduQi1QcHc4LU4zLUotenVCc09Ub3ZBTWpPTllTSkhHN2VSOTdXVjB3dVNIWWdZc0o1M0pvc05WRlBPR002dXNXUlhR?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1jSlNZUHVvZmduQi1QcHc4LU4zLUotenVCc09Ub3ZBTWpPTllTSkhHN2VSOTdXVjB3dVNIWWdZc0o1M0pvc05WRlBPR002dXNXUlhR?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 35,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Tue, 15 Dec 2026 09:50:58 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-15 20:04:13"
    },
    {
      "source": "뉴스핌",
      "title_ko": "11월 금통위 금리 인상에 동결 소수의견 2명…추가 긴축은 내수 회복 관건",
      "title_en": "",
      "summary_ko": "11월 금통위 금리 인상에 동결 소수의견 2명…추가 긴축은 내수 회복 관건 뉴스핌. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 뉴스핌뿐만 아니라 뉴스1 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE0xWUZMa2tkbG1PQlN5VVZ4Z1djYVBUVjhZNUNpRzl1YUY3UWpvRTUzMXNta1hOSXE3YzF0MnhRakZ6VlZ1eGhkWUQ0X3hSdEx0R3hjZWE1X0ItcFVD?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE0xWUZMa2tkbG1PQlN5VVZ4Z1djYVBUVjhZNUNpRzl1YUY3UWpvRTUzMXNta1hOSXE3YzF0MnhRakZ6VlZ1eGhkWUQ0X3hSdEx0R3hjZWE1X0ItcFVD?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Tue, 15 Dec 2026 08:33:00 GMT",
      "related_articles": [
        {
          "source": "뉴스1",
          "title_ko": "5대2로 금리 인상한 금통위…동결 주장 위원도 \"인상 방향 유지해야\"",
          "original_url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE4yVG9xX2hLZXBSdjVkV2dQVDdWVzhTVHFBcVE5VkgxV1hOQWR6cDdjaXVXbk93ZVkycUJXUU5lQ1pvTlVFbjZkdWZxc0tTaWdlYi1IQg?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE4yVG9xX2hLZXBSdjVkV2dQVDdWVzhTVHFBcVE5VkgxV1hOQWR6cDdjaXVXbk93ZVkycUJXUU5lQ1pvTlVFbjZkdWZxc0tTaWdlYi1IQg?oc=5"
        }
      ],
      "crawled_at": "2026-12-15 20:04:13"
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
      "crawled_at": "2026-12-15 20:04:13"
    },
    {
      "source": "TradingView",
      "title_ko": "Why are Samsung and SK Hynix crashing after Nvidia and AMD's sharp losses?",
      "title_en": "Why are Samsung and SK Hynix crashing after Nvidia and AMD's sharp losses?",
      "summary_ko": "Why are Samsung and SK Hynix crashing after Nvidia and AMD's sharp losses? TradingView. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. TradingView뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "Bloomberg",
          "title_ko": "Watch G20 Sounds Alarm on AI as Nvidia Shares Slide",
          "original_url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxORkRZOW1IdTBSaXZaa2NGT294QjkxaHFEWTNaLW9HLXQ1V1hxSU1fWWRzY3NnOUc0WlpOQ2RXSzBSQ1ZFa3BuVllWcXZFUUg3MnlmYndKcGFZWTVoVXhsNVhvYnJqa1AwajEwQkJpTDQxVThLdGVGekQyUXQ1T3NnbUlMSy1rVUk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMihwFBVV95cUxORkRZOW1IdTBSaXZaa2NGT294QjkxaHFEWTNaLW9HLXQ1V1hxSU1fWWRzY3NnOUc0WlpOQ2RXSzBSQ1ZFa3BuVllWcXZFUUg3MnlmYndKcGFZWTVoVXhsNVhvYnJqa1AwajEwQkJpTDQxVThLdGVGekQyUXQ1T3NnbUlMSy1rVUk%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "With markets reeling and investors in limbo over Nvidia, uncertainty shrouds AI buildout",
          "original_url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxPTTI2RXQza1dIbm5rdUhOR3FaU0o1Sml3ZmJhYjQ4RlNtX0t5S1NDZ05LU2FQZ09oeFFRMGMwSUFESHhOUGNJbmVxbjFuSUQ4MjJ5WjFGYmtkdFRhMFRmc3FDbkYzUm5NMzJaMlo4MUtQeXVKYk9xMHZUUTlpUWFfcE81bXFKTF9IWnhidW9lcE45RUlWTXQyTE5zOGp3VDk2eHA3NGJEQngyeHVaZDN2V2RCVmdic0daLXB2ald4Xy1LSUk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiwwFBVV95cUxPTTI2RXQza1dIbm5rdUhOR3FaU0o1Sml3ZmJhYjQ4RlNtX0t5S1NDZ05LU2FQZ09oeFFRMGMwSUFESHhOUGNJbmVxbjFuSUQ4MjJ5WjFGYmtkdFRhMFRmc3FDbkYzUm5NMzJaMlo4MUtQeXVKYk9xMHZUUTlpUWFfcE81bXFKTF9IWnhidW9lcE45RUlWTXQyTE5zOGp3VDk2eHA3NGJEQngyeHVaZDN2V2RCVmdic0daLXB2ald4Xy1LSUk%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Senators Want to Crackdown on Nvidia Exports: WAPO",
          "original_url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxQOEkxUmRpS0ZmeTR6bmROOENpU3lXWFpwZEltRXhCaGoybHoxQmVndFl3TG5VOWxzc2N4YUdiSEg3Wm9ac1VIWXp2Q0lMRDZEYnlrb2xTYXNVSnQtSGR5MlRkclljclUzMXc1RkRjVGlCcHR4SG10bWNqS29QV0doMkFEX2tDc3FfUFBQUmkzeUIyUnd5b2d4UDA1UTJNYmh5dV9tRUVsbw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipwFBVV95cUxQOEkxUmRpS0ZmeTR6bmROOENpU3lXWFpwZEltRXhCaGoybHoxQmVndFl3TG5VOWxzc2N4YUdiSEg3Wm9ac1VIWXp2Q0lMRDZEYnlrb2xTYXNVSnQtSGR5MlRkclljclUzMXc1RkRjVGlCcHR4SG10bWNqS29QV0doMkFEX2tDc3FfUFBQUmkzeUIyUnd5b2d4UDA1UTJNYmh5dV9tRUVsbw%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "EXCLUSIVE: Tencent, Alibaba, and ByteDance shift Nvidia budgets to domestic chips after US curbs, sources say",
          "original_url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxOeG10Z2lrM0hYR25tU2dLMW1FaEhxSHljR2llellXMDJYc25MTDRLVWhSMmttdERqX3hHTlFGaTZ2VXA1b0Q5Z2FkSFVDTnVvSlp4VlZ2Vnc5dFFza1dSb1hZYzZFWjJsUUtPZFVvU3ZUQ1d3anh4RDhLMFl1akVZOHVpZ1ZMLVdsdzhvakxPeHdEZjNVSzNaWWpkel8wQ0lHTFc1NV9uRVlibUg1RVhoZnZ5SEFuRHJnUmtyaHc5N0EwSWVlWlU4TFdla3NZTHotOFNB?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi0wFBVV95cUxOeG10Z2lrM0hYR25tU2dLMW1FaEhxSHljR2llellXMDJYc25MTDRLVWhSMmttdERqX3hHTlFGaTZ2VXA1b0Q5Z2FkSFVDTnVvSlp4VlZ2Vnc5dFFza1dSb1hZYzZFWjJsUUtPZFVvU3ZUQ1d3anh4RDhLMFl1akVZOHVpZ1ZMLVdsdzhvakxPeHdEZjNVSzNaWWpkel8wQ0lHTFc1NV9uRVlibUg1RVhoZnZ5SEFuRHJnUmtyaHc5N0EwSWVlWlU4TFdla3NZTHotOFNB%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:04:35"
    },
    {
      "source": "Reuters",
      "title_ko": "Bank of England set to raise rates again to tackle Iran war inflation risks",
      "title_en": "Bank of England set to raise rates again to tackle Iran war inflation risks",
      "summary_ko": "Bank of England set to raise rates again to tackle Iran war inflation risks Reuters. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. Reuters뿐만 아니라 CNBC, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMi4AFBVV95cUxNZEdiZUlfZ0tEOTNlWHh0UEpqeW9fMWNjY2ozMDRvcGl2dV9selFLdEI4cUtubV9nc1hyZkJLREllV19VQ2UxazIyODk5RTlSWGNVbVpJNXVscXBuc0RDZzZjbWlLQjFrdS1ZOUpJMHEwMGFtVTFaUmVHMUpLVjh6VmRUNWhBLS1zS1E1WFduSzFyTjBBM2JDUHhMUmY1dTNHQndlWFpkMzFiLTdrZXZ4VkctV1B4eTIwM0ltVUVKdTViMDJ4N3llNHFBcXp2N0NMdm5zeEtTWHJMeWZIdXRsUQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi4AFBVV95cUxNZEdiZUlfZ0tEOTNlWHh0UEpqeW9fMWNjY2ozMDRvcGl2dV9selFLdEI4cUtubV9nc1hyZkJLREllV19VQ2UxazIyODk5RTlSWGNVbVpJNXVscXBuc0RDZzZjbWlLQjFrdS1ZOUpJMHEwMGFtVTFaUmVHMUpLVjh6VmRUNWhBLS1zS1E1WFduSzFyTjBBM2JDUHhMUmY1dTNHQndlWFpkMzFiLTdrZXZ4VkctV1B4eTIwM0ltVUVKdTViMDJ4N3llNHFBcXp2N0NMdm5zeEtTWHJMeWZIdXRsUQ%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 14 Dec 2026 07:23:21 GMT",
      "related_articles": [
        {
          "source": "CNBC",
          "title_ko": "연준(Fed) officials expect more rate hikes, worry about AI impact on inflation, minutes show",
          "original_url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE91OXNXQ0tPMEw4dmRsaGVzS2ZoSXNmS1pOMWxRbWpMRlhPR0h6bHdVWWZaQS0xeXJZNTV4RUlFMTdHNFpyaEY1bkFHYTN1RWV2WTNXOG9KTDNzTTZCbDFIZzF6aDd6Zm5McGJtS09R0gFzQVVfeXFMTW1hd2NYMG1mYzRnUUxHVHBLMXNVT0dyQTVVUHM2LUpsOWdHYXdfRDRKM2UweUdDbUlaNzZnQ2YxU19ha1o2R3BsUHA5MUFkQ1JwTGpwb0d0Z2hjNDZ3Rk44OVZUbVE3clJrT2VmenhEQjBfUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMibkFVX3lxTE91OXNXQ0tPMEw4dmRsaGVzS2ZoSXNmS1pOMWxRbWpMRlhPR0h6bHdVWWZaQS0xeXJZNTV4RUlFMTdHNFpyaEY1bkFHYTN1RWV2WTNXOG9KTDNzTTZCbDFIZzF6aDd6Zm5McGJtS09R0gFzQVVfeXFMTW1hd2NYMG1mYzRnUUxHVHBLMXNVT0dyQTVVUHM2LUpsOWdHYXdfRDRKM2UweUdDbUlaNzZnQ2YxU19ha1o2R3BsUHA5MUFkQ1JwTGpwb0d0Z2hjNDZ3Rk44OVZUbVE3clJrT2VmenhEQjBfUQ%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "Bank of Japan flags monthly core inflation could exceed 3% in 2027, raising 금리 인상 expectations",
          "original_url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFBmR2JGclVQUFFIWVlOYTFZWHh0c2JPaTFuV3FlcFB5RXZ3T3B0TlQ2dm9jVWlLc0daeXp3RXJhNUVMTVl1WDlYeC1KRGtwa0o4NjNSS1hZaUVQbkZPcGRvamhCbldpWkVCd0ZTV3BLZXpHS2xNUlHSAXtBVV95cUxOSG9Ib05Tam93eTJ0dVgzWEtYVl9vWEpOUDVsYlJyd1ZheHRNRHJSSlFsODVHZGR5NUppMm12NTZ3eFJtM3prMlVuOVRmUDBULWkwa3Z5OEtoUVpsMkVVb01Gb3lOVzJUbFpkLUFXUy1KTzdFRl9tdWtCMHc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMidkFVX3lxTFBmR2JGclVQUFFIWVlOYTFZWHh0c2JPaTFuV3FlcFB5RXZ3T3B0TlQ2dm9jVWlLc0daeXp3RXJhNUVMTVl1WDlYeC1KRGtwa0o4NjNSS1hZaUVQbkZPcGRvamhCbldpWkVCd0ZTV3BLZXpHS2xNUlHSAXtBVV95cUxOSG9Ib05Tam93eTJ0dVgzWEtYVl9vWEpOUDVsYlJyd1ZheHRNRHJSSlFsODVHZGR5NUppMm12NTZ3eFJtM3prMlVuOVRmUDBULWkwa3Z5OEtoUVpsMkVVb01Gb3lOVzJUbFpkLUFXUy1KTzdFRl9tdWtCMHc%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "BOK Warns Late Response to Inflation Could Raise Economic Costs",
          "original_url": "https://news.google.com/rss/articles/CBMitwFBVV95cUxQTFZrUGlOanBNR1JKNjdDNGJHbDUzWTRpaVozeDBPM3RZcVdJLXVpb3FBVFctcnI1TGlmXzJIQ0NpZDdKNXNrVmhYVTUxenZLdk1YTkRKdVpDTkJXRmVaZGhYdV8ta2ZDb2pqYTFDaXhUYlNocjJjUUp6SjNMeXk3aU9QTXlHTlJQdUtfYVpOQk5Sd3pQTmFka2lxREg1T0JwWjhZX21QZld1OXpsZ0xBTm81WFkyNmM?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitwFBVV95cUxQTFZrUGlOanBNR1JKNjdDNGJHbDUzWTRpaVozeDBPM3RZcVdJLXVpb3FBVFctcnI1TGlmXzJIQ0NpZDdKNXNrVmhYVTUxenZLdk1YTkRKdVpDTkJXRmVaZGhYdV8ta2ZDb2pqYTFDaXhUYlNocjJjUUp6SjNMeXk3aU9QTXlHTlJQdUtfYVpOQk5Sd3pQTmFka2lxREg1T0JwWjhZX21QZld1OXpsZ0xBTm81WFkyNmM%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "연준(Fed) Raises Rates, Projects Two Additional Hikes in 2027",
          "original_url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxOem1mT0dlejFJQVFLM1BscFRQXzhPdm9aQ1d4eGU5Rng3RUhOUEVpS3JhRVBpOWprWVFqSGllWlVzNXUxR0VuWTJGMTBZcG50M1FDaHd1RnZkcXN1TExHVG1BWkRYdVJoY2NhOVFTbW80Q01BSk9EMXNHdVhzRWJzazNsd0JrMDIycVphQlc5NzNkTnhGbE9RU2dWQmNXdXE5SF9yRDhWQko?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqAFBVV95cUxOem1mT0dlejFJQVFLM1BscFRQXzhPdm9aQ1d4eGU5Rng3RUhOUEVpS3JhRVBpOWprWVFqSGllWlVzNXUxR0VuWTJGMTBZcG50M1FDaHd1RnZkcXN1TExHVG1BWkRYdVJoY2NhOVFTbW80Q01BSk9EMXNHdVhzRWJzazNsd0JrMDIycVphQlc5NzNkTnhGbE9RU2dWQmNXdXE5SF9yRDhWQko%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:04:56"
    },
    {
      "source": "Reuters",
      "title_ko": "India weighs 구리 producers' requests for import tariffs, source and documents say",
      "title_en": "India weighs copper producers' requests for import tariffs, source and documents say",
      "summary_ko": "India weighs 구리 producers' requests for import tariffs, source and documents say Reuters. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. Reuters뿐만 아니라 The Detroit News, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxOSUM1UWh3bWtoenNOXy1WdFY5eGZkOG05MHpSdGdKRG1LbjdpUnFXMTh4S1Y5Rm5HcDRNNnAzTzAyQTJhc1kzNGxxbE9NcHpoYlpNWmozMmw4dXpuUEo1RDdwV2lnQ0tpUmprWXNKandDcmRld0Z0NUZ3amppSm83MmFUbmhfMkF0SFh5N0ZkTndWZU51N0d0aTRZaURnVDMwLVVZWVVjTS1WczhjVnJUYjFVekJVZzh5WWcyQTJnMA?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivwFBVV95cUxOSUM1UWh3bWtoenNOXy1WdFY5eGZkOG05MHpSdGdKRG1LbjdpUnFXMTh4S1Y5Rm5HcDRNNnAzTzAyQTJhc1kzNGxxbE9NcHpoYlpNWmozMmw4dXpuUEo1RDdwV2lnQ0tpUmprWXNKandDcmRld0Z0NUZ3amppSm83MmFUbmhfMkF0SFh5N0ZkTndWZU51N0d0aTRZaURnVDMwLVVZWVVjTS1WczhjVnJUYjFVekJVZzh5WWcyQTJnMA%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 15 Dec 2026 08:41:11 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "EXCLUSIVE: Nvidia halts China shipments of several AI chips that meet US export rules, sources say",
          "original_url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxNNmRoMWVWS1JkVGpidHRvV2FVclBnbktER1FTdUJkMXZGNlI0bDdFWExqRkZoSmUxR3RkNEJwaTEzUkNKenZzbEk4eTA1LTNFbUZSYTlLcHZkS2ZoLWhDbG1WSzE2QnVEeXNTb1ltXzdhOEZxRUNJRENkMTZnbGJiZ01icjZlR0dDdmhXeTgwRDUzWmwxc1I0ZjJsTmtZMVhHTm1WWDEzUkRSaTUwcThrME5aSEh1MVFfQlhwVTF0dmNPb3lr?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixAFBVV95cUxNNmRoMWVWS1JkVGpidHRvV2FVclBnbktER1FTdUJkMXZGNlI0bDdFWExqRkZoSmUxR3RkNEJwaTEzUkNKenZzbEk4eTA1LTNFbUZSYTlLcHZkS2ZoLWhDbG1WSzE2QnVEeXNTb1ltXzdhOEZxRUNJRENkMTZnbGJiZ01icjZlR0dDdmhXeTgwRDUzWmwxc1I0ZjJsTmtZMVhHTm1WWDEzUkRSaTUwcThrME5aSEh1MVFfQlhwVTF0dmNPb3lr%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Nvidia suspends China deliveries of more AI chips: sources",
          "original_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE04Z2M2VGY5aHg2Q3plVTdyRGtLanM4SXNZVm9lTHNYTmJ0OHJkYXBRczRkV2lGVVZRNGZSbVQwMVNCMlA3c0dvS2lDZmpkblk4ZW5CWW1ZOFhNbHY2ejZtcWxvZDYtajg?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiZ0FVX3lxTE04Z2M2VGY5aHg2Q3plVTdyRGtLanM4SXNZVm9lTHNYTmJ0OHJkYXBRczRkV2lGVVZRNGZSbVQwMVNCMlA3c0dvS2lDZmpkblk4ZW5CWW1ZOFhNbHY2ejZtcWxvZDYtajg%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Nvidia, OpenAI, Microsoft to form consortium to make AI agents interoperable",
          "original_url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxOc3RJUlU5eUV5YkNyVmMxTUVyd2FYOUh4SE1IVXp1bm9RMlB0OHQxRFJjVG1tbU9hbXBLb1JQc3ZseVBzU2p2WThsR2s5bHlIM2xNSEZMeDBYaGhvT0RUV2Q2MTU1elByb1FaWVA2QlExN2hxWU1Fc2pwS0FYLUNCWG5uTHdlUk1nQ1FOT211UTFxYU5YOURMNE94aGp6NjAyZE1xeFM3NFFQck1Fb3d4T1lGUHRKTVVsMENLNktfckM?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiwAFBVV95cUxOc3RJUlU5eUV5YkNyVmMxTUVyd2FYOUh4SE1IVXp1bm9RMlB0OHQxRFJjVG1tbU9hbXBLb1JQc3ZseVBzU2p2WThsR2s5bHlIM2xNSEZMeDBYaGhvT0RUV2Q2MTU1elByb1FaWVA2QlExN2hxWU1Fc2pwS0FYLUNCWG5uTHdlUk1nQ1FOT211UTFxYU5YOURMNE94aGp6NjAyZE1xeFM3NFFQck1Fb3d4T1lGUHRKTVVsMENLNktfckM%3Foc%3D5"
        },
        {
          "source": "The Detroit News",
          "title_ko": "Nvidia halts AI chip shipments to China, sources say",
          "original_url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxOWHZ2Mm9XSEpGZnhJUVEtdXAwSTZ4bHB3NHNkZV9rVFhNYnBKU3hLTVpLZlZrald3S3BjME1MbzV1X1hCUEJvTVI0cWFoMERrZHRJNVNRQ25VejhUOEZCOWlSX3lKLS1OQmEwOXNhaVlYNW5HcTdQR0JmT3NkX3N0bjdEN3VxZ25MWGtZZWNkcHgtZmN1bmU5TXVMcW4zS1RvYWRrLU5UTy1KcEFaMFZlVzg4aVhSRG40OVZVWVpzbw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivwFBVV95cUxOWHZ2Mm9XSEpGZnhJUVEtdXAwSTZ4bHB3NHNkZV9rVFhNYnBKU3hLTVpLZlZrald3S3BjME1MbzV1X1hCUEJvTVI0cWFoMERrZHRJNVNRQ25VejhUOEZCOWlSX3lKLS1OQmEwOXNhaVlYNW5HcTdQR0JmT3NkX3N0bjdEN3VxZ25MWGtZZWNkcHgtZmN1bmU5TXVMcW4zS1RvYWRrLU5UTy1KcEFaMFZlVzg4aVhSRG40OVZVWVpzbw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:05:18"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Alibaba Executive’s Firm Was a Client of Alleged Nvidia Smuggler",
      "title_en": "Alibaba Executive’s Firm Was a Client of Alleged Nvidia Smuggler",
      "summary_ko": "Alibaba Executive’s Firm Was a Client of Alleged Nvidia Smuggler Bloomberg.com. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. Bloomberg뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMi2gFBVV95cUxPbVAxb3RyU3lGNWdHSkhTUGppUHk1TllvQkNxbXg0cmY5YUpiUjZVT1JmZXc4NHByaEwyRjNtNlhsdHljcFZqRkNUQ1Z5OFJ6NDF6VS1iMXdGUkxHdHZyeldELXIxcmt5UnpVdkZZZFc4c0VHZWIzVU1FbElBdUtaUUZtNnRPRm5tM283TXhYT3JxanNSTmZrbjVTa0lVY3BQMFdoQlVqUkJuY2JGa21UdHBGakhOaFZsSXBEdXN1VGE5OEdXQVFPUmNoS1BaWDV5NGVuSmlfN2JtQQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi2gFBVV95cUxPbVAxb3RyU3lGNWdHSkhTUGppUHk1TllvQkNxbXg0cmY5YUpiUjZVT1JmZXc4NHByaEwyRjNtNlhsdHljcFZqRkNUQ1Z5OFJ6NDF6VS1iMXdGUkxHdHZyeldELXIxcmt5UnpVdkZZZFc4c0VHZWIzVU1FbElBdUtaUUZtNnRPRm5tM283TXhYT3JxanNSTmZrbjVTa0lVY3BQMFdoQlVqUkJuY2JGa21UdHBGakhOaFZsSXBEdXN1VGE5OEdXQVFPUmNoS1BaWDV5NGVuSmlfN2JtQQ%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 15 Dec 2026 09:31:51 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "Chinese executive Shao resigns from Lettall days after US Nvidia",
          "original_url": "https://news.google.com/rss/articles/CBMiwAFBVV95cUxNSEsyN2pKTHZFanljbnR5eXBhNDkwVmp4N09fbzFtTTVwNE1OSDVpMUJKRThEOVJ0d0swcVBxRVRaUnVMUkVUSTRHM0VkNS1RbDdnQVVidm1PTnlDUFIxWDZDVFRwVFduT1dtekN6ckRNWFozS1pTdHpyajFyRlN2RDNabE14VXI5VWJWNXlWdDg4R3pJWmZTRHFkUFF4QVlIWFdrUngxaGI0UGhPVDFfRWhrYWhhME9jSjJ4OHJnUU4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiwAFBVV95cUxNSEsyN2pKTHZFanljbnR5eXBhNDkwVmp4N09fbzFtTTVwNE1OSDVpMUJKRThEOVJ0d0swcVBxRVRaUnVMUkVUSTRHM0VkNS1RbDdnQVVidm1PTnlDUFIxWDZDVFRwVFduT1dtekN6ckRNWFozS1pTdHpyajFyRlN2RDNabE14VXI5VWJWNXlWdDg4R3pJWmZTRHFkUFF4QVlIWFdrUngxaGI0UGhPVDFfRWhrYWhhME9jSjJ4OHJnUU4%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Alibaba Exec’s Firm Was Alleged Nvidia Smuggler's Client",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxPd2Z2T1ZLQzRxRHJZeU9za01CVE1JQThscmZtU2xHMkkxczdOclNrSGt4SUw1dWRJczVkbDU5c0JNYjNVQTdGZHZYWGlsSDVSMEV5WVlXS2FVLXhpdTMyYlBBWDRhbVFJeUpxT1Y3ejV4WFB2bVNGWmVmODZ1SlRoTFZxYUFKc0k5ZWxOVm9lRTFqMWNSTHdkUjdBTUNJekhiNnNYWnJtT1ZSbUNOVE4zQg?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxPd2Z2T1ZLQzRxRHJZeU9za01CVE1JQThscmZtU2xHMkkxczdOclNrSGt4SUw1dWRJczVkbDU5c0JNYjNVQTdGZHZYWGlsSDVSMEV5WVlXS2FVLXhpdTMyYlBBWDRhbVFJeUpxT1Y3ejV4WFB2bVNGWmVmODZ1SlRoTFZxYUFKc0k5ZWxOVm9lRTFqMWNSTHdkUjdBTUNJekhiNnNYWnJtT1ZSbUNOVE4zQg%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Alleged Nvidia Chip Smuggler Resigns Following US Charges",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxQWkl2ZGgtUjFWX1JEdXpoQW5uN1JQLWNNNlkxSTc2X09SLUNwS3VuaVBCek9ZU3VHV0FUb2tHeDE0RjVJVURSeGxJbS1ZcVd0ZVdRODRjZFdPbmZWMXMtc3hvYXp0bDlBclpsNGJ6WW9hVmtIYkczTElDUnYwTWM5YXBpOF9UR21LNFhCWWVBV0hyYnRhT1pPMlFXSlR5U2tNZkdDNXpabFdwTGJfOHN0Y29yVng4dw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxQWkl2ZGgtUjFWX1JEdXpoQW5uN1JQLWNNNlkxSTc2X09SLUNwS3VuaVBCek9ZU3VHV0FUb2tHeDE0RjVJVURSeGxJbS1ZcVd0ZVdRODRjZFdPbmZWMXMtc3hvYXp0bDlBclpsNGJ6WW9hVmtIYkczTElDUnYwTWM5YXBpOF9UR21LNFhCWWVBV0hyYnRhT1pPMlFXSlR5U2tNZkdDNXpabFdwTGJfOHN0Y29yVng4dw%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Explainer: Five questions US lawmakers are likely to ask Lutnick involving Nvidia",
          "original_url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxOQnZXM0JBVlBydkhZMW1wdk9TZENXMER1TmdsYl80eWtsaUt5a2E0VDF2VWhvOXo5am43eWN0ZkN2NmdDSkFWS280cVR2X251UGVOeHBCa28tTkVHN1lEbmhibXFRTWxvUWt4dDRycWxRSW02Q2N1MjdJYkltMEVreEN1ajVKb0p0TlNqYjU4dFZ6VVB6cjFPcVRYcHdMbm8?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMinwFBVV95cUxOQnZXM0JBVlBydkhZMW1wdk9TZENXMER1TmdsYl80eWtsaUt5a2E0VDF2VWhvOXo5am43eWN0ZkN2NmdDSkFWS280cVR2X251UGVOeHBCa28tTkVHN1lEbmhibXFRTWxvUWt4dDRycWxRSW02Q2N1MjdJYkltMEVreEN1ajVKb0p0TlNqYjU4dFZ6VVB6cjFPcVRYcHdMbm8%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-15 20:05:39"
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
