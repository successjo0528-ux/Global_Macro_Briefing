window.__BRIEFING_DATA__ = {
  "metadata": {
    "title": "글로벌 매크로 & 경제 모닝 브리핑",
    "updated_at": "2026-12-13 05:02:07",
    "date_str": "2026년 12월 13일 (일)",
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
      "updated_at": "2026-12-12 20:00:40"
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
      "updated_at": "2026-12-12 20:00:40",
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
      "updated_at": "2026-12-12 20:00:40"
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
      "previous_close": 104.9,
      "change": 0.593,
      "change_percent": 0.57,
      "display_price": "105.49 pt",
      "status": "up",
      "history": [
        104.9,
        104.64,
        104.74,
        104.65,
        105.67,
        105.51
      ],
      "chart_url": "https://finance.yahoo.com/quote/DX-Y.NYB/",
      "updated_at": "2026-12-12 20:00:41"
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
      "updated_at": "2026-12-12 20:00:41"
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
      "previous_close": 3783.3,
      "change": -39.6,
      "change_percent": -1.05,
      "display_price": "$3,743.70",
      "status": "down",
      "history": [
        3783.3,
        3784.8,
        3797.1,
        3801.8,
        3745.8,
        3743.7
      ],
      "chart_url": "https://finance.yahoo.com/quote/GC%3DF/",
      "updated_at": "2026-12-12 20:00:41"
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
      "previous_close": 83.15,
      "change": -5.95,
      "change_percent": -7.16,
      "display_price": "$77.20",
      "status": "down",
      "history": [
        83.15,
        81.59,
        82.29,
        82.01,
        81.91,
        77.2
      ],
      "chart_url": "https://finance.yahoo.com/quote/CL%3DF/",
      "updated_at": "2026-12-12 20:00:41"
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
      "price": 47757.71,
      "previous_close": 46408.95,
      "change": 1348.76,
      "change_percent": 2.91,
      "display_price": "$47,758",
      "status": "up",
      "history": [
        46408.949,
        47403.434,
        47297.52,
        50420.129,
        46876.629,
        46930.445,
        47757.711
      ],
      "chart_url": "https://finance.yahoo.com/quote/BTC-USD/",
      "updated_at": "2026-12-12 20:00:42"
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
      "updated_at": "2026-12-12 20:00:42"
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
      "updated_at": "2026-12-12 20:00:43"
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
      "updated_at": "2026-12-12 20:00:43"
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
      "updated_at": "2026-12-12 20:00:43"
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
      "updated_at": "2026-12-12 20:00:43"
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
      "price": 1323.7,
      "previous_close": 1325.58,
      "change": -1.88,
      "change_percent": -0.14,
      "display_price": "1,323.70원",
      "status": "down",
      "history": [
        1316.39,
        1315.91,
        1311.71,
        1317.26,
        1317.1,
        1325.91,
        1323.7
      ],
      "chart_url": "https://finance.yahoo.com/quote/KRW%3DX/",
      "updated_at": "2026-12-12 20:00:44",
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
      "updated_at": "2026-12-12 20:00:44"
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
      "updated_at": "2026-12-12 20:00:44"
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
      "updated_at": "2026-12-12 20:00:45"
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
      "updated_at": "2026-12-12 20:00:46",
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
      "updated_at": "2026-12-12 20:00:46"
    }
  ],
  "news": [
    {
      "source": "MarketWatch",
      "title_ko": "이란 전쟁으로 인해 미국인 가족은 1인당 2,340달러의 손실을 입었습니다. 연준(Fed)의 금리 인상은 상황을 더욱 악화시킬 수 있다.",
      "title_en": "The Iran war is costing American families $2,340 each. The Fed’s rate hikes could make things worse.",
      "summary_ko": "이란 전쟁으로 인해 미국인 가족은 1인당 2,340달러의 손실을 입었습니다. 연준(Fed)의 금리 인상은 상황을 더욱 악화시킬 수 있다. 마켓워치. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. MarketWatch뿐만 아니라 MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "이러한 인플레이션 수치는 연준(Fed)의 2027년 금리 인상의 핵심이 될 것입니다. 알아야 할 사항은 다음과 같습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMi0wFBVV95cUxNZVdGelVUQkZpS3RxYnh4d1JVMmdwOHhjN214NGNFNFBVcHQySjVVaFpaTHRjUmRiZ19zTThvc1NvaGUtd05nN1FIdm5ETWhCYUhGeUQ5MFpzOHFuN3JOLXFrTnRRTHQ0dnNReFFjUUxGeEoxaWRnWHpOal8xS1FzVXF6VWxQTjNGRGNvUkR4N2V0LUdydW9PTUxmbU54WHZCc0MxQlNKRVE4dnZnT09CNkZPLVFnNHNmRnpkaktydFFvZ1FnOENyZzMwdVVHZlBwT2xV?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMi0wFBVV95cUxNZVdGelVUQkZpS3RxYnh4d1JVMmdwOHhjN214NGNFNFBVcHQySjVVaFpaTHRjUmRiZ19zTThvc1NvaGUtd05nN1FIdm5ETWhCYUhGeUQ5MFpzOHFuN3JOLXFrTnRRTHQ0dnNReFFjUUxGeEoxaWRnWHpOal8xS1FzVXF6VWxQTjNGRGNvUkR4N2V0LUdydW9PTUxmbU54WHZCc0MxQlNKRVE4dnZnT09CNkZPLVFnNHNmRnpkaktydFFvZ1FnOENyZzMwdVVHZlBwT2xV%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:00:57"
    },
    {
      "source": "CNBC",
      "title_ko": "연준(Fed)의 소개가 모기지 및 저렴한 대출 기관에 영향을 미쳐 저축을 돕는 방법",
      "title_en": "How the Fed rate hike can affect mortgages and affordable lenders to help you save",
      "summary_ko": "연준(Fed)의 소개가 모기지 및 저렴한 대출 기관에 영향을 미쳐 CNBC를 절약하는 데 도움이 되는 방법. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. CNBC뿐만 아니라 MarketWatch, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "연준(Fed)이 이달 금리를 인상할 것으로 예상된다. 그 전에 모기지 대출을 시도해야 합니까?",
          "original_url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxPbjRMaG1pRGlncUVzekRpWkNJMGdORi1BSEdvYTRoX2FFM3J3b2lJUTdBNzc5X3JnZHdneGFmYmdGS3psaktCc0I5SG9zOUxnNUItbHVScGhaMlVkRE9iWHhCLVN2SGJTeEVjdDNWc1Q4ZmIzUmpwalFFS0RKd0pMeUlaRFVDQkt3dUVhQmlpYk56b2hTRHFqX05vdVdqUFMzR202RG5SWXFBSWRCZFNTVWZlR1phUnd2Mkl1bS16cXhvbC1ZUEU5cFNfTQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiywFBVV95cUxPbjRMaG1pRGlncUVzekRpWkNJMGdORi1BSEdvYTRoX2FFM3J3b2lJUTdBNzc5X3JnZHdneGFmYmdGS3psaktCc0I5SG9zOUxnNUItbHVScGhaMlVkRE9iWHhCLVN2SGJTeEVjdDNWc1Q4ZmIzUmpwalFFS0RKd0pMeUlaRFVDQkt3dUVhQmlpYk56b2hTRHFqX05vdVdqUFMzR202RG5SWXFBSWRCZFNTVWZlR1phUnd2Mkl1bS16cXhvbC1ZUEU5cFNfTQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "최신 피규어가 귀하의 돈에 어떤 영향을 미칠지는 다음과 같습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxORUYxVVk1SWJrVmpZTmlLT1JSSGFnQVpxOGlqNTQ2UEpyZFZ1S1V3TG12elVOR0hCQTFKTWJEWmFTTVRkQjh2S2JjSWdiVGFzaHVCX1AwdGgtdUd0WmJmQ243dFZjOXN5aEpSbzJsb0ZIY3RCRnJXODZySkI0N3R5ZEFyZUlRWXJJTFBPcHY0RVNCVm4zOTV0MjgtMzZ1R1NGUWtuamxUWnYtWHhH?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirAFBVV95cUxORUYxVVk1SWJrVmpZTmlLT1JSSGFnQVpxOGlqNTQ2UEpyZFZ1S1V3TG12elVOR0hCQTFKTWJEWmFTTVRkQjh2S2JjSWdiVGFzaHVCX1AwdGgtdUd0WmJmQ243dFZjOXN5aEpSbzJsb0ZIY3RCRnJXODZySkI0N3R5ZEFyZUlRWXJJTFBPcHY0RVNCVm4zOTV0MjgtMzZ1R1NGUWtuamxUWnYtWHhH%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "연준(Fed) 2027년 3차례 금리 인상은 '조금 과하다'",
          "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPMWlSUVRxWkp6M29aaE5MQ2llSnZZTWN1YkxzRnAwczdoUkw3dUwyUHk0eWlfOHdRSHVzSFZLcFBZenJROVo4ckhiTmxPQXd6VElnclk3d292YlYyeWdMS0xGN2xmQTFPVFhPbnFhUDYxU2pVUGdpZGVxM2xONnhTTi1UZW44RUtvT1c5ck9pSWxDTVhNeFZNcVpVT3lCcEZZbGNhSjhLUTFrbnplb0VF?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxPMWlSUVRxWkp6M29aaE5MQ2llSnZZTWN1YkxzRnAwczdoUkw3dUwyUHk0eWlfOHdRSHVzSFZLcFBZenJROVo4ckhiTmxPQXd6VElnclk3d292YlYyeWdMS0xGN2xmQTFPVFhPbnFhUDYxU2pVUGdpZGVxM2xONnhTTi1UZW44RUtvT1c5ck9pSWxDTVhNeFZNcVpVT3lCcEZZbGNhSjhLUTFrbnplb0VF%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:02"
    },
    {
      "source": "Bloomberg",
      "title_ko": "글로벌 경제 차트 작성: 연준(Fed), 2027년 추가 금리 인상 신호",
      "title_en": "Charting the Global Economy: Fed Signals More Rate Hikes in 2027",
      "summary_ko": "글로벌 경제 차트 작성: 연준(연준), 2027년 추가 금리 인상 예고 Bloomberg. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg뿐만 아니라 MarketWatch, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMixAFBVV95cUxQbVdKTzNZME4wZWxGeVBKREh0WnJTN2R2bzdHajNVREZyUjJLb0ZOMVVWSG5WMG5fU3ZxUE5LSEhnV3Y4MTFJQlFIRUs4b2c5Q3E3TnRfS1pfdnBrOEtxcU5CRWJDcjZTSnh5R0lTS0xMVnYydEZTRWp6QWM1S1FvanZXdHpodXR1Mk8xMU5NWkl0aUNrLW5ES2FCa0tTU0lQXzdaWm5lT182dEstZHQwMWJEQ0oxZkJRenM3VElYNXRDREN3?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixAFBVV95cUxQbVdKTzNZME4wZWxGeVBKREh0WnJTN2R2bzdHajNVREZyUjJLb0ZOMVVWSG5WMG5fU3ZxUE5LSEhnV3Y4MTFJQlFIRUs4b2c5Q3E3TnRfS1pfdnBrOEtxcU5CRWJDcjZTSnh5R0lTS0xMVnYydEZTRWp6QWM1S1FvanZXdHpodXR1Mk8xMU5NWkl0aUNrLW5ES2FCa0tTU0lQXzdaWm5lT182dEstZHQwMWJEQ0oxZkJRenM3VElYNXRDREN3%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Sat, 12 Dec 2026 10:00:00 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "연준(Fed) 정책입안자들은 2027년에 두 번의 금리 인상이 더 있을 것으로 전망하고 있습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxQRjlTN2lGRGw5TG9RVFJhX1VVbmN1NElUemx5U3NDUU05dFFvN1R4UlB0bmo3VWVoQkR5cExqQ3dud1JaM2t3d0dGXy1hVmxuSWVILVRXV2tYWFQtUzVTR21iemtRQU1fLWRQamt0dUw0RlpJaVk3bFZiV0l5aWhkY1BSejJyaVkzNjIzV20tbHJDYmx4Q3pmV29XZnJod1dIUHozWlBLbXY?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqAFBVV95cUxQRjlTN2lGRGw5TG9RVFJhX1VVbmN1NElUemx5U3NDUU05dFFvN1R4UlB0bmo3VWVoQkR5cExqQ3dud1JaM2t3d0dGXy1hVmxuSWVILVRXV2tYWFQtUzVTR21iemtRQU1fLWRQamt0dUw0RlpJaVk3bFZiV0l5aWhkY1BSejJyaVkzNjIzV20tbHJDYmx4Q3pmV29XZnJod1dIUHozWlBLbXY%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "연준(Fed)이 추가 금리 인상 신호를 보내면서 투자자들은 성장 위험에 대비하고 있습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxPeEVkVGg5TEtUNFlQVjRXd0YzcVJzM0NEdzNDVEhqNFNTVVBJaENMVnBodHVyeWEzUENLeWtiZ3pRekhzTnVLbUZNMC0yaHdFY3dGbm9PUnBHd1BMdzA3VXNDWXNVZ05lN2NpQkJnZGtiU2ZhbHBhZlMxSnRVMGpFbmVHRW1pYlVLd0hBRnhOdzl1ZDB6X1JGNUlBQXAyeWx6Nk1z?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiowFBVV95cUxPeEVkVGg5TEtUNFlQVjRXd0YzcVJzM0NEdzNDVEhqNFNTVVBJaENMVnBodHVyeWEzUENLeWtiZ3pRekhzTnVLbUZNMC0yaHdFY3dGbm9PUnBHd1BMdzA3VXNDWXNVZ05lN2NpQkJnZGtiU2ZhbHBhZlMxSnRVMGpFbmVHRW1pYlVLd0hBRnhOdzl1ZDB6X1JGNUlBQXAyeWx6Nk1z%3Foc%3D5"
        },
        {
          "source": "MarketWatch",
          "title_ko": "연준(Fed)의 최근 관심 속에서 강세장이 살아남을 가능성이 높은 이유",
          "original_url": "https://news.google.com/rss/articles/CBMiugFBVV95cUxPdzV1OFFFQ2ZHcFNpZUhQUjM4QTdlWk44RHhFVUJjUWgya0t6LUxrQnBMcHk1Y0pOU1VybldlOG1janJFR1B6dUtYSDlOVUlxWVZBcEotLTh2eTkyLUh4TzgtSXBweEg0NDdXNjBkeDdfMGJ2Y3NrbWJ3X3Zwakw0ODV3QXAwM1J2dHlGREFfMl9POGhIS2NlTWs2NERzMFJXNGtiVkY4X2hnQnRpTjhQZTlVOTZQbWxKeVE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiugFBVV95cUxPdzV1OFFFQ2ZHcFNpZUhQUjM4QTdlWk44RHhFVUJjUWgya0t6LUxrQnBMcHk1Y0pOU1VybldlOG1janJFR1B6dUtYSDlOVUlxWVZBcEotLTh2eTkyLUh4TzgtSXBweEg0NDdXNjBkeDdfMGJ2Y3NrbWJ3X3Zwakw0ODV3QXAwM1J2dHlGREFfMl9POGhIS2NlTWs2NERzMFJXNGtiVkY4X2hnQnRpTjhQZTlVOTZQbWxKeVE%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "트럼프, 연준(Fed)이 미국 경제를 '죽이려 한다'고 비난",
          "original_url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxOeGVnanVuNWJGcWRvWUNiQ3loZDZOQjZDbFpHTnpPbWxHNWFmdW5pa09XNGcwUXZrVFdaeHFTQ2pFNUIzS0JwVGVOeDlUR2RzUDJqUjU1VDR5aERnYjg2eUJiOGtNUFhQTnJFRi1xNnVPM0ZsR211Q2tjRUs0N2N3QjBlZTNRYXRfcjFDS0x1aC1heVRfeWh1TkxjakFlUHBXR216TEh3NjYtYTRMbVZBV3hR?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisgFBVV95cUxOeGVnanVuNWJGcWRvWUNiQ3loZDZOQjZDbFpHTnpPbWxHNWFmdW5pa09XNGcwUXZrVFdaeHFTQ2pFNUIzS0JwVGVOeDlUR2RzUDJqUjU1VDR5aERnYjg2eUJiOGtNUFhQTnJFRi1xNnVPM0ZsR211Q2tjRUs0N2N3QjBlZTNRYXRfcjFDS0x1aC1heVRfeWh1TkxjakFlUHBXR216TEh3NjYtYTRMbVZBV3hR%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:08"
    },
    {
      "source": "Reuters",
      "title_ko": "일본 도매 인플레이션 가속화, BOJ 금리 인상 가능성 강화",
      "title_en": "Japan wholesale inflation accelerates, bolstering case for BOJ rate hikes",
      "summary_ko": "일본 도매 인플레이션 가속화, BOJ 금리 인상 가능성 강화 Reuters. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 Wall Street Journal, MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "MarketWatch",
          "title_ko": "연준(Fed)이 추가 금리 인상을 경고했는데도 주식이 늦게 반등한 이유",
          "original_url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxPdW13RG8zc21WTDJ2M0szaU45Q1ROVk9IQmw5blJ0am04ZG02THVYT2dUVEI4bWdpYmotR2R2WkZaazYxdWhDbnZpUlQ4b2RmX0NqalROWWtCZGMtd0l6aElEdXgwUWZlQXZUMEhpNG5zYWg0U2ZfWTBJc2xhQXFPMDk3NG9nc2Fxd1ZiT2wxX01fRTlYTUF6MTIwZUU3YUl5MWN4aldyb2FLZEl0MUZhN3FIRVB1dTZLRVhxRUJ3?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivgFBVV95cUxPdW13RG8zc21WTDJ2M0szaU45Q1ROVk9IQmw5blJ0am04ZG02THVYT2dUVEI4bWdpYmotR2R2WkZaazYxdWhDbnZpUlQ4b2RmX0NqalROWWtCZGMtd0l6aElEdXgwUWZlQXZUMEhpNG5zYWg0U2ZfWTBJc2xhQXFPMDk3NG9nc2Fxd1ZiT2wxX01fRTlYTUF6MTIwZUU3YUl5MWN4aldyb2FLZEl0MUZhN3FIRVB1dTZLRVhxRUJ3%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "연준(Fed), 또 다른 인플레이션 싸움의 장기화 신호",
          "original_url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxOeTFZRHNSWEVhZlh1MUxkN3g0bGFBVG5EZHB3eHNYSFRUd1R5N1k1SnpfdDZIaDV0RlAzMno4Wi1qNTh5ZTRiemp2RW80M1dlRUZoNldTNS1VVTNuZHRvb2g1eTA5aWo2Vmk4bmt6RkJqN09DNjBkdW5CZDB4NnQ3c0tYakpOV2RMYk15d2dsX2IxYkhrMGoyTFpLZi14VVZlbEhhU1NjOA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipwFBVV95cUxOeTFZRHNSWEVhZlh1MUxkN3g0bGFBVG5EZHB3eHNYSFRUd1R5N1k1SnpfdDZIaDV0RlAzMno4Wi1qNTh5ZTRiemp2RW80M1dlRUZoNldTNS1VVTNuZHRvb2g1eTA5aWo2Vmk4bmt6RkJqN09DNjBkdW5CZDB4NnQ3c0tYakpOV2RMYk15d2dsX2IxYkhrMGoyTFpLZi14VVZlbEhhU1NjOA%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "유로존 인플레이션은 3년래 최고치에서 완화되었지만 여전히 끌어들이는 모습",
          "original_url": "https://news.google.com/rss/articles/CBMie0FVX3lxTE84d1hIVXNDN2MwUDVJWkc0bGdyZFlxT0doc3M2Q1RVRVo5aVhwdFdHVFZQTFJveVBGSUxIdnRDMWhETXlkaUpLYWNiN3JSMjdGRFJHWWlLbWVtVTVjdTUtcDN4dFY0QzFreDB3TTVPSExSM29sY1FvbWlZQdIBgAFBVV95cUxNNnVmaTlRTW5hR0tac01zNFA5VXN6dFl1VmotR0FFNzNJNWRMVjBMMXRCQjd6Y3NhaTJ0SFRXcWp4N3gyekp5RzFUM3VlWlFlTkUwNFZlTS1UWkFhLW9NSlp3THA2Q3V2dl9hbXBUMjQtaFRiRHNGU2RZeGpaVjU1aQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMie0FVX3lxTE84d1hIVXNDN2MwUDVJWkc0bGdyZFlxT0doc3M2Q1RVRVo5aVhwdFdHVFZQTFJveVBGSUxIdnRDMWhETXlkaUpLYWNiN3JSMjdGRFJHWWlLbWVtVTVjdTUtcDN4dFY0QzFreDB3TTVPSExSM29sY1FvbWlZQdIBgAFBVV95cUxNNnVmaTlRTW5hR0tac01zNFA5VXN6dFl1VmotR0FFNzNJNWRMVjBMMXRCQjd6Y3NhaTJ0SFRXcWp4N3gyekp5RzFUM3VlWlFlTkUwNFZlTS1UWkFhLW9NSlp3THA2Q3V2dl9hbXBUMjQtaFRiRHNGU2RZeGpaVjU1aQ%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "10년물 미 국채/재무부수익(금리)은 인플레이션 데이터로 다시 5%로 돌아섰고, 월러 코멘트는 흥미진진한 인상을 불러일으켰습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE00TGg2Rk5HQzViV3NxTHZvREFib0dkOURuR3VIUHZJbjZHWTRzOERZelY0WVZlcVZSNGhCS094UTJDXzM2b3NLeVFSMG5jckhkMndFeG9pc0VvM0JnTUsxN2pTckFuQ3NTMTNZWnQ2MNIBdEFVX3lxTFBpNm5kTU1ZaEZNSm41cmJmOFR5MjZmbzdiRkE4QWhhMjhGam5UWEZEZExIOWpwVDBQeHM3VVczTEJMN3c4QzhIY1Y4MFZlTXh6Nlk2MnNhVEtnNTJRUFc3bzBRbFYtZDlKWGFwTkZKRi1uV2Nq?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMib0FVX3lxTE00TGg2Rk5HQzViV3NxTHZvREFib0dkOURuR3VIUHZJbjZHWTRzOERZelY0WVZlcVZSNGhCS094UTJDXzM2b3NLeVFSMG5jckhkMndFeG9pc0VvM0JnTUsxN2pTckFuQ3NTMTNZWnQ2MNIBdEFVX3lxTFBpNm5kTU1ZaEZNSm41cmJmOFR5MjZmbzdiRkE4QWhhMjhGam5UWEZEZExIOWpwVDBQeHM3VVczTEJMN3c4QzhIY1Y4MFZlTXh6Nlk2MnNhVEtnNTJRUFc3bzBRbFYtZDlKWGFwTkZKRi1uV2Nq%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:16"
    },
    {
      "source": "Reuters",
      "title_ko": "논평: 연준(Fed)의 매파적 놀라움은 매파적일 만큼 충분하지 않습니다.",
      "title_en": "COMMENTARY: Fed's hawkish surprise isn't hawkish enough",
      "summary_ko": "논평: 연준(Fed)의 매파적 놀라움은 매파적일 만큼 충분하지 않습니다. Reuters. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNOTd6bmVhcDFlTlZuaUNXWEZvX2d6XzJlcFlyTHBfdWt4TXo2ZEZ0TlNDVkpNd2h6aTNIYkhKNk15SjhiSmVYd3lQWXBHNUEtVmRPS0dWTmMxazQ2M1dFZGdBWEtoZ3hpQnluYVdRbDN2Y1owbFhPcWVvZ3kwRnJuQlJ0anVDcVQ1aVBZeVItMno5dUctbi1fM182SUpBNHo0Y3ZZdFlSTGdIT1ZjaHA4?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxNOTd6bmVhcDFlTlZuaUNXWEZvX2d6XzJlcFlyTHBfdWt4TXo2ZEZ0TlNDVkpNd2h6aTNIYkhKNk15SjhiSmVYd3lQWXBHNUEtVmRPS0dWTmMxazQ2M1dFZGdBWEtoZ3hpQnluYVdRbDN2Y1owbFhPcWVvZ3kwRnJuQlJ0anVDcVQ1aVBZeVItMno5dUctbi1fM182SUpBNHo0Y3ZZdFlSTGdIT1ZjaHA4%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 10 Dec 2026 23:30:42 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "논평: 아침 입찰: 연준(Fed)과 싸우지 마세요",
          "original_url": "https://news.google.com/rss/articles/CBMilwFBVV95cUxPWng4TDcxX2M5SVUzYU5aYnZvXzdfaW9wbXY2NUpZbUFIdlJlWlFQMXlSTWI0aERvLUJncnNTaVN2a19pODJKSElNV19vLVBiZ0hxZjh1UEUyeHYxV1RadnZPeF9WQ1lPc3pPZGhlejFHcVhMbHdkVFpyMExXUUJyQVBOOUN1TkEzSi1KS184cm8ySGU5UHNj?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMilwFBVV95cUxPWng4TDcxX2M5SVUzYU5aYnZvXzdfaW9wbXY2NUpZbUFIdlJlWlFQMXlSTWI0aERvLUJncnNTaVN2a19pODJKSElNV19vLVBiZ0hxZjh1UEUyeHYxV1RadnZPeF9WQ1lPc3pPZGhlejFHcVhMbHdkVFpyMExXUUJyQVBOOUN1TkEzSi1KS184cm8ySGU5UHNj%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:19"
    },
    {
      "source": "Bloomberg",
      "title_ko": "베센트, 미국이 이란의 보복 위험을 자극하고 경고한다고 암시",
      "title_en": "Bessent Hints US Moves Spur Iran Retaliation Risk, Gives Warning",
      "summary_ko": "베센트, 미국이 이란의 보복 위험을 자극하고 경고를 전하다 Bloomberg.com. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. Bloomberg뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "베센트 \"미국, 이란에 본 적 없는 조치 적용할 것\"",
          "original_url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNT2p2QW55Tk9jcjF5Ti1OZmlpMGpLTEg0RU92RVEtMzFobXY2TmtNWjFJaUVZMl9RaWxWM09uV2xjVlQ0dnFHcGlEVi1Zc3ZnRHpFMkZ5VExoeTdzSVE0cmYzMVRFQUExRHA2RHNhZFpFMFZnNnIySjh3RTBRSXVtX3ZqVTJjVWhGSmdpTHVmY19QRE9ieWNmaDdaM2hmOHZfRFE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiogFBVV95cUxNT2p2QW55Tk9jcjF5Ti1OZmlpMGpLTEg0RU92RVEtMzFobXY2TmtNWjFJaUVZMl9RaWxWM09uV2xjVlQ0dnFHcGlEVi1Zc3ZnRHpFMkZ5VExoeTdzSVE0cmYzMVRFQUExRHA2RHNhZFpFMFZnNnIySjh3RTBRSXVtX3ZqVTJjVWhGSmdpTHVmY19QRE9ieWNmaDdaM2hmOHZfRFE%3Foc%3D5"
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
        }
      ],
      "crawled_at": "2026-12-12 20:01:24"
    },
    {
      "source": "Reuters",
      "title_ko": "이란 전쟁으로 인한 오일 쇼크 우려로 해외 자금 유출로 아시아 증시 타격",
      "title_en": "Foreign outflows hit Asian stocks as Iran war drives oil shock fears",
      "summary_ko": "이란 전쟁으로 인한 오일 쇼크, 우려로 해외 자금 유출로 아시아 증시 타격 Reuters. 중동 및 동유럽 지정학적 긴장 고조에 따른 국제 유가·원자재 공급망 충격과 인플레이션 재점화 가능성에 유의할 필요가 있습니다. Reuters뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "베센트는 석유 수송을 겨냥한 새로운 제재로 이란 경제가 붕괴되고 있다고 말했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxQUzU1QkpLWmhfNFNMSUl3QXhOdktjNHVWX2ZqZ3BlQmFxM3VzX3FQellUTWpaalJTZFoxcE4tR1Y5M3pGVTNDYmZXbkxOLXE0RUY3cTJLZWNoVHJBYko1dnJvMlBvOVVPWWNWTDlDc2ZlS0lPRXBiQ1o0T2RuQ3JhY1lqSlMwaXBwa2tJUg?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMijAFBVV95cUxQUzU1QkpLWmhfNFNMSUl3QXhOdktjNHVWX2ZqZ3BlQmFxM3VzX3FQellUTWpaalJTZFoxcE4tR1Y5M3pGVTNDYmZXbkxOLXE0RUY3cTJLZWNoVHJBYko1dnJvMlBvOVVPWWNWTDlDc2ZlS0lPRXBiQ1o0T2RuQ3JhY1lqSlMwaXBwa2tJUg%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "한국 주식, 이란 전쟁 위험으로 2024년 이후 최악의 매도세",
          "original_url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPOFNxZXN1QTZBR0ZzNXJJRWxhdXpaTGlPejRWRGxtX19WWjdQejB2UHdDVnhaY3NWVlV5U1N1N0lNdlZEVFFwQlBnTlFPWVJNRndYUmJGdjFnUGszb3Fjemd4aUQzdmpNM0hJdkw5NGdpREVtRzVVSF95OFhETlJpU3B6RWdRVnZ2VkRwVEFUUk0xWHh1dXFSNG1ZYmN3SVdTaGpzRmxGT08wMUk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqwFBVV95cUxPOFNxZXN1QTZBR0ZzNXJJRWxhdXpaTGlPejRWRGxtX19WWjdQejB2UHdDVnhaY3NWVlV5U1N1N0lNdlZEVFFwQlBnTlFPWVJNRndYUmJGdjFnUGszb3Fjemd4aUQzdmpNM0hJdkw5NGdpREVtRzVVSF95OFhETlJpU3B6RWdRVnZ2VkRwVEFUUk0xWHh1dXFSNG1ZYmN3SVdTaGpzRmxGT08wMUk%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "아시아 채권으로의 외국인 유입이 6건을 기록했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxOeXJuTERwN0d6Y2tTZG5Ra214UmhVa29SRHRzSG9kdFY3QThsTXlPUWlTT1VyRGgxbVJ2TnpTcWJCa1RMaGZJUDVfUVVlWUJJZUVBYU1Ba0haNFRuUHhqN2d2b0Z6NUdHdDRVcUk5eDRDa0s3WmJxRGF3NmpUN2N5dThKWHdtWTRrazBBeENTM0FNdnhXTm9FeUw0Uzdma2FNYk1oVXhUbzU3bEM5azItNlJZTkxYUQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxOeXJuTERwN0d6Y2tTZG5Ra214UmhVa29SRHRzSG9kdFY3QThsTXlPUWlTT1VyRGgxbVJ2TnpTcWJCa1RMaGZJUDVfUVVlWUJJZUVBYU1Ba0haNFRuUHhqN2d2b0Z6NUdHdDRVcUk5eDRDa0s3WmJxRGF3NmpUN2N5dThKWHdtWTRrazBBeENTM0FNdnhXTm9FeUw0Uzdma2FNYk1oVXhUbzU3bEM5azItNlJZTkxYUQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:30"
    },
    {
      "source": "CNBC",
      "title_ko": "이란, 독감 급증과 연료 부족으로 전국 폐쇄 명령",
      "title_en": "Iran orders nationwide shutdown amid flu surge and fuel shortages",
      "summary_ko": "이란, 독감 급증과 연료 부족으로 전국 폐쇄 명령 CNBC. 중동 및 동유럽 지정학적 긴장 고조에 따른 국제 유가·원자재 공급망 충격과 인플레이션 재점화 가능성에 유의할 필요가 있습니다. CNBC뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "베센트 \"트럼프 행정부, 월요일 익명의 '대형' 은행 제재할 것\"",
          "original_url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxPQ203a2pwbUU5aVVPVUtBUHB4dWRXa2YtM2pYZzMtVWU3SXJqZUNZTmtrTWt6dmFsMm82YzJzUERqeExQYzVhXzl4REJpRk54SEZIblVEckJ5M0pVWHhUdDNUUTZiNzdyUlc3b0h2SjBhZFFQRk5pOTlCZlYzeTJkeXhkQURpbnB6Z1JfcFB5bl9walRKZUdfekNPaGVETHc0aTFfb3pZdlBZaXB1SkRSSjFLaUp3aTBXeXgybWFR?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivgFBVV95cUxPQ203a2pwbUU5aVVPVUtBUHB4dWRXa2YtM2pYZzMtVWU3SXJqZUNZTmtrTWt6dmFsMm82YzJzUERqeExQYzVhXzl4REJpRk54SEZIblVEckJ5M0pVWHhUdDNUUTZiNzdyUlc3b0h2SjBhZFFQRk5pOTlCZlYzeTJkeXhkQURpbnB6Z1JfcFB5bl9walRKZUdfekNPaGVETHc0aTFfb3pZdlBZaXB1SkRSSjFLaUp3aTBXeXgybWFR%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "아시아 저축자들은 주식을 늘려 국내 시장을 재편했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMixwFBVV95cUxQNFZBQVA4N1cyQUM1UkQwYWQ5X0hNczdKdHpKc0I5dkRlWlZpdVdibGVibmFjMXpXeDJSSGJFR2N5WjdhcFZmUDJpcDMyMXgta2VvVngtdW5JWm1kV2didlNhQVpKYktnM2dBRFpQNGVVX3lKLXBJZFBrSkZyV0o0RlB5SWZGUjN3UmxxWFFhZjl5MFVOREo1c2VYRnV6eGs4SF95Um5RcW40NmxOT0lSR1daR2UzekRaTnlJWGc3WmtSbWdHMTdv?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixwFBVV95cUxQNFZBQVA4N1cyQUM1UkQwYWQ5X0hNczdKdHpKc0I5dkRlWlZpdVdibGVibmFjMXpXeDJSSGJFR2N5WjdhcFZmUDJpcDMyMXgta2VvVngtdW5JWm1kV2didlNhQVpKYktnM2dBRFpQNGVVX3lKLXBJZFBrSkZyV0o0RlB5SWZGUjN3UmxxWFFhZjl5MFVOREo1c2VYRnV6eGs4SF95Um5RcW40NmxOT0lSR1daR2UzekRaTnlJWGc3WmtSbWdHMTdv%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:35"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Bessent, 이란 공격 시 '파괴적' 대응 위협",
      "title_en": "Watch Bessent Threatens 'Devastating' Response If Iran Attacks",
      "summary_ko": "Bessent, 이란이 Bloomberg.com을 공격할 경우 '파괴적인' 대응 위협. 중동 및 동유럽 지정학적 긴장 고조에 따른 국제 유가·원자재 공급망 충격과 인플레이션 재점화 가능성에 유의할 필요가 있습니다. Bloomberg뿐만 아니라 Reuters, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "Bloomberg",
          "title_ko": "SNB는 인플레이션 경계를 강화하면서 금리를 0으로 유지합니다.",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxNdlR0WENKN1d3dWtkSk1MSG5qZTkwX2dJNlJBNEdBNVd3UkNTZlB1MVhnelJLV0NsSHlzOU45U1I5VDEyZHA1eE1jSERFZ3JHSWNqZjQxYW5HVzN1NzAycXBMZ2ZaU282aWJlVE1tSURpRXFodGp3S1ZLX1FHX0NTQTRJSlJtNUxzUTFTUWpoQW1ZLV9hVE9GT09WZkJodzRNMEVOVzFmeGJuM2FvSnp0U21obkQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxNdlR0WENKN1d3dWtkSk1MSG5qZTkwX2dJNlJBNEdBNVd3UkNTZlB1MVhnelJLV0NsSHlzOU45U1I5VDEyZHA1eE1jSERFZ3JHSWNqZjQxYW5HVzN1NzAycXBMZ2ZaU282aWJlVE1tSURpRXFodGp3S1ZLX1FHX0NTQTRJSlJtNUxzUTFTUWpoQW1ZLV9hVE9GT09WZkJodzRNMEVOVzFmeGJuM2FvSnp0U21obkQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "베센트는 무질서한 엔화 움직임이 글로벌 시장을 불안정하게 만들 수 있다고 말했습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMiuAFBVV95cUxNZHBpa0Q1ZFFoeUswNkhnRWtLZEdNVmpSNU5Qd19FY2ZseVEtLTJNQ0J4SVNLUU83RDRWa0VyWWlhQlNUdXoxMldCa0VTXzlhZllsbnh6LXVPbDNSYW1rVmFyY0VNRHljVUlPZGR2MTFZTWotZ0drc2hoNHJJTDZzVEpUZW9ieEt2Ny15QmktV0l0MWx1Rnd4Y00xc2pIQ0FLZkxtdzlkUTZXMDYxOVBXX3lrMUtpN0d6?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiuAFBVV95cUxNZHBpa0Q1ZFFoeUswNkhnRWtLZEdNVmpSNU5Qd19FY2ZseVEtLTJNQ0J4SVNLUU83RDRWa0VyWWlhQlNUdXoxMldCa0VTXzlhZllsbnh6LXVPbDNSYW1rVmFyY0VNRHljVUlPZGR2MTFZTWotZ0drc2hoNHJJTDZzVEpUZW9ieEt2Ny15QmktV0l0MWx1Rnd4Y00xc2pIQ0FLZkxtdzlkUTZXMDYxOVBXX3lrMUtpN0d6%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "트럼프, 새로운 글로벌 관세 부과로 교역 파트너들의 항의",
          "original_url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxPcTlxTFMtLUhVcTNocVRYQ0t0NkdRamtCSUEySEhFbHE5N0FnNFlvMDNENWcyRVlHWUloTXRna3RlRVptLVFyZ0dfeG04cmhUZ1RSbkViNFNhM0FKZ0k5N29mUmY0UU9lUXlHMGw0ckJxVHFiZFJ3cjFhbFRQTUpSNEMzdFQ4U0REUzJlU2FFY2h3Q0U2UmxnS2lUbm90RnM0WUVfVEJiaFFEdUlGYWs2YXp4NzlRekdtQTEyZjYtMA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivwFBVV95cUxPcTlxTFMtLUhVcTNocVRYQ0t0NkdRamtCSUEySEhFbHE5N0FnNFlvMDNENWcyRVlHWUloTXRna3RlRVptLVFyZ0dfeG04cmhUZ1RSbkViNFNhM0FKZ0k5N29mUmY0UU9lUXlHMGw0ckJxVHFiZFJ3cjFhbFRQTUpSNEMzdFQ4U0REUzJlU2FFY2h3Q0U2UmxnS2lUbm90RnM0WUVfVEJiaFFEdUlGYWs2YXp4NzlRekdtQTEyZjYtMA%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Bessent가 엔화 거래자들에게 '지금은 내가 집이다'라고 말하는 모습을 시청하세요",
          "original_url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxOZ1B3cFZWOUUwMk13UVpxbldvcXd5WE5STnM0N0NDaF9iZThyRS1xeHFzR0VoQmpYZzhvVGd0ekd6LUM5Vk9qZENFMlNEQzItcHFZblQzMmkwbzVId2RGVVc4MEoxTE5mZHBDRW9oRzdrVko5cEtweDRHM0s5aDVxdHNUaHlvcktfN1gzelVWdTFrRE9PUTZqSFhma3REZHU5?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMioAFBVV95cUxOZ1B3cFZWOUUwMk13UVpxbldvcXd5WE5STnM0N0NDaF9iZThyRS1xeHFzR0VoQmpYZzhvVGd0ekd6LUM5Vk9qZENFMlNEQzItcHFZblQzMmkwbzVId2RGVVc4MEoxTE5mZHBDRW9oRzdrVko5cEtweDRHM0s5aDVxdHNUaHlvcktfN1gzelVWdTFrRE9PUTZqSFhma3REZHU5%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:42"
    },
    {
      "source": "매일경제",
      "title_ko": "시프트업, 신작 3종 TGA 2026서 최초 공개",
      "title_en": "",
      "summary_ko": "시프트업, 신작 3종 TGA 2026서 최초 공개 매경 게임진. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. 매일경제뿐만 아니라 뉴스핌, 지디넷코리아 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "뉴스핌",
          "title_ko": "펄어비스 '붉은사막', TGA 2026서 최고의 커뮤니티 지원상 수상",
          "original_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE52ellLY3lOTG5FZ1djemVGTWlzQmxPNXdfV2JtUGQ3LWRhSk1kVDZhYTZlWk84MFBROF9qb2pyTy1mOEJ3MzE1MWwzZmFrRzlLeGpxdkR4My15U1d2?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE52ellLY3lOTG5FZ1djemVGTWlzQmxPNXdfV2JtUGQ3LWRhSk1kVDZhYTZlWk84MFBROF9qb2pyTy1mOEJ3MzE1MWwzZmFrRzlLeGpxdkR4My15U1d2?oc=5"
        },
        {
          "source": "파이낸셜신문",
          "title_ko": "넷이즈게임즈 무협 RPG '연운', TGA 2026 '최고의 모바일 게임' 수상",
          "original_url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5KMnFSQ2ZFR2UzYUdWNVd6SGFQZjh3LUE4NGtaVzNGQUU5Q0hQcFdKcWxCdlBOVm9uYVBpMThUTUdpcUhBZFpYZlNfNXJ3N01ha3hod2NubjhKYWIwc0pZOEFEOHRKNGk1VjFB?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5KMnFSQ2ZFR2UzYUdWNVd6SGFQZjh3LUE4NGtaVzNGQUU5Q0hQcFdKcWxCdlBOVm9uYVBpMThUTUdpcUhBZFpYZlNfNXJ3N01ha3hod2NubjhKYWIwc0pZOEFEOHRKNGk1VjFB?oc=5"
        },
        {
          "source": "지디넷코리아",
          "title_ko": "넷이즈게임즈 ‘연운’, TGA 2026 ‘최고의 모바일 게임’ 수상",
          "original_url": "https://news.google.com/rss/articles/CBMiVkFVX3lxTFBfeHVWX1BBYjBVWGJBM1NrRmloZ2lwRlpmendYYjJKSHZSZ2x3TzJDa1JlaEtjZ1oxVUVLY1Znd0oxdmZTVmNoeVhJSVE3Y3doQTFfQThB?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiVkFVX3lxTFBfeHVWX1BBYjBVWGJBM1NrRmloZ2lwRlpmendYYjJKSHZSZ2x3TzJDa1JlaEtjZ1oxVUVLY1Znd0oxdmZTVmNoeVhJSVE3Y3doQTFfQThB?oc=5"
        },
        {
          "source": "전자신문",
          "title_ko": "시프트업, TGA서 언바운드 신작 3종 공개... 글로벌 PC·콘솔 시장 공략",
          "original_url": "https://news.google.com/rss/articles/CBMiTkFVX3lxTFB0WmhpRU1yaE9aOUNrMnJTZG5DM3gwMVBBc3IwT2VNTjNhcmtfWHlLbzVpQ3NsVTN5WXI3TXdyb1VhZ2Q5cW9kX1ZsX3hWZw?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiTkFVX3lxTFB0WmhpRU1yaE9aOUNrMnJTZG5DM3gwMVBBc3IwT2VNTjNhcmtfWHlLbzVpQ3NsVTN5WXI3TXdyb1VhZ2Q5cW9kX1ZsX3hWZw?oc=5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:42"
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
        },
        {
          "source": "Bloomberg",
          "title_ko": "위험과 유입 완화를 위해 원화 가치가 상승할 것이라고 전략가들은 말합니다.",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxOaHg5T0hOVUhHbkJvdV9YczItVlZJd3IyQjk2amhBT1plR1JXWXNlZW9pOTlVVTJ2R2RtZGlxMEVmT0JTNG5zY0xkWXBNYVNOZWFPRnYxRnVfY2ozWWRjcHFkM0NzMjNuQklKWWd3Ukx0bTk1eENOdldwZkFkYng3dUhsUFBNOGVLSHlSUWtWdXMwTFdoeUVkekxzWGc3WXdrVzFLMnlmS2h3anU5SEM3YzdGZm4?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxOaHg5T0hOVUhHbkJvdV9YczItVlZJd3IyQjk2amhBT1plR1JXWXNlZW9pOTlVVTJ2R2RtZGlxMEVmT0JTNG5zY0xkWXBNYVNOZWFPRnYxRnVfY2ozWWRjcHFkM0NzMjNuQklKWWd3Ukx0bTk1eENOdldwZkFkYng3dUhsUFBNOGVLSHlSUWtWdXMwTFdoeUVkekxzWGc3WXdrVzFLMnlmS2h3anU5SEM3YzdGZm4%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:46"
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
        },
        {
          "source": "Bloomberg",
          "title_ko": "한국이 원화 거래를 더 쉽게 만드는 이유",
          "original_url": "https://news.google.com/rss/articles/CBMixgFBVV95cUxPQVRXSXVMVXpWa1hDWHNHQmh0dU5EZkZqRlR4S2FETDhqQVRwcHJvQjd3U01POUZoQ1JqLU5QWFJWTGJndjBxUERNX2tkQlI2djlJakRUVVF2X2cwcnhTQnBCTWgyQzdaWW8tWXdDaDhhVFhXbE1OeC1fV1Z6M2VhTjVlTnhGZmliVEhkYkZnbER1RG5LNk9xREE4Z0VwX1gtcUxtMkxKUWZ1ajRRUzBJTGIyRmxVTDJmMndBaW5Oek5TMWFTMlE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMixgFBVV95cUxPQVRXSXVMVXpWa1hDWHNHQmh0dU5EZkZqRlR4S2FETDhqQVRwcHJvQjd3U01POUZoQ1JqLU5QWFJWTGJndjBxUERNX2tkQlI2djlJakRUVVF2X2cwcnhTQnBCTWgyQzdaWW8tWXdDaDhhVFhXbE1OeC1fV1Z6M2VhTjVlTnhGZmliVEhkYkZnbER1RG5LNk9xREE4Z0VwX1gtcUxtMkxKUWZ1ajRRUzBJTGIyRmxVTDJmMndBaW5Oek5TMWFTMlE%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:49"
    },
    {
      "source": "매일경제",
      "title_ko": "원/달러 환율 5.8원 오른 1,320.2원…미국 FOMC 경계감",
      "title_en": "",
      "summary_ko": "원/달러 환율 5.8원 오른 1,320.2원…미국 FOMC 경계감 매일경제 마켓. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 매일경제뿐만 아니라 산경투데이, 뉴스21 통신 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "원/달러 환율, 미국 금리 인상에도 소폭 상승…1,321.2원",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE03TFQ2dUtsT3ZWaDdWUVp4UHBKSTJpdXNZbUNuNjEtd2hjeGhXVGVoVXpuQWhWckFFX0loQ3BjOGhkcFFFODhUT3hYaUc4WHpJZzliMXVXajNlY3PSAWBBVV95cUxPengwd3d4eGlHQ3JHRElkckNnR2RuRC1ibkVLMjg2eWJzd1dybjJQa2hDZ3duZm9uQkZSbVhhc1pXV2VCdVU0Z0FTZWo5SEstenBsTFBWanlxWHZzWjBsR1M?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE03TFQ2dUtsT3ZWaDdWUVp4UHBKSTJpdXNZbUNuNjEtd2hjeGhXVGVoVXpuQWhWckFFX0loQ3BjOGhkcFFFODhUT3hYaUc4WHpJZzliMXVXajNlY3PSAWBBVV95cUxPengwd3d4eGlHQ3JHRElkckNnR2RuRC1ibkVLMjg2eWJzd1dybjJQa2hDZ3duZm9uQkZSbVhhc1pXV2VCdVU0Z0FTZWo5SEstenBsTFBWanlxWHZzWjBsR1M?oc=5"
        },
        {
          "source": "산경투데이",
          "title_ko": "원·달러 환율, 美 금리 인상에도 소폭 상승…1,321.2원 마감",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE0zYzJIQ0t2cTc2SFhvRDYwRjFWNDcxUWEwbG9fOHBLTXhPYm1wVjNucE5jaGFuU042NlR4SnU5UzBXTkZFUThJbk1PaVZFYUJxYl9JOHNGaFZKYW5ZYjBrX3RuNkt5VjRobE1xZXZfRHLSAXRBVV95cUxNMDUtM2ZPUWxQTThSY3h0cy1EdFZ4T2tTTlhuMjBJZkJuUGg3YW5uSnBGOV9idWx6RXY2eDBqTExWN2FCVXRRSkJmSzhvbTYzNkJPZzJabG1GQVkwVkN4UzZoWUdKUWFHVGZkNVQwX3ZhV1QxZQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE0zYzJIQ0t2cTc2SFhvRDYwRjFWNDcxUWEwbG9fOHBLTXhPYm1wVjNucE5jaGFuU042NlR4SnU5UzBXTkZFUThJbk1PaVZFYUJxYl9JOHNGaFZKYW5ZYjBrX3RuNkt5VjRobE1xZXZfRHLSAXRBVV95cUxNMDUtM2ZPUWxQTThSY3h0cy1EdFZ4T2tTTlhuMjBJZkJuUGg3YW5uSnBGOV9idWx6RXY2eDBqTExWN2FCVXRRSkJmSzhvbTYzNkJPZzJabG1GQVkwVkN4UzZoWUdKUWFHVGZkNVQwX3ZhV1QxZQ?oc=5"
        },
        {
          "source": "연합뉴스",
          "title_ko": "원/달러 환율 1,319.9원…미국 금리 결정 앞두고 소폭 하락",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBEbXNidVMwWUZXVHJPVWt0dTFnYXhjd0ZLRk9aeEs5YTdKR1hWRU14cFNVNDA3d2ZHWXc1c2hPMGlib3VObldNOXFyVHFqY1A2aUlveENFajhxY1nSAWBBVV95cUxQazByNW1YaktGd04xNXJpNi1MaVFTekRRcVZ2Smt2SndMR2JLc09GWWtqRWx5Z3FiSnNpWmVSXzVoY2lMYzZuaU9rRzM0RmZiTGVoSHpqQVVZbTFDNVdaSms?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBEbXNidVMwWUZXVHJPVWt0dTFnYXhjd0ZLRk9aeEs5YTdKR1hWRU14cFNVNDA3d2ZHWXc1c2hPMGlib3VObldNOXFyVHFqY1A2aUlveENFajhxY1nSAWBBVV95cUxQazByNW1YaktGd04xNXJpNi1MaVFTekRRcVZ2Smt2SndMR2JLc09GWWtqRWx5Z3FiSnNpWmVSXzVoY2lMYzZuaU9rRzM0RmZiTGVoSHpqQVVZbTFDNVdaSms?oc=5"
        },
        {
          "source": "뉴스21 통신",
          "title_ko": "원·달러 환율, 美 FOMC 경계감에 5.8원 오른 1,320.2원 주간 거래 마감",
          "original_url": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE9CVXNxTmdqUV80aUMwRm1mOGdHdWpTWFB2d1RfN0hfS2JiVFpSdEdEN2hKNnRzVU9EV0JJSXdKUWhucUh3blR3cGI0NHF0djZJdkkwbkFR?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE9CVXNxTmdqUV80aUMwRm1mOGdHdWpTWFB2d1RfN0hfS2JiVFpSdEdEN2hKNnRzVU9EV0JJSXdKUWhucUh3blR3cGI0NHF0djZJdkkwbkFR?oc=5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:49"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "달러-원, 선물 순매도 등에 연저점 재경신…1,314.20원",
      "title_en": "",
      "summary_ko": "달러-원, 선물 순매도 등에 연저점 재경신…1,314.20원 연합인포맥스. 외국인 투자자의 국내 증시(코스피/반도체 대형주) 순매수 유입 및 원/달러 환율 1년·3년 평균선 회복 여부를 가늠하는 핵심 대외 지표입니다. 연합인포맥스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE00OXJ6M1NfazhaNk1BUDZaMlZmZ2E4Y1lHaHd2aUxYN2hjQjBjaGNLWFNWaURCdHRuWHZ1aDhMNXVrRjA0WWdvNTFuMDJiYmgwelh5RllyS3duU1B2ejRlQkNITWxheEJWbTkxNjhzY2PSAXRBVV95cUxNczBZQjE1c2Ruclg1ZmtaQjFjdEV3WDBzN1J0djJkUUNVRTA4Vm9LbVFWTXQ3NGdQaURPclBlejdxcTlvWkxBLUhwelR5TkNqRERkYnctcE5sQ2tKNVp4bFFGVkgyakVMc2NoN25GM3NkZjYybw?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE00OXJ6M1NfazhaNk1BUDZaMlZmZ2E4Y1lHaHd2aUxYN2hjQjBjaGNLWFNWaURCdHRuWHZ1aDhMNXVrRjA0WWdvNTFuMDJiYmgwelh5RllyS3duU1B2ejRlQkNITWxheEJWbTkxNjhzY2PSAXRBVV95cUxNczBZQjE1c2Ruclg1ZmtaQjFjdEV3WDBzN1J0djJkUUNVRTA4Vm9LbVFWTXQ3NGdQaURPclBlejdxcTlvWkxBLUhwelR5TkNqRERkYnctcE5sQ2tKNVp4bFFGVkgyakVMc2NoN25GM3NkZjYybw?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 07 Dec 2026 03:58:38 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-12 20:01:49"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "국채선물 강보합 출발…美 금리 연동 속 외국인 순매도",
      "title_en": "",
      "summary_ko": "국채선물 강보합 출발…美 금리 연동 속 외국인 순매도 연합인포맥스. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. 연합인포맥스뿐만 아니라 파이낸셜뉴스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
      "related_articles": [
        {
          "source": "파이낸셜뉴스",
          "title_ko": "'미 금리 인상' 한국과 격차 더 벌어져…코스피 '외국인 이탈' 우려",
          "original_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9RYUpoaEVfQ1hsZkRONVdvMWM0WWtIdTN3M29LZ1J3dGZ6VURHYTFsNTNRdWE4bEg0eXNtTUZvTUpWMVJoWDNtOWJWLUctNm1YWDN0UzdwWVFWZw?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9RYUpoaEVfQ1hsZkRONVdvMWM0WWtIdTN3M29LZ1J3dGZ6VURHYTFsNTNRdWE4bEg0eXNtTUZvTUpWMVJoWDNtOWJWLUctNm1YWDN0UzdwWVFWZw?oc=5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:49"
    },
    {
      "source": "KBS 뉴스",
      "title_ko": "미국 내일 기준금리 결정…“0.25%p 인상 확률 95.2%”",
      "title_en": "",
      "summary_ko": "미국 내일 기준금리 결정…“0.25%p 인상 확률 95.2%” KBS 뉴스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. KBS 뉴스뿐만 아니라 YTN, 연합뉴스 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
        },
        {
          "source": "연합뉴스",
          "title_ko": "미국 기준금리 인상…한은, 추가 긴축 나서나",
          "original_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBWUDJ5eHVpMGFLUXotYS1jNUtET3poS3RDNUhmY3Q5WGU4bGNaRnpRbHhtem0tT0tPOTMtczBtWmwycWR1T0RoYkdob1FCbzJhQmdnZlVtUVJ3TmhPTzNUM3hnUTJmREk?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBWUDJ5eHVpMGFLUXotYS1jNUtET3poS3RDNUhmY3Q5WGU4bGNaRnpRbHhtem0tT0tPOTMtczBtWmwycWR1T0RoYkdob1FCbzJhQmdnZlVtUVJ3TmhPTzNUM3hnUTJmREk?oc=5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:50"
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
      "crawled_at": "2026-12-12 20:01:50"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "[다음주 한국은행 및 금융위·금감원 일정]",
      "title_en": "",
      "summary_ko": "[다음주 한국은행 및 금융위·금감원 일정] 연합인포맥스. 한국은행의 금리 결정 및 국내 수출입 펀더멘털, 가계부채와 부동산 경기에 미치는 파급 효과를 주목할 필요가 있습니다. 연합인포맥스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9PNG8xUlJCM1N5elBiT3pUYS0zWjY3M0pKYjRYS1YzYU1yMGJOdmFNOW1vNWhfOWdJX1Uxa3F5dktHUlo2RVl3QmpzQlZhUWlmT1JINk8tTkxmc2p2M2NuNUo4MlFLcWNEbVRwbVNranTSAXRBVV95cUxQa2VybFY1eENjR29tcTFVTzlaN0o3QzRrNkptVEZwX21kY1ZzSEJQSnlVeGF4b1dxenpWa3F3YXdHM1YtcC10TVZpUWxFaXF0MC0wUHpCVVFSX05IeFBOY1JpUHpoci1tNTUtYkVaVFhYbWwxVA?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9PNG8xUlJCM1N5elBiT3pUYS0zWjY3M0pKYjRYS1YzYU1yMGJOdmFNOW1vNWhfOWdJX1Uxa3F5dktHUlo2RVl3QmpzQlZhUWlmT1JINk8tTkxmc2p2M2NuNUo4MlFLcWNEbVRwbVNranTSAXRBVV95cUxQa2VybFY1eENjR29tcTFVTzlaN0o3QzRrNkptVEZwX21kY1ZzSEJQSnlVeGF4b1dxenpWa3F3YXdHM1YtcC10TVZpUWxFaXF0MC0wUHpCVVFSX05IeFBOY1JpUHpoci1tNTUtYkVaVFhYbWwxVA?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 25,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Fri, 11 Dec 2026 23:00:07 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-12 20:01:50"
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
      "crawled_at": "2026-12-12 20:01:50"
    },
    {
      "source": "한국경제",
      "title_ko": "[속보] 美 11월 소비자물가 전년 대비 3.7%↑…예상치 부합",
      "title_en": "",
      "summary_ko": "[속보] 美 11월 소비자물가 전년 대비 3.7%↑…예상치 부합 한국경제. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 한국경제에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1Jb1BNbm8yR1RmQ1FwbFV0Y3Y0dVpUX2ZKMGwtUVlpNGJvUXkzVXZCOTRsSzVxeEtlZF82NUVQWHZZTzJHbVI2WTRXVjlXT19FTkQ0dVpTUWxXUQ?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1Jb1BNbm8yR1RmQ1FwbFV0Y3Y0dVpUX2ZKMGwtUVlpNGJvUXkzVXZCOTRsSzVxeEtlZF82NUVQWHZZTzJHbVI2WTRXVjlXT19FTkQ0dVpTUWxXUQ?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 25,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Thu, 10 Dec 2026 13:36:11 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-12 20:01:50"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Nvidia가 칩 제어를 강화하고 AI 안전 경고가 증가하는 모습을 시청하세요",
      "title_en": "Watch Nvidia Tightens Chip Controls, AI Safety Warnings Grow",
      "summary_ko": "Nvidia가 칩 제어를 강화하고 AI 안전 경고가 성장하는 모습 Bloomberg. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. Bloomberg뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "Bloomberg",
          "title_ko": "Nvidia의 비즈니스 모델이 대대적인 개편에 직면한 모습을 시청하세요",
          "original_url": "https://news.google.com/rss/articles/CBMioAFBVV95cUxORzZaTWtnMHRya2F3RnJSZllYa2NobzBvMlQxQmlhRkZTbmZDSEpBVjliWjhnMEFkbXBuRGZ2Rk5UanE2YWFSX3J6TVBTN1lDWXdBRi13bUFXcHlCTDNTR09LNnd2bG5DbnVDVkcwaVBici1iaVpnMzdHR1MwQUNuM2hoQ2o0OWhUeEZrQlRjb2dOc3FWWVNBVlZpRUpBa0Va?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMioAFBVV95cUxORzZaTWtnMHRya2F3RnJSZllYa2NobzBvMlQxQmlhRkZTbmZDSEpBVjliWjhnMEFkbXBuRGZ2Rk5UanE2YWFSX3J6TVBTN1lDWXdBRi13bUFXcHlCTDNTR09LNnd2bG5DbnVDVkcwaVBici1iaVpnMzdHR1MwQUNuM2hoQ2o0OWhUeEZrQlRjb2dOc3FWWVNBVlZpRUpBa0Va%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Chanos가 Nvidia, AI 및 PE에 대해 이야기하는 것을 시청하세요. 부유세",
          "original_url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxNV1hmNC1oWDZGV2kzVmh0WjRTcjBaWG5jNG5XRjdvcDZHNW1tanlCZHNfdkYyZXI4UGRZazU1b2l4VTE5UlBjUFo3VVhxRDFsUjNyci0wUXVKaGJYaXRYWmRHMkpqYmRQSjVpWGpoeEJXTi1JMXBlcTJIR05yc21sYmgxY0VZVDlm?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiiAFBVV95cUxNV1hmNC1oWDZGV2kzVmh0WjRTcjBaWG5jNG5XRjdvcDZHNW1tanlCZHNfdkYyZXI4UGRZazU1b2l4VTE5UlBjUFo3VVhxRDFsUjNyci0wUXVKaGJYaXRYWmRHMkpqYmRQSjVpWGpoeEJXTi1JMXBlcTJIR05yc21sYmgxY0VZVDlm%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia의 Huang, 위기가 악화됨에 따라 더 많은 질문에 직면",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxOWEdqbGdZT2gwZE50QWxOS3JJaWh4MXFuODZpWkstWFQ3aVVxSnRLMmRIb1ZfN1FmTW50ZnhINFE5YWNTRUEwQnJscXZzMFpoazhVMWNEcjNwZnJIcFBwUExLMnVnZFdQUTNZc2wtSEZxMTVWTlhuamUzMlNVSUxqS1pRQ3F1c0Y1cW5EblJkRnpYc2FJQ1U0WXhrdXpOcGFSZ1A2eFlMSWhGVkpWR3YtTw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxOWEdqbGdZT2gwZE50QWxOS3JJaWh4MXFuODZpWkstWFQ3aVVxSnRLMmRIb1ZfN1FmTW50ZnhINFE5YWNTRUEwQnJscXZzMFpoazhVMWNEcjNwZnJIcFBwUExLMnVnZFdQUTNZc2wtSEZxMTVWTlhuamUzMlNVSUxqS1pRQ3F1c0Y1cW5EblJkRnpYc2FJQ1U0WXhrdXpOcGFSZ1A2eFlMSWhGVkpWR3YtTw%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "AI 데이터 센터 자금 조달에 대한 우려가 광범위한 시장 매도를 촉발함에 따라 Nvidia 슬라이드 보기 | 닫는 벨",
          "original_url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNZmNiV0xBSXdPQ2VjVk9pQnNpdklQZVZSOE9MMHBDN3RsZ24ybGJjcFFSa1hUdWUyWlZlRjZhUGhvZTAzcl9QR1hSVWNtYkd4OFh2RFZlTnZ0WGoyckoyMEx2Ullvb0t0cERsbjNkc0t3UUNBX2RYSjFreTBYOHNQdzFWMmZaa1JheDlSQnhDQ0RBSzIydjVXaTFIOVpDSHVnZGtJ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiowFBVV95cUxNZmNiV0xBSXdPQ2VjVk9pQnNpdklQZVZSOE9MMHBDN3RsZ24ybGJjcFFSa1hUdWUyWlZlRjZhUGhvZTAzcl9QR1hSVWNtYkd4OFh2RFZlTnZ0WGoyckoyMEx2Ullvb0t0cERsbjNkc0t3UUNBX2RYSjFreTBYOHNQdzFWMmZaa1JheDlSQnhDQ0RBSzIydjVXaTFIOVpDSHVnZGtJ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:01:57"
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
      "crawled_at": "2026-12-12 20:01:57"
    },
    {
      "source": "TradingView",
      "title_ko": "Nvidia와 AMD의 급격한 손실 이후 삼성과 SK 하이닉스가 충돌하는 이유는 무엇입니까?",
      "title_en": "Why are Samsung and SK Hynix crashing after Nvidia and AMD's sharp losses?",
      "summary_ko": "Nvidia와 AMD의 급격한 손실 이후 삼성과 SK 하이닉스가 충돌하는 이유는 무엇입니까? TradingView. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. TradingView뿐만 아니라 CNBC, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "Rahm Emanuel이 Nvidia 스캔들과 부패에 대해 트럼프 백악관을 비난하는 모습을 시청하세요",
          "original_url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxOMm14RzZVZXgtSkRncmJwdGhfdGlFeDhxMGtFWlNSN3gtWDRUWmlVemJ5NHVGMS0wd3M2c2NhVkdRSDk3QjktdFAxbDNWVlJKVHkwZWFoZkVOQ2U5U0xFYTdZWWdILU1xMXg3Q2NvZlg0TlU2aDAtWmRKcmhzVWRaTHcwU244ZlBFR1hmekJZbG1DamtPR1dGTEw0YjFZYnh5dmJpTnVyTmpfQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqgFBVV95cUxOMm14RzZVZXgtSkRncmJwdGhfdGlFeDhxMGtFWlNSN3gtWDRUWmlVemJ5NHVGMS0wd3M2c2NhVkdRSDk3QjktdFAxbDNWVlJKVHkwZWFoZkVOQ2U5U0xFYTdZWWdILU1xMXg3Q2NvZlg0TlU2aDAtWmRKcmhzVWRaTHcwU244ZlBFR1hmekJZbG1DamtPR1dGTEw0YjFZYnh5dmJpTnVyTmpfQQ%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "G Squared의 Victoria Greene은 현재 자본 지출이 적기 때문에 Nvidia와 Apple을 선호한다고 말합니다.",
          "original_url": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxPQ2VBUkVlOUlaMkRnNXBUMFVEQVlSRjhiRWYtazhMVnJRQWlHLW85dGxTdlN4a0lpdUkyaXFPSE9sQWdUUHdNSUN5c3JIdGRXR2N2RUFweWZpUHh1OG1Pa0hacndGcmh0ajV1Wk5TU25ZT1BzRUhHZklrYXZqdEpHMmFYdlBNOU5pSlEtQlRkRjZfSzhJNjZLZjRmbEFnZUNxNWY3WjFHTENiUUhDOXBLRzFETmJldjNTSW9oOVZSUmdoVjQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiwwFBVV95cUxPQ2VBUkVlOUlaMkRnNXBUMFVEQVlSRjhiRWYtazhMVnJRQWlHLW85dGxTdlN4a0lpdUkyaXFPSE9sQWdUUHdNSUN5c3JIdGRXR2N2RUFweWZpUHh1OG1Pa0hacndGcmh0ajV1Wk5TU25ZT1BzRUhHZklrYXZqdEpHMmFYdlBNOU5pSlEtQlRkRjZfSzhJNjZLZjRmbEFnZUNxNWY3WjFHTENiUUhDOXBLRzFETmJldjNTSW9oOVZSUmdoVjQ%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "메타 출시",
          "original_url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9YMXd4N2x1NTJ6NHVNYVBrMGU2M3pMUTR0OWxSTGpMcVBhWkh4WmZWRHFycVlXYUtYeDhMNHRDZXFzMGFlQVJ2ODFwY1BFVUQ3TUlxTVpMZUV1N3E5N3NnZWk5cEpBTnNVX200cTNBdm1sOHk50gF6QVVfeXFMTXFaeTZVb05qUGtpX2oxTmlUdWRVUTFlei04RXFSWXJ1aFpXUjY5bGg4azF6eUZaSUNMS29kcXZZWDZxVDFNc3FWdmZ0bENhRDZ4SV9nbzVfNUE3TUcta19lRDNYUGp3RE00MFIzSW1QX0E0cnlHbzBFR0E?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMidEFVX3lxTE9YMXd4N2x1NTJ6NHVNYVBrMGU2M3pMUTR0OWxSTGpMcVBhWkh4WmZWRHFycVlXYUtYeDhMNHRDZXFzMGFlQVJ2ODFwY1BFVUQ3TUlxTVpMZUV1N3E5N3NnZWk5cEpBTnNVX200cTNBdm1sOHk50gF6QVVfeXFMTXFaeTZVb05qUGtpX2oxTmlUdWRVUTFlei04RXFSWXJ1aFpXUjY5bGg4azF6eUZaSUNMS29kcXZZWDZxVDFNc3FWdmZ0bENhRDZ4SV9nbzVfNUE3TUcta19lRDNYUGp3RE00MFIzSW1QX0E0cnlHbzBFR0E%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:02:02"
    },
    {
      "source": "비즈워치",
      "title_ko": "엔비디아에 또 발목 잡힌 코스피…외국인 반도체 팔자에 하락",
      "title_en": "",
      "summary_ko": "엔비디아에 또 발목 잡힌 코스피…외국인 반도체 팔자에 하락 비즈워치. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. 비즈워치뿐만 아니라 뉴스핌, 글로벌이코노믹 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "글로벌이코노믹",
          "title_ko": "엔비디아, AI 반도체 임대 전환에 장비 노후화 부담",
          "original_url": "https://news.google.com/rss/articles/CBMiggFBVV95cUxPNHpnc19EOTV4SWM1ZzVzc1JqSV9GVGQxeTZQdkw2YmZHdW9pYm5DX0lLSkp1bEs4WHBxa3R5dTBNcVQyWG9uSlZqSkR1bGV4NHZhakptUm8tV2lJakhIRlQ1VHZoZ1dPUXJkdFlfRE1qdjJfWklSUF9LNktfWkZJdHF3?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiggFBVV95cUxPNHpnc19EOTV4SWM1ZzVzc1JqSV9GVGQxeTZQdkw2YmZHdW9pYm5DX0lLSkp1bEs4WHBxa3R5dTBNcVQyWG9uSlZqSkR1bGV4NHZhakptUm8tV2lJakhIRlQ1VHZoZ1dPUXJkdFlfRE1qdjJfWklSUF9LNktfWkZJdHF3?oc=5"
        },
        {
          "source": "뉴스핌",
          "title_ko": "[마감시황] AI 공포 이겨낸 코스피…외국인 1조 매도에도 2% 반등",
          "original_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE91Nnl3SW15Y3lRT1JWdkc5LWx5dzZQWFlmSC02UjhqYnhENEhlOWl5UFByZ2RWR3VJSDFDSjdLMmV5cXVXYmkyeTBKWVdHT3A4MDdUY2swcUdhSjhW?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE91Nnl3SW15Y3lRT1JWdkc5LWx5dzZQWFlmSC02UjhqYnhENEhlOWl5UFByZ2RWR3VJSDFDSjdLMmV5cXVXYmkyeTBKWVdHT3A4MDdUY2swcUdhSjhW?oc=5"
        }
      ],
      "crawled_at": "2026-12-12 20:02:02"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Bessent가 이란 제재 캠페인의 다음 단계를 계획하는 모습을 시청하세요",
      "title_en": "Watch Bessent Lays Out Next Phase of Iran Sanctions Campaign",
      "summary_ko": "Bessent, 이란 제재 캠페인의 다음 단계 계획 Bloomberg. 중동 및 동유럽 지정학적 긴장 고조에 따른 국제 유가·원자재 공급망 충격과 인플레이션 재점화 가능성에 유의할 필요가 있습니다. Bloomberg뿐만 아니라 Wall Street Journal, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxQQUtmRDE3aEJibVFKcjg5RkNVTGY2ZzI0Ny1Kbjk2R2VITmpsS1I1MExKOHNlM0xMeUJrWEFTYy1TZ210OFBab1BveXE0TjBKV1ZzVGFuZGlFMUl0emRXa3VXN1dIaTZleGNqM21TV0o3SUprZ3ZOQnY5dXZoUWk1MUVQRW40d0VlQTVUSEpISjlxME4wMnZVbW9iOUczdWpTQTdNcWdJSHB0TGZ4aGc?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxQQUtmRDE3aEJibVFKcjg5RkNVTGY2ZzI0Ny1Kbjk2R2VITmpsS1I1MExKOHNlM0xMeUJrWEFTYy1TZ210OFBab1BveXE0TjBKV1ZzVGFuZGlFMUl0emRXa3VXN1dIaTZleGNqM21TV0o3SUprZ3ZOQnY5dXZoUWk1MUVQRW40d0VlQTVUSEpISjlxME4wMnZVbW9iOUczdWpTQTdNcWdJSHB0TGZ4aGc%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Tue, 08 Dec 2026 00:00:00 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "연준(Fed) 워시 의장이 인플레이션이 너무 높다고 말하는 모습을 시청하세요",
          "original_url": "https://news.google.com/rss/articles/CBMingFBVV95cUxNLW96QVhHeTNfSnJyYmZ1clZuVTRPVGtIbU80UDZDRTVVYjhTUzlmRi1rSkY3bzluUERoNV8tbVVWbUtjODJxLWlTbGNJcFdHTGloUlJwa1hJN2V3bUdQaDhJMVNpb21WZld1Q0lsMzNHbld2dWtDbGhLRDk3TUZVay10UGNIVUVzMmZnOWNfWkZDeWJuOFVUcnNTVm1VZw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMingFBVV95cUxNLW96QVhHeTNfSnJyYmZ1clZuVTRPVGtIbU80UDZDRTVVYjhTUzlmRi1rSkY3bzluUERoNV8tbVVWbUtjODJxLWlTbGNJcFdHTGloUlJwa1hJN2V3bUdQaDhJMVNpb21WZld1Q0lsMzNHbld2dWtDbGhLRDk3TUZVay10UGNIVUVzMmZnOWNfWkZDeWJuOFVUcnNTVm1VZw%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "미국 국채는 방향 설정으로 인해 Bessent 및 Warsh로 이득을 얻었습니다.",
          "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxPOEhSWGx2RFRxMEpTZjVDWXpFXzBSTTlueDBHVXU4Z0lYZmNaZHN0NThjVHczdUNzU3Joc2syQUxlazZnMDYxeG1RNTZubUxINF90RHVZb3JKSTBnNFk5XzlxVmVLSWRjRllRQ01NLU14VW1rMVdDQW14OHNZRnJieFNoSjd6bjNIRy1lOS1IWXN6dUp2MXBWeGNuRnVMYnEtdEpkYlFZblFyZHFVYUs0?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxPOEhSWGx2RFRxMEpTZjVDWXpFXzBSTTlueDBHVXU4Z0lYZmNaZHN0NThjVHczdUNzU3Joc2syQUxlazZnMDYxeG1RNTZubUxINF90RHVZb3JKSTBnNFk5XzlxVmVLSWRjRllRQ01NLU14VW1rMVdDQW14OHNZRnJieFNoSjd6bjNIRy1lOS1IWXN6dUp2MXBWeGNuRnVMYnEtdEpkYlFZblFyZHFVYUs0%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "AI Chips의 새로운 비밀 소스는 포장입니다",
          "original_url": "https://news.google.com/rss/articles/CBMigAFBVV95cUxOMXFjSEZVb2VxUkVKN0FMcnN4RlJkbmJNdzNYQS12enB6UWt4ZkJ6MUgtY1NQQy12a3lfQjB2R3RBSUg1enVsazVNc3ZKTVZvdE1YX0RlNjVyc2EtRGsxSDFBSTY5VnhwVUUyTlU1cThfbDBDSF9QUHU3Nl9GN1NlYw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMigAFBVV95cUxOMXFjSEZVb2VxUkVKN0FMcnN4RlJkbmJNdzNYQS12enB6UWt4ZkJ6MUgtY1NQQy12a3lfQjB2R3RBSUg1enVsazVNc3ZKTVZvdE1YX0RlNjVyc2EtRGsxSDFBSTY5VnhwVUUyTlU1cThfbDBDSF9QUHU3Nl9GN1NlYw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-12 20:02:07"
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
