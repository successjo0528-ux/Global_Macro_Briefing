window.__BRIEFING_DATA__ = {
  "metadata": {
    "title": "글로벌 매크로 & 경제 모닝 브리핑",
    "updated_at": "2026-12-17 05:01:44",
    "date_str": "2026년 12월 17일 (목)",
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
      "price": 4.275,
      "previous_close": 4.247,
      "change": 0.028,
      "change_percent": 0.66,
      "display_price": "4.275%",
      "status": "up",
      "history": [
        4.247,
        4.243,
        4.24,
        4.245,
        4.263,
        4.272,
        4.275
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EIRX/",
      "updated_at": "2026-12-16 20:00:43"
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
      "price": 4.893,
      "previous_close": 5.004,
      "change": -0.111,
      "change_percent": -2.22,
      "display_price": "4.893%",
      "status": "down",
      "history": [
        5.004,
        4.937,
        4.929,
        4.883,
        4.859,
        4.839,
        4.893
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETNX/",
      "updated_at": "2026-12-16 20:00:43",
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
      "price": 5.296,
      "previous_close": 5.367,
      "change": -0.071,
      "change_percent": -1.32,
      "display_price": "5.296%",
      "status": "down",
      "history": [
        5.367,
        5.312,
        5.303,
        5.267,
        5.242,
        5.243,
        5.296
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETYX/",
      "updated_at": "2026-12-16 20:00:44"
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
      "price": 106.619,
      "previous_close": 104.65,
      "change": 1.969,
      "change_percent": 1.88,
      "display_price": "106.62 pt",
      "status": "up",
      "history": [
        104.65,
        105.67,
        105.51,
        105.92,
        105.72,
        106.619
      ],
      "chart_url": "https://finance.yahoo.com/quote/DX-Y.NYB/",
      "updated_at": "2026-12-16 20:00:44"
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
      "price": 162.242,
      "previous_close": 160.332,
      "change": 1.91,
      "change_percent": 1.19,
      "display_price": "162.24엔",
      "status": "up",
      "history": [
        160.332,
        160.734,
        161.094,
        161.56,
        161.41,
        161.762,
        162.242
      ],
      "chart_url": "https://finance.yahoo.com/quote/JPY%3DX/",
      "updated_at": "2026-12-16 20:00:44"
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
      "price": 3660.3,
      "previous_close": 3801.8,
      "change": -141.5,
      "change_percent": -3.72,
      "display_price": "$3,660.30",
      "status": "down",
      "history": [
        3801.8,
        3745.8,
        3743.7,
        3689.6,
        3738.1,
        3660.3
      ],
      "chart_url": "https://finance.yahoo.com/quote/GC%3DF/",
      "updated_at": "2026-12-16 20:00:44"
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
      "price": 78.61,
      "previous_close": 82.01,
      "change": -3.4,
      "change_percent": -4.15,
      "display_price": "$78.61",
      "status": "down",
      "history": [
        82.01,
        81.91,
        77.2,
        77.52,
        76.08,
        78.61
      ],
      "chart_url": "https://finance.yahoo.com/quote/CL%3DF/",
      "updated_at": "2026-12-16 20:00:44"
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
      "price": 43738.81,
      "previous_close": 46876.63,
      "change": -3137.82,
      "change_percent": -6.69,
      "display_price": "$43,739",
      "status": "down",
      "history": [
        46876.629,
        46930.445,
        47602.062,
        47585.773,
        45696.641,
        44234.395,
        43738.809
      ],
      "chart_url": "https://finance.yahoo.com/quote/BTC-USD/",
      "updated_at": "2026-12-16 20:00:44"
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
      "price": 811.4,
      "previous_close": 55.4,
      "change": 756.0,
      "change_percent": 0.0,
      "display_price": "$811.4B (약 8,114억$)",
      "status": "up",
      "history": [
        18.6,
        24.5,
        805.5,
        847.8,
        19.0,
        55.4,
        811.4
      ],
      "chart_url": "https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance",
      "updated_at": "2026-12-16 20:00:45"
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
      "price": 6982.39,
      "previous_close": 7222.54,
      "change": -240.15,
      "change_percent": -3.33,
      "display_price": "6,982.39",
      "status": "down",
      "history": [
        7257.08,
        7258.07,
        7046.57,
        7066.17,
        6984.58,
        6893.46,
        6982.39
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EGSPC/",
      "updated_at": "2026-12-16 20:00:45"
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
      "price": 26286.9,
      "previous_close": 26454.18,
      "change": -167.28,
      "change_percent": -0.63,
      "display_price": "26,286.90",
      "status": "down",
      "history": [
        26691.381,
        26852.439,
        25980.119,
        26312.85,
        25951.631,
        25728.48,
        26286.9
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ENDX/",
      "updated_at": "2026-12-16 20:00:45"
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
      "price": 9367.301,
      "previous_close": 8991.85,
      "change": 375.451,
      "change_percent": 4.18,
      "display_price": "9,367.30",
      "status": "up",
      "history": [
        8933.82,
        9228.14,
        8794.95,
        9167.84,
        8886.08,
        8840.19,
        9367.301
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ESOX/",
      "updated_at": "2026-12-16 20:00:46"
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
      "price": 23.6,
      "previous_close": 21.83,
      "change": 1.77,
      "change_percent": 8.11,
      "display_price": "23.60",
      "status": "up",
      "history": [
        21.83,
        20.73,
        26.23,
        23.25,
        24.61,
        25.4,
        23.6
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EVIX/",
      "updated_at": "2026-12-16 20:00:47"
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
      "price": 1355.0,
      "previous_close": 1311.71,
      "change": 43.29,
      "change_percent": 3.3,
      "display_price": "1,355.00원",
      "status": "up",
      "history": [
        1311.71,
        1317.26,
        1317.1,
        1325.91,
        1323.32,
        1323.24,
        1355.0
      ],
      "chart_url": "https://finance.yahoo.com/quote/KRW%3DX/",
      "updated_at": "2026-12-16 20:00:47",
      "fx_averages": {
        "avg_1y": 1429.4,
        "avg_3y": 1402.1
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
      "price": 5039.69,
      "previous_close": 5223.94,
      "change": -184.25,
      "change_percent": -3.53,
      "display_price": "5,039.69",
      "status": "down",
      "history": [
        5328.41,
        5260.88,
        5351.09,
        5064.32,
        5131.24,
        5010.04
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKS11/",
      "updated_at": "2026-12-16 20:00:47"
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
      "price": 732.52,
      "previous_close": 707.27,
      "change": 25.25,
      "change_percent": 3.57,
      "display_price": "732.52",
      "status": "up",
      "history": [
        729.53,
        724.63,
        733.78,
        707.88,
        734.17,
        740.52
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKQ11/",
      "updated_at": "2026-12-16 20:00:47"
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
      "updated_at": "2026-12-16 20:00:47"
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
      "updated_at": "2026-12-16 20:00:49"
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
      "price": 122.915,
      "previous_close": 144.15,
      "change": -21.235,
      "change_percent": -14.73,
      "display_price": "$122.92",
      "status": "down",
      "history": [
        146.53,
        150.86,
        142.93,
        142.39,
        139.47,
        119.32,
        122.915
      ],
      "chart_url": "https://finance.yahoo.com/quote/EWY/",
      "updated_at": "2026-12-16 20:00:49"
    }
  ],
  "news": [
    {
      "source": "MarketWatch",
      "title_ko": "이란 전쟁으로 인해 미국인 가족은 1인당 2,340달러의 손실을 입었습니다. 연준(Fed)의 금리 인상은 상황을 더욱 악화시킬 수 있다.",
      "title_en": "The Iran war is costing American families $2,340 each. The Fed’s rate hikes could make things worse.",
      "summary_ko": "이란 전쟁으로 인해 미국인 가족은 1인당 2,340달러의 손실을 입었습니다. 연준(Fed)의 금리 인상은 상황을 더욱 악화시킬 수 있다. 마켓워치. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. MarketWatch뿐만 아니라 CNBC 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "CNBC",
          "title_ko": "분석: 모두가 연준이 10월에 금리를 동결할 것으로 예상하고 있습니다. Kevin Warsh는 우리 모두를 놀라게 할 수 있습니다",
          "original_url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxNZFl6VlNnRU5TX2V4NEx3eEEwWDhfZGMxS3FsUVd2Z0FMZzJLcnNfOEQ1Z2xxYmc5Nk1SYVNFQkhQeFZiX21fdFJTOWZ4aEhvTU1mQTRIdEFYMms2Q093RS0xMURjb3RwTVNfQXp0cVhjTHpGUEdENzBHeERCYW84dnRkRE1DVjRuTXo5c3M5aEkzOXNkMnlFX9IBngFBVV95cUxQUjQ0SjZBMDNsSDI4cDdJVTgtUFlVdnlhQXN4ZjViU2R2bWdobHQ4RDM2cDVIc1J5RGJwOXZsNnRUQTh6QkFyVEFjbUc0blFvNUE4M2tZN1NnRTJhbnVLa1AxYkk3R0xCTUpQN1dRV0dNckx2NzFXZktaLW1QOXlCMVJmN1FfWjJNZmJma3hQcGZvQUF6NkNaZGwySWtmQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMimAFBVV95cUxNZFl6VlNnRU5TX2V4NEx3eEEwWDhfZGMxS3FsUVd2Z0FMZzJLcnNfOEQ1Z2xxYmc5Nk1SYVNFQkhQeFZiX21fdFJTOWZ4aEhvTU1mQTRIdEFYMms2Q093RS0xMURjb3RwTVNfQXp0cVhjTHpGUEdENzBHeERCYW84dnRkRE1DVjRuTXo5c3M5aEkzOXNkMnlFX9IBngFBVV95cUxQUjQ0SjZBMDNsSDI4cDdJVTgtUFlVdnlhQXN4ZjViU2R2bWdobHQ4RDM2cDVIc1J5RGJwOXZsNnRUQTh6QkFyVEFjbUc0blFvNUE4M2tZN1NnRTJhbnVLa1AxYkk3R0xCTUpQN1dRV0dNckx2NzFXZktaLW1QOXlCMVJmN1FfWjJNZmJma3hQcGZvQUF6NkNaZGwySWtmQQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:00"
    },
    {
      "source": "MarketWatch",
      "title_ko": "연준(Fed)이 이달 금리를 인상할 것으로 예상된다. 그 전에 주택담보대출을 시도해야 할까요?",
      "title_en": "The Fed is expected to hike rates this month. Should you try for a mortgage ahead of that?",
      "summary_ko": "연준(Fed)이 이달 금리를 인상할 것으로 예상된다. 그 전에 주택담보대출을 시도해야 할까요? 마켓워치. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. MarketWatch뿐만 아니라 MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "연준(Fed)이 최근 소개하는 가운데, 최대 4.6%의 수익을 올릴 수 있는 최고의 저축 계좌 10곳을 소개합니다.",
          "original_url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxORXJrSlVLOUEtRkNINjdWcHpwc0kwLUFvVjBkbFQybkQ1bGFWMXNBQ1ZwUTVzOHRRR0VVSXNuR0loM3FTV2FxX1h6OE8wSjJnWEItNGUxU2lmVDRUY281Tld3RmRVV3FyOFJFb1lEX2xvYXZnQ19KMERsRTJYTFo2SjFpVTdTLXJJY1FiUk5OZXBaOERHbjNfOEV5XzZfS1NOU1d1YXlCbWg5S0g3NG8yWWt5cHBXeFREX0ZpM19GT2ZaXzU4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixAFBVV95cUxORXJrSlVLOUEtRkNINjdWcHpwc0kwLUFvVjBkbFQybkQ1bGFWMXNBQ1ZwUTVzOHRRR0VVSXNuR0loM3FTV2FxX1h6OE8wSjJnWEItNGUxU2lmVDRUY281Tld3RmRVV3FyOFJFb1lEX2xvYXZnQ19KMERsRTJYTFo2SjFpVTdTLXJJY1FiUk5OZXBaOERHbjNfOEV5XzZfS1NOU1d1YXlCbWg5S0g3NG8yWWt5cHBXeFREX0ZpM19GT2ZaXzU4%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:02"
    },
    {
      "source": "Reuters",
      "title_ko": "영국 인플레이션은 예상보다 3.6% 앞서서 보입니다.",
      "title_en": "UK inflation sticks at 3.6% ahead of expected BoE rate hike",
      "summary_ko": "영국 인플레이션은 예상보다 3.6% 앞섰습니다. BoE의 등장 Reuters. 중앙은행 통화정책 기조 및 글로벌 잉여 유동성 흐름의 변화를 나타내는 주요 매크로 시그널입니다. Reuters뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxOMkRyS0FtSHkzcXF0d2JmR0tjbi1NU1JpUTVZMUJnQzZvX0VWNlBNMkstcmFrRTlFd1V5U1lWSEpUalFpQWV6elBxbWtYX1lha3gxaEFDUWtFSElaQ3NRSGhFb2xDdFNNN2l1a25Vdmc5VzNvNkI5Um1kaktkcEY2Z05SLUZCbloxbWp6YU1ZREY0dw?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMikgFBVV95cUxOMkRyS0FtSHkzcXF0d2JmR0tjbi1NU1JpUTVZMUJnQzZvX0VWNlBNMkstcmFrRTlFd1V5U1lWSEpUalFpQWV6elBxbWtYX1lha3gxaEFDUWtFSElaQ3NRSGhFb2xDdFNNN2l1a25Vdmc5VzNvNkI5Um1kaktkcEY2Z05SLUZCbloxbWp6YU1ZREY0dw%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 16 Dec 2026 09:38:58 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "부드러운 경제 데이터가 BoE 삽입 삽입 베팅을 약화시키면서 스털링 전표가 발생했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNeXZJRmI0ZC1YM3pjdG5wM0FWMFhDYnJuRk51amFBQUEzOXFsY3ladzRMTkQ0enNjblhNb0xjTUM1dnA2aHNzMlA1aE9hS3hRNVZHYVNUUkRRVl9JM2ZtT0ZIN0Z3MFFfTVNTMkxZeWJUdHJINmstMGROc0xnc0lzY3RKRU5YdlgxWk1RZkRhME42SG9VSjFtTjUtSjNJN09nZnM5SWUzaXVtNjF5dVg4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxNeXZJRmI0ZC1YM3pjdG5wM0FWMFhDYnJuRk51amFBQUEzOXFsY3ladzRMTkQ0enNjblhNb0xjTUM1dnA2aHNzMlA1aE9hS3hRNVZHYVNUUkRRVl9JM2ZtT0ZIN0Z3MFFfTVNTMkxZeWJUdHJINmstMGROc0xnc0lzY3RKRU5YdlgxWk1RZkRhME42SG9VSjFtTjUtSjNJN09nZnM5SWUzaXVtNjF5dVg4%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "인도의 인플레이션은 허용 범위 이상으로 유지되어 RBI의 가파른 상승세를 뒷받침하고 있습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxQNzhiUHVDYjc5QXhaUUt1Z3FWN2hFWEJnVVlOWDdycFluN05weEdadmNlNDM0X3F0SXpjTWI4Y3I1N0ZTZi1zWUhCV1JQTjNmVloxY1VmdFNQX0hGQnJ1U2R6NDh5YWRKUGdvSjYwN1FoRGp3cU9VeS1raDRaNHk1c3JDZzdvSUdHMWZDNHo0bldLWkFBQXp3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMilwFBVV95cUxQNzhiUHVDYjc5QXhaUUt1Z3FWN2hFWEJnVVlOWDdycFluN05weEdadmNlNDM0X3F0SXpjTWI4Y3I1N0ZTZi1zWUhCV1JQTjNmVloxY1VmdFNQX0hGQnJ1U2R6NDh5YWRKUGdvSjYwN1FoRGp3cU9VeS1raDRaNHk1c3JDZzdvSUdHMWZDNHo0bldLWkFBQXp3%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Traders Trim South Africa에 대한 소개 Bets on Mixed Inflation Data",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxPM0J0bi1tall3X0MwbDRFS3VFNUxZYlZJTERTWHBSdl95V3lNWVgwMkRHOHhsNlJHM2R5cmFfRzdHUlhYT2VmeVFmWTJWaDN2clkyQlBXVmhpX0Q0RURJVTNsNDZXUlBGeG5FUmxtdWlxRTZKSWM2M1U0US1tNkRBbDhUX0toVGk3Y09zR18xMnJzQ0tIaEY4RnlrbllyVzk1YU82bThqMFRLV3Zxb2V2R294TQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxPM0J0bi1tall3X0MwbDRFS3VFNUxZYlZJTERTWHBSdl95V3lNWVgwMkRHOHhsNlJHM2R5cmFfRzdHUlhYT2VmeVFmWTJWaDN2clkyQlBXVmhpX0Q0RURJVTNsNDZXUlBGeG5FUmxtdWlxRTZKSWM2M1U0US1tNkRBbDhUX0toVGk3Y09zR18xMnJzQ0tIaEY4RnlrbllyVzk1YU82bThqMFRLV3Zxb2V2R294TQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "한국은행은 분열에도 불구하고 인플레이션 위험이 남아 있다고 보고 있다.",
          "original_url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxOMUkwWmcyczFackZxMDNyS2hxQ2pvZmJ3Tk5oNWlFa0dlUVZEV3YyTWU1M2p3dDFxcGVrUThQT2ZneGV6YVVLVXdfclVubHVyLUdwcmxhQ293bEdzVUtGanc2X1VZZHh3bXA2Qkh4dDFZVktWSzFYMnFnVWRRek1oZUw4U3FrUno0RkxpTzl3d3NPSTlRdzRIVXhIRDFnRjhPSUhad1lVdVlEZS1xYTJQamgwNGdGZl9hZXJvOEpVMGJWdjY2di1wTndnRkpyUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMizgFBVV95cUxOMUkwWmcyczFackZxMDNyS2hxQ2pvZmJ3Tk5oNWlFa0dlUVZEV3YyTWU1M2p3dDFxcGVrUThQT2ZneGV6YVVLVXdfclVubHVyLUdwcmxhQ293bEdzVUtGanc2X1VZZHh3bXA2Qkh4dDFZVktWSzFYMnFnVWRRek1oZUw4U3FrUno0RkxpTzl3d3NPSTlRdzRIVXhIRDFnRjhPSUhad1lVdVlEZS1xYTJQamgwNGdGZl9hZXJvOEpVMGJWdjY2di1wTndnRkpyUQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:07"
    },
    {
      "source": "Reuters",
      "title_ko": "논평: 연준(Fed)의 2027년 금리 인하는 극도로 낮을 수 있습니다.",
      "title_en": "COMMENTARY: Fed rate cuts in 2027 may be extremely under-priced",
      "summary_ko": "논평: 연준(Fed)의 2027년 금리 인하는 극도로 낮을 수 있습니다. 관련 핵심 동향이 발표되었습니다. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxQY1RjaHk4OEEyZjFVYzhYcUl1enU5NGs3UmVsV1JTcHlwcEVGMXhSc3RvT3prUlcxYTRqRFJFZjJDLWtXbGt0aUpfWlRCSENGa2tzTUkwOEotalFfV1RoS2xoUGJJOWtETjJ5b3VyR1BpLXhyNVBxWlhoZVBKdUhXbUY5N2x0WDc2UFhPaGh4TnU1a0JsX2p1VXRpZTBtQUpkR0duRm9ZN2ZNU1FuVmhNUG5aQnU1al9ibUN5a0cxdDRmSWNW?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixAFBVV95cUxQY1RjaHk4OEEyZjFVYzhYcUl1enU5NGs3UmVsV1JTcHlwcEVGMXhSc3RvT3prUlcxYTRqRFJFZjJDLWtXbGt0aUpfWlRCSENGa2tzTUkwOEotalFfV1RoS2xoUGJJOWtETjJ5b3VyR1BpLXhyNVBxWlhoZVBKdUhXbUY5N2x0WDc2UFhPaGh4TnU1a0JsX2p1VXRpZTBtQUpkR0duRm9ZN2ZNU1FuVmhNUG5aQnU1al9ibUN5a0cxdDRmSWNW%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 16 Dec 2026 14:49:12 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "연준(Fed)의 Musalem은 가격을 길들이려면 '몇 가지' 금리 인상이 필요하다고 말합니다",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOUkZfU3pVTUhWUk90SHhnaWo0cWlCWWxyRFlKVi0tWEtLYTgwVmpzLVVoTmtMNW8wal9wUlFweHRpXzNyUWpNNWVYVXVsS3JTOWVPUy03cjlMX0ZrYWhua2NIdi0zVXhpUzdmUUxHU3BSYzFaUXpzdGVPYk1VU2tjckJSN3E5bWNWaGVwSkdwb2hIT0NvUFFEdmQwSFk1bFg1U3E0RTB0Rk0wdWMxWDA5VDNvWQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxOUkZfU3pVTUhWUk90SHhnaWo0cWlCWWxyRFlKVi0tWEtLYTgwVmpzLVVoTmtMNW8wal9wUlFweHRpXzNyUWpNNWVYVXVsS3JTOWVPUy03cjlMX0ZrYWhua2NIdi0zVXhpUzdmUUxHU3BSYzFaUXpzdGVPYk1VU2tjckJSN3E5bWNWaGVwSkdwb2hIT0NvUFFEdmQwSFk1bFg1U3E0RTB0Rk0wdWMxWDA5VDNvWQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:09"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Riksbank, 2월에 Play에서 소개하기: Decision Guide 유지",
      "title_en": "Riksbank Set to Keep February Rate Hike in Play: Decision Guide",
      "summary_ko": "Riksbank, Play에서 2월의 소개를 계속 유지: 결정 가이드 Bloomberg.com. 중앙은행 통화정책 기조 및 글로벌 잉여 유동성 흐름의 변화를 나타내는 주요 매크로 시그널입니다. Bloomberg뿐만 아니라 CNBC 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxOc1ctd2dqRDBwcW96ZjdCZVA1Y1FwM215Y0kyMlEydnhjelo0OU1NUDNzY2RJbHJNajBoWllUSEJpNlgySU1WWDA5SzN1X1Fmb2RLVkh4Y192RV84SzlaSFZmcW8wb0E2S2x3bG5PWUNLNnNNTGRTUF81YWpoUmw4X1lTLS11ZHhzTXA1dldLZ0ZZcTNsTmlhNnhYd1daZWdVYV8zVFkyMTJCMkxPTzV0aDN3cw?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxOc1ctd2dqRDBwcW96ZjdCZVA1Y1FwM215Y0kyMlEydnhjelo0OU1NUDNzY2RJbHJNajBoWllUSEJpNlgySU1WWDA5SzN1X1Fmb2RLVkh4Y192RV84SzlaSFZmcW8wb0E2S2x3bG5PWUNLNnNNTGRTUF81YWpoUmw4X1lTLS11ZHhzTXA1dldLZ0ZZcTNsTmlhNnhYd1daZWdVYV8zVFkyMTJCMkxPTzV0aDN3cw%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 15 Dec 2026 11:04:46 GMT",
      "related_articles": [
        {
          "source": "CNBC",
          "title_ko": "세인트루이스 연준(Fed) 무살렘 총재, 인플레이션 억제 위해 '몇 차례 더' 금리 인상 예상",
          "original_url": "https://news.google.com/rss/articles/CBMijwFBVV95cUxORExKdlN4dC14R1I4VjA1blNHQTE5VHBINVNKN0pZaENRZk5OT3lfNWdBZDh2Q3c1SDhFMGV5OUtIaS00NDc0TVNTcmFzNlV4dGRhcVhFMGlnRnJwNWVNZHdkYWJTdDZOSEFQUDM1Y2wtUWhoTXBKaXpTY1VVOER0YkwzSFBMWkdOTTUyYTJrVdIBlAFBVV95cUxQWXBDd1pQVEV6alBsdXFaaHdzUUNtV3lPcDBEeE1pdWVUM3ZpQzVkajJsV0ZvaTQ0UG80X3VjWHhGWUZoc1FiTExfS0xrU3FSNzZVbE9nUW5BaTFONjRXRVN4Zy1sUWNibGNFZGJsS09YLVJaMW1iSXlNUkkyLVpQZkozUHRaRjFWYUlCd2ZzRzhBaEIx?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMijwFBVV95cUxORExKdlN4dC14R1I4VjA1blNHQTE5VHBINVNKN0pZaENRZk5OT3lfNWdBZDh2Q3c1SDhFMGV5OUtIaS00NDc0TVNTcmFzNlV4dGRhcVhFMGlnRnJwNWVNZHdkYWJTdDZOSEFQUDM1Y2wtUWhoTXBKaXpTY1VVOER0YkwzSFBMWkdOTTUyYTJrVdIBlAFBVV95cUxQWXBDd1pQVEV6alBsdXFaaHdzUUNtV3lPcDBEeE1pdWVUM3ZpQzVkajJsV0ZvaTQ0UG80X3VjWHhGWUZoc1FiTExfS0xrU3FSNzZVbE9nUW5BaTFONjRXRVN4Zy1sUWNibGNFZGJsS09YLVJaMW1iSXlNUkkyLVpQZkozUHRaRjFWYUlCd2ZzRzhBaEIx%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:10"
    },
    {
      "source": "Reuters",
      "title_ko": "이란 전쟁이 오일 쇼크 우려를 불러일으키면서 해외 자금 유출이 아시아 증시를 강타했습니다.",
      "title_en": "Foreign outflows hit Asian stocks as Iran war drives oil shock fears",
      "summary_ko": "이란 전쟁으로 인한 석유 충격으로 해외 자금 유출로 아시아 증시 타격. 중동 및 동유럽 지정학적 긴장 고조에 따른 국제 유가·원자재 공급망 충격과 인플레이션 재점화 가능성에 유의할 필요가 있습니다. Reuters뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "한국 주식, 이란 전쟁 위험으로 2024년 이후 최악의 매도세 겪어",
          "original_url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPOFNxZXN1QTZBR0ZzNXJJRWxhdXpaTGlPejRWRGxtX19WWjdQejB2UHdDVnhaY3NWVlV5U1N1N0lNdlZEVFFwQlBnTlFPWVJNRndYUmJGdjFnUGszb3Fjemd4aUQzdmpNM0hJdkw5NGdpREVtRzVVSF95OFhETlJpU3B6RWdRVnZ2VkRwVEFUUk0xWHh1dXFSNG1ZYmN3SVdTaGpzRmxGT08wMUk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqwFBVV95cUxPOFNxZXN1QTZBR0ZzNXJJRWxhdXpaTGlPejRWRGxtX19WWjdQejB2UHdDVnhaY3NWVlV5U1N1N0lNdlZEVFFwQlBnTlFPWVJNRndYUmJGdjFnUGszb3Fjemd4aUQzdmpNM0hJdkw5NGdpREVtRzVVSF95OFhETlJpU3B6RWdRVnZ2VkRwVEFUUk0xWHh1dXFSNG1ZYmN3SVdTaGpzRmxGT08wMUk%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "오라클은 뛰어오르지만 미국 주식은 에너지 주가 하락으로 마감",
          "original_url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxQT3A3Tl9NbTNHdExmQUhVQ1pIOUdqbFJtZFpPcjQydnBYTlpVdkktaHFiZE5DOV9SRGE3RXhtZUN2OHNnMjlYeThDZVJieUEzTXBmWkFPUm81WFFBQ0QyUlhlODZFQ0x3QVVWZDJQNmVhRTI4Mzk1LUd3RlZwRmw0eFZ5NENHUjZhdlBWWV8xMS1VWm5LWWd5MWYtZl9fZzlJTUZxNFN3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipgFBVV95cUxQT3A3Tl9NbTNHdExmQUhVQ1pIOUdqbFJtZFpPcjQydnBYTlpVdkktaHFiZE5DOV9SRGE3RXhtZUN2OHNnMjlYeThDZVJieUEzTXBmWkFPUm81WFFBQ0QyUlhlODZFQ0x3QVVWZDJQNmVhRTI4Mzk1LUd3RlZwRmw0eFZ5NENHUjZhdlBWWV8xMS1VWm5LWWd5MWYtZl9fZzlJTUZxNFN3%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:13"
    },
    {
      "source": "Reuters",
      "title_ko": "미 국채/재무부장관 베센트가 이란의 위협 이후 군사기지로 이동했다고 소식통이 전했습니다.",
      "title_en": "US Treasury chief Bessent moved to military base after Iranian threats, sources say",
      "summary_ko": "미 국채/재무부장관 베센트가 이란의 위협 이후 군사기지로 이동했다고 소식통이 로이터통신에 말했다. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. Reuters뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "미국채/재무부수익(금리)이 다년간 최고치로의 급등이 식으면서 하락했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMieEFVX3lxTE5JN3hlTGd4VlZhb0g2Y1AzdHJ3ZVZYOHJ3UDI3X1NpekdCemxHTlpsbVl2NUxLTmdUU2dmTFB2QlFWQmJXN2syaVh3OHdMR294SzRUMUhzRktsbk50UG9JMks1dWZqQldIYmllQUpyWjhHRFZERVVhVtIBfkFVX3lxTFBiS2VYTXRVaXVCQXUzd0VTNXZSYXQxRWl5V18xSXVlZVBXeEdjMkIwWGloZlVKalh5SjU2RmF3dGxfNEpzd05SMjczOXNmQTFZTGloaUdOdzAxMVRuWXc1ME9mb0RCYThITTZrQnNKM3NuQ1NKUDBsY1lEVU1PUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMieEFVX3lxTE5JN3hlTGd4VlZhb0g2Y1AzdHJ3ZVZYOHJ3UDI3X1NpekdCemxHTlpsbVl2NUxLTmdUU2dmTFB2QlFWQmJXN2syaVh3OHdMR294SzRUMUhzRktsbk50UG9JMks1dWZqQldIYmllQUpyWjhHRFZERVVhVtIBfkFVX3lxTFBiS2VYTXRVaXVCQXUzd0VTNXZSYXQxRWl5V18xSXVlZVBXeEdjMkIwWGloZlVKalh5SjU2RmF3dGxfNEpzd05SMjczOXNmQTFZTGloaUdOdzAxMVRuWXc1ME9mb0RCYThITTZrQnNKM3NuQ1NKUDBsY1lEVU1PUQ%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "미국 적자를 억제하려는 Bessent의 계획에 회의론이 제기됨",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxNUXNIa0NyX0tHTXRKVHZoUlpGYW41c2ZxNk9UelVjNWtWUzFERzJsUlB3bkdCb3NsUUdQTFVZSzBIcnVqN1JUZ2dGbEVyN2N6Y3hZY3hOd1BQQ3BoOTBXaTVNV1dJLVl4Ni1qenVtWFJ0aXcxSnlvZHJfaW8xNzVGRzJhMHpSVkpLLWpKTGpWb2lDWjRJRGwxTy1sSmdqUHdhVE5QbkVSYlFwVmlfdzFXU2hONkgxQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxNUXNIa0NyX0tHTXRKVHZoUlpGYW41c2ZxNk9UelVjNWtWUzFERzJsUlB3bkdCb3NsUUdQTFVZSzBIcnVqN1JUZ2dGbEVyN2N6Y3hZY3hOd1BQQ3BoOTBXaTVNV1dJLVl4Ni1qenVtWFJ0aXcxSnlvZHJfaW8xNzVGRzJhMHpSVkpLLWpKTGpWb2lDWjRJRGwxTy1sSmdqUHdhVE5QbkVSYlFwVmlfdzFXU2hONkgxQQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "독점: US 미 국채/재무부의 IMF 건너뛰기 요청",
          "original_url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxPS0Fvek5PSXlPRmt0Z3pZd2JXcHpwcC1VSkNUdFRKRFVvNkFpNEJtMXJkd3JSSk9BMmV1aXdLRlBnTjNGMXdxaFl3M0NXc0VlTV8yT3VjMHA2b3pRekZXblctZUVfeGtXNm1zUHBsWTBIMzgwV2xCU01ndm9NWWRwMXYzSy0zNFJvUERHUUNvVll3QktBYmdNN2dnYTh4ZlVOeVk1SElVUlFqVjBpdVhyTzJR?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisgFBVV95cUxPS0Fvek5PSXlPRmt0Z3pZd2JXcHpwcC1VSkNUdFRKRFVvNkFpNEJtMXJkd3JSSk9BMmV1aXdLRlBnTjNGMXdxaFl3M0NXc0VlTV8yT3VjMHA2b3pRekZXblctZUVfeGtXNm1zUHBsWTBIMzgwV2xCU01ndm9NWWRwMXYzSy0zNFJvUERHUUNvVll3QktBYmdNN2dnYTh4ZlVOeVk1SElVUlFqVjBpdVhyTzJR%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "미 국채/재무부의 Bessent는 대규모 채권 환매가 더욱 증가할 수 있다고 말했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxPTWc4bVJ0eEl6MmpreFhiWU9RajRyM05KRDVuNU01TkZnY3UxRTdHSkFBTEwtWVV3dHJfczQyS0dNcW9uR2s4cXRDUmN6Y1FjaUZULWpxejJGMUdRWHlnQi1rekZjN2hyQXJmUXZlMGJocGFkaVQwOUtQMWFNYUVyZG9WQnBtYUlEQVdvdnp0dnE1aTlRNUZ1Q1d6OFUyb2IyTEluOXB6Y0RIU0JOSzhmS1l3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisgFBVV95cUxPTWc4bVJ0eEl6MmpreFhiWU9RajRyM05KRDVuNU01TkZnY3UxRTdHSkFBTEwtWVV3dHJfczQyS0dNcW9uR2s4cXRDUmN6Y1FjaUZULWpxejJGMUdRWHlnQi1rekZjN2hyQXJmUXZlMGJocGFkaVQwOUtQMWFNYUVyZG9WQnBtYUlEQVdvdnp0dnE1aTlRNUZ1Q1d6OFUyb2IyTEluOXB6Y0RIU0JOSzhmS1l3%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:18"
    },
    {
      "source": "Bloomberg",
      "title_ko": "트럼프의 관세와 이란 전쟁에 대해 당신이 지불하는 금액은 다음과 같습니다.",
      "title_en": "Here’s How Much You’re Paying for Trump’s Tariffs and Iran War",
      "summary_ko": "트럼프의 관세와 이란 전쟁에 대해 당신이 지불하는 금액은 다음과 같습니다. Bloomberg. 중동 및 동유럽 지정학적 긴장 고조에 따른 국제 유가·원자재 공급망 충격과 인플레이션 재점화 가능성에 유의할 필요가 있습니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "모로코가 2위를 눈앞에 두고 있다",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxOZ3hDR1YxR0RNVFZfRXVPVmNmTldwZnRRTlRPYVZYb1U2dW51cGhYdFlaYXE2VWJCblY4NWJKczFKTmJLMUVCbWZyS0JMMExVVzh1ZkhYQTNka1BWNENnUkNDOHBHd0YwaXNXMDh3MHdZSWM5WUt3VU0zalFleDZVZzUtZzMteWRoQmlseURQQ0tSYV93bG8zbFd6M3hmdENDc3Zpa24tUTdFY0k3WjRMUA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxOZ3hDR1YxR0RNVFZfRXVPVmNmTldwZnRRTlRPYVZYb1U2dW51cGhYdFlaYXE2VWJCblY4NWJKczFKTmJLMUVCbWZyS0JMMExVVzh1ZkhYQTNka1BWNENnUkNDOHBHd0YwaXNXMDh3MHdZSWM5WUt3VU0zalFleDZVZzUtZzMteWRoQmlseURQQ0tSYV93bG8zbFd6M3hmdENDc3Zpa24tUTdFY0k3WjRMUA%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "2025년 트럼프 관세로 인한 손실 해소에 달러 인치 가까워졌습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNX2xrRHdRaEI2ZnZRcnE4ejAxWnBGekF1M3BpUkFDaTluREVZN1NIS2pBMzIyWGFZdDc5UmdVeTBJMFVIdmNPSGkwYWxwTmEyNXJWTUQyZHRzcXM5U0pHVkhHcVZjd3d0c2R6VUdtYTZhd2RhUTU3b3B3a2hOM3gwME1vY3dIQWhWOVFLUnRmWnVHQU0wbUlKMlNaTUJ6ZlRkZnZCZkNwSEtBVEY5ZWg3TDhvUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxNX2xrRHdRaEI2ZnZRcnE4ejAxWnBGekF1M3BpUkFDaTluREVZN1NIS2pBMzIyWGFZdDc5UmdVeTBJMFVIdmNPSGkwYWxwTmEyNXJWTUQyZHRzcXM5U0pHVkhHcVZjd3d0c2R6VUdtYTZhd2RhUTU3b3B3a2hOM3gwME1vY3dIQWhWOVFLUnRmWnVHQU0wbUlKMlNaTUJ6ZlRkZnZCZkNwSEtBVEY5ZWg3TDhvUQ%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "미국, 베트남, 미국 상품에 대한 관세 인하 무역 협정 체결",
          "original_url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxPWnFJbXNRUDI2Vl9tS0NZQW5rTUNsSnVRYjVicVYycm9VMmx3SjllNDNyZ2lPRXdydEpjcFU4eHIxM0J5OGEyODRmOTJuMXF6bDJULVhuUjl4V1d2S1BJXzNwZENxY0Z1V2MwMkxlNlIwVFd6VUxhMnJmY0tReTJZZHNqd2JKazlveWdsM2xUTncyVkNxc01PLTJzWlZsS2ZoV2J2a3ZfU3Y1VmREMUtVaV9n?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisgFBVV95cUxPWnFJbXNRUDI2Vl9tS0NZQW5rTUNsSnVRYjVicVYycm9VMmx3SjllNDNyZ2lPRXdydEpjcFU4eHIxM0J5OGEyODRmOTJuMXF6bDJULVhuUjl4V1d2S1BJXzNwZENxY0Z1V2MwMkxlNlIwVFd6VUxhMnJmY0tReTJZZHNqd2JKazlveWdsM2xUTncyVkNxc01PLTJzWlZsS2ZoV2J2a3ZfU3Y1VmREMUtVaV9n%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "글로벌 경제 전반에 걸친 트럼프의 관세 추적",
          "original_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE44cWRvMnZYODk0SmduSElrclpzbDRtOF80VHhJRGpiWDJHTGJxNXM4TjEteEhqWGhGaGFPd3ZXWGE0cnFHQzBLdVhha2J3UXZWZkRwUENCMkduUENkb2w3WWd5VzZmLU14?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiaEFVX3lxTE44cWRvMnZYODk0SmduSElrclpzbDRtOF80VHhJRGpiWDJHTGJxNXM4TjEteEhqWGhGaGFPd3ZXWGE0cnFHQzBLdVhha2J3UXZWZkRwUENCMkduUENkb2w3WWd5VzZmLU14%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:21"
    },
    {
      "source": "Wall Street Journal",
      "title_ko": "Ifo는 이란 전쟁이 인플레이션을 부채질함에 따라 독일 성장 예측을 하향 조정했습니다.",
      "title_en": "Ifo Cuts German Growth Forecasts as Iran War Fuels Inflation",
      "summary_ko": "Ifo, 이란 전쟁으로 인한 인플레이션으로 인해 독일 성장 전망 하향 WSJ. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. Wall Street Journal뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxQRTBHX2U2dXBPOWJReThuZjBpN29mS25RTXltb1FnZTNoNmFHc2FZSElKUm1zVjlndVFtOGgzMnp3MHlHbVhLRWZsV0UzZWhQZWxWYjU2dWxqTEE2U2U2amRlUEZXV1ZZVUJrQ0d2U0FXdWZRc3R1c3IwaW9FcmY3cE1lYllmaEFrRE56XzZKelB6MlhnMWpfbHJjQ09ReDlkc0x4UQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipAFBVV95cUxQRTBHX2U2dXBPOWJReThuZjBpN29mS25RTXltb1FnZTNoNmFHc2FZSElKUm1zVjlndVFtOGgzMnp3MHlHbVhLRWZsV0UzZWhQZWxWYjU2dWxqTEE2U2U2amRlUEZXV1ZZVUJrQ0d2U0FXdWZRc3R1c3IwaW9FcmY3cE1lYllmaEFrRE56XzZKelB6MlhnMWpfbHJjQ09ReDlkc0x4UQ%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 14 Dec 2026 10:51:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "거래자들이 석유 가격 하락과 미국 인플레이션 둔화에 무게를 두면서 금은 안정되었습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxQLWFYWERTdVhNaUJNMk5HWkE0VjRhRjhPVjdheE5SdEJqQUtJcE5iWFJpMF9BWFpxYWhCZ0E0YXp6RllaUGZMMDhuQS1UZDJ3c0tnMlpuUnB4MXM4ekJKMURjRV81SUxHNVFJZWo4X3g0Y2tLN1NONllxR3RfeTNjRlhBSlpkZVdjN1I1bHlkWEVIVEVEY1RvRE9xSEFkd0llTjhlVkJ3a3VqTzdVT0FMT25ubmdUQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxQLWFYWERTdVhNaUJNMk5HWkE0VjRhRjhPVjdheE5SdEJqQUtJcE5iWFJpMF9BWFpxYWhCZ0E0YXp6RllaUGZMMDhuQS1UZDJ3c0tnMlpuUnB4MXM4ekJKMURjRV81SUxHNVFJZWo4X3g0Y2tLN1NONllxR3RfeTNjRlhBSlpkZVdjN1I1bHlkWEVIVEVEY1RvRE9xSEFkd0llTjhlVkJ3a3VqTzdVT0FMT25ubmdUQQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "인플레이션 데이터보다 앞서 남아프리카 랜드가 안정적으로 유지됨",
          "original_url": "https://news.google.com/rss/articles/CBMimwFBVV95cUxPQW1wM0lhR3NBRTZ4YmF5OGFaVEVSR29LMnQ3LUd0eE1hcWRmUWIxdGxkWGVwS1ZUQkhMeTFTcWhUaFhnQngzY2N6ZTkycDhub01DelVqMGtFZEJObUJIMUliUlZiZDk5WXJVOUpDdGVSbS1PalNxTnByRjJyZnNJOHJ5MUFVT0REc3NGTFNHV29lUEZnQ1Z0Vy1kOA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMimwFBVV95cUxPQW1wM0lhR3NBRTZ4YmF5OGFaVEVSR29LMnQ3LUd0eE1hcWRmUWIxdGxkWGVwS1ZUQkhMeTFTcWhUaFhnQngzY2N6ZTkycDhub01DelVqMGtFZEJObUJIMUliUlZiZDk5WXJVOUpDdGVSbS1PalNxTnByRjJyZnNJOHJ5MUFVT0REc3NGTFNHV29lUEZnQ1Z0Vy1kOA%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "인도 증시는 인플레이션 데이터에 대한 우려로 보합세로 마감",
          "original_url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOdVItZmFvMjh0WWNiZWI1VHNETEhLbzBZMDVKd1M1aG1rcUk1c0Y2TkhtYnBUMzMzQ0Y3eG53VFVXU0NJelRNZ1NncHYyaHFLMVhBMndod240cFA5RmhyT1FlM0JxaGFrbFdMSmlLWmliMVg2U3loVUlsMVVaVGtqaGhZQVl4TnU4R296djlhNjY3bk56LUZjM04xLWxXMklt?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMioAFBVV95cUxOdVItZmFvMjh0WWNiZWI1VHNETEhLbzBZMDVKd1M1aG1rcUk1c0Y2TkhtYnBUMzMzQ0Y3eG53VFVXU0NJelRNZ1NncHYyaHFLMVhBMndod240cFA5RmhyT1FlM0JxaGFrbFdMSmlLWmliMVg2U3loVUlsMVVaVGtqaGhZQVl4TnU4R296djlhNjY3bk56LUZjM04xLWxXMklt%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "IMF는 이집트가 프로그램이 종료됨에 따라 인플레이션 완화에 집중해야 한다고 말했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPR25LUFJjSVBieWFVTXR0cWFEWVplaUxXb2FOSnJ0R0hOZFRyRHF5Y2xKWFBEbmJGWENTS3Q2UmJoRnRNOUgtdEx0TTVSR3pZNFNTSWd5RDRwYV96RUxubWlWVEp5TXpNdXlYNVlYRm9pcGF6aHRDQ1BRbTdsUklHU2ItaXBrdFlWY1RxZmUwT0psX1JfY3NHc016bnVJeXczQVNZcmFRUzFxUUNWVVVtVkNLY20?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxPR25LUFJjSVBieWFVTXR0cWFEWVplaUxXb2FOSnJ0R0hOZFRyRHF5Y2xKWFBEbmJGWENTS3Q2UmJoRnRNOUgtdEx0TTVSR3pZNFNTSWd5RDRwYV96RUxubWlWVEp5TXpNdXlYNVlYRm9pcGF6aHRDQ1BRbTdsUklHU2ItaXBrdFlWY1RxZmUwT0psX1JfY3NHc016bnVJeXczQVNZcmFRUzFxUUNWVVVtVkNLY20%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:23"
    },
    {
      "source": "Bloomberg",
      "title_ko": "에너지 충격이 지속되면서 미국 생산자 물가는 상승",
      "title_en": "Underlying US Producer Prices Rise as Energy Shock Lingers",
      "summary_ko": "에너지 쇼크 지속으로 미국 생산자 물가 상승 Bloomberg.com. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxNVHV5UFlsRGp5czlBN21XYmdPWDJjVTRVNXhpU29lMEZKbldjaFBJNTA3R1poZmJpQlo2dlhYaWpzb2lJdzhTa3JNNmtPeS1MX0c1UEU0Q3hfSm5vWllRSTVHUXJkRTY3aXRSNE9xSWR5STJoNnI0bWE1SG5hWmFWR2VsUm9vVWJYTFJzRk9kTzZuemtMNVhwTU1QbF9lVEtuR2hKR0I4TQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipwFBVV95cUxNVHV5UFlsRGp5czlBN21XYmdPWDJjVTRVNXhpU29lMEZKbldjaFBJNTA3R1poZmJpQlo2dlhYaWpzb2lJdzhTa3JNNmtPeS1MX0c1UEU0Q3hfSm5vWllRSTVHUXJkRTY3aXRSNE9xSWR5STJoNnI0bWE1SG5hWmFWR2VsUm9vVWJYTFJzRk9kTzZuemtMNVhwTU1QbF9lVEtuR2hKR0I4TQ%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 15 Dec 2026 16:24:50 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "최근 억제 조치 이전에 동남아시아로의 미국 컴퓨터 수출 급증",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPSmdlUDQ1SncydWY5T3ZVVVBJT1dHdVNkeDUwWm11RzBVUklxUmdta3NqWGJSVkJPWTFiald6Z05ZSHVRekFlVTRGMXBKYTVhUnk2WjZZRXdZS0JUQ0l2V01rUF83Z09ONlQ5MTllcVBLZzlCWXpzM1F2eWJRdnFWajEyRnRSaVN5ekl2WHZ4YkRKeWR1a0h6cW9zQU4tZ1NaRjdGWGdBVElZakpiOVNPZzU0T25udw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxPSmdlUDQ1SncydWY5T3ZVVVBJT1dHdVNkeDUwWm11RzBVUklxUmdta3NqWGJSVkJPWTFiald6Z05ZSHVRekFlVTRGMXBKYTVhUnk2WjZZRXdZS0JUQ0l2V01rUF83Z09ONlQ5MTllcVBLZzlCWXpzM1F2eWJRdnFWajEyRnRSaVN5ekl2WHZ4YkRKeWR1a0h6cW9zQU4tZ1NaRjdGWGdBVElZakpiOVNPZzU0T25udw%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "미국 월간 생산자 물가 완화; 기본 추세가 더 확고해짐",
          "original_url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxOZDBXM09LSE5KNmtFLXVoOE55N08zcmFqRW1jVTh5eTl2bUZiZkFrZzZiVmJhdWNZRkp0NDVHWnJVdTdlMEhObVhXNFJXWlVMQkt6cTh5T0dqQUhqMEFQSDIxTElRX1N3bEZvSkdlUTZUbllfLWZoLXctYWozMFZKeTVjZ0NxVmdtY1EtbEF4YUV1QmVPdlpWTThpR3FsSkVwaHlINXBhUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipwFBVV95cUxOZDBXM09LSE5KNmtFLXVoOE55N08zcmFqRW1jVTh5eTl2bUZiZkFrZzZiVmJhdWNZRkp0NDVHWnJVdTdlMEhObVhXNFJXWlVMQkt6cTh5T0dqQUhqMEFQSDIxTElRX1N3bEZvSkdlUTZUbllfLWZoLXctYWozMFZKeTVjZ0NxVmdtY1EtbEF4YUV1QmVPdlpWTThpR3FsSkVwaHlINXBhUQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:23"
    },
    {
      "source": "Bloomberg",
      "title_ko": "이란 휴전으로 안도감을 느낀 한국 증시 급등",
      "title_en": "Korean Stocks, Won Surge After Iran Ceasefire Brings Relief",
      "summary_ko": "이란 휴전 후 한국 증시 급등 Bloomberg.com. 중동 및 동유럽 지정학적 긴장 고조에 따른 국제 유가·원자재 공급망 충격과 인플레이션 재점화 가능성에 유의할 필요가 있습니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "위험과 유입 완화를 위해 원화 가치가 상승할 것이라고 전략가들은 말합니다.",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxOaHg5T0hOVUhHbkJvdV9YczItVlZJd3IyQjk2amhBT1plR1JXWXNlZW9pOTlVVTJ2R2RtZGlxMEVmT0JTNG5zY0xkWXBNYVNOZWFPRnYxRnVfY2ozWWRjcHFkM0NzMjNuQklKWWd3Ukx0bTk1eENOdldwZkFkYng3dUhsUFBNOGVLSHlSUWtWdXMwTFdoeUVkekxzWGc3WXdrVzFLMnlmS2h3anU5SEM3YzdGZm4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxOaHg5T0hOVUhHbkJvdV9YczItVlZJd3IyQjk2amhBT1plR1JXWXNlZW9pOTlVVTJ2R2RtZGlxMEVmT0JTNG5zY0xkWXBNYVNOZWFPRnYxRnVfY2ozWWRjcHFkM0NzMjNuQklKWWd3Ukx0bTk1eENOdldwZkFkYng3dUhsUFBNOGVLSHlSUWtWdXMwTFdoeUVkekxzWGc3WXdrVzFLMnlmS2h3anU5SEM3YzdGZm4%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:27"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "신현송, FOMC 후 환율 안정에 한은 '호미질' 효과 묻자 \"어느 정도 작용\"",
      "title_en": "",
      "summary_ko": "신현송, FOMC 후 환율 안정에 한은 '호미질' 효과 묻자 \"어느 정도 작용\" 연합인포맥스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 연합인포맥스뿐만 아니라 연합뉴스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
      "related_articles": [
        {
          "source": "연합뉴스",
          "title_ko": "원/달러 환율 5.8원 오른 1,320.2원…미국 FOMC 경계감",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1mTW1xMDZVdHhFcS1kR09fdmNwMGNoX3BuYmt6MUlaU0pwZjUxYXVfbkkwNjRfLVUtV2NJcWFJSXN4Z1FHZjhRbHJ4X3lJZndZZjhSZ0NFYktxcXPSAWBBVV95cUxNNHhpQ0VhQzN6Um1XTEY0TElqNHZ0QnVKN01GeEtkM3NvQ1BYMnowa2JqVkhWeG1rZFBrLVVXNjdROFFITXpHXzAyUjNzdGllendFT2wzcklpenNLbklGMTQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1mTW1xMDZVdHhFcS1kR09fdmNwMGNoX3BuYmt6MUlaU0pwZjUxYXVfbkkwNjRfLVUtV2NJcWFJSXN4Z1FHZjhRbHJ4X3lJZndZZjhSZ0NFYktxcXPSAWBBVV95cUxNNHhpQ0VhQzN6Um1XTEY0TElqNHZ0QnVKN01GeEtkM3NvQ1BYMnowa2JqVkhWeG1rZFBrLVVXNjdROFFITXpHXzAyUjNzdGllendFT2wzcklpenNLbklGMTQ?oc=5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:27"
    },
    {
      "source": "Bloomberg",
      "title_ko": "97년 참사로 상처받은 한국, 초조하게 24회 개막",
      "title_en": "Scarred by ‘97 Crash, Korea Nervously Opens 24-Hour Won Trading",
      "summary_ko": "97년 참사로 상처받은 한국, 초조하게 24회 개막 관련 핵심 동향이 발표되었습니다. 국내 금융시장에 대한 외국인 자본 유출입 및 환율 안정성에 영향을 주는 주요 요인입니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "한국 계획 24",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxPMWVpZE85RGUzVkdGWnJvTjkwbkQxV0VoNUV6Q2lvNFA0emh2WGxJYnJRS0MwOVcyZ2pZUTcxb2Z1MTJkUTR0N1lkQkhEZG5YYmZPUkZzNGNJdTRMWDA3MU9jajR4ZVU5MFhmTllOaFBlRDh2Q3Q0VTcxNk0wcVROa1NrTlNVbUVtbHNKckNkdUpZS0pIa0x5RmFJLVVsTFJrNmhmUDZ3UzhEemRSNml6RWhSSUM?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxPMWVpZE85RGUzVkdGWnJvTjkwbkQxV0VoNUV6Q2lvNFA0emh2WGxJYnJRS0MwOVcyZ2pZUTcxb2Z1MTJkUTR0N1lkQkhEZG5YYmZPUkZzNGNJdTRMWDA3MU9jajR4ZVU5MFhmTllOaFBlRDh2Q3Q0VTcxNk0wcVROa1NrTlNVbUVtbHNKckNkdUpZS0pIa0x5RmFJLVVsTFJrNmhmUDZ3UzhEemRSNml6RWhSSUM%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:29"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "국고 3년 금리, 3.5%선 하회…증시 약세·외국인 순매수(종합)",
      "title_en": "",
      "summary_ko": "국고 3년 금리, 3.5%선 하회…증시 약세·외국인 순매수(종합) 연합인포맥스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 연합인포맥스뿐만 아니라 비건뉴스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE85RTNsbGxQLWxLdkxWT1FueW1raml5amhKVmMwOXk1aGdhZU92Ty1Dd0RFTzF3WnByRVhQOFo2dVQ0T0pDNDVsNlF1bHhybUhPTXdRZDNZaThXSkJOYTFid1lEME5Mek9zUjI5UHI1cnE?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE85RTNsbGxQLWxLdkxWT1FueW1raml5amhKVmMwOXk1aGdhZU92Ty1Dd0RFTzF3WnByRVhQOFo2dVQ0T0pDNDVsNlF1bHhybUhPTXdRZDNZaThXSkJOYTFid1lEME5Mek9zUjI5UHI1cnE?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 16 Dec 2026 02:18:26 GMT",
      "related_articles": [
        {
          "source": "비건뉴스",
          "title_ko": "[종목 브리핑] 삼성SDI 외국인 순매수 전환",
          "original_url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE5qUzh3Z1hoVFJxT2dWcmpDcFROWnFoY2cyaVQydjFCaTF3WDJYV05rcUxKZGVtWFYtM2JmQmR1ZWEydVlsVmx1T0Z5YkJJQUQ5M1daTWk1aUN4MU5hdlNGTnBLMlpadw?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE5qUzh3Z1hoVFJxT2dWcmpDcFROWnFoY2cyaVQydjFCaTF3WDJYV05rcUxKZGVtWFYtM2JmQmR1ZWEydVlsVmx1T0Z5YkJJQUQ5M1daTWk1aUN4MU5hdlNGTnBLMlpadw?oc=5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:29"
    },
    {
      "source": "IDNFinancials",
      "title_ko": "외국인 매도 종목 공개, BI 기준금리 결정 앞두고 IHSG 하락",
      "title_en": "",
      "summary_ko": "외국인 매도 종목 공개, BI 기준금리 결정 앞두고 IHSG 하락 IDNFinancials. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. IDNFinancials에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMi2wJBVV95cUxOaUxhVC00NkVEUS14MzBJa0FWblduOWMtSUNyTFoyTERIMWNSSmVGZk1mWVl3cW41Vk83T3RXLVdHell4Tl9vbHNORXI4cWpKYWxMSndJVG9JNHpyTkNkX3d0X1JrWXotVjkxdzRuLThxczNGcE5xSW0tWGVGcldvQnQxQVFEYklOdzNBdFJyZnZrY3BoUWp5T2xLOUx0cXVHQ2FtR3F6VDFaZmlwNktYbUZ0VzMySjU0VW56bmV4ZEpadGF3VHk1dm8yNloyXzk0Y0l3bGZrYzF6d2JWRjRvcXdSNG1pY0tyTVpWaXFVUXdlTGRNeVMyRFNBS0FvTFpVS2thWjZaTHFXMEtuMXdFOFUzQXR3UkFTVE93bFhDU2lmR0JGOFgxMXJ1bENRR0Y2SHhOTTRhTFl2SFgzb2V1a2llYlZGOVBrVy11OFl3cGx5M3NKVVVBWW5Vbw?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMi2wJBVV95cUxOaUxhVC00NkVEUS14MzBJa0FWblduOWMtSUNyTFoyTERIMWNSSmVGZk1mWVl3cW41Vk83T3RXLVdHell4Tl9vbHNORXI4cWpKYWxMSndJVG9JNHpyTkNkX3d0X1JrWXotVjkxdzRuLThxczNGcE5xSW0tWGVGcldvQnQxQVFEYklOdzNBdFJyZnZrY3BoUWp5T2xLOUx0cXVHQ2FtR3F6VDFaZmlwNktYbUZ0VzMySjU0VW56bmV4ZEpadGF3VHk1dm8yNloyXzk0Y0l3bGZrYzF6d2JWRjRvcXdSNG1pY0tyTVpWaXFVUXdlTGRNeVMyRFNBS0FvTFpVS2thWjZaTHFXMEtuMXdFOFUzQXR3UkFTVE93bFhDU2lmR0JGOFgxMXJ1bENRR0Y2SHhOTTRhTFl2SFgzb2V1a2llYlZGOVBrVy11OFl3cGx5M3NKVVVBWW5Vbw?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 16 Dec 2026 05:40:00 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-16 20:01:29"
    },
    {
      "source": "연합뉴스",
      "title_ko": "미국 내일 기준금리 결정…인상은 기정사실·점도표 주목",
      "title_en": "",
      "summary_ko": "미국 내일 기준금리 결정…인상은 기정사실·점도표 주목 연합뉴스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 연합뉴스뿐만 아니라 연합뉴스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "연합뉴스",
          "title_ko": "미국 기준금리 인상…한은, 추가 긴축 나서나",
          "original_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBWUDJ5eHVpMGFLUXotYS1jNUtET3poS3RDNUhmY3Q5WGU4bGNaRnpRbHhtem0tT0tPOTMtczBtWmwycWR1T0RoYkdob1FCbzJhQmdnZlVtUVJ3TmhPTzNUM3hnUTJmREk?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBWUDJ5eHVpMGFLUXotYS1jNUtET3poS3RDNUhmY3Q5WGU4bGNaRnpRbHhtem0tT0tPOTMtczBtWmwycWR1T0RoYkdob1FCbzJhQmdnZlVtUVJ3TmhPTzNUM3hnUTJmREk?oc=5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:29"
    },
    {
      "source": "YTN",
      "title_ko": "한국은행, '지방 이전' 관련 긴급 간부회의...신현송 \"대외신인도 악영향\"",
      "title_en": "",
      "summary_ko": "한국은행, '지방 이전' 관련 긴급 간부회의...신현송 \"대외신인도 악영향\" YTN. 한국은행의 금리 결정 및 국내 수출입 펀더멘털, 가계부채와 부동산 경기에 미치는 파급 효과를 주목할 필요가 있습니다. YTN뿐만 아니라 뉴시스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1yQk5PdHRPUV9wNVJuZXljQ0UtRG43U05iNTMteDdhQ3pTeGZZRWNHQUxTTjJyYk5ZUHZiSjh1djFSeXNFSHAxYWJBb0d1S1lERUk4cnFxeHdiVDVKbEE?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1yQk5PdHRPUV9wNVJuZXljQ0UtRG43U05iNTMteDdhQ3pTeGZZRWNHQUxTTjJyYk5ZUHZiSjh1djFSeXNFSHAxYWJBb0d1S1lERUk4cnFxeHdiVDVKbEE?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 16 Dec 2026 13:52:00 GMT",
      "related_articles": [
        {
          "source": "뉴시스",
          "title_ko": "신현송, '한국은행 지방 이전설'에 긴급 간부회의…노조도 강력 반발(종합)",
          "original_url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1KWnYwNVZGd0w1OTY0NlA2NmMtZHVlNnZKZUY0eVBXN2NxcENGajNNbTlONk1rWjlZN2hMNE51WWtULU1UM05DeTI5NE93eUZMMEFOZ0l1UC0wWmwzTnAwZ9IBeEFVX3lxTE51ZEZmWGNySjZtMkZLMVlZcE80UkpsRlBpdXlYRzdBN0tydTBLYnVRazZjRHBrU3FfeTY1QVhGY1gzZkNjM2ZMRUJfLWdyU09Tc0ZLV1lCNzJyelBxOWF6NWNXQTRYdG1paXNabkpSN1BRWWVGMFlDeQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1KWnYwNVZGd0w1OTY0NlA2NmMtZHVlNnZKZUY0eVBXN2NxcENGajNNbTlONk1rWjlZN2hMNE51WWtULU1UM05DeTI5NE93eUZMMEFOZ0l1UC0wWmwzTnAwZ9IBeEFVX3lxTE51ZEZmWGNySjZtMkZLMVlZcE80UkpsRlBpdXlYRzdBN0tydTBLYnVRazZjRHBrU3FfeTY1QVhGY1gzZkNjM2ZMRUJfLWdyU09Tc0ZLV1lCNzJyelBxOWF6NWNXQTRYdG1paXNabkpSN1BRWWVGMFlDeQ?oc=5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:29"
    },
    {
      "source": "뉴스21 통신",
      "title_ko": "한국은행, 내년 상반기 물가 상승률 2.8% 전망…추가 금리 인상 가능성",
      "title_en": "",
      "summary_ko": "한국은행, 내년 상반기 물가 상승률 2.8% 전망…추가 금리 인상 가능성 뉴스21 통신. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 뉴스21 통신에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE04SGZza0kzREdPTXNpeWtUQUZqLVRRMUMxTXlBZUl0R181TzVQajVYMjV0NTNnRERZalpMNG9xckVMV0xsSl9DZS1EMGNSb3g0MTBhSFNB?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE04SGZza0kzREdPTXNpeWtUQUZqLVRRMUMxTXlBZUl0R181TzVQajVYMjV0NTNnRERZalpMNG9xckVMV0xsSl9DZS1EMGNSb3g0MTBhSFNB?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 16 Dec 2026 00:16:11 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-16 20:01:29"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "가계부채 80% 눈앞에…금융당국, SSyRB 발동 기준 재검토",
      "title_en": "",
      "summary_ko": "가계부채 80% 눈앞에…금융당국, SSyRB 발동 기준 재검토 연합인포맥스. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. 연합인포맥스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9wLUxkR0twNlN6Z3FoQ1lwQ3Jqc2NyZWU3RVB3a19xNEp1TFp0TUZnOXpETTFOTW1GWW15em8yRVFvYVNqNFZlVDg5M01JcXlLaDJvZmNjZ2VEejFtODJiekJUV3NtcmNydHlYV2cxNmc?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9wLUxkR0twNlN6Z3FoQ1lwQ3Jqc2NyZWU3RVB3a19xNEp1TFp0TUZnOXpETTFOTW1GWW15em8yRVFvYVNqNFZlVDg5M01JcXlLaDJvZmNjZ2VEejFtODJiekJUV3NtcmNydHlYV2cxNmc?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 25,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 16 Dec 2026 00:06:45 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-16 20:01:30"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "\"부동산PF, 건설사 부실·대출 축소에 연쇄 파급\"…금통위원도 연구 참여",
      "title_en": "",
      "summary_ko": "\"부동산PF, 건설사 부실·대출 축소에 연쇄 파급\"…금통위원도 연구 참여 연합인포맥스. 한국은행의 금리 결정 및 국내 수출입 펀더멘털, 가계부채와 부동산 경기에 미치는 파급 효과를 주목할 필요가 있습니다. 연합인포맥스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1hTERyeW5xSFdCY09faS1kZWppazd2Q0F0cFFCdEd2bFlmNW1VVEJnbzY4ZHBGd2dtU1RIZEZXcnY0TGVTbHQtc0IwRmpZNzdOUmRfeUlFUG5aMmxZRnZ6WEg5bXRCSnplWVg2ZmNyM2c?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1hTERyeW5xSFdCY09faS1kZWppazd2Q0F0cFFCdEd2bFlmNW1VVEJnbzY4ZHBGd2dtU1RIZEZXcnY0TGVTbHQtc0IwRmpZNzdOUmRfeUlFUG5aMmxZRnZ6WEg5bXRCSnplWVg2ZmNyM2c?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 25,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 16 Dec 2026 03:00:16 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-16 20:01:30"
    },
    {
      "source": "Reuters",
      "title_ko": "엔비디아, 헬스케어 담당 VP 파월 분해 업무 일부를 로리 켈러허에게 이양했다고 소식통",
      "title_en": "Nvidia shifts some of Healthcare VP Powell's duties to Rory Kelleher, source says",
      "summary_ko": "엔비디아, 헬스케어 부문 부사장의 일부 업무를 로리 켈러허에게 이양했다고 소식통이 로이터에 밝혔습니다. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxNa3NmVzdUeXVhUWtuVDNGUHJpcGx5R2VBR25JeUFsZVQ2MVNqX21LWGhPTkd4NGtGLWoyc2hMaHpzU1pvUW1kMld6dHpFcHZMQzZLcXN2UHBVWkRLSnZKUUlCVWx1R0p4NFpzRXB3U2NpWmV3WXUtYXE5RnV0R1NpNmVrNUtIb05LMDdYQ29Ib0VSTUVEZERtT1Z0X2lVVzJmX0h4VUtveTZPQUtUazFoM25Uck1uNVhfbWhR?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiuwFBVV95cUxNa3NmVzdUeXVhUWtuVDNGUHJpcGx5R2VBR25JeUFsZVQ2MVNqX21LWGhPTkd4NGtGLWoyc2hMaHpzU1pvUW1kMld6dHpFcHZMQzZLcXN2UHBVWkRLSnZKUUlCVWx1R0p4NFpzRXB3U2NpWmV3WXUtYXE5RnV0R1NpNmVrNUtIb05LMDdYQ29Ib0VSTUVEZERtT1Z0X2lVVzJmX0h4VUtveTZPQUtUazFoM25Uck1uNVhfbWhR%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Wed, 16 Dec 2026 18:15:55 GMT",
      "related_articles": [
        {
          "source": "TradingView",
          "title_ko": "블룸버그 통신은 Kimberly 파월이 휴가 중인 동안 Nvidia가 일부 VP 직무를 전환했다고 보도했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMi6wFBVV95cUxOM0t1M25sUE1FYmxvZi1FX1l1QzJqeFd3QkVsT2M2Ni1zMXFfYjRIMHhPVDNkZ1Bha2RLNnpuMGNqSFBYallGdnVzRnRBdE5JLW8zeWFYVHh1b0V6V0VuYnAxZ3A4SDBwWnBjNDJfWHZZQzlwSW14ZGp2eldpem43TlRkaFZlMlRpQkhGTnVhYkJMQkNrTHVtcHpnMWU0N25mM1ZFaWpvWTViTHl6RlRPdkhwYWMySUxWeGZWOWlIcEJfb2ZHa3JaMzVTeWdBVEd3ZkVub3ZxbXI2NDQzdXktak1zMHU0b1NLLWI4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi6wFBVV95cUxOM0t1M25sUE1FYmxvZi1FX1l1QzJqeFd3QkVsT2M2Ni1zMXFfYjRIMHhPVDNkZ1Bha2RLNnpuMGNqSFBYallGdnVzRnRBdE5JLW8zeWFYVHh1b0V6V0VuYnAxZ3A4SDBwWnBjNDJfWHZZQzlwSW14ZGp2eldpem43TlRkaFZlMlRpQkhGTnVhYkJMQkNrTHVtcHpnMWU0N25mM1ZFaWpvWTViTHl6RlRPdkhwYWMySUxWeGZWOWlIcEJfb2ZHa3JaMzVTeWdBVEd3ZkVub3ZxbXI2NDQzdXktak1zMHU0b1NLLWI4%3Foc%3D5"
        },
        {
          "source": "KELO-AM",
          "title_ko": "블룸버그 통신은 Kimberly 파월이 휴가 중인 동안 Nvidia가 일부 VP 직무를 전환했다고 보도했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxNemZ5aWs3YmtKVE9BTUpNNlFEM0wwb0lkQTN5bEVldkpkaERMSUZjRG81eUpKcEx3STE1WDZnekVwVExJRlR2eExwMHdkVXJOZDAyMkRJcnNVa2tuWlh5S0E2QklSVml5elp1MFhRbldVVEhoTWFwWThMYnhzcmtsYWtmT2lSS3ZIZG5RV0tZVWxNUmY0a0ltZDhQU0luS0t0V2owSkRlR3ppeHBuOXBBM3lwRjk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxNemZ5aWs3YmtKVE9BTUpNNlFEM0wwb0lkQTN5bEVldkpkaERMSUZjRG81eUpKcEx3STE1WDZnekVwVExJRlR2eExwMHdkVXJOZDAyMkRJcnNVa2tuWlh5S0E2QklSVml5elp1MFhRbldVVEhoTWFwWThMYnhzcmtsYWtmT2lSS3ZIZG5RV0tZVWxNUmY0a0ltZDhQU0luS0t0V2owSkRlR3ppeHBuOXBBM3lwRjk%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "엔비디아, 황과 VP의 불륜 후 헬스케어 임원 승진",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxOeWxRT0FiNmI3YkN5MlcwRGE5WlE4NjZjOUUxZlFSMzZxZUp6bkNlVE9NMEh5S1V6ckNEMmMyWG9GaEdxMEx0LUM3TWZocElUd1l2MnNraFEwcjV2SHlkSWszX25FNG42dk9SaEFrWFptNkVNYXRzMzJaVHBQRXhkZUZEd3BSS3B4ZDEyXzVPb3czRmo3V1dEZE02SGxDX25nTWI2a2xhajE2ell3dXh0U28xbXQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxOeWxRT0FiNmI3YkN5MlcwRGE5WlE4NjZjOUUxZlFSMzZxZUp6bkNlVE9NMEh5S1V6ckNEMmMyWG9GaEdxMEx0LUM3TWZocElUd1l2MnNraFEwcjV2SHlkSWszX25FNG42dk9SaEFrWFptNkVNYXRzMzJaVHBQRXhkZUZEd3BSS3B4ZDEyXzVPb3czRmo3V1dEZE02SGxDX25nTWI2a2xhajE2ell3dXh0U28xbXQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Bessent는 Nvidia가 새로운 CEO를 찾으려면 '회사 밖으로 나가야' 한다고 말합니다.",
          "original_url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxNVGladEJOQmtqRldzTHdlQ25Fb3pCREJuYmthQTgzclB5Snl6WWFmaXdtWU1KU1NqVGhTZzIyakttSVpxR0p3MVlGU1pBcjhjRjVkVl9wNGU5OS1kOUJkeXRobzlOSjlMUkVPTWkxbmdib3Bna3ZoRVRoM1RybkQ2NE92ZWZTMjBuNF80a1lhVENxQUhTU2hkY0QzaTU0NGc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMinwFBVV95cUxNVGladEJOQmtqRldzTHdlQ25Fb3pCREJuYmthQTgzclB5Snl6WWFmaXdtWU1KU1NqVGhTZzIyakttSVpxR0p3MVlGU1pBcjhjRjVkVl9wNGU5OS1kOUJkeXRobzlOSjlMUkVPTWkxbmdib3Bna3ZoRVRoM1RybkQ2NE92ZWZTMjBuNF80a1lhVENxQUhTU2hkY0QzaTU0NGc%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:34"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Huang 조사가 증가함에 따라 Nvidia가 기록적인 최고치에서 절반으로 떨어지는 것을 지켜보십시오.",
      "title_en": "Watch Nvidia Halves From Record High as Huang Scrutiny Grows",
      "summary_ko": "Huang 조사가 성장함에 따라 Nvidia가 기록적인 최고치에서 절반으로 떨어지는 것을 지켜보십시오. Bloomberg.com. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxQQzNjLXQtWnBXZ3UwcUpuMGhEcWdqUkRacGk5S1JVbU1qQjVOTmRfNFZUZ20zTjhkdVdxMHg0STM5OGJNMzFjNWgyQzBpR3RnZTJwSktjQ0xWaWk0T1A0WnRDQkRGYy1OLVR4RTNUMjh6Tk40NjNINERGRjJuSjNkekJnaFpXdnM?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMihwFBVV95cUxQQzNjLXQtWnBXZ3UwcUpuMGhEcWdqUkRacGk5S1JVbU1qQjVOTmRfNFZUZ20zTjhkdVdxMHg0STM5OGJNMzFjNWgyQzBpR3RnZTJwSktjQ0xWaWk0T1A0WnRDQkRGYy1OLVR4RTNUMjh6Tk40NjNINERGRjJuSjNkekJnaFpXdnM%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Wed, 16 Dec 2026 19:48:44 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "황의 조사가 굳건히 유지되면서 Nvidia는 최고점에서 50% 급락했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPZWk1LTRMYUEwWUJLNWRIR1IzTEQwSTE4OUgxTEgwLUpGSkt3MmJOelVpdlRlSU40THRJcXJsQkI0QVk5YTM0a1pRcEI5SkJ0TW1Yb0E5NjR5RWNpblRFNDNjS3RmOVVyRVptcUZvaHdKcnItclhBR1BDS2lBcTZ5b1lvR0xKcE5EQVpSM045Wkdtd2ZPTXlBVGVMUGI4bGRvd1dIUlNnYUIyeVpqWFFER1dwdEd5UQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxPZWk1LTRMYUEwWUJLNWRIR1IzTEQwSTE4OUgxTEgwLUpGSkt3MmJOelVpdlRlSU40THRJcXJsQkI0QVk5YTM0a1pRcEI5SkJ0TW1Yb0E5NjR5RWNpblRFNDNjS3RmOVVyRVptcUZvaHdKcnItclhBR1BDS2lBcTZ5b1lvR0xKcE5EQVpSM045Wkdtd2ZPTXlBVGVMUGI4bGRvd1dIUlNnYUIyeVpqWFFER1dwdEd5UQ%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "엔비디아, 젠슨 황에 대해 더 많은 조사에 직면하다",
          "original_url": "https://news.google.com/rss/articles/CBMipgFBVV95cUxPb3kxMENGWDM1OU9YN0dndzdzNWJleDhXeHdpOVNtUDJFMlRqS3ZyNk44T1JZZ1VEZVEwMnhDU2I1NmxjTy04YjNsRjVNV3VzWG90aTVmaTBqUUxkRFhXdy01X29vdjNrRkJxM3JMd0NjVVZ2a2JRUnRNOUFzRzE3SGVkR1FnS0pJNUF4N01kY2wwakktNGtxa3V0YTA4X21rejRybGdB?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipgFBVV95cUxPb3kxMENGWDM1OU9YN0dndzdzNWJleDhXeHdpOVNtUDJFMlRqS3ZyNk44T1JZZ1VEZVEwMnhDU2I1NmxjTy04YjNsRjVNV3VzWG90aTVmaTBqUUxkRFhXdy01X29vdjNrRkJxM3JMd0NjVVZ2a2JRUnRNOUFzRzE3SGVkR1FnS0pJNUF4N01kY2wwakktNGtxa3V0YTA4X21rejRybGdB%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "트럼프가 Nvidia의 Huang을 중국에 밀어넣는 것에 대해 경고하는 모습을 시청하세요",
          "original_url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxQX0tudDZYXzE2UmE2dXdDb0JGSGVxekQ3d2Z6TXBKYlNlLVdmblRwak9qNU9qS280b0l5MHp3b3F3ekFmWlJ5TmhrZHJET1dDajBOa2plWUJrT2JRU2NpYndiQ1ZmMUFVYjZNOXB2aWdjZWxlRS1UUldSX0JCWm9qcFhLOUNkbVk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMihwFBVV95cUxQX0tudDZYXzE2UmE2dXdDb0JGSGVxekQ3d2Z6TXBKYlNlLVdmblRwak9qNU9qS280b0l5MHp3b3F3ekFmWlJ5TmhrZHJET1dDajBOa2plWUJrT2JRU2NpYndiQ1ZmMUFVYjZNOXB2aWdjZWxlRS1UUldSX0JCWm9qcFhLOUNkbVk%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Jensen Huang 스캔들로 인해 Nvidia 주가가 최고치에서 50% 급락하는 모습을 지켜보세요",
          "original_url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxQZzJWVVpOU3dDYXpScmtzMzVoSENEdVJ3b1Z2VXZDUmk5Y1FHZG92TnFRSFN3UHl0bWpPaUtEWERtZWV0cjlXOThhU1FRMU1JbXpOWHc4aHNkRjJQbjA4SGtud2JUMEJmT09GeDBjaDJva2xCY2NPdzY4bFZPSTZGbVVUTXl1a19x?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiiAFBVV95cUxQZzJWVVpOU3dDYXpScmtzMzVoSENEdVJ3b1Z2VXZDUmk5Y1FHZG92TnFRSFN3UHl0bWpPaUtEWERtZWV0cjlXOThhU1FRMU1JbXpOWHc4aHNkRjJQbjA4SGtud2JUMEJmT09GeDBjaDJva2xCY2NPdzY4bFZPSTZGbVVUTXl1a19x%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:37"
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
      "crawled_at": "2026-12-16 20:01:37"
    },
    {
      "source": "Reuters",
      "title_ko": "영란은행, 이란 전쟁 인플레이션 위험 해소 위해 다시 금리 인상 예정",
      "title_en": "Bank of England set to raise rates again to tackle Iran war inflation risks",
      "summary_ko": "영란은행(BoE), 이란 전쟁 인플레이션 위험 해소 위해 다시 금리 인상 예정. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 Reuters, CNBC 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "연준(Fed) 관계자들은 추가 금리 인상을 예상하고 AI가 인플레이션에 미치는 영향을 우려하고 있습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMibkFVX3lxTE91OXNXQ0tPMEw4dmRsaGVzS2ZoSXNmS1pOMWxRbWpMRlhPR0h6bHdVWWZaQS0xeXJZNTV4RUlFMTdHNFpyaEY1bkFHYTN1RWV2WTNXOG9KTDNzTTZCbDFIZzF6aDd6Zm5McGJtS09R0gFzQVVfeXFMTW1hd2NYMG1mYzRnUUxHVHBLMXNVT0dyQTVVUHM2LUpsOWdHYXdfRDRKM2UweUdDbUlaNzZnQ2YxU19ha1o2R3BsUHA5MUFkQ1JwTGpwb0d0Z2hjNDZ3Rk44OVZUbVE3clJrT2VmenhEQjBfUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMibkFVX3lxTE91OXNXQ0tPMEw4dmRsaGVzS2ZoSXNmS1pOMWxRbWpMRlhPR0h6bHdVWWZaQS0xeXJZNTV4RUlFMTdHNFpyaEY1bkFHYTN1RWV2WTNXOG9KTDNzTTZCbDFIZzF6aDd6Zm5McGJtS09R0gFzQVVfeXFMTW1hd2NYMG1mYzRnUUxHVHBLMXNVT0dyQTVVUHM2LUpsOWdHYXdfRDRKM2UweUdDbUlaNzZnQ2YxU19ha1o2R3BsUHA5MUFkQ1JwTGpwb0d0Z2hjNDZ3Rk44OVZUbVE3clJrT2VmenhEQjBfUQ%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "일본 은행(BoJ)은 2027년 월간 핵심 인플레이션이 3%를 초과할 수 있다고 발표해 흥미를 불러일으켰습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFBmR2JGclVQUFFIWVlOYTFZWHh0c2JPaTFuV3FlcFB5RXZ3T3B0TlQ2dm9jVWlLc0daeXp3RXJhNUVMTVl1WDlYeC1KRGtwa0o4NjNSS1hZaUVQbkZPcGRvamhCbldpWkVCd0ZTV3BLZXpHS2xNUlHSAXtBVV95cUxOSG9Ib05Tam93eTJ0dVgzWEtYVl9vWEpOUDVsYlJyd1ZheHRNRHJSSlFsODVHZGR5NUppMm12NTZ3eFJtM3prMlVuOVRmUDBULWkwa3Z5OEtoUVpsMkVVb01Gb3lOVzJUbFpkLUFXUy1KTzdFRl9tdWtCMHc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMidkFVX3lxTFBmR2JGclVQUFFIWVlOYTFZWHh0c2JPaTFuV3FlcFB5RXZ3T3B0TlQ2dm9jVWlLc0daeXp3RXJhNUVMTVl1WDlYeC1KRGtwa0o4NjNSS1hZaUVQbkZPcGRvamhCbldpWkVCd0ZTV3BLZXpHS2xNUlHSAXtBVV95cUxOSG9Ib05Tam93eTJ0dVgzWEtYVl9vWEpOUDVsYlJyd1ZheHRNRHJSSlFsODVHZGR5NUppMm12NTZ3eFJtM3prMlVuOVRmUDBULWkwa3Z5OEtoUVpsMkVVb01Gb3lOVzJUbFpkLUFXUy1KTzdFRl9tdWtCMHc%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "금은 헐값 사냥으로 상승합니다. 인플레이션 우려로 연준(Fed)의 인상 베팅이 살아있다",
          "original_url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxQdjlDZGVwQXNYcTZPSVZkSldjRnhHclgtQ3FJOWJTTjdkUndZU1NDdUZ3SUxkUXNmUnREM0VlWjU5M1ctV3lRWDRtcldLMm5PSmVCVnhETTItZlFBTGx0b3ByYzU1WHRzZldCRlhva2tlMUZyRFh0QktjaWwtY0dSS1Jmdm9VclFnWE13Nm1uRDNaUnFh?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMilAFBVV95cUxQdjlDZGVwQXNYcTZPSVZkSldjRnhHclgtQ3FJOWJTTjdkUndZU1NDdUZ3SUxkUXNmUnREM0VlWjU5M1ctV3lRWDRtcldLMm5PSmVCVnhETTItZlFBTGx0b3ByYzU1WHRzZldCRlhva2tlMUZyRFh0QktjaWwtY0dSS1Jmdm9VclFnWE13Nm1uRDNaUnFh%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "연준(Fed), 금리 인상, 추가 인상 예상; 워시는 인플레이션이 너무 높다고 말했다",
          "original_url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxNa0RHcS00ZkNJeWRWMlpTN1kzUnpYT1U1WHJtLWtmdDVKcEpyVXl0dk1xUllKajVtMjNhbmI1ZGlWX1RIVEpYQmppWGpVaThGaXQ1aEtKVTdnWG1ONDR0UGJfYmhick56NmZXdHd0OTBCbDFLZnU0aS1ZUDZ4OG1PMnFKUjZqMTFzR3oxdU1saU5mOFJZS1cwWnhFd2liVUhtQXBZT3EzQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipwFBVV95cUxNa0RHcS00ZkNJeWRWMlpTN1kzUnpYT1U1WHJtLWtmdDVKcEpyVXl0dk1xUllKajVtMjNhbmI1ZGlWX1RIVEpYQmppWGpVaThGaXQ1aEtKVTdnWG1ONDR0UGJfYmhick56NmZXdHd0OTBCbDFLZnU0aS1ZUDZ4OG1PMnFKUjZqMTFzR3oxdU1saU5mOFJZS1cwWnhFd2liVUhtQXBZT3EzQQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-16 20:01:44"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "李대통령, 캐나다 총리에 철강관세 면제 확대 요청…AI·핵심광물 협력도 강화",
      "title_en": "",
      "summary_ko": "李대통령, 캐나다 총리에 철강관세 면제 확대 요청…AI·핵심광물 협력도 강화 연합인포맥스. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. 연합인포맥스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9tdHA5MnNrZWN1dEtHQzcwcjdiMkhNZzlLY2ZvaEk5NmI3ZXhSajBtc2tqSWlYeE5KVWRmSi1tYzIyVDZ3ZTJwdGRwM3N3REV1LVg4NWR4QVpuNlJPYWhFRjlYR25pNVlsX2hCSkxOMkM?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9tdHA5MnNrZWN1dEtHQzcwcjdiMkhNZzlLY2ZvaEk5NmI3ZXhSajBtc2tqSWlYeE5KVWRmSi1tYzIyVDZ3ZTJwdGRwM3N3REV1LVg4NWR4QVpuNlJPYWhFRjlYR25pNVlsX2hCSkxOMkM?oc=5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 15 Dec 2026 20:26:36 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-16 20:01:44"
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
