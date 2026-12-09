# GG ZONE — PC방 음식 주문 앱

## 1. 프로젝트 개요
15주차 AI 실무활용 실습 과제 4번(다른 종목 주문 앱 만들기)을 위한 커피 주문 앱 응용 프로젝트. 기존 COZY의 React 화면, Express API, PostgreSQL 구조를 유지하면서 PC방의 음식 주문과 좌석 배달을 지원한다. 학습용 MVP이며 결제·인증·PC 이용 시간 관리는 제외한다.

## 2. 기술 스택
- 프런트엔드: HTML, CSS, JavaScript, React, Vite (`ui/`)
- 백엔드: Node.js, Express (`server/`)
- 데이터베이스: PostgreSQL
- 배포: GitHub, Render (기존 커피 앱과 별도 웹 서비스, PostgreSQL ggzone 전용 스키마)

## 3. 주문 화면
좌석 번호(1~100)를 입력하고, 음식 이미지·설명·가격·재고가 표시된 3열 메뉴 카드에서 옵션 및 수량을 선택한다. 동일 메뉴/옵션은 장바구니에서 합산한다. 수량 변경·삭제·금액 자동 계산을 제공한다. 좌석 번호 또는 수량이 올바르지 않으면 주문을 거절한다.

| 메뉴 | 기본 가격 | 옵션 |
|---|---:|---|
| PC방 라면 | 4,000원 | 계란 +500원, 치즈 +500원 |
| 김치볶음밥 | 5,500원 | 계란후라이 +500원, 스팸 +1,000원 |
| 핫도그 | 3,000원 | 치즈 +500원, 케첩 +0원 |

초기 재고는 메뉴별 50개. 자체 SVG 메뉴 일러스트를 제공한다.

## 4. 관리자 화면
총 주문·주문 접수·제조 중·제조 완료의 4개 지표, 재고 증가/감소, 품절(0개)·주의(1~4개)·정상(5개 이상) 표시, 최신 주문 우선 정렬. 각 주문의 번호·좌석·시간·메뉴·옵션·수량·총액과 제조 시작/완료 버튼을 표시한다. 화면은 5초 간격으로 정보를 갱신한다.

## 5. 데이터 모델
공유 PostgreSQL 인스턴스 내 ggzone 스키마로 테이블을 분리하며 기존 COZY public 테이블은 변경하지 않는다. 동일 자격증명 사용으로 보안 격리는 제공하지 않는다. Express가 Vite 빌드 결과를 함께 제공한다.
- menus: id, name, description, price, image_url, stock_quantity
- options: id, menu_id, name, price
- orders: id, created_at, status, total, seat_number (1~100)
- order_items: id, order_id, menu_id, menu_name, quantity, options, unit_price

## 6. API
| 메서드 | 경로 | 기능 |
|---|---|---|
| GET | /health | DB 연결 상태 |
| GET | /api/menus | 메뉴·옵션 조회 |
| GET | /api/orders | 주문 목록 |
| GET | /api/orders/:id | 주문 상세 |
| POST | /api/orders | 좌석/주문 생성 및 재고 차감 |
| PATCH | /api/menus/:id/stock | 재고 ±1 |
| PATCH | /api/orders/:id/status | 주문 상태 순차 변경 |

주문은 서버 가격과 재고를 사용하며 트랜잭션 및 행 잠금으로 저장/재고 차감을 함께 처리한다. 주문 이력은 보존한다.

## 7. 검수 기준
핵심 로직 테스트 9개와 오프라인 체험판 브라우저 검사 12개를 통과했다. 실제 PostgreSQL과 Render 공개 서버를 통한 통합 테스트는 별도 배포 후 필요하다. 본 앱은 학습용으로 관리자 인증과 실제 결제를 제공하지 않는다.
