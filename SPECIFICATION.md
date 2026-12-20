# [기능 사양서] 글로벌 매크로 & 경제 모닝 브리핑 (Global_Macro_Briefing v3.0.7)

---

## 1. 프로젝트 개요 (Overview)

* **프로젝트명**: `Global_Macro_Briefing` (글로벌 매크로 & 경제 뉴스 모닝 브리핑 시스템)
* **최종 개정일**: 2026-12-20
* **버전**: **v3.0.7 ("1분 모닝 브리핑" UI · 잘림 없는 한글 1줄 요약 · 유럽경제 6대 테마 & 28개 공식 RSS)**
* **보관 위치**: `G:\My Program\[Archive]\Global_Macro_Briefing` (Tool Dashboard 연동)
* **기반 철학**: 박종훈의 《경제 로드맵 2026》 **너울(Swell) - 파도(Wave) - 물보라(Spray) 프레임워크**
* **핵심 개편 방향 (v3.0 ~ v3.0.7)**:
  1. **1단 슬림 헤더 (~52px)**: 기존 3단 고정 헤더를 축소하고 검색(`🔍`)·즐겨찾기(`❤️`)·다크모드(`🌙`)·설정 팝오버(`⚙️`)로 정리.
  2. **오늘의 핵심 뉴스 Top 3**: 상단에 중복 지표 칩 없이 오늘의 최우선 헤드라인 3건만 배치(클릭 시 기사 원문 바로 열기).
  3. **핵심 9종(3×3, 국제 금 포함) / 전체 19종 전환 지표 보드**:
     * 왜곡이 잦던 미니 스파크라인 그래프를 제거하고, **미·한 10년물 금리 4구간 게이지 바**, **달러/원 1·3년 평균선 비교 바**, **±2% 이상 급등락 강조**를 타일 내부에 직접 통합.
     * 전일대비 종가 계산 오류(Yahoo `chartPreviousClose` 오용), TGA 계좌 혼입(`+232%` 오류), 한국 국고채 10년물 고정값 버그를 모두 수정.
  4. **2트랙 최신 뉴스 파이프라인 & 잘림 없는 한글 1줄 요약 기본 노출**:
     * **트랙 ① 28개 공식 RSS 직접 수집**(Fed, ECB, CNBC, MarketWatch, FT, Economist, BBC, Guardian, Euronews, OilPrice, TechCrunch AI, 연합인포맥스, 매일경제, 연합뉴스, 파이낸셜뉴스, 이데일리, 아시아경제) + **트랙 ② Google News `when:2d`/`3d` 보완**(Bloomberg, Reuters, WSJ, 한경, 조선비즈 + `sources.json` 커스텀 도메인).
     * 48시간(일·월요일 78시간) 초과 기사 원천 차단, **유럽경제** 포함 6대 테마 분류, 단어 경계(`\b`) 기반 분류, 본문 8초 재시도 및 동일 이슈 클러스터 형제 기사 요약 보완, **`...` 잘림 없는 완결 문장 한글 1줄 요약 메인 기본 노출(`[1줄요약 | 제목만]`)**, `#태그` 및 동일 언론사 중복 없는 `타 매체 +N` 아코디언 제공.

---

## 2. 핵심 금융 지표 체계 (19대 Tickers · 핵심 9종 우선 표시)

### ★ 기본 노출: 핵심 9종 (3×3 그리드)
1. **미국 10년물 국채 금리** (`^TNX`) — 4구간 게이지 (`<4.2%` 안정 / `4.2~4.5%` 적정 / `4.5~5.0%` 주의 / `5.0%+` 경계)
2. **한국 국고채 10년물 금리** (`KR 10Y`, 네이버 모바일 `KR10YT=RR` JSON API 연동 + Investing 폴백) — 4구간 게이지 (`<4.0%` 안정 / `4.0~4.5%` 경계 / `4.5~5.0%` 대피 / `5.0%+` 위기)
3. **달러 / 원 환율** (`KRW=X`) — 최근 52주(1년선)·156주(3년선) 이동평균 비교 바 & `3년선 하회` / `1년선 상회` 뱃지
4. **미 재무부 TGA 현금 잔고** (`TGA`) — FiscalData API `Treasury General Account (TGA) Closing Balance` 단독 필터링
5. **국제 금 시세 (선물)** (`GC=F`) — 안전자산 & 실질금리 바로미터
6. **달러 / 엔 환율** (`JPY=X`) — 엔 캐리 트레이드 & BOJ 정책 지표
7. **S&P 500 지수** (`^GSPC`) — 미국 대형주 벤치마크
8. **필라델피아 반도체 지수** (`^SOX`) — AI/반도체 밸류체인 & 외국인 수급 직결
9. **코스피 종합지수** (`^KS11`) — 국내 유가증권시장 대표 지수

