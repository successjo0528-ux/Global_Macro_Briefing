window.__BRIEFING_DATA__ = {
  "metadata": {
    "title": "글로벌 매크로 & 경제 모닝 브리핑",
    "updated_at": "2026-12-15 05:04:32",
    "date_str": "2026년 12월 15일 (화)",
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
      "price": 4.263,
      "previous_close": 4.218,
      "change": 0.045,
      "change_percent": 1.07,
      "display_price": "4.263%",
      "status": "up",
      "history": [
        4.218,
        4.232,
        4.247,
        4.243,
        4.24,
        4.245,
        4.263
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EIRX/",
      "updated_at": "2026-12-14 20:00:52"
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
      "price": 4.859,
      "previous_close": 5.022,
      "change": -0.163,
      "change_percent": -3.25,
      "display_price": "4.859%",
      "status": "down",
      "history": [
        5.022,
        5.004,
        5.004,
        4.937,
        4.929,
        4.883,
        4.859
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETNX/",
      "updated_at": "2026-12-14 20:00:52",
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
      "price": 5.239,
      "previous_close": 5.378,
      "change": -0.139,
      "change_percent": -2.58,
      "display_price": "5.239%",
      "status": "down",
      "history": [
        5.378,
        5.366,
        5.367,
        5.312,
        5.303,
        5.267,
        5.239
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETYX/",
      "updated_at": "2026-12-14 20:00:53"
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
      "price": 105.944,
      "previous_close": 104.64,
      "change": 1.304,
      "change_percent": 1.25,
      "display_price": "105.94 pt",
      "status": "up",
      "history": [
        104.64,
        104.74,
        104.65,
        105.67,
        105.51,
        105.944
      ],
      "chart_url": "https://finance.yahoo.com/quote/DX-Y.NYB/",
      "updated_at": "2026-12-14 20:00:53"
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
      "price": 161.81,
      "previous_close": 160.935,
      "change": 0.875,
      "change_percent": 0.54,
      "display_price": "161.81엔",
      "status": "up",
      "history": [
        160.935,
        160.74,
        160.332,
        160.734,
        161.094,
        161.56,
        161.81
      ],
      "chart_url": "https://finance.yahoo.com/quote/JPY%3DX/",
      "updated_at": "2026-12-14 20:00:53"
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
      "price": 3682.5,
      "previous_close": 3784.8,
      "change": -102.3,
      "change_percent": -2.7,
      "display_price": "$3,682.50",
      "status": "down",
      "history": [
        3784.8,
        3797.1,
        3801.8,
        3745.8,
        3743.7,
        3682.5
      ],
      "chart_url": "https://finance.yahoo.com/quote/GC%3DF/",
      "updated_at": "2026-12-14 20:00:53"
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
      "price": 77.77,
      "previous_close": 81.59,
      "change": -3.82,
      "change_percent": -4.68,
      "display_price": "$77.77",
      "status": "down",
      "history": [
        81.59,
        82.29,
        82.01,
        81.91,
        77.2,
        77.77
      ],
      "chart_url": "https://finance.yahoo.com/quote/CL%3DF/",
      "updated_at": "2026-12-14 20:00:53"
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
      "price": 46817.37,
      "previous_close": 47297.52,
      "change": -480.15,
      "change_percent": -1.02,
      "display_price": "$46,817",
      "status": "down",
      "history": [
        47297.52,
        50420.129,
        46876.629,
        46930.445,
        47602.062,
        47585.773,
        46817.371
      ],
      "chart_url": "https://finance.yahoo.com/quote/BTC-USD/",
      "updated_at": "2026-12-14 20:00:53"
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
      "updated_at": "2026-12-14 20:00:53"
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
      "price": 7033.1,
      "previous_close": 7405.98,
      "change": -372.88,
      "change_percent": -5.03,
      "display_price": "7,033.10",
      "status": "down",
      "history": [
        7297.07,
        7222.54,
        7257.08,
        7258.07,
        7046.57,
        7066.17,
        7033.1
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EGSPC/",
      "updated_at": "2026-12-14 20:00:54"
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
      "price": 26197.254,
      "previous_close": 27610.99,
      "change": -1413.736,
      "change_percent": -5.12,
      "display_price": "26,197.25",
      "status": "down",
      "history": [
        26895.391,
        26454.18,
        26691.381,
        26852.439,
        25980.119,
        26312.85,
        26197.254
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ENDX/",
      "updated_at": "2026-12-14 20:00:54"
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
      "price": 9105.799,
      "previous_close": 10002.29,
      "change": -896.491,
      "change_percent": -8.96,
      "display_price": "9,105.80",
      "status": "down",
      "history": [
        9362.48,
        8991.85,
        8933.82,
        9228.14,
        8794.95,
        9167.84,
        9105.799
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ESOX/",
      "updated_at": "2026-12-14 20:00:54"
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
      "previous_close": 21.67,
      "change": 1.93,
      "change_percent": 8.91,
      "display_price": "23.60",
      "status": "up",
      "history": [
        21.67,
        23.26,
        21.83,
        20.73,
        26.23,
        23.25,
        23.6
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EVIX/",
      "updated_at": "2026-12-14 20:00:55"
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
      "price": 1324.01,
      "previous_close": 1316.39,
      "change": 7.62,
      "change_percent": 0.58,
      "display_price": "1,324.01원",
      "status": "up",
      "history": [
        1316.39,
        1315.91,
        1311.71,
        1317.26,
        1317.1,
        1325.91,
        1324.01
      ],
      "chart_url": "https://finance.yahoo.com/quote/KRW%3DX/",
      "updated_at": "2026-12-14 20:00:55",
      "fx_averages": {
        "avg_1y": 1431.1,
        "avg_3y": 1402.4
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
      "price": 5131.24,
      "previous_close": 5518.27,
      "change": -387.03,
      "change_percent": -7.01,
      "display_price": "5,131.24",
      "status": "down",
      "history": [
        5241.55,
        5223.94,
        5328.41,
        5260.88,
        5351.09,
        5064.32
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKS11/",
      "updated_at": "2026-12-14 20:00:55"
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
      "price": 734.17,
      "previous_close": 756.13,
      "change": -21.96,
      "change_percent": -2.9,
      "display_price": "734.17",
      "status": "down",
      "history": [
        711.39,
        707.27,
        729.53,
        724.63,
        733.78,
        707.88
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKQ11/",
      "updated_at": "2026-12-14 20:00:55"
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
      "updated_at": "2026-12-14 20:00:55"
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
      "price": 3.619,
      "previous_close": 3.645,
      "change": -0.026,
      "change_percent": -0.71,
      "display_price": "3.619%",
      "status": "down",
      "history": [
        3.67,
        3.66,
        3.65,
        3.64,
        3.63,
        3.62
      ],
      "chart_url": "https://kr.investing.com/rates-bonds/south-korea-10-year-bond-yield",
      "updated_at": "2026-12-14 20:00:56",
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
      "price": 141.46,
      "previous_close": 155.19,
      "change": -13.73,
      "change_percent": -8.85,
      "display_price": "$141.46",
      "status": "down",
      "history": [
        148.08,
        144.15,
        146.53,
        150.86,
        142.93,
        142.39,
        141.46
      ],
      "chart_url": "https://finance.yahoo.com/quote/EWY/",
      "updated_at": "2026-12-14 20:00:57"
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
      "pub_date": "Sat, 12 Dec 2026 19:50:00 GMT",
      "related_articles": [
        {
          "source": "MarketWatch",
          "title_ko": "These inflation numbers will be key to the 연준(Fed)’s interest-rate hikes in 2027. Here’s what to know.",
          "original_url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxNZVdGelVUQkZpS3RxYnh4d1JVMmdwOHhjN214NGNFNFBVcHQySjVVaFpaTHRjUmRiZ19zTThvc1NvaGUtd05nN1FIdm5ETWhCYUhGeUQ5MFpzOHFuN3JOLXFrTnRRTHQ0dnNReFFjUUxGeEoxaWRnWHpOal8xS1FzVXF6VWxQTjNGRGNvUkR4N2V0LUdydW9PTUxmbU54WHZCc0MxQlNKRVE4dnZnT09CNkZPLVFnNHNmRnpkaktydFFvZ1FnOENyZzMwdVVHZlBwT2xV?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi0wFBVV95cUxNZVdGelVUQkZpS3RxYnh4d1JVMmdwOHhjN214NGNFNFBVcHQySjVVaFpaTHRjUmRiZ19zTThvc1NvaGUtd05nN1FIdm5ETWhCYUhGeUQ5MFpzOHFuN3JOLXFrTnRRTHQ0dnNReFFjUUxGeEoxaWRnWHpOal8xS1FzVXF6VWxQTjNGRGNvUkR4N2V0LUdydW9PTUxmbU54WHZCc0MxQlNKRVE4dnZnT09CNkZPLVFnNHNmRnpkaktydFFvZ1FnOENyZzMwdVVHZlBwT2xV%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-14 20:01:14"
    },
    {
      "source": "CNBC",
      "title_ko": "How the 연준(Fed) 금리 인상 can affect mortgages and affordable lenders to help you save",
      "title_en": "How the Fed rate hike can affect mortgages and affordable lenders to help you save",
      "summary_ko": "How the 연준(Fed) 금리 인상 can affect mortgages and affordable lenders to help you save CNBC. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. CNBC뿐만 아니라 MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
        }
      ],
      "crawled_at": "2026-12-14 20:01:25"
    },
    {
      "source": "MarketWatch",
      "title_ko": "Amid the recent 연준(Fed) 금리 인상, this is the No. 1 CD of December 2026",
      "title_en": "Amid the recent Fed rate hike, this is the No. 1 CD of December 2026",
      "summary_ko": "Amid the recent 연준(Fed) 금리 인상, this is the No. 1 CD of December 2026 MarketWatch. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. MarketWatch뿐만 아니라 Wall Street Journal, MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxQUDNsV0Fmd0NhWjFvWVhKQWl4bTNVc0pJdVZNdWphbHoyUXhpNlV0Z0NrcHlyYVBWc2xIMjJBd1gyNHAwSDJwQmdneWwxTDJBaFZkYzNlMVY1Q09jT2NYZURab2UwTE5wVEllS016aTlPcER4VG0yYkhYVDdXOUdWWmt0bnFKa0NYTGVmZlJGbTU3Qk52Z0YzcjRNUW1HXzNEY2RDSXhEVlZzcTFSN1dYT0FVYnA?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxQUDNsV0Fmd0NhWjFvWVhKQWl4bTNVc0pJdVZNdWphbHoyUXhpNlV0Z0NrcHlyYVBWc2xIMjJBd1gyNHAwSDJwQmdneWwxTDJBaFZkYzNlMVY1Q09jT2NYZURab2UwTE5wVEllS016aTlPcER4VG0yYkhYVDdXOUdWWmt0bnFKa0NYTGVmZlJGbTU3Qk52Z0YzcjRNUW1HXzNEY2RDSXhEVlZzcTFSN1dYT0FVYnA%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 14 Dec 2026 16:02:00 GMT",
      "related_articles": [
        {
          "source": "MarketWatch",
          "title_ko": "One more 연준(Fed) 금리 인상 or three? Today’s inflation report could be the first test.",
          "original_url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxQbkY2OUpId194RmlENHJldHZHYi1fYWNaaXBSY1M3LVhmX28xdkdkTkdlY0FxbGJJYktSTFp3VmprenVtU3lhclkzV21BcVFVYVBzLXJzY0Fnckd1NWVTRkVjYVEwaWo1VUJqVmwtVm9rY2dvSVEtbVkyM2tYQjlza3RLS2ZJN3Q1dGFaRS1ublVvQVMxQXcyM0FXT2k4S0pfMmhVNm9LMHZ0VnRwM254LXdZRDR5NTFveU9ycm9IVQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivwFBVV95cUxQbkY2OUpId194RmlENHJldHZHYi1fYWNaaXBSY1M3LVhmX28xdkdkTkdlY0FxbGJJYktSTFp3VmprenVtU3lhclkzV21BcVFVYVBzLXJzY0Fnckd1NWVTRkVjYVEwaWo1VUJqVmwtVm9rY2dvSVEtbVkyM2tYQjlza3RLS2ZJN3Q1dGFaRS1ublVvQVMxQXcyM0FXT2k4S0pfMmhVNm9LMHZ0VnRwM254LXdZRDR5NTFveU9ycm9IVQ%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "Broad Price Pressures Firm Up Case for 연준(Fed) Rate Increase in December",
          "original_url": "https://news.google.com/rss/articles/CBMiekFVX3lxTFBTM0hlaW1Oc0FQRUY5YXRsYlgyQVZIMDhlUnpob3ZiZU9DbF9LdE5ocmRGaXNrXzhSU3BDVmhyalFqSXp0WU1WamlZcTAyWUR1U2FEN1h5N1hvNVR6a1ZpeVhVZFktVDRIYXdDSzh0UXRVRVc3RUZMdGZ3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiekFVX3lxTFBTM0hlaW1Oc0FQRUY5YXRsYlgyQVZIMDhlUnpob3ZiZU9DbF9LdE5ocmRGaXNrXzhSU3BDVmhyalFqSXp0WU1WamlZcTAyWUR1U2FEN1h5N1hvNVR6a1ZpeVhVZFktVDRIYXdDSzh0UXRVRVc3RUZMdGZ3%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-14 20:01:40"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "연준, 석달만에 다시 금리 인상…내년 '두번 인상' 시사(상보)",
      "title_en": "",
      "summary_ko": "연준, 석달만에 다시 금리 인상…내년 '두번 인상' 시사(상보) 연합인포맥스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 연합인포맥스뿐만 아니라 연합인포맥스, www.tmgm.com 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE04RzJHcUlERHdCNGd1RFQtZkJhdFVrV2FjWkphcVMxdTdWbkNNQlE1ZnBnUjZWU0paRHJBSDVndEg0X3dWS3l1amM5dVF1Zmp0M0k3cXJpSnNuRmhCWDBmV3FxaFNOa2JRRUg1Q1dLVHE?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE04RzJHcUlERHdCNGd1RFQtZkJhdFVrV2FjWkphcVMxdTdWbkNNQlE1ZnBnUjZWU0paRHJBSDVndEg0X3dWS3l1amM5dVF1Zmp0M0k3cXJpSnNuRmhCWDBmV3FxaFNOa2JRRUg1Q1dLVHE?oc=5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 21:21:00 GMT",
      "related_articles": [
        {
          "source": "연합인포맥스",
          "title_ko": "트럼프 G20서 \"연준, 제대로 된 일 하지 않아…금리 인하해야\"(상보)",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5idHFQc0VKQkdsaHVDU3pZbzBTc1R1X1RQS2RiV19GcEFMTlFfRXNGLUpvOE4tU21FTmxyRjMzSlhraEpTZ0VZSkdPZWNvUHI4ZEdFVGJzY3VWLVFHWkItRzBLUzc2WVRORGdtcXFMdTk?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5idHFQc0VKQkdsaHVDU3pZbzBTc1R1X1RQS2RiV19GcEFMTlFfRXNGLUpvOE4tU21FTmxyRjMzSlhraEpTZ0VZSkdPZWNvUHI4ZEdFVGJzY3VWLVFHWkItRzBLUzc2WVRORGdtcXFMdTk?oc=5"
        },
        {
          "source": "VOA 한국어 홈페이지",
          "title_ko": "연준 3개월만에 또 0.25%p 금리 인상",
          "original_url": "https://news.google.com/rss/articles/CBMiYkFVX3lxTFBsdXI0akJOOV9nOWpmdnBoa0RvMEdtLWJ4azQtZzVFWjdIbEwtcVNSNGNZamp3SVZhMXpYeUUwU0Vwemw4TGxuYXNZNjlpWW1WSVpGV29td1FJY29vUUNQQ0Fn0gFkQVVfeXFMUF84SlFvN2Jid2JSOVdDTEpNN1Z6Q2lEeGF4VUY5SFVmM0hiVE9fXzlqZFpGTjRsR2F6TzY3ckxKNEJGb2dtVXpsLUdZamdKWVFObzFTanJiaU92ZlFTS3hrTTgwNA?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiYkFVX3lxTFBsdXI0akJOOV9nOWpmdnBoa0RvMEdtLWJ4azQtZzVFWjdIbEwtcVNSNGNZamp3SVZhMXpYeUUwU0Vwemw4TGxuYXNZNjlpWW1WSVpGV29td1FJY29vUUNQQ0Fn0gFkQVVfeXFMUF84SlFvN2Jid2JSOVdDTEpNN1Z6Q2lEeGF4VUY5SFVmM0hiVE9fXzlqZFpGTjRsR2F6TzY3ckxKNEJGb2dtVXpsLUdZamdKWVFObzFTanJiaU92ZlFTS3hrTTgwNA?oc=5"
        },
        {
          "source": "www.tmgm.com",
          "title_ko": "연준 무살렘: 미국 경제, 금리 인상 감당할 만큼 견조",
          "original_url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxQdmxkdkxpb2k1NzA2elAxNVUzLTA5M0tJWDkxblp5MHQ1dUJLNmo5WHlwdURmOEU5bW1hLW5HV1hsTUN2UmM3a3pYRDNyclUybjJoWUxsdXo5X1lFQXlpT21tS2dCbWwwWFFXVzA5SzNLYkFLREkxM3A4WUFibXZzakFSazJGemczU2wzQlFwNnFZY0R0c19DdUVGdll4VldSMi1VYTgxRllCVjU5ckI5V293WTF0a3N3Z185cW5CZw?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxQdmxkdkxpb2k1NzA2elAxNVUzLTA5M0tJWDkxblp5MHQ1dUJLNmo5WHlwdURmOEU5bW1hLW5HV1hsTUN2UmM3a3pYRDNyclUybjJoWUxsdXo5X1lFQXlpT21tS2dCbWwwWFFXVzA5SzNLYkFLREkxM3A4WUFibXZzakFSazJGemczU2wzQlFwNnFZY0R0c19DdUVGdll4VldSMi1VYTgxRllCVjU5ckI5V293WTF0a3N3Z185cW5CZw?oc=5"
        },
        {
          "source": "www.tmgm.com",
          "title_ko": "연준: 1월과 3월 금리 인상 전망 - 도이체방크",
          "original_url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxOUXA4VV9NWlZIX2UyZFlKNWl3MmZWYzhtaV8ycGdKWEZxZjJGeUZBdjh3cWdJelZhXzJVeWFQTUdmNXhNcEctejd5Tmlyd3pCTmVnWGJlY1JKcWZad1lPM080QWpXcDdvTUJ4Vms0NHZtUHByRjJvclJGTGhCQWw4dU44U19fTHRfS1Fwb1NIc2tDTDBGbVQzdDlVVjZQSUh0cE9oSlFiSlNzRzgxYmZoaEpxRTE4Vk9ualNZalBsV0MyWnEzYXVOV29IVnk?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMizAFBVV95cUxOUXA4VV9NWlZIX2UyZFlKNWl3MmZWYzhtaV8ycGdKWEZxZjJGeUZBdjh3cWdJelZhXzJVeWFQTUdmNXhNcEctejd5Tmlyd3pCTmVnWGJlY1JKcWZad1lPM080QWpXcDdvTUJ4Vms0NHZtUHByRjJvclJGTGhCQWw4dU44U19fTHRfS1Fwb1NIc2tDTDBGbVQzdDlVVjZQSUh0cE9oSlFiSlNzRzgxYmZoaEpxRTE4Vk9ualNZalBsV0MyWnEzYXVOV29IVnk?oc=5"
        }
      ],
      "crawled_at": "2026-12-14 20:01:40"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "12월 FOMC 성명 전문 번역",
      "title_en": "",
      "summary_ko": "12월 FOMC 성명 전문 번역 관련 핵심 동향이 발표되었습니다. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 연합인포맥스뿐만 아니라 연합인포맥스, 한국경제 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5ub2tWYjYxNzF5cl9XcVVmX1JPRlptWUctbDhBcTRaT1k0QnpseTM5ekhjaWN1UUU3ZzhQb2FYMTFEX2VEdEh6NDktZUg3dXZTaEh5YzJLZGF1ZS1weXNYWFVHTjZmOXhWdEtGUkxxUU0?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5ub2tWYjYxNzF5cl9XcVVmX1JPRlptWUctbDhBcTRaT1k0QnpseTM5ekhjaWN1UUU3ZzhQb2FYMTFEX2VEdEh6NDktZUg3dXZTaEh5YzJLZGF1ZS1weXNYWFVHTjZmOXhWdEtGUkxxUU0?oc=5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 21:28:20 GMT",
      "related_articles": [
        {
          "source": "연합인포맥스",
          "title_ko": "12월 FOMC 성명, 직전 회의와 달라진 점",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE4wVU51SG5XN0FHU1ZzaUlfNzQ5dGQyX1NXZDNMMzJwOVpSMG53WjFBWTllOGhVY2tubEZVZDNINHRnSXJuLXhrMDFJZ0Q4emdPdlRfZjJKQmlzNngxc242blZBODRSLUxfTFNrYlBZbFY?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE4wVU51SG5XN0FHU1ZzaUlfNzQ5dGQyX1NXZDNMMzJwOVpSMG53WjFBWTllOGhVY2tubEZVZDNINHRnSXJuLXhrMDFJZ0Q4emdPdlRfZjJKQmlzNngxc242blZBODRSLUxfTFNrYlBZbFY?oc=5"
        },
        {
          "source": "한국경제",
          "title_ko": "증시 운명 가를 12월 FOMC",
          "original_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE4tcWpNZXRQcUpEbzB6Nk03OVd4RG9jWnU5Nk51c1oyZmE5XzRzVk4waFJKYXNUTFNmdElHeXVrOGxWLVdQOTYwdkhNdUpyMXI4UGRBYmtnNXp2dw?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE4tcWpNZXRQcUpEbzB6Nk03OVd4RG9jWnU5Nk51c1oyZmE5XzRzVk4waFJKYXNUTFNmdElHeXVrOGxWLVdQOTYwdkhNdUpyMXI4UGRBYmtnNXp2dw?oc=5"
        },
        {
          "source": "네이버페이 머니스토리",
          "title_ko": "12월 미국 FOMC, 금리 올리고 내년에도 긴축 이어간다",
          "original_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFBXNFM4YU1ZX1VZdG5KRUdMZFUwblR6bU91MVdqQjJhMHc4UUxWMWJvTmRIZTltWVY1QTN4c1RGOU42SmhKWVQxeWpyR1dYcDg0X3c?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFBXNFM4YU1ZX1VZdG5KRUdMZFUwblR6bU91MVdqQjJhMHc4UUxWMWJvTmRIZTltWVY1QTN4c1RGOU42SmhKWVQxeWpyR1dYcDg0X3c?oc=5"
        }
      ],
      "crawled_at": "2026-12-14 20:01:40"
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
      "crawled_at": "2026-12-14 20:01:51"
    },
    {
      "source": "Wall Street Journal",
      "title_ko": "Ifo Cuts German Growth Forecasts as Iran War Fuels Inflation",
      "title_en": "Ifo Cuts German Growth Forecasts as Iran War Fuels Inflation",
      "summary_ko": "Ifo Cuts German Growth Forecasts as Iran War Fuels Inflation WSJ. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Wall Street Journal뿐만 아니라 Wall Street Journal 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "Wall Street Journal",
          "title_ko": "Opinion | Christopher Waller Has Followed the Evidence on Inflation",
          "original_url": "https://news.google.com/rss/articles/CBMimgFBVV95cUxNQkllN3M5SE1VdHRob3ItM3hjTGlpMlpOZTJwdWlEV2dlelZiSUVsV3pQenh0MEFlZ2h5TEwwU1hESUJTcFA4dW9yTDNPdlJVcTVUZWNXWDJmeFFWZmJ6VTFFRkZmZjN4UnR5ZmlSU2dOVEJuY2dZRjIxTEFmcFpJa2pWUjAxNGI0aldxaHhQQzRiYng1Mkd5b1pR?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMimgFBVV95cUxNQkllN3M5SE1VdHRob3ItM3hjTGlpMlpOZTJwdWlEV2dlelZiSUVsV3pQenh0MEFlZ2h5TEwwU1hESUJTcFA4dW9yTDNPdlJVcTVUZWNXWDJmeFFWZmJ6VTFFRkZmZjN4UnR5ZmlSU2dOVEJuY2dZRjIxTEFmcFpJa2pWUjAxNGI0aldxaHhQQzRiYng1Mkd5b1pR%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "Warsh’s Old Forecasts Show How He Formed His Views on Inflation",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPbFhYSmhyVUlMbWNjakhBazJaZGJLQU4zbUsyWXJCMmJORTJJQUhSZ3RleVh6bWR0WjRtZzNyQzdEanJjOU9Fai1Gd2Q0VVVqeHZRazNXZ3V2Y0J6NW94akkxNUhXUnFmdXBWSHBiME5hSFFNQ3M1dkJsMy10Z3BZR1dKZUFOSDgyeWNqSEZxR3pDOEVfZnotWXJvRnQ2M2VNd3lya0ktM3N2NjlhVlg4bWd4VWN2Zw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxPbFhYSmhyVUlMbWNjakhBazJaZGJLQU4zbUsyWXJCMmJORTJJQUhSZ3RleVh6bWR0WjRtZzNyQzdEanJjOU9Fai1Gd2Q0VVVqeHZRazNXZ3V2Y0J6NW94akkxNUhXUnFmdXBWSHBiME5hSFFNQ3M1dkJsMy10Z3BZR1dKZUFOSDgyeWNqSEZxR3pDOEVfZnotWXJvRnQ2M2VNd3lya0ktM3N2NjlhVlg4bWd4VWN2Zw%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "U.S. Economic Growth Slowed to 1.5% in Second Quarter",
          "original_url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxQd2ZueXl0QmVQQUswUUNFcGdRdnFuZVBKanVfdWhMM21idG51VDdPSDhHR3dqeUlSOUdWeHJvbEJFbWpKVFZmR2lNM2xSQlRWcnJNWTlLUWh4MjNON1ZLOEhMQ1V2U05BdVV4WEtjUmpUc1NrN29EWnRMSVk1SWhYc1Flc1lCeEI4TFVuUktHeDA2dw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMikgFBVV95cUxQd2ZueXl0QmVQQUswUUNFcGdRdnFuZVBKanVfdWhMM21idG51VDdPSDhHR3dqeUlSOUdWeHJvbEJFbWpKVFZmR2lNM2xSQlRWcnJNWTlLUWh4MjNON1ZLOEhMQ1V2U05BdVV4WEtjUmpUc1NrN29EWnRMSVk1SWhYc1Flc1lCeEI4TFVuUktHeDA2dw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-14 20:02:09"
    },
    {
      "source": "Reuters",
      "title_ko": "COMMENTARY: Iran war panic made South Korean stocks cheaper, not weaker",
      "title_en": "COMMENTARY: Iran war panic made South Korean stocks cheaper, not weaker",
      "summary_ko": "COMMENTARY: Iran war panic made South Korean stocks cheaper, not weaker Reuters. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Reuters에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxQMkNMMjhiVi1CWV8yMHJ3M3V3VVZCaFVzZDU5UnRCcFhxVmt1YVVJNmlQLWlCVDJyTWRoNVRUVHdZTjNtQld6Snd6OVpRWXRBamlqUkxNMWxZcTVNYU1iYllCU1JGbERmNTI1aDZQNkgtQWRuSUl5cmFpck5MaWh2ZERvVVBzR0QwNnBfTHJnMzRRWUY4ZWcxZUZ5N3RnaTNDM2NtMjBHZlNTWWc?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqwFBVV95cUxQMkNMMjhiVi1CWV8yMHJ3M3V3VVZCaFVzZDU5UnRCcFhxVmt1YVVJNmlQLWlCVDJyTWRoNVRUVHdZTjNtQld6Snd6OVpRWXRBamlqUkxNMWxZcTVNYU1iYllCU1JGbERmNTI1aDZQNkgtQWRuSUl5cmFpck5MaWh2ZERvVVBzR0QwNnBfTHJnMzRRWUY4ZWcxZUZ5N3RnaTNDM2NtMjBHZlNTWWc%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 26 Mar 2026 07:00:00 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-14 20:02:16"
    },
    {
      "source": "Bloomberg",
      "title_ko": "South Korea’s Current Account Surplus Surges to Record on Chips",
      "title_en": "South Korea’s Current Account Surplus Surges to Record on Chips",
      "summary_ko": "South Korea’s Current Account Surplus Surges to Record on Chips Bloomberg.com. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Bloomberg뿐만 아니라 Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxNWFRnTG54WVM1QmFHX2YtWjlQV043MWd5X2hkVHozNW1JV0FXTWxEaGpkSi1pdGVHSnRaS2FLd0xvR1RvWjBLNE1HTFdEc3doRVhBZkt4Rnd2RG82VHlGalBjRmxycWNocW9oTFVBdERLOUItUTA1SnRrMlZVVkFNTVd2SXdyU1R0SDFVOFZpelNKLTBHeHdoZTBuODFzcGxCNER3ZUVuTi1sQ0lCcUNQbUpnRkQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxNWFRnTG54WVM1QmFHX2YtWjlQV043MWd5X2hkVHozNW1JV0FXTWxEaGpkSi1pdGVHSnRaS2FLd0xvR1RvWjBLNE1HTFdEc3doRVhBZkt4Rnd2RG82VHlGalBjRmxycWNocW9oTFVBdERLOUItUTA1SnRrMlZVVkFNTVd2SXdyU1R0SDFVOFZpelNKLTBHeHdoZTBuODFzcGxCNER3ZUVuTi1sQ0lCcUNQbUpnRkQ%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 07 May 2026 07:00:00 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "South Korea to expand securities settlement hours for global investors",
          "original_url": "https://news.google.com/rss/articles/CBMi1gFBVV95cUxOUGsxMFpuV2c2ZllFYXRJVnZ4SEpxNE85ZDNxWnAyaVRyV2QzQ0k0dEtXcVM5NkdlbGdIaFYzOHFmTmQyY1YwZjVIcHd4a1RSa1NyWXF3czFmZkYzdXY5eUNFaFRjVElhc2hQUjNYUTdCUFl2S2JfdGlNYl92bW1vdHhhNTVOTHk4LTNxLU9PNW9uMll4WVUwYVdaeUUxXzc1NG5uUTh5Und4Z0xCdzBXcWcwSXVqd3d0UEJWNFJGMUdYLTB2YWJJY1MtNDhIUm1aOUVHc3B3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi1gFBVV95cUxOUGsxMFpuV2c2ZllFYXRJVnZ4SEpxNE85ZDNxWnAyaVRyV2QzQ0k0dEtXcVM5NkdlbGdIaFYzOHFmTmQyY1YwZjVIcHd4a1RSa1NyWXF3czFmZkYzdXY5eUNFaFRjVElhc2hQUjNYUTdCUFl2S2JfdGlNYl92bW1vdHhhNTVOTHk4LTNxLU9PNW9uMll4WVUwYVdaeUUxXzc1NG5uUTh5Und4Z0xCdzBXcWcwSXVqd3d0UEJWNFJGMUdYLTB2YWJJY1MtNDhIUm1aOUVHc3B3%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-14 20:02:26"
    },
    {
      "source": "연합뉴스",
      "title_ko": "트럼프 \"이란·우크라戰 끝내고 싶다…中과 원유정제 합의 희망\"",
      "title_en": "",
      "summary_ko": "트럼프 \"이란·우크라戰 끝내고 싶다…中과 원유정제 합의 희망\" 연합뉴스. 중동 및 동유럽 지정학적 긴장 고조에 따른 국제 유가·원자재 공급망 충격과 인플레이션 재점화 가능성에 유의할 필요가 있습니다. 연합뉴스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5udVMzSDRzUDV5SHo4Q2ExT1VxRDdHMzNDanMzMlowRzNvQTUyQVdiZHl3eDU3V25FMVA4N1lKS2VUQjFGa2ZmTmlRUkVFOV8wZXo3TU5hRnB4OEXSAWBBVV95cUxOTHZ3bXhNRkgyUDYwb0ZDX2xNVG5MUDB2alVYQkI2LUR1V0VfVEtfX3ZwdzRSTHNPT0g0SWRVREVQcHgzZEJrRHFfU1lrZ2JlYkNHcVRQRFlJaTRDV085Tlc?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5udVMzSDRzUDV5SHo4Q2ExT1VxRDdHMzNDanMzMlowRzNvQTUyQVdiZHl3eDU3V25FMVA4N1lKS2VUQjFGa2ZmTmlRUkVFOV8wZXo3TU5hRnB4OEXSAWBBVV95cUxOTHZ3bXhNRkgyUDYwb0ZDX2xNVG5MUDB2alVYQkI2LUR1V0VfVEtfX3ZwdzRSTHNPT0g0SWRVREVQcHgzZEJrRHFfU1lrZ2JlYkNHcVRQRFlJaTRDV085Tlc?oc=5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 35,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Mon, 14 Dec 2026 17:03:58 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-14 20:02:27"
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
      "crawled_at": "2026-12-14 20:02:41"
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
      "crawled_at": "2026-12-14 20:02:55"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "연말 얇은 장세 가운데 코스피·외국인 주시…국고 10년 0.4bp↓",
      "title_en": "",
      "summary_ko": "연말 얇은 장세 가운데 코스피·외국인 주시…국고 10년 0.4bp↓ 연합인포맥스. 외국인 투자자의 국내 증시(코스피/반도체 대형주) 순매수 유입 및 원/달러 환율 1년·3년 평균선 회복 여부를 가늠하는 핵심 대외 지표입니다. 연합인포맥스뿐만 아니라 더나은미래, 천지일보 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE8tdC1GOGxhUmlVdlZsay1QZndLeEJ2NXp5TXNELTNEMTR0QUpaR3pObWFEYVV0NnRRUHA2OGNGNjVVWDZuTXJOWFRrdm9wTFlyV1VWblBiTVY3bDJwN2tUT2xhOWFvN3JZNzUyRmx3azM?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE8tdC1GOGxhUmlVdlZsay1QZndLeEJ2NXp5TXNELTNEMTR0QUpaR3pObWFEYVV0NnRRUHA2OGNGNjVVWDZuTXJOWFRrdm9wTFlyV1VWblBiTVY3bDJwN2tUT2xhOWFvN3JZNzUyRmx3azM?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 14 Dec 2026 04:09:09 GMT",
      "related_articles": [
        {
          "source": "더나은미래",
          "title_ko": "코스피, 외국인 순매도 뚫고 1%대 반등…코스닥은 3.71% 상승",
          "original_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9rX3YzbjlXSHFOMkZVZi0yQXhaVTFXWTNJbk1NT1B4MlFyTEhORXBiSU8wcVc4QjUxaTdTTkFwcm1zTlZRbWlGTi02eGZZUTNTZ1E?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9rX3YzbjlXSHFOMkZVZi0yQXhaVTFXWTNJbk1NT1B4MlFyTEhORXBiSU8wcVc4QjUxaTdTTkFwcm1zTlZRbWlGTi02eGZZUTNTZ1E?oc=5"
        },
        {
          "source": "매일일보",
          "title_ko": "급락 1거래일 만에 반등한 코스피...외국인 매도에 5200선은 못 넘어 [마감시황]",
          "original_url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1zMkNRbTVCWS1WaEtWWU5JVmZPWnRzdWJ5aG84WjFJZDJsNFhKWEdOTElhTklxSzNFaXc3cHE5TmxPZmR0T0VvNjFSMlJSeXdDY2pob2xoY1FLTDViWEplMjJvNGk?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1zMkNRbTVCWS1WaEtWWU5JVmZPWnRzdWJ5aG84WjFJZDJsNFhKWEdOTElhTklxSzNFaXc3cHE5TmxPZmR0T0VvNjFSMlJSeXdDY2pob2xoY1FLTDViWEplMjJvNGk?oc=5"
        },
        {
          "source": "천지일보",
          "title_ko": "코스피, 외국인 매도세에 강보합 마감… 환율, 달러 매도에 하락세",
          "original_url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE85aE83aGtibmpqUmxINS13aG9aODZxMGF1aERyTWxXeXljbVRJUVNoVEJ5NlFNSWl4dDMwWS1YZXExQzdMMWdwcmtELWVEVmdXclZCMV9ReTJWOXExOXRuSWoyQ2JwbzQtdXc?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE85aE83aGtibmpqUmxINS13aG9aODZxMGF1aERyTWxXeXljbVRJUVNoVEJ5NlFNSWl4dDMwWS1YZXExQzdMMWdwcmtELWVEVmdXclZCMV9ReTJWOXExOXRuSWoyQ2JwbzQtdXc?oc=5"
        },
        {
          "source": "이투데이",
          "title_ko": "코스피, 외국인 9600억 매도에도 1%대 반등…코스닥 3.71% 급등",
          "original_url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE5xUDBXdnhvWkY3aGRzcHkwZFkwd0pNMWg2cE9fYlRpVk5GY2ZpcUo1LWNlaEdpSGozTU05TnEtWVk5RVFqWDBvUFVxeGJTZG1MUnpNYw?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE5xUDBXdnhvWkY3aGRzcHkwZFkwd0pNMWg2cE9fYlRpVk5GY2ZpcUo1LWNlaEdpSGozTU05TnEtWVk5RVFqWDBvUFVxeGJTZG1MUnpNYw?oc=5"
        }
      ],
      "crawled_at": "2026-12-14 20:02:55"
    },
    {
      "source": "YTN",
      "title_ko": "속보 미국 기준금리 인상에도 반등...코스피 1.7% 상승",
      "title_en": "",
      "summary_ko": "속보 미국 기준금리 인상에도 반등...코스피 1.7% 상승 YTN. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. YTN뿐만 아니라 연합뉴스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBYd3Q4REkzbFVJX1p2NEk3WXJTZkF4RTlXWV9uVjVBLWVNa3RjX2xYRHdJV2dqYnFaRUdrSXc3NkQ3TldlRzFpTC00a29ScTUtQ3hCV1JDdE44RmtfWUE?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBYd3Q4REkzbFVJX1p2NEk3WXJTZkF4RTlXWV9uVjVBLWVNa3RjX2xYRHdJV2dqYnFaRUdrSXc3NkQ3TldlRzFpTC00a29ScTUtQ3hCV1JDdE44RmtfWUE?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Thu, 10 Dec 2026 06:40:00 GMT",
      "related_articles": [
        {
          "source": "연합뉴스",
          "title_ko": "원/달러 환율, 미국 금리 인상에도 소폭 상승…1,321.2원",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE03TFQ2dUtsT3ZWaDdWUVp4UHBKSTJpdXNZbUNuNjEtd2hjeGhXVGVoVXpuQWhWckFFX0loQ3BjOGhkcFFFODhUT3hYaUc4WHpJZzliMXVXajNlY3PSAWBBVV95cUxPengwd3d4eGlHQ3JHRElkckNnR2RuRC1ibkVLMjg2eWJzd1dybjJQa2hDZ3duZm9uQkZSbVhhc1pXV2VCdVU0Z0FTZWo5SEstenBsTFBWanlxWHZzWjBsR1M?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE03TFQ2dUtsT3ZWaDdWUVp4UHBKSTJpdXNZbUNuNjEtd2hjeGhXVGVoVXpuQWhWckFFX0loQ3BjOGhkcFFFODhUT3hYaUc4WHpJZzliMXVXajNlY3PSAWBBVV95cUxPengwd3d4eGlHQ3JHRElkckNnR2RuRC1ibkVLMjg2eWJzd1dybjJQa2hDZ3duZm9uQkZSbVhhc1pXV2VCdVU0Z0FTZWo5SEstenBsTFBWanlxWHZzWjBsR1M?oc=5"
        }
      ],
      "crawled_at": "2026-12-14 20:02:55"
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
      "crawled_at": "2026-12-14 20:03:06"
    },
    {
      "source": "매일경제",
      "title_ko": "기준금리 인상에도 은행주 약세…",
      "title_en": "",
      "summary_ko": "기준금리 인상에도 은행주 약세… 관련 핵심 동향이 발표되었습니다. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 매일경제뿐만 아니라 연합뉴스, YTN 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "미국 연방준비제도, 기준금리 인상 단행...뉴욕 증시 하락",
          "original_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1mcmNMZjB4VHNoc2d2dVFHQ1dNUC0yX0Qxa3ZOWThWbDR1WTNGMmk1ZWhyM2JjTThKRU5hS1I2VUppQ0x5dHBmMHZkazNVUVVweUpIZzVvdy0tX0tQNGc?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1mcmNMZjB4VHNoc2d2dVFHQ1dNUC0yX0Qxa3ZOWThWbDR1WTNGMmk1ZWhyM2JjTThKRU5hS1I2VUppQ0x5dHBmMHZkazNVUVVweUpIZzVvdy0tX0tQNGc?oc=5"
        }
      ],
      "crawled_at": "2026-12-14 20:03:06"
    },
    {
      "source": "KBS 뉴스",
      "title_ko": "미국 내일 기준금리 결정…“0.25%p 인상 확률 95.2%”",
      "title_en": "",
      "summary_ko": "미국 내일 기준금리 결정…“0.25%p 인상 확률 95.2%” KBS 뉴스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. KBS 뉴스뿐만 아니라 YTN 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "YTN",
          "title_ko": "미국 연방준비제도, 기준금리 인상 단행...내년 2차례 인상 전망",
          "original_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5XTDNzVzVydUxoUThFQXVtTm9KNVJFZzI4alN2YVUtRjZlTUJIczlnSW9CTl9ZNW56bXpvQ1ktNllaaTRvM0dFMTY5NjNsdUxzVWEybF9PamRreFcwWXc?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5XTDNzVzVydUxoUThFQXVtTm9KNVJFZzI4alN2YVUtRjZlTUJIczlnSW9CTl9ZNW56bXpvQ1ktNllaaTRvM0dFMTY5NjNsdUxzVWEybF9PamRreFcwWXc?oc=5"
        }
      ],
      "crawled_at": "2026-12-14 20:03:06"
    },
    {
      "source": "KB Think",
      "title_ko": "마크 잔디 \"연준 추가 금리 인상은 실수…부동산發 금융불안 우려\"",
      "title_en": "",
      "summary_ko": "마크 잔디 \"연준 추가 금리 인상은 실수…부동산發 금융불안 우려\" KB Think. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. KB Think에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5PaUdacjItVF9uTE5LMmREaG1vUVlONHpscDRmemhtbmJSMnViWUFPTWdZTHcyb293Y2Fmd0Z0eVl6UnNTR3I0MklLUHdTSUNQem5qSEZBejBnZDR2aWdpeFQxM0hoOUZFSEZCazlRci1xZw?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMickFVX3lxTE5PaUdacjItVF9uTE5LMmREaG1vUVlONHpscDRmemhtbmJSMnViWUFPTWdZTHcyb293Y2Fmd0Z0eVl6UnNTR3I0MklLUHdTSUNQem5qSEZBejBnZDR2aWdpeFQxM0hoOUZFSEZCazlRci1xZw?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Mon, 14 Dec 2026 01:10:35 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-14 20:03:06"
    },
    {
      "source": "뉴스웍스",
      "title_ko": "일본 증시, 하루 만에 반등…18일 기준금리 결정 주목",
      "title_en": "",
      "summary_ko": "일본 증시, 하루 만에 반등…18일 기준금리 결정 주목 뉴스웍스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 뉴스웍스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE44Zlg2WWRVdnQyZ2Y1bzhtQk9FNk1JZDV1TWlEaFRodlg5cVVabElXR3dIOUJTTnBCcjJrSFVQYnBDVDVfc1hIM2NrQmxsTmVFNGdfbXozYmVPd25MVlp3UXI1MGVidndTNFAxN01QY9IBc0FVX3lxTFBVZnhwMjRiT25zLVYyV1Zadmc2eU1fWW9EMnNWTFhYRmNNT2hiVjQtTk1JNmJJSlBzN3NwVVJQdHEzNjQteklrTWdqd21XeHQ4bVQ1OFR0ZHZxZFlYZjA1aDcwY3lqdnNFTDJLVFBsYjA5WHM?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE44Zlg2WWRVdnQyZ2Y1bzhtQk9FNk1JZDV1TWlEaFRodlg5cVVabElXR3dIOUJTTnBCcjJrSFVQYnBDVDVfc1hIM2NrQmxsTmVFNGdfbXozYmVPd25MVlp3UXI1MGVidndTNFAxN01QY9IBc0FVX3lxTFBVZnhwMjRiT25zLVYyV1Zadmc2eU1fWW9EMnNWTFhYRmNNT2hiVjQtTk1JNmJJSlBzN3NwVVJQdHEzNjQteklrTWdqd21XeHQ4bVQ1OFR0ZHZxZFlYZjA1aDcwY3lqdnNFTDJLVFBsYjA5WHM?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Mon, 14 Dec 2026 07:18:24 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-14 20:03:06"
    },
    {
      "source": "천지일보",
      "title_ko": "[단독] 정년연장 부작용 경고했던 한국은행… 1년 8개월 만에 달라진 메시지",
      "title_en": "",
      "summary_ko": "[단독] 정년연장 부작용 경고했던 한국은행… 1년 8개월 만에 달라진 메시지 천지일보. 한국은행의 금리 결정 및 국내 수출입 펀더멘털, 가계부채와 부동산 경기에 미치는 파급 효과를 주목할 필요가 있습니다. 천지일보에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE42QkZCY1pseURxZWlHd3B3UTNSWlB6Q1gzcWVMcFR3bnkxQjRfNkg4LXgtd05MTDZEV3NKRTJPSnl1dThWQkRySjBaWkQyN0drU2JDcVc0WUlVX2VZYTdHS3R6enFGZ0Q2Y3c?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE42QkZCY1pseURxZWlHd3B3UTNSWlB6Q1gzcWVMcFR3bnkxQjRfNkg4LXgtd05MTDZEV3NKRTJPSnl1dThWQkRySjBaWkQyN0drU2JDcVc0WUlVX2VZYTdHS3R6enFGZ0Q2Y3c?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Mon, 14 Dec 2026 02:24:30 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-14 20:03:06"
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
          "title_ko": "Watch Nvidia, AI Chip Controls Hang Over Trump",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxORmY2R1RVRThpdkhBbXVqLTBCUVRtNHpEUFZ0MXlzOE5iUWxSWEgzSG9DN3BvMTJMRGF3eU5udXdlOGg5eDJjdzNIOWpVanRINGotWnZPdjEzMEZUYXM5ZXJvSmU0Tkx1ZVNGc19yeElCRTFPajJLcVUwQW5uaEYzclpfMXlPellSS2puX1pfOWVqNUZVWVlJVkdIUTZvMm85ei1BbVRCNC10dE1rZHc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxORmY2R1RVRThpdkhBbXVqLTBCUVRtNHpEUFZ0MXlzOE5iUWxSWEgzSG9DN3BvMTJMRGF3eU5udXdlOGg5eDJjdzNIOWpVanRINGotWnZPdjEzMEZUYXM5ZXJvSmU0Tkx1ZVNGc19yeElCRTFPajJLcVUwQW5uaEYzclpfMXlPellSS2puX1pfOWVqNUZVWVlJVkdIUTZvMm85ei1BbVRCNC10dE1rZHc%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Nvidia’s Business Model Faces Major Overhaul",
          "original_url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxORzZaTWtnMHRya2F3RnJSZllYa2NobzBvMlQxQmlhRkZTbmZDSEpBVjliWjhnMEFkbXBuRGZ2Rk5UanE2YWFSX3J6TVBTN1lDWXdBRi13bUFXcHlCTDNTR09LNnd2bG5DbnVDVkcwaVBici1iaVpnMzdHR1MwQUNuM2hoQ2o0OWhUeEZrQlRjb2dOc3FWWVNBVlZpRUpBa0Va?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMioAFBVV95cUxORzZaTWtnMHRya2F3RnJSZllYa2NobzBvMlQxQmlhRkZTbmZDSEpBVjliWjhnMEFkbXBuRGZ2Rk5UanE2YWFSX3J6TVBTN1lDWXdBRi13bUFXcHlCTDNTR09LNnd2bG5DbnVDVkcwaVBici1iaVpnMzdHR1MwQUNuM2hoQ2o0OWhUeEZrQlRjb2dOc3FWWVNBVlZpRUpBa0Va%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Chanos Talks Nvidia, AI, & PE; Wealth Tax",
          "original_url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxNV1hmNC1oWDZGV2kzVmh0WjRTcjBaWG5jNG5XRjdvcDZHNW1tanlCZHNfdkYyZXI4UGRZazU1b2l4VTE5UlBjUFo3VVhxRDFsUjNyci0wUXVKaGJYaXRYWmRHMkpqYmRQSjVpWGpoeEJXTi1JMXBlcTJIR05yc21sYmgxY0VZVDlm?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiiAFBVV95cUxNV1hmNC1oWDZGV2kzVmh0WjRTcjBaWG5jNG5XRjdvcDZHNW1tanlCZHNfdkYyZXI4UGRZazU1b2l4VTE5UlBjUFo3VVhxRDFsUjNyci0wUXVKaGJYaXRYWmRHMkpqYmRQSjVpWGpoeEJXTi1JMXBlcTJIR05yc21sYmgxY0VZVDlm%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-14 20:03:27"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Nvidia’s Shocking U",
      "title_en": "Nvidia’s Shocking U-Turn Is Bad News for Anthropic",
      "summary_ko": "Nvidia’s Shocking U 관련 핵심 동향이 발표되었습니다. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. Bloomberg뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxQV0RTUGRJWFNZZGNUY254YlNwRkg5akRCYzJyZnd2aGw4VDN1NzRrY1N3RFhWYzZRcmYzbndrZVZDQ01LYTkwZ0s4clBrMWJQUElxRFNrNXdURkp3d1ZycmFiczlmMEJSd2lRR0luejc4Q1VBQVVxZG04TU4tcUd3Umd5UVcyQUg1Q0lqWndiY19JSFJiVkpid2lhR1BxcDBPY0pMbmFHV3ZLREhQOE9xQWhMTFNXVy14Rkw0dkFlMEZRb0loaThr?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixwFBVV95cUxQV0RTUGRJWFNZZGNUY254YlNwRkg5akRCYzJyZnd2aGw4VDN1NzRrY1N3RFhWYzZRcmYzbndrZVZDQ01LYTkwZ0s4clBrMWJQUElxRFNrNXdURkp3d1ZycmFiczlmMEJSd2lRR0luejc4Q1VBQVVxZG04TU4tcUd3Umd5UVcyQUg1Q0lqWndiY19JSFJiVkpid2lhR1BxcDBPY0pMbmFHV3ZLREhQOE9xQWhMTFNXVy14Rkw0dkFlMEZRb0loaThr%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Tue, 24 Nov 2026 08:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "AI Bubble: Nscale Is the Acid Test for Nvidia and the AI Boom",
          "original_url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxOcV8tLUhKN3dUbkg4clRSc0pKcTNRb3ZSUGxTTXg0WFpWV095Sm44azNVYWtjeWdGQ2N3QlNPeUVFbFY3TGtGT0xwQzJDdk1mY1c1YmFiN1NqWHJZZ2ZYTklMYmpkSEI5My1UbVBpR2Y4dWtPdVMtSFk2eDVWRWRrSkpubW9lQmktSEkxNUktcmM2MS1lZkRSWXdISHN5bDJnRlg4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiowFBVV95cUxOcV8tLUhKN3dUbkg4clRSc0pKcTNRb3ZSUGxTTXg0WFpWV095Sm44azNVYWtjeWdGQ2N3QlNPeUVFbFY3TGtGT0xwQzJDdk1mY1c1YmFiN1NqWHJZZ2ZYTklMYmpkSEI5My1UbVBpR2Y4dWtPdVMtSFk2eDVWRWRrSkpubW9lQmktSEkxNUktcmM2MS1lZkRSWXdISHN5bDJnRlg4%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia’s Huang Plans to Attend Dinner With Trump at G20 Summit",
          "original_url": "https://news.google.com/rss/articles/CBMiswFBVV95cUxNM0ZZY21aZ2pBUWhUUUQzT3l5M3hNTnY4MkEwWmdveHNFZFpUVm51ay1Qc3M4TDhNY21UTkZ4TTdPZi1TajNoeXNvNFBSNkk0QlhuV2Z4RnQzdEl4TE1QOUpteklUakwtVUNaUkZjajNKWHVZbl9ZbW9vRGpkcWZkTmJVbGpnUDBRZEhtek5vQ2ZLRDd0dW1YMmR2ekp5NzY0ZGlFMG5jaVJ5ZXJWOENGZXVOaw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiswFBVV95cUxNM0ZZY21aZ2pBUWhUUUQzT3l5M3hNTnY4MkEwWmdveHNFZFpUVm51ay1Qc3M4TDhNY21UTkZ4TTdPZi1TajNoeXNvNFBSNkk0QlhuV2Z4RnQzdEl4TE1QOUpteklUakwtVUNaUkZjajNKWHVZbl9ZbW9vRGpkcWZkTmJVbGpnUDBRZEhtek5vQ2ZLRDd0dW1YMmR2ekp5NzY0ZGlFMG5jaVJ5ZXJWOENGZXVOaw%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Nvidia",
          "original_url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxOMFdwQ1hZNjZFSll1OGNwYk90MmV5YnRPX25YMkJjTG5EWXdQSjdqekJocWQwS2ZYbXJVUHN5bXdla1dlbkdBOVdmd0tfSWU2a2tHeEJvMHdPQUM0bHVmajJEQXB6NjlaVUpJb1BoaGh1RF9TU3Y5MkxJazhpcTlNVThxSXV1eUc5LUVnSWQyZ1NkWXJfZmFOWWR5WlhqWVg4R2pxU01KNWctZ2JaYnAxMmppTmZTVFhDN2ZNNw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivAFBVV95cUxOMFdwQ1hZNjZFSll1OGNwYk90MmV5YnRPX25YMkJjTG5EWXdQSjdqekJocWQwS2ZYbXJVUHN5bXdla1dlbkdBOVdmd0tfSWU2a2tHeEJvMHdPQUM0bHVmajJEQXB6NjlaVUpJb1BoaGh1RF9TU3Y5MkxJazhpcTlNVThxSXV1eUc5LUVnSWQyZ1NkWXJfZmFOWWR5WlhqWVg4R2pxU01KNWctZ2JaYnAxMmppTmZTVFhDN2ZNNw%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia Blackwell Chips Turn Up at China Site Tied to Alice Huang",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxOajRDYnpkT2kwWEdlR2REeG93cnBZdkdsYmo3dTFmaVp3enZYN3Jid0RYVWZwNXJvcE00OG5FNjdwd0MzQXpFV1gzeUxkdnhxTVNoaGVNRmpnRllMTGY4emNtNW9VYnc4RWZVX0I2WExQNy1Ha21aV0FNWWVUb0FacnFLM01rUWRudjBCdGJpbGxCVUx3dl9KMEtZb0pyYURCTG1iWW5xUmNpaDlnc0lsMVpldmV6QQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxOajRDYnpkT2kwWEdlR2REeG93cnBZdkdsYmo3dTFmaVp3enZYN3Jid0RYVWZwNXJvcE00OG5FNjdwd0MzQXpFV1gzeUxkdnhxTVNoaGVNRmpnRllMTGY4emNtNW9VYnc4RWZVX0I2WExQNy1Ha21aV0FNWWVUb0FacnFLM01rUWRudjBCdGJpbGxCVUx3dl9KMEtZb0pyYURCTG1iWW5xUmNpaDlnc0lsMVpldmV6QQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-14 20:03:49"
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
      "crawled_at": "2026-12-14 20:03:49"
    },
    {
      "source": "TradingView",
      "title_ko": "Why are Samsung and SK Hynix crashing after Nvidia and AMD's sharp losses?",
      "title_en": "Why are Samsung and SK Hynix crashing after Nvidia and AMD's sharp losses?",
      "summary_ko": "Why are Samsung and SK Hynix crashing after Nvidia and AMD's sharp losses? TradingView. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. TradingView뿐만 아니라 CNBC, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
      "crawled_at": "2026-12-14 20:04:10"
    },
    {
      "source": "Wall Street Journal",
      "title_ko": "U.S. Stocks Slide on Inflation, Nvidia, AI Funding Fears",
      "title_en": "U.S. Stocks Slide on Inflation, Nvidia, AI Funding Fears",
      "summary_ko": "U.S. Stocks Slide on Inflation, Nvidia, AI Funding Fears WSJ. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. Wall Street Journal뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxOQVJUSE9rVWhfcGY5Ny1HMUNCYmZoNkhycVFlSHk2bDBEWFlqU0gzaUVoSmQ4dEpMbktwc203NF92bjNVUlY1cElZalRzeWpxczNnM0hRSHhFZDAwUWhTaDFOcVhCMFBJdjJnYmtMNkdyTm9taVVEcnA3ekN6dVJSQlRhcmpsbHV2dGtpZ244QnFhVDA4ZGQtSjFwdDI3cTBLQVE?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiogFBVV95cUxOQVJUSE9rVWhfcGY5Ny1HMUNCYmZoNkhycVFlSHk2bDBEWFlqU0gzaUVoSmQ4dEpMbktwc203NF92bjNVUlY1cElZalRzeWpxczNnM0hRSHhFZDAwUWhTaDFOcVhCMFBJdjJnYmtMNkdyTm9taVVEcnA3ekN6dVJSQlRhcmpsbHV2dGtpZ244QnFhVDA4ZGQtSjFwdDI3cTBLQVE%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 10 Dec 2026 22:45:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "DeepSeek Releases AI Upgrade Trained on Nvidia, Huawei Chips",
          "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPb0ZYLVhHQ25JSUw2NVA4d2xUcjZUVjJpd05BRWtEbXdrWWpoQnFtM2UyMTJhZHYzaHh2eGZKcW1zdTJXemJsZ2NfRXliZGpyT09QUlJOQnRXSldZQnVPTlptWkI3dHZZeEo0UExrdktURUlLNUxhLU1TMS1BbXhpOEg5QVo3bkxnM1JNc0tRcjdCMWEzVWlWZElBSmtOdUoxdFZYZGJWeWxHaTI0dmg0?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxPb0ZYLVhHQ25JSUw2NVA4d2xUcjZUVjJpd05BRWtEbXdrWWpoQnFtM2UyMTJhZHYzaHh2eGZKcW1zdTJXemJsZ2NfRXliZGpyT09QUlJOQnRXSldZQnVPTlptWkI3dHZZeEo0UExrdktURUlLNUxhLU1TMS1BbXhpOEg5QVo3bkxnM1JNc0tRcjdCMWEzVWlWZElBSmtOdUoxdFZYZGJWeWxHaTI0dmg0%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Watch Big Take: Nvidia 10",
          "original_url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQb183X1dNSnBJYXJCM2h5emtUNUJtZ2JCUWd4dTA1N3E1eGpVZWZYYXBlcEp3QlphQUVJZThCT2NYbHVjNWIzYnFYQUljUXpsekx0Q3VNUk80R2dlR1N2VlZRS2wxT29rZy1YV2x1SWRmUEVBQ25FV01iclZBNm1aUHFYWXNiV1FIdzc1azE2cTZQWU5LaWdubUpMUkF0SFE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMinwFBVV95cUxQb183X1dNSnBJYXJCM2h5emtUNUJtZ2JCUWd4dTA1N3E1eGpVZWZYYXBlcEp3QlphQUVJZThCT2NYbHVjNWIzYnFYQUljUXpsekx0Q3VNUk80R2dlR1N2VlZRS2wxT29rZy1YV2x1SWRmUEVBQ25FV01iclZBNm1aUHFYWXNiV1FIdzc1azE2cTZQWU5LaWdubUpMUkF0SFE%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "China's DeepSeek sets limits on open",
          "original_url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxPYlBMWFZvMG5pb1R0RUFWdUhVaUk0dnpjcUZWcFJVeHowNDVPOXUyeU1aSTVoc0V0RWxWMGNXOThQeDlFTUxqSjdyTlc1aW1JTlpBQy13WnNkWkR5OVlHNzZITE9NVXhMd2pfYzZXdXFVQjZyRXoybDdqMnV4SndPdjFxSXJSNVN1V3ZuZzdneU1IZGtUMS1RNHRWTGRjdDNwaVhVVjlXQVBBQVNRVEVLcEc1M0VodlI5RnJSalY2S2xNc2NNQ3lZ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixwFBVV95cUxPYlBMWFZvMG5pb1R0RUFWdUhVaUk0dnpjcUZWcFJVeHowNDVPOXUyeU1aSTVoc0V0RWxWMGNXOThQeDlFTUxqSjdyTlc1aW1JTlpBQy13WnNkWkR5OVlHNzZITE9NVXhMd2pfYzZXdXFVQjZyRXoybDdqMnV4SndPdjFxSXJSNVN1V3ZuZzdneU1IZGtUMS1RNHRWTGRjdDNwaVhVVjlXQVBBQVNRVEVLcEc1M0VodlI5RnJSalY2S2xNc2NNQ3lZ%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Trump to Lead TSMC Groundbreaking in Arizona After Nvidia Gambit",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxQbDNXQmZYQ3VSX1plNFl4Y1pPbVR5elFiNUprUGx6aDRTdkxSS3V3d1NETjM0eEtVZFRaeDU4TnNyME1lY0ViYTk2MmVUWWxvOTg5elk4ajRtTDljczR5TGlNT1otaXVWYzJtR3hWaXhBVFRFVnJCRGVJQXRHN0xpVVVGMzF5eGVUYVZjTl9zb0V1RnA5UEZyaEJlUVZzMWRNaWotTHN6Z2ZGa2xEaVh0YmV0N1phQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxQbDNXQmZYQ3VSX1plNFl4Y1pPbVR5elFiNUprUGx6aDRTdkxSS3V3d1NETjM0eEtVZFRaeDU4TnNyME1lY0ViYTk2MmVUWWxvOTg5elk4ajRtTDljczR5TGlNT1otaXVWYzJtR3hWaXhBVFRFVnJCRGVJQXRHN0xpVVVGMzF5eGVUYVZjTl9zb0V1RnA5UEZyaEJlUVZzMWRNaWotTHN6Z2ZGa2xEaVh0YmV0N1phQQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-14 20:04:32"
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
