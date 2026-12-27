# 겹 GYEOP

> **오늘의 공기를 겹쳐 입습니다** — 일교차와 날씨에 맞춰 3피스 레이어링 룩을 제안하는 패션 편집숍

아침·낮·밤의 온도와 날씨 장면을 골라 오늘 입을 레이어를 발견하고, 추천 코디를 세트로 담을 수 있는 쇼핑 경험입니다.

**Live Demo:** https://gyeop-lilac.vercel.app/

## 주요 기능

1. **시간대 온도 슬라이더** — 아침·낮·밤 기온을 전환해 추천 레이어와 착장 가이드를 확인합니다.
2. **날씨 장면 필터** — 비 오는 날, 큰 일교차, 바람 부는 밤, 맑은 주말 장면에 맞춰 코디를 바꿉니다.
3. **3피스 세트 장바구니** — 아우터·이너·하의를 한 번에 담고 세트 10% 할인을 자동 적용합니다.
4. **Mock 관리자** — 상품 품절 상태와 주문 처리 상태를 관리합니다.

## 기술 스택

- Next.js App Router
- TypeScript
- Tailwind CSS 4
- Zustand — 장바구니, 재고 상태, Mock 주문을 localStorage에 저장
- Open-Meteo 무료 Forecast API로 서울·대전의 시간별 날씨를 표시하고, API 실패 시 샘플 데이터로 폴백

## 라우트

| 경로 | 화면 |
| --- | --- |
| `/` | 날씨 기반 랜딩 및 오늘의 코디 |
| `/shop` | 상품 목록과 필터 |
| `/products/[id]` | 상품 상세 및 옵션 선택 |
| `/cart` | 장바구니와 세트 할인 |
| `/checkout` | Mock 주문 완료 흐름 |
| `/admin` | Mock 재고 및 주문 관리 |

## 로컬 실행

Node.js가 설치된 환경에서 저장소를 받은 뒤 의존성을 설치하고 개발 서버를 실행합니다.

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

```bash
npm run build
npm start
```

상품·날씨 정보와 결제는 Mock 구현입니다. 결제 폼은 실제 결제를 처리하지 않으며, 스토어 상태는 브라우저 localStorage에 저장됩니다.
