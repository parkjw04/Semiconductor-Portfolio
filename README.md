# Semiconductor Engineering Archive (SEA)

반도체 전공 지식(공정·패키징·소자)과 최신 산업 동향을 정리하는 개인 엔지니어링 포트폴리오입니다.

- **Live Site**: https://parkjw04.github.io/Semiconductor-Portfolio/
- **Author**: `@parkjw04`
- **Focus**: 반도체 공정 · 첨단 패키징(HBM/Hybrid Bonding) · 소자 · 데이터 분석

## Site Structure

| Page | Description | Status |
| --- | --- | --- |
| [`index.html`](https://parkjw04.github.io/Semiconductor-Portfolio/) | 메인 홈, 카테고리, 최신 반도체 뉴스 요약 | Live |
| [`process.html`](https://parkjw04.github.io/Semiconductor-Portfolio/process.html) | 반도체 8대 공정 원리·장비·주요 변수·불량 사례 | Live (심화 예정) |
| [`news.html`](https://parkjw04.github.io/Semiconductor-Portfolio/news.html) | 카테고리별 반도체 뉴스 & AI 분석 브리핑 | Live |
| [`usage.html`](https://parkjw04.github.io/Semiconductor-Portfolio/usage.html) | AI 뉴스 분석 API 사용량 대시보드 | Live |
| `packaging.html` | HBM · TSV · Hybrid Bonding · Warpage/CMP 논문 분석 | Coming Soon |
| `physics.html` | 열산화(Deal-Grove / Massoud) · High-k · 소자 물리 | Coming Soon |
| `projects.html` | Python 시뮬레이션 · 웨이퍼 결함 데이터 분석(`WM-811K`) | Coming Soon |

## Automated News Pipeline

GitHub Actions(`.github/workflows/update-news.yml`)가 하루 2회(KST 09:13 / 21:13 예정) 실행되어 뉴스를 수집·분석합니다.

1. `scripts/fetch-news.js` → 카테고리별(`공정`, `패키징`, `메모리`, `장비`, `AI 반도체`, `기업·시장`) 최신 기사 수집
2. `scripts/analyze-news.js` → OpenAI API로 기술적 의의·커리어 연관성·용어 정리(일일 15건 한도)
3. `data/news.json` · `data/usage.json` 자동 커밋 → GitHub Pages 자동 배포

## Roadmap

- [x] HTML 중복 제거 및 CI 가짜 실패 수정
- [x] 8대 공정 기본 원리·장비 학습 페이지 배포
- [x] `process-learning.js` 이미지 경로 통일 및 `.gitignore` 정리
- [ ] `packaging.html` — HBM Hybrid Bonding · 저온 Cu-Cu 본딩 논문 분석 + 단면 SVG
- [ ] `physics.html` — Deal-Grove vs Massoud(초박막 산화) → High-k(HfO₂) + Python 그래프
- [ ] `projects.html` — `WM-811K` 웨이퍼 맵 결함 분류 프로젝트
- [ ] `data/news.json` 최신본(`latest.json`) 분리로 메인 로딩 속도 개선
