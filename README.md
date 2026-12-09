# GG ZONE | PC방 음식 주문 앱

15주차 실습 과제 4번. 기존 COZY 커피 주문 앱의 구조를 재사용한 별도 프로젝트입니다.

## 기능
- 좌석 1~100번, 라면/김치볶음밥/핫도그, 옵션 및 수량 선택
- 장바구니, 주문 접수, 재고 차감, 관리자 대시보드와 제조 상태 변경
- React + Vite / Express / PostgreSQL

## Render 배포
기존 COZY의 서비스 및 DB를 재사용하지 않습니다. 무료 플랜이 가능한 경우에만 선택합니다.

1. Postgres: ggzone-order-db, pcbang_order_db, Singapore. Internal Database URL 복사.
2. Web Service: ggzone-order-api, Node, main, Singapore, Root Directory server, Build Command npm install, Start Command node index.js. 환경 변수 DATABASE_URL에 Internal Database URL 설정. /health에서 {"ok":true} 확인.
3. Static Site: ggzone-order-ui, main, Root Directory ui, Build Command npm install && npm run build, Publish Directory dist. 환경 변수 VITE_API_URL에 실제 백엔드 주소 설정.
4. 또는 render.yaml Blueprint를 사용해 서비스와 DB 설정을 적용할 수 있습니다. VITE_API_URL은 실제 백엔드 주소를 입력합니다.
5. 좌석 12번 → 라면+계란 주문 → 관리자 화면에서 좌석, 총액 4,500원 및 재고 49개 확인 → 제조 시작/완료 → 새로고침 후 상태 유지.

## 로컬 개발
server/.env.example을 server/.env로 복사한 뒤 새 PostgreSQL 접속 정보를 설정합니다. server에서 npm install, npm start; ui에서 npm install, npm run dev. 핵심 로직 검사: node --test tests/domain.test.mjs.

기획서: docs/PRD.md. 오프라인 체험판과 화면 캡처는 별도 배포 ZIP에 포함되어 있습니다. 이 저장소는 배포용 소스입니다. 실제 서버 연동 검증은 공개 배포 이후 필요합니다. 인증·실결제는 제외한 교육용 프로젝트입니다.