### 전체 19종 확장 (`[전체 19종]` 토글 시 3대 그룹 전체 표시)
* **🌐 글로벌 거시 & 유동성 (9종)**: 미국 단기국채(13주 `^IRX`), 미 10년물(`^TNX`), 미 30년물(`^TYX`), 달러 인덱스(`DX-Y.NYB`), 달러/엔(`JPY=X`), 국제 금(`GC=F`), WTI 원유(`CL=F`), 비트코인(`BTC-USD`), 미 재무부 TGA(`TGA`)
* **🇺🇸 미국 증시 & 변동성 (4종)**: S&P 500(`^GSPC`), 나스닥 100(`^NDX`), 필라델피아 반도체(`^SOX`), VIX 공포지수(`^VIX`)
* **🇰🇷 한국 증시 & 채권 (6종)**: 달러/원(`KRW=X`), 코스피(`^KS11`), 코스닥(`^KQ11`), 국고채 3년(`KR3YT=RR`), 국고채 10년(`KR10YT=RR`), MSCI 한국 ETF(`EWY`)

---

## 3. 뉴스 수집·분류·요약 아키텍처

### 🔄 2트랙 수집 & 최신성 가드 (`core/news_crawler.py`)
* **트랙 ① 공식 RSS**: Fed Monetary Press/Speeches, ECB Press, CNBC(Economy/Markets/Finance/Tech), MarketWatch Top, FT Home, Economist Finance, BBC Business, Guardian Business, Euronews Business, OilPrice, TechCrunch AI, 연합인포맥스(전체/채권외환/해외), 매일경제(경제/증권/국제), 연합뉴스(경제/마켓), 파이낸셜뉴스 증권, 이데일리(경제/증권/국제), 아시아경제 (요약 미제공 Investing.com은 Track 1 제외)
* **트랙 ② Google News 보완**: `when:2d` (일·월요일 `when:3d`) 강제 + `sources.json` 비활성 매체 제외, 사용자 추가 도메인(`site:domain`) 자동 수집 및 동일 이슈 클러스터 내 형제 기사 요약 보완
* **날짜 & 관련성 컷오프**: `age_hours > 48h` (일·월요일 `78h`) 기사 폐기, 비거시 잡음(사기/스포츠/연예/일반 재테크 칼럼 등) 필터링
* **6대 뉴스 섹션 분류**:
  * `2. 🏛️ 연준 정책 및 유동성 동향` (`fed_liquidity`)
  * `3. 🇺🇸 미국 경제 관련 주요 뉴스 요약` (`us_economy`)
  * `4. 🇪🇺 유럽경제 및 통화정책` (`eu_economy`, 배지: `유럽경제`)
  * `5. 🇰🇷 한국 외국인 투자자 수급 및 국내 증시 영향` (`foreign_flows_korea`)
  * `6. 📈 국내 경제 관련 주요 뉴스 요약` (`korea_economy`)
  * `7. 🤖 AI 패권 전쟁 & 반도체·전력 인프라 동향` (`ai_hegemony`)

### 🌐 번역 & 요약 정제 (`core/translator.py`)
* 영문 원문에 한글 용어를 먼저 섞지 않고 **순수 영문 번역(gtx → clients5 폴백) 후 용어 후처리**를 수행해 콩글리시 혼합을 방지합니다.
* `clean_lead_summary()`: 제목과 다른 실제 기사 리드문이 존재하는 경우에만 `...` 잘림 없는 완결 문장 단위 한글 1줄 요약을 생성하며, 리드문이 없을 때는 상투어 없이 헤드라인·`#태그`·타 매체 묶음으로 깔끔하게 표시합니다.
* `extract_source_name()`: 단어 내부 하이픈(`AI-Fueled` 등)을 절단하지 않고 공백이 포함된 끝부분 언론사 태그(` - Publisher`)만 분리합니다.

---

## 4. 배포 및 실행 파일
* **GitHub Actions**: `.github/workflows/daily_crawler.yml` (`workflow_dispatch` + `cron-job.org` 05:00 KST)
* **아카이브 보관 경로**: `G:\My Program\[Archive]\Global_Macro_Briefing` (`Tool_Dashboard/programs.json` 연동)
* **로컬 실행**: `run.bat` (ASCII 전용), `launcher.py`, `crawler_runner.py`
* **데이터 출력**: `briefing_data.json`, `data/briefing_data.json`, `data.js`, `data/data.js`
