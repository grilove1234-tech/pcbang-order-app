import {test} from 'node:test';import assert from 'node:assert/strict';import {priceOrder,checkTransition,checkDelta,validateOrder,validateSeat} from '../server/domain.js';
const menus=[{id:1,name:'PC방 라면',price:4000,stock_quantity:3,options:[{id:1,name:'계란 추가',price:500}]},{id:2,name:'김치볶음밥',price:5500,stock_quantity:0,options:[]}];const item=(quantity=1,option_ids=[1],menu_id=1)=>({menu_id,quantity,option_ids});
test('옵션 포함 총액과 재고 차감량',()=>{const r=priceOrder([item(2),item(1,[])],menus);assert.equal(r.total,13000);assert.equal(r.used.get(1),3);assert.equal(r.lines[0].unit_price,4500)});
test('같은 메뉴 다른 옵션도 재고 합산',()=>assert.throws(()=>priceOrder([item(2),item(2,[])],menus),/재고/));
test('품절 주문 거절',()=>assert.throws(()=>priceOrder([item(1,[],2)],menus),/재고/));
test('다른 메뉴 옵션 및 중복 옵션 거절',()=>{assert.throws(()=>priceOrder([item(1,[2])],menus),/옵션/);assert.throws(()=>validateOrder([item(1,[1,1])]),/옵션/)});
test('잘못된 수량과 빈 주문 거절',()=>{for(const n of [0,-1,1.2,'1'])assert.throws(()=>validateOrder([item(n)]));assert.throws(()=>validateOrder([]))});
test('정상 주문 상태 순차 변경',()=>{checkTransition('주문 접수','제조 중');checkTransition('제조 중','제조 완료');});
test('상태 건너뛰기 및 역전 거절',()=>{assert.throws(()=>checkTransition('주문 접수','제조 완료'));assert.throws(()=>checkTransition('제조 완료','제조 중'));});
test('재고 증감 검증',()=>{checkDelta(1);checkDelta(-1);assert.throws(()=>checkDelta(-2));});

test('좌석 번호 1~100 정수 검증',()=>{for(const n of [1,12,100])assert.equal(validateSeat(n),n);for(const n of [0,101,1.5,'12',undefined,null])assert.throws(()=>validateSeat(n),/좌석/);});
