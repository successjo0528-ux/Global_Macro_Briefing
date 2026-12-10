window.__BRIEFING_DATA__ = {
  "metadata": {
    "title": "글로벌 매크로 & 경제 모닝 브리핑",
    "updated_at": "2026-12-11 05:04:49",
    "date_str": "2026년 12월 11일 (금)",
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
      "price": 4.24,
      "previous_close": 4.215,
      "change": 0.025,
      "change_percent": 0.59,
      "display_price": "4.240%",
      "status": "up",
      "history": [
        4.215,
        4.213,
        4.218,
        4.232,
        4.247,
        4.243,
        4.24
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EIRX/",
      "updated_at": "2026-12-10 20:00:41"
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
      "price": 4.923,
      "previous_close": 5.076,
      "change": -0.153,
      "change_percent": -3.01,
      "display_price": "4.923%",
      "status": "down",
      "history": [
        5.076,
        5.076,
        5.022,
        5.004,
        5.004,
        4.937,
        4.923
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETNX/",
      "updated_at": "2026-12-10 20:00:41",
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
      "price": 5.298,
      "previous_close": 5.425,
      "change": -0.127,
      "change_percent": -2.34,
      "display_price": "5.298%",
      "status": "down",
      "history": [
        5.425,
        5.418,
        5.378,
        5.366,
        5.367,
        5.312,
        5.298
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ETYX/",
      "updated_at": "2026-12-10 20:00:41"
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
      "price": 105.706,
      "previous_close": 105.04,
      "change": 0.666,
      "change_percent": 0.63,
      "display_price": "105.71 pt",
      "status": "up",
      "history": [
        105.04,
        104.9,
        104.64,
        104.74,
        104.65,
        105.706
      ],
      "chart_url": "https://finance.yahoo.com/quote/DX-Y.NYB/",
      "updated_at": "2026-12-10 20:00:42"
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
      "price": 161.655,
      "previous_close": 160.71,
      "change": 0.945,
      "change_percent": 0.59,
      "display_price": "161.66엔",
      "status": "up",
      "history": [
        160.71,
        160.578,
        160.935,
        160.74,
        160.332,
        160.734,
        161.655
      ],
      "chart_url": "https://finance.yahoo.com/quote/JPY%3DX/",
      "updated_at": "2026-12-10 20:00:42"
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
      "price": 3724.9,
      "previous_close": 3770.9,
      "change": -46.0,
      "change_percent": -1.22,
      "display_price": "$3,724.90",
      "status": "down",
      "history": [
        3770.9,
        3783.3,
        3784.8,
        3797.1,
        3801.8,
        3724.9
      ],
      "chart_url": "https://finance.yahoo.com/quote/GC%3DF/",
      "updated_at": "2026-12-10 20:00:42"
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
      "price": 81.64,
      "previous_close": 84.36,
      "change": -2.72,
      "change_percent": -3.22,
      "display_price": "$81.64",
      "status": "down",
      "history": [
        84.36,
        83.15,
        81.59,
        82.29,
        82.01,
        81.64
      ],
      "chart_url": "https://finance.yahoo.com/quote/CL%3DF/",
      "updated_at": "2026-12-10 20:00:43"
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
      "price": 47476.19,
      "previous_close": 45358.29,
      "change": 2117.9,
      "change_percent": 4.67,
      "display_price": "$47,476",
      "status": "up",
      "history": [
        45358.289,
        43018.336,
        46408.949,
        47403.434,
        47297.52,
        50420.129,
        47476.191
      ],
      "chart_url": "https://finance.yahoo.com/quote/BTC-USD/",
      "updated_at": "2026-12-10 20:00:43"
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
      "price": 885.7,
      "previous_close": 310.3,
      "change": 575.4,
      "change_percent": 185.43,
      "display_price": "$885.7B (약 8,857억$)",
      "status": "up",
      "history": [
        20.9,
        35.0,
        871.7,
        860.6,
        335.4,
        310.3,
        885.7
      ],
      "chart_url": "https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance",
      "updated_at": "2026-12-10 20:00:43"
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
      "price": 7063.94,
      "previous_close": 7404.2,
      "change": -340.26,
      "change_percent": -4.6,
      "display_price": "7,063.94",
      "status": "down",
      "history": [
        7401.26,
        7405.98,
        7297.07,
        7222.54,
        7257.08,
        7258.07,
        7063.94
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EGSPC/",
      "updated_at": "2026-12-10 20:00:44"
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
      "price": 26063.68,
      "previous_close": 27523.77,
      "change": -1460.09,
      "change_percent": -5.3,
      "display_price": "26,063.68",
      "status": "down",
      "history": [
        27367.561,
        27610.99,
        26895.391,
        26454.18,
        26691.381,
        26852.439,
        26063.68
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ENDX/",
      "updated_at": "2026-12-10 20:00:44"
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
      "price": 8881.723,
      "previous_close": 9883.19,
      "change": -1001.467,
      "change_percent": -10.13,
      "display_price": "8,881.72",
      "status": "down",
      "history": [
        9626.8,
        10002.29,
        9362.48,
        8991.85,
        8933.82,
        9228.14,
        8881.723
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5ESOX/",
      "updated_at": "2026-12-10 20:00:44"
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
      "price": 25.51,
      "previous_close": 18.38,
      "change": 7.13,
      "change_percent": 38.79,
      "display_price": "25.51",
      "status": "up",
      "history": [
        18.38,
        18.46,
        21.67,
        23.26,
        21.83,
        20.73,
        25.51
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EVIX/",
      "updated_at": "2026-12-10 20:00:44"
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
      "price": 1328.01,
      "previous_close": 1327.48,
      "change": 0.53,
      "change_percent": 0.04,
      "display_price": "1,328.01원",
      "status": "up",
      "history": [
        1327.48,
        1325.58,
        1316.39,
        1315.91,
        1311.71,
        1317.26,
        1328.01
      ],
      "chart_url": "https://finance.yahoo.com/quote/KRW%3DX/",
      "updated_at": "2026-12-10 20:00:45",
      "fx_averages": {
        "avg_1y": 1431.1,
        "avg_3y": 1401.9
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
      "price": 5351.09,
      "previous_close": 5284.58,
      "change": 66.51,
      "change_percent": 1.26,
      "display_price": "5,351.09",
      "status": "up",
      "history": [
        5348.86,
        5518.27,
        5241.55,
        5223.94,
        5328.41,
        5260.88
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKS11/",
      "updated_at": "2026-12-10 20:00:45"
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
      "price": 733.78,
      "previous_close": 731.72,
      "change": 2.06,
      "change_percent": 0.28,
      "display_price": "733.78",
      "status": "up",
      "history": [
        732.2,
        756.13,
        711.39,
        707.27,
        729.53,
        724.63
      ],
      "chart_url": "https://finance.yahoo.com/quote/%5EKQ11/",
      "updated_at": "2026-12-10 20:00:46"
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
      "updated_at": "2026-12-10 20:00:46"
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
      "price": 3.724,
      "previous_close": 3.751,
      "change": -0.027,
      "change_percent": -0.72,
      "display_price": "3.724%",
      "status": "down",
      "history": [
        3.78,
        3.77,
        3.76,
        3.75,
        3.73,
        3.72
      ],
      "chart_url": "https://kr.investing.com/rates-bonds/south-korea-10-year-bond-yield",
      "updated_at": "2026-12-10 20:00:47",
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
      "price": 143.74,
      "previous_close": 149.04,
      "change": -5.3,
      "change_percent": -3.56,
      "display_price": "$143.74",
      "status": "down",
      "history": [
        148.3,
        155.19,
        148.08,
        144.15,
        146.53,
        150.86,
        143.74
      ],
      "chart_url": "https://finance.yahoo.com/quote/EWY/",
      "updated_at": "2026-12-10 20:00:47"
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
        },
        {
          "source": "MarketWatch",
          "title_ko": "The dollar is breaking out ahead of the 연준(Fed) and key inflation data. Should the stock market worry?",
          "original_url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxPMVk3VmNfMGUzLVVDdUhVV3ZrWU1PekFleWFRMEVoQkNQNThlaVVTbVRwdTJuUktPR3k2NEVkTC1CMlR1MG1Rc2NiNmVSX3VnNlk3WWZPTkswWVRlVFZfcHBzcWk2RGE3SVZNSG5zSXd4TlF6SVNuNUhLQk40Sk1qSzluUktQUnA2THdHQ2hhUDh3MVdublc1ME9HRmpDV2VkMEZDZ1RNVWRkWnhvNUdDOXBpR3N0ZHlXdHZIZ0VR?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivgFBVV95cUxPMVk3VmNfMGUzLVVDdUhVV3ZrWU1PekFleWFRMEVoQkNQNThlaVVTbVRwdTJuUktPR3k2NEVkTC1CMlR1MG1Rc2NiNmVSX3VnNlk3WWZPTkswWVRlVFZfcHBzcWk2RGE3SVZNSG5zSXd4TlF6SVNuNUhLQk40Sk1qSzluUktQUnA2THdHQ2hhUDh3MVdublc1ME9HRmpDV2VkMEZDZ1RNVWRkWnhvNUdDOXBpR3N0ZHlXdHZIZ0VR%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-10 20:01:10"
    },
    {
      "source": "CNBC",
      "title_ko": "How the 연준(Fed) 금리 인상 can affect mortgages and affordable lenders to help you save",
      "title_en": "How the Fed rate hike can affect mortgages and affordable lenders to help you save",
      "summary_ko": "How the 연준(Fed) 금리 인상 can affect mortgages and affordable lenders to help you save CNBC. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. CNBC뿐만 아니라 Reuters, MarketWatch 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9USklFRlIzWVZ1b09pZkZFcExQMEZ4UmEwZjYwODYtQkJYanlFMF8tTWNxSjIwVGktSlVVYmtZRWJwWGJyOWxrU3V4Wi1tYTh4OFZ0bUNQcHJZb2xzNHZsdmZBbk4zUmlPTGZFcnQ5NDMtWnozZWfSAXtBVV95cUxNbTI0NWRzWHo1ZmQzR2lHUlltOGdYYURjbjRaSmIxWEFuUEtDYzlhVEVkRER3NmRiY0F6dXE4aWVvNjJxanVLakF2WDhxaC1aak5aV05UZDhEUEtZTkY3UnNjMk9IY012d0lDbER0NUxXRmNVdHlFTUo0WUU?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMidkFVX3lxTE9USklFRlIzWVZ1b09pZkZFcExQMEZ4UmEwZjYwODYtQkJYanlFMF8tTWNxSjIwVGktSlVVYmtZRWJwWGJyOWxrU3V4Wi1tYTh4OFZ0bUNQcHJZb2xzNHZsdmZBbk4zUmlPTGZFcnQ5NDMtWnozZWfSAXtBVV95cUxNbTI0NWRzWHo1ZmQzR2lHUlltOGdYYURjbjRaSmIxWEFuUEtDYzlhVEVkRER3NmRiY0F6dXE4aWVvNjJxanVLakF2WDhxaC1aak5aV05UZDhEUEtZTkY3UnNjMk9IY012d0lDbER0NUxXRmNVdHlFTUo0WUU%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 10 Dec 2026 00:30:47 GMT",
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
      "crawled_at": "2026-12-10 20:01:29"
    },
    {
      "source": "Reuters",
      "title_ko": "연준(Fed) 금리 인상 exposes Trump's dimming influence over US central bank",
      "title_en": "Fed rate hike exposes Trump's dimming influence over US central bank",
      "summary_ko": "연준(Fed) 금리 인상 exposes Trump's dimming influence over US central bank Reuters. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Reuters뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxOcFJ1MTFhZ3ZjeS1QbEwtZktRMWRGMWxXdy1BcGtfQ0ZfLVhPRVYydlQxRWhlWUpQQjU5VVVxY1hncnZRcXVzcUdaSHhvdnhBUk8xZ0oxdHhjb1FxYThXWExKRWE3dnJackZTZlpqaDhUeVhfdXYwWTlENGZKb25GNFBZRUdyYkdSTGZibnFIN0RUcGpsS05mVnFIZWo5aFlGd29fNDZ3S01aLWFlcFVINml3?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisgFBVV95cUxOcFJ1MTFhZ3ZjeS1QbEwtZktRMWRGMWxXdy1BcGtfQ0ZfLVhPRVYydlQxRWhlWUpQQjU5VVVxY1hncnZRcXVzcUdaSHhvdnhBUk8xZ0oxdHhjb1FxYThXWExKRWE3dnJackZTZlpqaDhUeVhfdXYwWTlENGZKb25GNFBZRUdyYkdSTGZibnFIN0RUcGpsS05mVnFIZWo5aFlGd29fNDZ3S01aLWFlcFVINml3%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 10 Dec 2026 18:41:06 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Watch 금리 인상 Will Help 연준(Fed) Hit Inflation Goal, Warsh Says",
          "original_url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxNQTNCWlNld3ZRRlVzc0JUNW9KTVRzZWFaTGRhc0Nwd2c1cEM0bjZIZVZhN2pkODZJRUdZU0JkMzVaSzN3WDlLNlVXQ3k0bUpkdTZGRGFtZE5iVjNEajJzZkZYVUNoUGFCaVE0eDNuNGFrcl9GTnNUZVRXRVVrYWFjdHdBdkd1aHVZbWk0Vm1hUTRLXzNKcVBHVE5KNVJQSEZiSDc1Y2NTbVNYVHFj?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirAFBVV95cUxNQTNCWlNld3ZRRlVzc0JUNW9KTVRzZWFaTGRhc0Nwd2c1cEM0bjZIZVZhN2pkODZJRUdZU0JkMzVaSzN3WDlLNlVXQ3k0bUpkdTZGRGFtZE5iVjNEajJzZkZYVUNoUGFCaVE0eDNuNGFrcl9GTnNUZVRXRVVrYWFjdHdBdkd1aHVZbWk0Vm1hUTRLXzNKcVBHVE5KNVJQSEZiSDc1Y2NTbVNYVHFj%3Foc%3D5"
        },
        {
          "source": "MarketWatch",
          "title_ko": "One more 연준(Fed) 금리 인상 or three? Today’s inflation report could be the first test.",
          "original_url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxQbkY2OUpId194RmlENHJldHZHYi1fYWNaaXBSY1M3LVhmX28xdkdkTkdlY0FxbGJJYktSTFp3VmprenVtU3lhclkzV21BcVFVYVBzLXJzY0Fnckd1NWVTRkVjYVEwaWo1VUJqVmwtVm9rY2dvSVEtbVkyM2tYQjlza3RLS2ZJN3Q1dGFaRS1ublVvQVMxQXcyM0FXT2k4S0pfMmhVNm9LMHZ0VnRwM254LXdZRDR5NTFveU9ycm9IVQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivwFBVV95cUxQbkY2OUpId194RmlENHJldHZHYi1fYWNaaXBSY1M3LVhmX28xdkdkTkdlY0FxbGJJYktSTFp3VmprenVtU3lhclkzV21BcVFVYVBzLXJzY0Fnckd1NWVTRkVjYVEwaWo1VUJqVmwtVm9rY2dvSVEtbVkyM2tYQjlza3RLS2ZJN3Q1dGFaRS1ublVvQVMxQXcyM0FXT2k4S0pfMmhVNm9LMHZ0VnRwM254LXdZRDR5NTFveU9ycm9IVQ%3Foc%3D5"
        },
        {
          "source": "CNBC",
          "title_ko": "연준(Fed) rate hikes are coming, but not this week: CNBC survey",
          "original_url": "https://news.google.com/rss/articles/CBMiigFBVV95cUxPemFCemhRSnI2LTdtSk9nOGRqR3IyQVotVHh4YzEwZzJld3dqNTM4TmRpbHJZSlVRZWZlX0JJYzAtODd1a0lyVlVETlRkbmtWOHpZbzc0eXo2VUFBTzdZZ1ZrWFhKaklMN1JQcmNhaEpEVEpNa0JPRllsdUN0cU9kc1NLM3J0eHpLWHfSAY8BQVVfeXFMTml6aGtHdzhmakJjT00ya2VsRkpBbFpXNDU0YUFmQU96TFRvSFhMWDJhS1RkWG1yNjdWOW1zQTFEV1M3eEg3VEx6ZTM4Z1lSWEZxcnJ6ckQ5Skt2V1hLYUNkX1lZM2R0dklVaHd6dGdSR2lhZEhXVlA4MEphQ0lSTjBSeHp3M0IwMnc5eFhTelk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiigFBVV95cUxPemFCemhRSnI2LTdtSk9nOGRqR3IyQVotVHh4YzEwZzJld3dqNTM4TmRpbHJZSlVRZWZlX0JJYzAtODd1a0lyVlVETlRkbmtWOHpZbzc0eXo2VUFBTzdZZ1ZrWFhKaklMN1JQcmNhaEpEVEpNa0JPRllsdUN0cU9kc1NLM3J0eHpLWHfSAY8BQVVfeXFMTml6aGtHdzhmakJjT00ya2VsRkpBbFpXNDU0YUFmQU96TFRvSFhMWDJhS1RkWG1yNjdWOW1zQTFEV1M3eEg3VEx6ZTM4Z1lSWEZxcnJ6ckQ5Skt2V1hLYUNkX1lZM2R0dklVaHd6dGdSR2lhZEhXVlA4MEphQ0lSTjBSeHp3M0IwMnc5eFhTelk%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "NY 연준(Fed) finds moderating expected inflation and anxiety over finances",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxOZ2U1V1BSQjRiN2hNZVZKQUFOMXlNRUh1WWhCWlZMOTRwQ0Z5enMxUkQzdkFoMFFIbXRzUnVpSnJ5dU40VnZ1UW9IMlZNNUpsS1RpZ0NCNE5RU0xqTTVxTlE4ZV9nMVFTNWxuX281TURCN1B3SWlGeEVOY0IzNkIwc3R3QzE4eDlWY0c4cXZuczYyUHpfVGxFNDBaZGJpb2RJM0tWME54TE1lUUJ1RlE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxOZ2U1V1BSQjRiN2hNZVZKQUFOMXlNRUh1WWhCWlZMOTRwQ0Z5enMxUkQzdkFoMFFIbXRzUnVpSnJ5dU40VnZ1UW9IMlZNNUpsS1RpZ0NCNE5RU0xqTTVxTlE4ZV9nMVFTNWxuX281TURCN1B3SWlGeEVOY0IzNkIwc3R3QzE4eDlWY0c4cXZuczYyUHpfVGxFNDBaZGJpb2RJM0tWME54TE1lUUJ1RlE%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-10 20:01:50"
    },
    {
      "source": "Reuters",
      "title_ko": "Japan wholesale inflation accelerates, bolstering case for BOJ rate hikes",
      "title_en": "Japan wholesale inflation accelerates, bolstering case for BOJ rate hikes",
      "summary_ko": "Japan wholesale inflation accelerates, bolstering case for BOJ rate hikes Reuters. 중앙은행 통화정책 기조 및 글로벌 잉여 유동성 흐름의 변화를 나타내는 주요 매크로 시그널입니다. Reuters뿐만 아니라 Wall Street Journal, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxNbDBWdGp0bzZlWWNZaUlLckdvMkl5MENCR1RaT2ZJZlZZam9pV25LZzJwaFZtS1h3bDBhWm5Nb3g3R2x1U3diN2d3OWF0aHhNOU5ueTFmd3JhZmk2Ykx1VXVGQk9jSE9ia2hwaHFyeG5QVElHTnZ3X3RuNUFWdkVCdHB5YnB4eVNHUUNCVU9GYllaVXFtWVhhUXlqNjJEOU9UamZ5NFkzeFhrMHhhVzI4?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxNbDBWdGp0bzZlWWNZaUlLckdvMkl5MENCR1RaT2ZJZlZZam9pV25LZzJwaFZtS1h3bDBhWm5Nb3g3R2x1U3diN2d3OWF0aHhNOU5ueTFmd3JhZmk2Ykx1VXVGQk9jSE9ia2hwaHFyeG5QVElHTnZ3X3RuNUFWdkVCdHB5YnB4eVNHUUNCVU9GYllaVXFtWVhhUXlqNjJEOU9UamZ5NFkzeFhrMHhhVzI4%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 10 Dec 2026 06:16:51 GMT",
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
          "source": "Reuters",
          "title_ko": "US stocks fall as tech shares slide and 금리 인상 fears grow",
          "original_url": "https://news.google.com/rss/articles/CBMiqgFBVV95cUxNWDdDZ2hodmNZQ3dVQmVNajJUalNUekI1anpPUUJhZDg2aENDRUl6dXVZVjAwemhDT0pBVUhiU0JZQ1VTVGdyeTV3bThRbk1ZLVBPMndZM3JTUWtzUllOZWVzb091V3Vwem5sSFN0LU5oSkJFME83TGQwUElITmlWcHgyUE1DSFROZllqd1d5OFJMVnJERmtQczkwWFp5VVVqUjVYVGV3Y29yQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqgFBVV95cUxNWDdDZ2hodmNZQ3dVQmVNajJUalNUekI1anpPUUJhZDg2aENDRUl6dXVZVjAwemhDT0pBVUhiU0JZQ1VTVGdyeTV3bThRbk1ZLVBPMndZM3JTUWtzUllOZWVzb091V3Vwem5sSFN0LU5oSkJFME83TGQwUElITmlWcHgyUE1DSFROZllqd1d5OFJMVnJERmtQczkwWFp5VVVqUjVYVGV3Y29yQQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-10 20:02:12"
    },
    {
      "source": "Bloomberg",
      "title_ko": "The Apartment Market Is Hurting. It's a Warning for the 연준(Fed)",
      "title_en": "The Apartment Market Is Hurting. It's a Warning for the Fed",
      "summary_ko": "The Apartment Market Is Hurting. It's a Warning for the 연준(Fed) Bloomberg. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg뿐만 아니라 Wall Street Journal, Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxOVkl3YTRKMVNpVWR3aDFXc2phYVpPTDB4b0hhLUFuUy1PR1BlRkRrbGVTZmh4TEl4TmpqV0JXZlotbnhSTGdWOGFKUXBRT1JsT29qS25pTGlISW1mRUU0eFJqQjVkQnBzY3BlQXJoYS1aUFFMX2pFWW9DTmJZM01TY1BSVXEwUEZZN2lMTWJxaTU0d0R5MUNES0p0RXpqMmRFSXllQ2EzWi1pTzk4b2NkdmkzRXEwSFV6WElTLQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivAFBVV95cUxOVkl3YTRKMVNpVWR3aDFXc2phYVpPTDB4b0hhLUFuUy1PR1BlRkRrbGVTZmh4TEl4TmpqV0JXZlotbnhSTGdWOGFKUXBRT1JsT29qS25pTGlISW1mRUU0eFJqQjVkQnBzY3BlQXJoYS1aUFFMX2pFWW9DTmJZM01TY1BSVXEwUEZZN2lMTWJxaTU0d0R5MUNES0p0RXpqMmRFSXllQ2EzWi1pTzk4b2NkdmkzRXEwSFV6WElTLQ%3Foc%3D5",
      "category": "fed_liquidity",
      "section_no": 2,
      "section_title": "연준 정책 및 유동성 동향",
      "section_icon": "🏛️",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Wed, 09 Dec 2026 10:30:05 GMT",
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "Watch JPM’s Herr Watching for Dissents in 연방공개시장위원회(FOMC) Rate Decision",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxNOHBlSnVmMkR0cjhGaDdyaHc5SUlkbkY3cWZtMVlaYnJSQXdKdVhyV0lGWmVvc2tsRVJTYzVTUHlTRWNLYTByLU5RcXpndzVKVjlHR3QtMHhaRmJTR0ptUEpKRHJvUW53bUtSamhmTFdsNlZKdy1XZnFEd2pZNlFtVnItbHRCZzZlQW03UmRVUmdwM05lMXNNb1p1dUF2NEt3X2M5eTRPM0VtOFcyeGc?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxNOHBlSnVmMkR0cjhGaDdyaHc5SUlkbkY3cWZtMVlaYnJSQXdKdVhyV0lGWmVvc2tsRVJTYzVTUHlTRWNLYTByLU5RcXpndzVKVjlHR3QtMHhaRmJTR0ptUEpKRHJvUW53bUtSamhmTFdsNlZKdy1XZnFEd2pZNlFtVnItbHRCZzZlQW03UmRVUmdwM05lMXNNb1p1dUF2NEt3X2M5eTRPM0VtOFcyeGc%3Foc%3D5"
        },
        {
          "source": "Wall Street Journal",
          "title_ko": "Wild Market Swings Are Colliding With a 연준(Fed) Bent on Taming Inflation",
          "original_url": "https://news.google.com/rss/articles/CBMivgFBVV95cUxNNktjNDdMSmJmZDNsOE1CbkdBZVBNS2ZrVEJSUXQtazcwMUs3MHRwbk5xNmN4YmxhTC1OcUdlRVBDVmtiWXZYckVLQ1pOMFMxbXhPaXpsdjdMejlzLW5TMjYxYUVHQUJUamVMaERpbmIwSXd2bUoyMFJLWUcxV0JDZVVvUjE0UmRjaDdJTlJneE9CRnFrZ1dkZGdzeVA5MEtsSG93T0gySzktblJRWGZQUGlsUGVDXzNqRUtvV1pR?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivgFBVV95cUxNNktjNDdMSmJmZDNsOE1CbkdBZVBNS2ZrVEJSUXQtazcwMUs3MHRwbk5xNmN4YmxhTC1OcUdlRVBDVmtiWXZYckVLQ1pOMFMxbXhPaXpsdjdMejlzLW5TMjYxYUVHQUJUamVMaERpbmIwSXd2bUoyMFJLWUcxV0JDZVVvUjE0UmRjaDdJTlJneE9CRnFrZ1dkZGdzeVA5MEtsSG93T0gySzktblJRWGZQUGlsUGVDXzNqRUtvV1pR%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-10 20:02:27"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Bessent Hints US Moves Spur Iran Retaliation Risk, Gives Warning",
      "title_en": "Bessent Hints US Moves Spur Iran Retaliation Risk, Gives Warning",
      "summary_ko": "Bessent Hints US Moves Spur Iran Retaliation Risk, Gives Warning Bloomberg.com. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "Bessent says US to apply measures never seen on Iran",
          "original_url": "https://news.google.com/rss/articles/CBMiogFBVV95cUxNT2p2QW55Tk9jcjF5Ti1OZmlpMGpLTEg0RU92RVEtMzFobXY2TmtNWjFJaUVZMl9RaWxWM09uV2xjVlQ0dnFHcGlEVi1Zc3ZnRHpFMkZ5VExoeTdzSVE0cmYzMVRFQUExRHA2RHNhZFpFMFZnNnIySjh3RTBRSXVtX3ZqVTJjVWhGSmdpTHVmY19QRE9ieWNmaDdaM2hmOHZfRFE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiogFBVV95cUxNT2p2QW55Tk9jcjF5Ti1OZmlpMGpLTEg0RU92RVEtMzFobXY2TmtNWjFJaUVZMl9RaWxWM09uV2xjVlQ0dnFHcGlEVi1Zc3ZnRHpFMkZ5VExoeTdzSVE0cmYzMVRFQUExRHA2RHNhZFpFMFZnNnIySjh3RTBRSXVtX3ZqVTJjVWhGSmdpTHVmY19QRE9ieWNmaDdaM2hmOHZfRFE%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "US 미 국채/재무부 chief Bessent moved to military base after Iranian threats, sources say",
          "original_url": "https://news.google.com/rss/articles/CBMizgFBVV95cUxPT3lYOEw5X1FaSkpweDhiUmp3d0QybFR3ZU4xRl8wYXRRMS1CbzFFWENqLXNBVDZhOHBvSHdXSFh3NW5oNXEyUjRfWmFMT0g1bkV2NXRWWDc5UUpsaXVWLWxwQ0RLSkRkTW5jSWlkQ1p1dzFRa2pySzFVTklVb0k3TFo1bmZPb0lZTXVId1oyN2hCZGxkRmZua2R1ay1LN3VkNE1zb1FFNHUwNGNwSlBVdE5aMzFocFlGWTNINElWV3BvY21lOWRNTmxaNHB2dw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMizgFBVV95cUxPT3lYOEw5X1FaSkpweDhiUmp3d0QybFR3ZU4xRl8wYXRRMS1CbzFFWENqLXNBVDZhOHBvSHdXSFh3NW5oNXEyUjRfWmFMT0g1bkV2NXRWWDc5UUpsaXVWLWxwQ0RLSkRkTW5jSWlkQ1p1dzFRa2pySzFVTklVb0k3TFo1bmZPb0lZTXVId1oyN2hCZGxkRmZua2R1ay1LN3VkNE1zb1FFNHUwNGNwSlBVdE5aMzFocFlGWTNINElWV3BvY21lOWRNTmxaNHB2dw%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Bessent says U.S. likely to announce Iran bank sanctions this week",
          "original_url": "https://news.google.com/rss/articles/CBMirgFBVV95cUxQZEY5Z1hsMHdwMm1tT1QxU0JvSllPd1V0eFVXWTlTYlRHMHphTDFnbENycVpzeWcxUmFHZ3I3ZUhEdDNaYkJueWotd2h0ZUFySE9GUGthYzlfcFJxVzZiMlhGbXZSSDAwTlJiRlZEQXVCYks4UUUyVFdWSHItUDN0MDZLU1pKZzFFZ2l3X2dBVmVCNVpFRFFKS2lmNUxVeGdIcDBrbk90SDY1ZWNOM1E?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirgFBVV95cUxQZEY5Z1hsMHdwMm1tT1QxU0JvSllPd1V0eFVXWTlTYlRHMHphTDFnbENycVpzeWcxUmFHZ3I3ZUhEdDNaYkJueWotd2h0ZUFySE9GUGthYzlfcFJxVzZiMlhGbXZSSDAwTlJiRlZEQXVCYks4UUUyVFdWSHItUDN0MDZLU1pKZzFFZ2l3X2dBVmVCNVpFRFFKS2lmNUxVeGdIcDBrbk90SDY1ZWNOM1E%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-10 20:02:48"
    },
    {
      "source": "Bloomberg",
      "title_ko": "UK to Build 100,000 Fewer Homes Than Prior Forecasts on Iran War",
      "title_en": "UK to Build 100,000 Fewer Homes Than Prior Forecasts on Iran War",
      "summary_ko": "UK to Build 100,000 Fewer Homes Than Prior Forecasts on Iran War Bloomberg. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "Korean Stocks Suffer Worst Selloff Since 2024 on Iran War Risks",
          "original_url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPOFNxZXN1QTZBR0ZzNXJJRWxhdXpaTGlPejRWRGxtX19WWjdQejB2UHdDVnhaY3NWVlV5U1N1N0lNdlZEVFFwQlBnTlFPWVJNRndYUmJGdjFnUGszb3Fjemd4aUQzdmpNM0hJdkw5NGdpREVtRzVVSF95OFhETlJpU3B6RWdRVnZ2VkRwVEFUUk0xWHh1dXFSNG1ZYmN3SVdTaGpzRmxGT08wMUk?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqwFBVV95cUxPOFNxZXN1QTZBR0ZzNXJJRWxhdXpaTGlPejRWRGxtX19WWjdQejB2UHdDVnhaY3NWVlV5U1N1N0lNdlZEVFFwQlBnTlFPWVJNRndYUmJGdjFnUGszb3Fjemd4aUQzdmpNM0hJdkw5NGdpREVtRzVVSF95OFhETlJpU3B6RWdRVnZ2VkRwVEFUUk0xWHh1dXFSNG1ZYmN3SVdTaGpzRmxGT08wMUk%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "France lowers growth forecast, complicating deficit target",
          "original_url": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxOckJ5ekVaRUVfbU1OM3p4R3FsckF4dnJldVJCbzllMmpIT3BZTURWZl9ad1FGTzFMSmZhSzFpUVBZVmZ3LTZQZldXRTY3RVU2ZmlJOVUxRFNkWmdicFVrVVo1Sl9xMWtjRkJXTDBCZW5ua2ZIQkgxM01Hb1FpYmh4RmlGX3V5WFM4Y1lkb1A1RGpwNmQ3S1NCVlN1M1B0NHBQWWQ3cENDWFA?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiqAFBVV95cUxOckJ5ekVaRUVfbU1OM3p4R3FsckF4dnJldVJCbzllMmpIT3BZTURWZl9ad1FGTzFMSmZhSzFpUVBZVmZ3LTZQZldXRTY3RVU2ZmlJOVUxRFNkWmdicFVrVVo1Sl9xMWtjRkJXTDBCZW5ua2ZIQkgxM01Hb1FpYmh4RmlGX3V5WFM4Y1lkb1A1RGpwNmQ3S1NCVlN1M1B0NHBQWWQ3cENDWFA%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-10 20:03:02"
    },
    {
      "source": "Reuters",
      "title_ko": "Bessent says Iran's economy is collapsing as fresh sanctions target oil transport",
      "title_en": "Bessent says Iran's economy is collapsing as fresh sanctions target oil transport",
      "summary_ko": "Bessent says Iran's economy is collapsing as fresh sanctions target oil transport Reuters. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Reuters뿐만 아니라 Bloomberg 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "title_ko": "Bessent Says Trump May Speed Deficit Cut Plans if Democrats Win",
          "original_url": "https://news.google.com/rss/articles/CBMitAFBVV95cUxQYkVHOWtaZ3BxTzZuaERNSGRGYzhheFUtOFQwVjBSbGpaVWhwdnluYTVkb3JNZ1NsWHFCUi1LeG11ejVkUFFhMnhmeEk0TUlZN1pEeG1Qckdib2pYS2dpNFRKNnMxb0tvQU1fWkV0UmpPanlPNXJNQ0FnSlhBS0lMeXFmbExSXzhZcURSU0d1ZGJrWmIwN3FuUW56Qk1wUXhrZGdVWTc5eWlfSHU0eUdMeVlEa3c?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitAFBVV95cUxQYkVHOWtaZ3BxTzZuaERNSGRGYzhheFUtOFQwVjBSbGpaVWhwdnluYTVkb3JNZ1NsWHFCUi1LeG11ejVkUFFhMnhmeEk0TUlZN1pEeG1Qckdib2pYS2dpNFRKNnMxb0tvQU1fWkV0UmpPanlPNXJNQ0FnSlhBS0lMeXFmbExSXzhZcURSU0d1ZGJrWmIwN3FuUW56Qk1wUXhrZGdVWTc5eWlfSHU0eUdMeVlEa3c%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Bessent’s 3-3",
          "original_url": "https://news.google.com/rss/articles/CBMipAFBVV95cUxORWNoMDNUd09yYXZmQTRxMTJ2LWtCTzdDZV9WVVJtMVdHWlI5NVV6SzdLU09VcUQyU0JiX19Lc2QtUWQzb3cyUm1Hd3Y5dDdFdks1emtRWkczelV0aS1lZGhNdGRNY21OQXV1REJQbjd2d3RrZF9CRkZiR3NmbEV3RENWZE5pSFJjNkN4b2NTWkNNSkN1dGlrWkU0MG1LM05sTlpRbQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipAFBVV95cUxORWNoMDNUd09yYXZmQTRxMTJ2LWtCTzdDZV9WVVJtMVdHWlI5NVV6SzdLU09VcUQyU0JiX19Lc2QtUWQzb3cyUm1Hd3Y5dDdFdks1emtRWkczelV0aS1lZGhNdGRNY21OQXV1REJQbjd2d3RrZF9CRkZiR3NmbEV3RENWZE5pSFJjNkN4b2NTWkNNSkN1dGlrWkU0MG1LM05sTlpRbQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-10 20:03:17"
    },
    {
      "source": "Wall Street Journal",
      "title_ko": "Eurozone Economy Continues Resilient Streak Despite Headwinds From Iran War",
      "title_en": "Eurozone Economy Continues Resilient Streak Despite Headwinds From Iran War",
      "summary_ko": "Eurozone Economy Continues Resilient Streak Despite Headwinds From Iran War WSJ. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Wall Street Journal뿐만 아니라 Wall Street Journal 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMisgFBVV95cUxOSG5XNGFaX0Z2SHdiT2Z5MW0wLVZMR282NTFFSW1JVmFfSzMteE9pdXFOaFF1aktnczhJTHpIQ3ZEZ0J3WjZObVBrSGhETGw4WUFERF9xWm5tZ1g3clNPc1hlWDByTUw3UDBEa0pVUkotOS0ySWZlcWhMWUQ1QUd3X2NubXlIU1J1Y292YXFQOGpXZUlnNTkxdy04UWFzdGR6cFY1WC15YWxlUkNHRDZnYTV3?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisgFBVV95cUxOSG5XNGFaX0Z2SHdiT2Z5MW0wLVZMR282NTFFSW1JVmFfSzMteE9pdXFOaFF1aktnczhJTHpIQ3ZEZ0J3WjZObVBrSGhETGw4WUFERF9xWm5tZ1g3clNPc1hlWDByTUw3UDBEa0pVUkotOS0ySWZlcWhMWUQ1QUd3X2NubXlIU1J1Y292YXFQOGpXZUlnNTkxdy04UWFzdGR6cFY1WC15YWxlUkNHRDZnYTV3%3Foc%3D5",
      "category": "us_economy",
      "section_no": 3,
      "section_title": "미국 경제 관련 주요 뉴스 요약",
      "section_icon": "🇺🇸",
      "importance_score": 50,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Mon, 07 Dec 2026 11:38:00 GMT",
      "related_articles": [
        {
          "source": "Wall Street Journal",
          "title_ko": "U.S. Economy Accelerated This Summer Despite High Gas Prices",
          "original_url": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBqZFZmSEdkY01hT3RMQm9xUDZLbWRvanI3M3EwVUFVVzRiZVB6ZGVEdExtWmhzQ2lFd2xER2RtSUU5NE14dWNyVVBxdnNNdnRnM3Rtd1hCTGFERFVnV3VZY3d3Tlo0dzIwSUE?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiakFVX3lxTFBqZFZmSEdkY01hT3RMQm9xUDZLbWRvanI3M3EwVUFVVzRiZVB6ZGVEdExtWmhzQ2lFd2xER2RtSUU5NE14dWNyVVBxdnNNdnRnM3Rtd1hCTGFERFVnV3VZY3d3Tlo0dzIwSUE%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-10 20:03:28"
    },
    {
      "source": "Reuters",
      "title_ko": "COMMENTARY: Iran war panic made South Korean stocks cheaper, not weaker",
      "title_en": "COMMENTARY: Iran war panic made South Korean stocks cheaper, not weaker",
      "summary_ko": "COMMENTARY: Iran war panic made South Korean stocks cheaper, not weaker Reuters. 미국 실물 경제의 성장세와 재정 부담, 고용 및 소비 지표의 건전성을 평가하는 주요 거시 변수입니다. Reuters뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
      "related_articles": [
        {
          "source": "Bloomberg",
          "title_ko": "US Consumer Prices Fall 0.1% on Cheaper Gas, Core Gauge Eases",
          "original_url": "https://news.google.com/rss/articles/CBMirwFBVV95cUxQaVljRWlFc0NxWDQ2dGxZc2thWkExOTQ5dUd0V3MyUG45NjZYLXp5WnY3VF80WFZ6clJfQURUTTNycEVtbnUtMFIwdjdsTU5ZUUpaR0tDWXlVbU0wOFJBcGY5VGtaTFNIcWR4alkzeTlRbkgwb0hiTVFJRXNpWmdJQnFVREYyVWk4TEQ0d0w2Z09PTkdyRFgzUURIU1dqUTk4ZXo5X3hEbVJyakNZQVNj?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMirwFBVV95cUxQaVljRWlFc0NxWDQ2dGxZc2thWkExOTQ5dUd0V3MyUG45NjZYLXp5WnY3VF80WFZ6clJfQURUTTNycEVtbnUtMFIwdjdsTU5ZUUpaR0tDWXlVbU0wOFJBcGY5VGtaTFNIcWR4alkzeTlRbkgwb0hiTVFJRXNpWmdJQnFVREYyVWk4TEQ0d0w2Z09PTkdyRFgzUURIU1dqUTk4ZXo5X3hEbVJyakNZQVNj%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "COMMENTARY: Move over, Warsh. 미 국채/재무부's Bessent also has a credibility problem",
          "original_url": "https://news.google.com/rss/articles/CBMiywFBVV95cUxNYnpIYnF5aERab0NEQURhUm9aQ0k5dk1LdmpFSHpTVkhfUHdvTzhqb2swR2lseDczOUVqMGplQWl5NGFYUXJYVkVxemFydzFlQUtVSFR2cTNPZlg4U0FaNnJDMzJvWE04LTUtWkxxUUw1aW01Z0hiT0Q2U1MxV2pxc2lzckRVUlF6dkNiNmpZblcxRThoSlVvS2pwUmFLWDRLSlVBLWRiLURDZnpUbGhoN2pHNHpRVVRYUzkwc0lXdTIydm9langtZUstaw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMiywFBVV95cUxNYnpIYnF5aERab0NEQURhUm9aQ0k5dk1LdmpFSHpTVkhfUHdvTzhqb2swR2lseDczOUVqMGplQWl5NGFYUXJYVkVxemFydzFlQUtVSFR2cTNPZlg4U0FaNnJDMzJvWE04LTUtWkxxUUw1aW01Z0hiT0Q2U1MxV2pxc2lzckRVUlF6dkNiNmpZblcxRThoSlVvS2pwUmFLWDRLSlVBLWRiLURDZnpUbGhoN2pHNHpRVVRYUzkwc0lXdTIydm9langtZUstaw%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-10 20:03:43"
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
      "crawled_at": "2026-12-10 20:03:57"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Warsh Signals 연준(Fed) Won't Rush to Rescue Stock Market After 금리 인상",
      "title_en": "Warsh Signals Fed Won't Rush to Rescue Stock Market After Rate Hike",
      "summary_ko": "Warsh Signals 연준(Fed) Won't Rush to Rescue Stock Market After 금리 인상 Bloomberg. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxPSXhTVDlKR0kyVjBac3Jjdy1OcjAxT1R3clhHM21mZ3VET25oRUNxSlAyVDhVekktY3h0MHIxRXktR2RoaGRzRHlOMFB2WlBBQ2MyU0Z5Q1pZVHRWX25DN2k3a2o1UVVpY3FXUVA0R3FidEZxM1VlQUlpb2VOZlZjYVVhSUpFMG1waWFKZTFLdW5ZdW1wY3l6aDRmQ0pib2pqcUREVXctVVE5SkZDaDV1TWVYRVR4QQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxPSXhTVDlKR0kyVjBac3Jjdy1OcjAxT1R3clhHM21mZ3VET25oRUNxSlAyVDhVekktY3h0MHIxRXktR2RoaGRzRHlOMFB2WlBBQ2MyU0Z5Q1pZVHRWX25DN2k3a2o1UVVpY3FXUVA0R3FidEZxM1VlQUlpb2VOZlZjYVVhSUpFMG1waWFKZTFLdW5ZdW1wY3l6aDRmQ0pib2pqcUREVXctVVE5SkZDaDV1TWVYRVR4QQ%3Foc%3D5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 10 Dec 2026 01:27:15 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-10 20:04:04"
    },
    {
      "source": "매일경제",
      "title_ko": "'FOMC 파도' 넘었지만 … 美물가·외국인 귀환은 숙제",
      "title_en": "",
      "summary_ko": "'FOMC 파도' 넘었지만 … 美물가·외국인 귀환은 숙제 매일경제 마켓. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 매일경제뿐만 아니라 브릿지경제 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE1RcllFZEFCQXBHVDY3Yk9md00wb3BTbWhtYVZQWDhNTTE5X3JNMG9yNmJNSWlZRXVMbDVEZFNkd3M1MmJWS0lLWVBPZEx3MTFBT0E?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE1RcllFZEFCQXBHVDY3Yk9md00wb3BTbWhtYVZQWDhNTTE5X3JNMG9yNmJNSWlZRXVMbDVEZFNkd3M1MmJWS0lLWVBPZEx3MTFBT0E?oc=5",
      "category": "foreign_flows_korea",
      "section_no": 4,
      "section_title": "한국 외국인 투자자 수급 및 국내 증시 영향",
      "section_icon": "🇰🇷",
      "importance_score": 45,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 10 Dec 2026 08:37:47 GMT",
      "related_articles": [
        {
          "source": "브릿지경제",
          "title_ko": "美 FOMC에 네 마녀의 날까지…연말 증시 외국인 수급 시험대",
          "original_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFAycTlPWlFEREU1RllmVlNmMnJhT2JXZVZDZmNZQUJIMmdFcll1YjN4Y0dRRmhrcDFUdV91c1RhQlhoWjhwQ1VsUzFuektBc2pRal9EZGJ6czMzQQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFAycTlPWlFEREU1RllmVlNmMnJhT2JXZVZDZmNZQUJIMmdFcll1YjN4Y0dRRmhrcDFUdV91c1RhQlhoWjhwQ1VsUzFuektBc2pRal9EZGJ6czMzQQ?oc=5"
        }
      ],
      "crawled_at": "2026-12-10 20:04:04"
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
          "source": "뉴스1",
          "title_ko": "달러·원 환율, FOMC 불확실성 해소에 하락…1310원대 진입",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5Kc0YyZzZ4QklBdzlIOC01VDF2a0I4bU1takJjQWhoaHQ1dld3Um1NVDZVOVJrUE9yUU02SlRYcFBDQ2d6WE9zQUo2Q1VpNUlFOGxCQXQ4ZnZoTTA?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5Kc0YyZzZ4QklBdzlIOC01VDF2a0I4bU1takJjQWhoaHQ1dld3Um1NVDZVOVJrUE9yUU02SlRYcFBDQ2d6WE9zQUo2Q1VpNUlFOGxCQXQ4ZnZoTTA?oc=5"
        }
      ],
      "crawled_at": "2026-12-10 20:04:04"
    },
    {
      "source": "연합인포맥스",
      "title_ko": "국채선물 강보합 출발…美 금리 연동 속 외국인 순매도",
      "title_en": "",
      "summary_ko": "국채선물 강보합 출발…美 금리 연동 속 외국인 순매도 연합인포맥스. 미 재무부의 TGA 현금 잔고 방출과 40조 달러 국가부채 조달(QRA) 사이클에 따른 국채 기간 프리미엄 및 글로벌 달러 유동성 환경에 직접적인 영향을 미칠 수 있습니다. 연합인포맥스뿐만 아니라 뉴스1 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "뉴스1",
          "title_ko": "'미 금리 인상' 한국과 격차 더 벌어져…코스피 '외국인 이탈' 우려",
          "original_url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE5wTkFLbFp5NGtCOXIxSl9XNVhLcUJPQUZXWUpaOUJKZ3Z2RGhOSThaWXBac0V5eGotV096MHVHM0l3Q3V0N1FkVlhSNkdPRWZzeTBmZXVUQTZ6ajRxMUZ3?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE5wTkFLbFp5NGtCOXIxSl9XNVhLcUJPQUZXWUpaOUJKZ3Z2RGhOSThaWXBac0V5eGotV096MHVHM0l3Q3V0N1FkVlhSNkdPRWZzeTBmZXVUQTZ6ajRxMUZ3?oc=5"
        }
      ],
      "crawled_at": "2026-12-10 20:04:04"
    },
    {
      "source": "연합뉴스",
      "title_ko": "미국 기준금리 인상…한은, 추가 긴축 나서나",
      "title_en": "",
      "summary_ko": "미국 기준금리 인상…한은, 추가 긴축 나서나 연합뉴스TV. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 연합뉴스뿐만 아니라 KBS 뉴스, YTN 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBWUDJ5eHVpMGFLUXotYS1jNUtET3poS3RDNUhmY3Q5WGU4bGNaRnpRbHhtem0tT0tPOTMtczBtWmwycWR1T0RoYkdob1FCbzJhQmdnZlVtUVJ3TmhPTzNUM3hnUTJmREk?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBWUDJ5eHVpMGFLUXotYS1jNUtET3poS3RDNUhmY3Q5WGU4bGNaRnpRbHhtem0tT0tPOTMtczBtWmwycWR1T0RoYkdob1FCbzJhQmdnZlVtUVJ3TmhPTzNUM3hnUTJmREk?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Thu, 10 Dec 2026 12:18:00 GMT",
      "related_articles": [
        {
          "source": "연합뉴스",
          "title_ko": "미국 내일 기준금리 결정…인상은 기정사실·점도표 주목",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9tS01ldUlxQVRRSlFTdXhySE9TYm1jeWxVc1FzS0NHLWRhQzQ3X1hoYmREbDBnR05sTmgtbjlYSW5aX2NRM0ZFOFRsZ0hMNTdrY0QwSUFJdzExUnPSAWBBVV95cUxPV1h0MTY2VnZmMktBN3Q4aFBsN2M1UkRIN2l1d0lPRXg0THdiUTd0cEFLSlhSM2N6dkR1LXBKMVVqU2Jsd00yNXVZZzFFaEF5dk1TRGpWZ1E2WFFwOHBBQ04?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9tS01ldUlxQVRRSlFTdXhySE9TYm1jeWxVc1FzS0NHLWRhQzQ3X1hoYmREbDBnR05sTmgtbjlYSW5aX2NRM0ZFOFRsZ0hMNTdrY0QwSUFJdzExUnPSAWBBVV95cUxPV1h0MTY2VnZmMktBN3Q4aFBsN2M1UkRIN2l1d0lPRXg0THdiUTd0cEFLSlhSM2N6dkR1LXBKMVVqU2Jsd00yNXVZZzFFaEF5dk1TRGpWZ1E2WFFwOHBBQ04?oc=5"
        },
        {
          "source": "KBS 뉴스",
          "title_ko": "미국 내일 기준금리 결정…“0.25%p 인상 확률 95.2%”",
          "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE4zampXNTRhSkR6S2dXcU85VGJtWThEVEhLYloxMHNCbWUtNG9rMUV3cXFUc3VrM1c3UUJwTUhpMFBhZGZ3b0lsSFl2SDZtcEFfS0poU3VLdUZfUFU?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE4zampXNTRhSkR6S2dXcU85VGJtWThEVEhLYloxMHNCbWUtNG9rMUV3cXFUc3VrM1c3UUJwTUhpMFBhZGZ3b0lsSFl2SDZtcEFfS0poU3VLdUZfUFU?oc=5"
        },
        {
          "source": "YTN",
          "title_ko": "미국 연방준비제도, 기준금리 인상 단행...내년 2차례 인상 전망",
          "original_url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE5Vc0xXVlhjOGxfNlFsYW5FN2dleWpTT2w2eWxYNXUwMlVnbGE3OWhoU0ktRUFvU1pRdzFiNHlWMEhkSFd2cEV2cm5xSUxaY1g0QWluX1NyWHR1aVlJaEVLdTFRd1ZBTi1MandMQThxQQ?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMib0FVX3lxTE5Vc0xXVlhjOGxfNlFsYW5FN2dleWpTT2w2eWxYNXUwMlVnbGE3OWhoU0ktRUFvU1pRdzFiNHlWMEhkSFd2cEV2cm5xSUxaY1g0QWluX1NyWHR1aVlJaEVLdTFRd1ZBTi1MandMQThxQQ?oc=5"
        }
      ],
      "crawled_at": "2026-12-10 20:04:05"
    },
    {
      "source": "동아일보",
      "title_ko": "기준금리 인상에도… 은행 가계대출, 지난달 4조7000억 증가",
      "title_en": "",
      "summary_ko": "기준금리 인상에도… 은행 가계대출, 지난달 4조7000억 증가 동아일보. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 동아일보에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFBkMG00T3hOMGxCcmpwMGI5bDFHdmRhaV94bXh2RTJLcklkUG15Mi1peXowRHhNckxLblptZHczanVoUmtoR09iak1GNGxFU0dTNUo3Z3piN19oME1CRFJ0RGZhanVHYW0zWktqdlhLd2R3YVdSclHSAWZBVV95cUxPeEFDeDJKUjNEVUduSFJiSkV4U3VJb1lhamNRZDBkMU5nR2lOdWtGenJlaWNuNTZQX0k2RWpDNE9rb3dtS01wQVNaMEJaVGlHXzRFTXdlLWtGUWVuZ3FpOUJxNWsxWVE?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMidkFVX3lxTFBkMG00T3hOMGxCcmpwMGI5bDFHdmRhaV94bXh2RTJLcklkUG15Mi1peXowRHhNckxLblptZHczanVoUmtoR09iak1GNGxFU0dTNUo3Z3piN19oME1CRFJ0RGZhanVHYW0zWktqdlhLd2R3YVdSclHSAWZBVV95cUxPeEFDeDJKUjNEVUduSFJiSkV4U3VJb1lhamNRZDBkMU5nR2lOdWtGenJlaWNuNTZQX0k2RWpDNE9rb3dtS01wQVNaMEJaVGlHXzRFTXdlLWtGUWVuZ3FpOUJxNWsxWVE?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Thu, 10 Dec 2026 15:30:00 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-10 20:04:05"
    },
    {
      "source": "뉴닉",
      "title_ko": "미국 연준 기준금리 0.25%p 인상, 내년에도 두 차례 더? 금리 인상 배경과 한국 경제 영향 📈",
      "title_en": "",
      "summary_ko": "미국 연준 기준금리 0.25%p 인상, 내년에도 두 차례 더? 금리 인상 배경과 한국 경제 영향 📈 뉴닉. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 뉴닉에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE85MXZLUm9CYXNSTVlvcTF3TVFmQkMxSFlNZlR0cE1RZnRTMUcwTDQ2RW5Cbl95T045MjdheEFYSlRrdVFsZmFlSFdBcmhieTlzNFE4?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE85MXZLUm9CYXNSTVlvcTF3TVFmQkMxSFlNZlR0cE1RZnRTMUcwTDQ2RW5Cbl95T045MjdheEFYSlRrdVFsZmFlSFdBcmhieTlzNFE4?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Thu, 10 Dec 2026 01:20:00 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-10 20:04:05"
    },
    {
      "source": "연합뉴스",
      "title_ko": "[그래픽] 미 FOMC 위원 기준금리 전망",
      "title_en": "",
      "summary_ko": "[그래픽] 미 FOMC 위원 기준금리 전망 연합뉴스. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 연합뉴스에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1yZTM4TnZ2d3ZidUNTNlloQnpfejNFOXZ2SzQ3ZnVXZEswRjhwYzg3OVI3Y0ZSVGxtZkZHSTN1N0tYM2F2Tnhrdm4xU3VkWGVnVWdVREczYlJZS03SAWBBVV95cUxNSnZUR1FKMWZmY0g1dHBHbDEydVU3ajUyRGtHSHJ2UVlncjFEWE5sRm0zVWJYNDVBWWlEQ29OWDkxWHNWR3ZDVU1Kclk4TnFDYXF2NU4yWXNwaGM3c1Q2b18?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1yZTM4TnZ2d3ZidUNTNlloQnpfejNFOXZ2SzQ3ZnVXZEswRjhwYzg3OVI3Y0ZSVGxtZkZHSTN1N0tYM2F2Tnhrdm4xU3VkWGVnVWdVREczYlJZS03SAWBBVV95cUxNSnZUR1FKMWZmY0g1dHBHbDEydVU3ajUyRGtHSHJ2UVlncjFEWE5sRm0zVWJYNDVBWWlEQ29OWDkxWHNWR3ZDVU1Kclk4TnFDYXF2NU4yWXNwaGM3c1Q2b18?oc=5",
      "category": "korea_economy",
      "section_no": 5,
      "section_title": "국내 경제 관련 주요 뉴스 요약",
      "section_icon": "📈",
      "importance_score": 30,
      "badge_label": "📌 체크",
      "badge_class": "tier-check",
      "pub_date": "Wed, 09 Dec 2026 23:54:02 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-10 20:04:05"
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
      "crawled_at": "2026-12-10 20:04:05"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Watch Nvidia Fears Overshadow the 연방공개시장위원회(FOMC): Market Analysis",
      "title_en": "Watch Nvidia Fears Overshadow the FOMC: Market Analysis",
      "summary_ko": "Watch Nvidia Fears Overshadow the 연방공개시장위원회(FOMC): Market Analysis Bloomberg. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "Bloomberg",
          "title_ko": "Watch Nvidia Warns of Potentially 'Material' Fines",
          "original_url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxOaFhCSkZtQmFBYlk4NXJlVzJCRmpVelR4VDBLQy13MERpcEV3ZHU2eUU1STNDTmpaeU9uaGIwck5LYXhXNk5FN004TEJtbDU4MnltWXJ5dWxnblZCNjZfYVlMLXk1S1RuRFV3UVNCZG9yRU5rMEJIckhwZGt0UkVpVWNGNk0zOW8?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMihwFBVV95cUxOaFhCSkZtQmFBYlk4NXJlVzJCRmpVelR4VDBLQy13MERpcEV3ZHU2eUU1STNDTmpaeU9uaGIwck5LYXhXNk5FN004TEJtbDU4MnltWXJ5dWxnblZCNjZfYVlMLXk1S1RuRFV3UVNCZG9yRU5rMEJIckhwZGt0UkVpVWNGNk0zOW8%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-10 20:04:27"
    },
    {
      "source": "한국경제",
      "title_ko": "[마감시황] “최악은 피했다”…한고비 넘긴 FOMC·엔비디아 분기 보고서에 코스피 상승",
      "title_en": "",
      "summary_ko": "[마감시황] “최악은 피했다”…한고비 넘긴 FOMC·엔비디아 분기 보고서에 코스피 상승 한국경제. 연준(Fed)의 기준금리 경로 및 인플레이션 둔화 속도와 직결되는 사안으로, 향후 글로벌 채권 금리 안정과 주식 밸류에이션 부담 완화 여부에 핵심 변수로 작용합니다. 한국경제뿐만 아니라 머니투데이 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9PeXVsbGhWRUhnUmQtR3N1Tkw4VTdtbnl1VlNfYzZtWnY1dDNvUTl5N3EwbkNMcDRPUDFrcDd2eDJqT0tqbDJuVzZRcThWdnZKSmhieGZwRDVlUQ?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9PeXVsbGhWRUhnUmQtR3N1Tkw4VTdtbnl1VlNfYzZtWnY1dDNvUTl5N3EwbkNMcDRPUDFrcDd2eDJqT0tqbDJuVzZRcThWdnZKSmhieGZwRDVlUQ?oc=5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Thu, 10 Dec 2026 07:12:09 GMT",
      "related_articles": [
        {
          "source": "머니투데이",
          "title_ko": "내일 새벽 FOMC·엔비디아·브로드컴 '빅데이'…내년 금리 인상 2번이면 매파적[오미주]",
          "original_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5YRXo4TTVtbGxnOTdPWjVPaHVndFdhTEZTMGtseHc5OWFzcFhWcXZUQW8xWWhyZ1h1dWwyXy10ZHd5d2ljMUV3eGFpN2dpaWc5bVVZYXBaLXFBLUFFSVJENWtuN0gzUE9j0gFuQVVfeXFMT3BvVmhkQ01BdnlOM1IzcXkxSjBsTHRWaE9famg5MV8ydE03aG5lM2hfbjZRQmwwUkd0VW9GdTRfVmZsVVhOVzVLVWdDcVhmSVVJbzJJOFhuZXhTVXk3Tm9hdmlwVE1VVUNhTzJRYlE?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5YRXo4TTVtbGxnOTdPWjVPaHVndFdhTEZTMGtseHc5OWFzcFhWcXZUQW8xWWhyZ1h1dWwyXy10ZHd5d2ljMUV3eGFpN2dpaWc5bVVZYXBaLXFBLUFFSVJENWtuN0gzUE9j0gFuQVVfeXFMT3BvVmhkQ01BdnlOM1IzcXkxSjBsTHRWaE9famg5MV8ydE03aG5lM2hfbjZRQmwwUkd0VW9GdTRfVmZsVVhOVzVLVWdDcVhmSVVJbzJJOFhuZXhTVXk3Tm9hdmlwVE1VVUNhTzJRYlE?oc=5"
        }
      ],
      "crawled_at": "2026-12-10 20:04:27"
    },
    {
      "source": "Bloomberg",
      "title_ko": "Nvidia Turmoil Rolls On With `Material’ Fine Warning",
      "title_en": "Nvidia Turmoil Rolls On With `Material’ Fine Warning",
      "summary_ko": "Nvidia Turmoil Rolls On With `Material’ Fine Warning Bloomberg.com. 글로벌 AI 패권 경쟁 및 기술 인프라 공급망의 장기 구조적 변화(너울)를 반영하는 핵심 트렌드입니다. Bloomberg뿐만 아니라 Bloomberg, Reuters 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxQaTg3TlotRGFyZ1BQbkM1SlZwRmJJUVhvY3BLSHViSUJzQ0JjZ3dwdUR0TURNV0hBMm83WFozZm82aTEzdENSMDI0VXhmeWRfN0dncmNwOXVNUERIY0xXSWJtX1hjOU5oQlJLbTJJQWx1a3YxOFRBZ2NFVGUweDN2MVZwWVp3Mm5xZG12Vi1yMXNlOHpvamxjNmZRODg5VzNDOUZaMVNxQQ?oc=5",
      "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMipwFBVV95cUxQaTg3TlotRGFyZ1BQbkM1SlZwRmJJUVhvY3BLSHViSUJzQ0JjZ3dwdUR0TURNV0hBMm83WFozZm82aTEzdENSMDI0VXhmeWRfN0dncmNwOXVNUERIY0xXSWJtX1hjOU5oQlJLbTJJQWx1a3YxOFRBZ2NFVGUweDN2MVZwWVp3Mm5xZG12Vi1yMXNlOHpvamxjNmZRODg5VzNDOUZaMVNxQQ%3Foc%3D5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 70,
      "badge_label": "🔥 특급 너울",
      "badge_class": "tier-swell",
      "pub_date": "Thu, 10 Dec 2026 09:30:40 GMT",
      "related_articles": [
        {
          "source": "Reuters",
          "title_ko": "Nvidia",
          "original_url": "https://news.google.com/rss/articles/CBMivAFBVV95cUxOMFdwQ1hZNjZFSll1OGNwYk90MmV5YnRPX25YMkJjTG5EWXdQSjdqekJocWQwS2ZYbXJVUHN5bXdla1dlbkdBOVdmd0tfSWU2a2tHeEJvMHdPQUM0bHVmajJEQXB6NjlaVUpJb1BoaGh1RF9TU3Y5MkxJazhpcTlNVThxSXV1eUc5LUVnSWQyZ1NkWXJfZmFOWWR5WlhqWVg4R2pxU01KNWctZ2JaYnAxMmppTmZTVFhDN2ZNNw?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMivAFBVV95cUxOMFdwQ1hZNjZFSll1OGNwYk90MmV5YnRPX25YMkJjTG5EWXdQSjdqekJocWQwS2ZYbXJVUHN5bXdla1dlbkdBOVdmd0tfSWU2a2tHeEJvMHdPQUM0bHVmajJEQXB6NjlaVUpJb1BoaGh1RF9TU3Y5MkxJazhpcTlNVThxSXV1eUc5LUVnSWQyZ1NkWXJfZmFOWWR5WlhqWVg4R2pxU01KNWctZ2JaYnAxMmppTmZTVFhDN2ZNNw%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia Rushes to File 10",
          "original_url": "https://news.google.com/rss/articles/CBMisAFBVV95cUxOcFZIUnppNEY4YXdNRUx6UHBVNjd5Q2lvS1plRVp0RWtDb2o3WkxFLWhacXBnY1lUaV9FWi1GbmRrYng4VGI5TnJ6Y3o3U2FFQk90ZXN5aFBBTWw0ZTNFTDNKTGFYcDlNcVVQM0dsVHIzVGI0TXRGR29MOGFHVHNTeUxjRGxJdm1ReUk3d3ZpOHdqNkk1R0JwTnF1aHpaNG5lYmU5ZlRsM2JKNzg4Sm1jNQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMisAFBVV95cUxOcFZIUnppNEY4YXdNRUx6UHBVNjd5Q2lvS1plRVp0RWtDb2o3WkxFLWhacXBnY1lUaV9FWi1GbmRrYng4VGI5TnJ6Y3o3U2FFQk90ZXN5aFBBTWw0ZTNFTDNKTGFYcDlNcVVQM0dsVHIzVGI0TXRGR29MOGFHVHNTeUxjRGxJdm1ReUk3d3ZpOHdqNkk1R0JwTnF1aHpaNG5lYmU5ZlRsM2JKNzg4Sm1jNQ%3Foc%3D5"
        },
        {
          "source": "Reuters",
          "title_ko": "Kazakhstan's Freedom Holding says chip deal with Nvidia on track",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxONlNVOVFMdlY4cHNDWFgwM0l0dFN5ZEUteGVzRmNLMHFmU3ZUWUtKT1VsZ3p6U3VpMi0zRlhBWmltNzQ3NkZheVh3SjVaNElWWWg1Wjc2c2R3REFLNXNvU2JscTg4OTBSWkcwMUlHVUtienYxN3p0X3ZvaGxEMDNhVjZtLUFfd1JCRkFWSkhyYVdaRHlRT2cwNGd0R19KeWIyYWhmaWNqQW9NMUE2THdkTWU5aXZXQQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxONlNVOVFMdlY4cHNDWFgwM0l0dFN5ZEUteGVzRmNLMHFmU3ZUWUtKT1VsZ3p6U3VpMi0zRlhBWmltNzQ3NkZheVh3SjVaNElWWWg1Wjc2c2R3REFLNXNvU2JscTg4OTBSWkcwMUlHVUtienYxN3p0X3ZvaGxEMDNhVjZtLUFfd1JCRkFWSkhyYVdaRHlRT2cwNGd0R19KeWIyYWhmaWNqQW9NMUE2THdkTWU5aXZXQQ%3Foc%3D5"
        },
        {
          "source": "Bloomberg",
          "title_ko": "Nvidia Blackwell Chips Turn Up at China Site Tied to Alice Huang",
          "original_url": "https://news.google.com/rss/articles/CBMitgFBVV95cUxOajRDYnpkT2kwWEdlR2REeG93cnBZdkdsYmo3dTFmaVp3enZYN3Jid0RYVWZwNXJvcE00OG5FNjdwd0MzQXpFV1gzeUxkdnhxTVNoaGVNRmpnRllMTGY4emNtNW9VYnc4RWZVX0I2WExQNy1Ha21aV0FNWWVUb0FacnFLM01rUWRudjBCdGJpbGxCVUx3dl9KMEtZb0pyYURCTG1iWW5xUmNpaDlnc0lsMVpldmV6QQ?oc=5",
          "translated_url": "https://translate.google.com/translate?sl=auto&tl=ko&u=https%3A//news.google.com/rss/articles/CBMitgFBVV95cUxOajRDYnpkT2kwWEdlR2REeG93cnBZdkdsYmo3dTFmaVp3enZYN3Jid0RYVWZwNXJvcE00OG5FNjdwd0MzQXpFV1gzeUxkdnhxTVNoaGVNRmpnRllMTGY4emNtNW9VYnc4RWZVX0I2WExQNy1Ha21aV0FNWWVUb0FacnFLM01rUWRudjBCdGJpbGxCVUx3dl9KMEtZb0pyYURCTG1iWW5xUmNpaDlnc0lsMVpldmV6QQ%3Foc%3D5"
        }
      ],
      "crawled_at": "2026-12-10 20:04:49"
    },
    {
      "source": "비즈워치",
      "title_ko": "엔비디아에 또 발목 잡힌 코스피…외국인 반도체 팔자에 하락",
      "title_en": "",
      "summary_ko": "엔비디아에 또 발목 잡힌 코스피…외국인 반도체 팔자에 하락 비즈워치. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. 비즈워치뿐만 아니라 뉴스핌, 산경투데이 등 주요 외신에서도 시장 파급력을 집중 분석하고 있습니다.",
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
          "source": "뉴스핌",
          "title_ko": "[마감시황] AI 공포 이겨낸 코스피…외국인 1조 매도에도 2% 반등",
          "original_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE91Nnl3SW15Y3lRT1JWdkc5LWx5dzZQWFlmSC02UjhqYnhENEhlOWl5UFByZ2RWR3VJSDFDSjdLMmV5cXVXYmkyeTBKWVdHT3A4MDdUY2swcUdhSjhW?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE91Nnl3SW15Y3lRT1JWdkc5LWx5dzZQWFlmSC02UjhqYnhENEhlOWl5UFByZ2RWR3VJSDFDSjdLMmV5cXVXYmkyeTBKWVdHT3A4MDdUY2swcUdhSjhW?oc=5"
        },
        {
          "source": "산경투데이",
          "title_ko": "코스피, 외국인 매도에 5200선 붕괴…삼성전자·SK하이닉스 동반 약세",
          "original_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBybzFBQTd0S3Z1SFh3RDJwNThfZmhPNHRoRERSelNCcmhlNjIxa3RVanIwaUxzNmpBcnMtN2FFNUtMX0xvYTNYWW9NNkFBc0pPV3kwREx0Nl9PeWxWbzcySktveTRXbE5yNzNwNWVlN3XSAXRBVV95cUxNcmw0YmtYUW9DaHZKOU9mdVo4SkJQeVdvQnllU3Q2VjlzZDdiS3hYM3VHQktGU2NLb1VxS1ZqcE5VLVZjNVJWRmkxamM5blFSem4zNDQ5OHBTLVBnOGc3VnVoVVlkTGhrdzlxX3lQaDU2Yzl4eg?oc=5",
          "translated_url": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBybzFBQTd0S3Z1SFh3RDJwNThfZmhPNHRoRERSelNCcmhlNjIxa3RVanIwaUxzNmpBcnMtN2FFNUtMX0xvYTNYWW9NNkFBc0pPV3kwREx0Nl9PeWxWbzcySktveTRXbE5yNzNwNWVlN3XSAXRBVV95cUxNcmw0YmtYUW9DaHZKOU9mdVo4SkJQeVdvQnllU3Q2VjlzZDdiS3hYM3VHQktGU2NLb1VxS1ZqcE5VLVZjNVJWRmkxamM5blFSem4zNDQ5OHBTLVBnOGc3VnVoVVlkTGhrdzlxX3lQaDU2Yzl4eg?oc=5"
        }
      ],
      "crawled_at": "2026-12-10 20:04:49"
    },
    {
      "source": "월간조선",
      "title_ko": "중국 이어 대만까지… 엔비디아, 반도체 수출통제 ‘경고등’",
      "title_en": "",
      "summary_ko": "중국 이어 대만까지… 엔비디아, 반도체 수출통제 ‘경고등’ 월간조선. 빅테크 AI 데이터센터 확장 사이클과 HBM 반도체 수요, 그리고 전력망·변압기·구리 등 핵심 인프라 및 원자재 공급 병목 현상과 밀접하게 연계된 이슈입니다. 월간조선에 따르면 시장 참여자들의 기대치 변화와 향후 정책 발표 일정에 관심이 집중되고 있습니다.",
      "original_url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9XRFlJenlBeDRWYkNCdTByN1Y1Z1J0ZlIxYjJHQnE0NlFjRmgwSWR3bTF4TUd3T2p6NkFuUThZWk9YdkdIeFZ6SDVKZERoMDRES1d4bzlncFp4N04yOXJnUXN3Q2FBTHd1bmdFUA?oc=5",
      "translated_url": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9XRFlJenlBeDRWYkNCdTByN1Y1Z1J0ZlIxYjJHQnE0NlFjRmgwSWR3bTF4TUd3T2p6NkFuUThZWk9YdkdIeFZ6SDVKZERoMDRES1d4bzlncFp4N04yOXJnUXN3Q2FBTHd1bmdFUA?oc=5",
      "category": "ai_hegemony",
      "section_no": 6,
      "section_title": "AI 패권 전쟁 & 반도체·전력 인프라 동향",
      "section_icon": "🤖",
      "importance_score": 55,
      "badge_label": "⭐ 주요 파도",
      "badge_class": "tier-wave",
      "pub_date": "Thu, 10 Dec 2026 05:06:36 GMT",
      "related_articles": [],
      "crawled_at": "2026-12-10 20:04:49"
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
