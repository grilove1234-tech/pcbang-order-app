# GG ZONE | PC방 음식 주문 앱

15주차 과제 4번. 기존 COZY 커피 주문 앱과 동일한 React + Vite / Express / PostgreSQL 구조입니다. 좌석 1~100번, 음식·옵션·장바구니, 재고 차감과 관리자 주문 상태 변경을 지원합니다.

## 무료 Render 배포 (Web Service 한 개)
기존 무료 PostgreSQL 인스턴스 cozy-order-db를 유지하고 같은 DB 안에 ggzone 전용 스키마를 자동 생성합니다. 모든 메뉴·옵션·주문·재고 SQL은 ggzone 테이블에만 접근합니다. 기존 커피 앱의 public 테이블을 변경하지 않습니다. 동일한 DB 자격증명을 사용하므로 교육용 논리적 분리이며 보안 격리는 아닙니다.
- Name: ggzone-order
- Language: Node
- Branch: main
- Region: Singapore
- Root Directory: 비워 두기
- Build Command: npm --prefix server install && npm --prefix ui install --include=dev && npm --prefix ui run build
- Start Command: node server/index.js
- Instance Type: Free
- Environment: DATABASE_URL = 기존 cozy-order-db의 Internal Database URL (비공개)
- Health Check Path: /health

프런트엔드 빌드 결과를 Express가 함께 제공하므로 별도 Static Site 및 VITE_API_URL 설정이 필요 없습니다. DB 만료일과 사용량 한도는 공유됩니다. 실서비스 통합 테스트는 배포 후 필요합니다.

로컬 개발: PostgreSQL 접속 정보를 server/.env에 설정하고 server에서 npm install && npm start, ui에서 npm install && npm run dev. 로직 검사: node --test tests/domain.test.mjs.
