CREATE TABLE IF NOT EXISTS ggzone.menus(id SERIAL PRIMARY KEY,name TEXT NOT NULL UNIQUE,description TEXT NOT NULL,price INTEGER NOT NULL CHECK(price>=0),image_url TEXT NOT NULL,stock_quantity INTEGER NOT NULL CHECK(stock_quantity>=0));
CREATE TABLE IF NOT EXISTS ggzone.options(id SERIAL PRIMARY KEY,menu_id INTEGER NOT NULL REFERENCES ggzone.menus(id),name TEXT NOT NULL,price INTEGER NOT NULL CHECK(price>=0),UNIQUE(menu_id,name));
CREATE TABLE IF NOT EXISTS ggzone.orders(id SERIAL PRIMARY KEY,created_at TIMESTAMPTZ NOT NULL DEFAULT now(),status TEXT NOT NULL DEFAULT '주문 접수' CHECK(status IN ('주문 접수','제조 중','제조 완료')),seat_number INTEGER NOT NULL CHECK(seat_number BETWEEN 1 AND 100),total INTEGER NOT NULL CHECK(total>=0));
CREATE TABLE IF NOT EXISTS ggzone.order_items(id SERIAL PRIMARY KEY,order_id INTEGER NOT NULL REFERENCES ggzone.orders(id),menu_id INTEGER NOT NULL REFERENCES ggzone.menus(id),menu_name TEXT NOT NULL,quantity INTEGER NOT NULL CHECK(quantity>0),options JSONB NOT NULL,unit_price INTEGER NOT NULL CHECK(unit_price>=0));
INSERT INTO ggzone.menus(name,description,price,image_url,stock_quantity) VALUES
('PC방 라면','얼큰한 국물에 쫄깃한 면발',4000,'/ramen.svg',50),
('김치볶음밥','매콤하게 볶은 김치와 고소한 밥',5500,'/fried-rice.svg',50),
('핫도그','바삭한 튀김옷과 탱글한 소시지',3000,'/hotdog.svg',50)
ON CONFLICT(name) DO NOTHING;
INSERT INTO ggzone.options(menu_id,name,price) SELECT m.id,o.option_name,o.price FROM ggzone.menus m JOIN (VALUES
('PC방 라면','계란 추가',500),
('PC방 라면','치즈 추가',500),
('김치볶음밥','계란후라이 추가',500),
('김치볶음밥','스팸 추가',1000),
('핫도그','치즈 추가',500),
('핫도그','케첩 추가',0)
) AS o(menu_name,option_name,price) ON m.name=o.menu_name ON CONFLICT(menu_id,name) DO NOTHING;
