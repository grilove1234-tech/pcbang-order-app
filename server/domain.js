export const statuses=['주문 접수','제조 중','제조 완료'];
export class AppError extends Error{constructor(status,message){super(message);this.status=status;}}
export const positive=n=>Number.isSafeInteger(n)&&n>0;
export function validateOrder(items){if(!Array.isArray(items)||!items.length||items.length>100)throw new AppError(400,'주문 메뉴를 선택해 주세요.');for(const x of items){if(!x||!positive(x.menu_id)||!positive(x.quantity)||x.quantity>1000||!Array.isArray(x.option_ids)||x.option_ids.some(o=>!positive(o))||new Set(x.option_ids).size!==x.option_ids.length)throw new AppError(400,'수량 또는 옵션이 올바르지 않습니다.');}return items;}
export function priceOrder(items,menus){validateOrder(items);const used=new Map();let total=0;const lines=items.map(x=>{const m=menus.find(a=>a.id===x.menu_id);if(!m)throw new AppError(404,'메뉴를 찾을 수 없습니다.');const n=(used.get(m.id)||0)+x.quantity;used.set(m.id,n);if(n>m.stock_quantity)throw new AppError(409,m.name+' 재고가 부족합니다.');const options=x.option_ids.map(id=>{const o=m.options.find(a=>a.id===id);if(!o)throw new AppError(400,'해당 메뉴에 없는 옵션입니다.');return{id:o.id,name:o.name,price:o.price};});const unit_price=m.price+options.reduce((a,o)=>a+o.price,0);total+=unit_price*x.quantity;if(total>2147483647)throw new AppError(400,'주문 금액이 너무 큽니다.');return{menu_id:m.id,menu_name:m.name,quantity:x.quantity,options,unit_price};});return{lines,total,used};}
export function checkTransition(from,to){if(statuses.indexOf(from)<0||statuses.indexOf(to)!==statuses.indexOf(from)+1)throw new AppError(409,'주문 상태는 순서대로 변경해야 합니다.');}
export function checkDelta(delta){if(delta!==1&&delta!==-1)throw new AppError(400,'재고는 한 번에 1개씩 변경합니다.');}

export function validateSeat(seat){if(!Number.isSafeInteger(seat)||seat<1||seat>100)throw new AppError(400,'좌석 번호는 1~100 사이의 정수여야 합니다.');return seat;}
