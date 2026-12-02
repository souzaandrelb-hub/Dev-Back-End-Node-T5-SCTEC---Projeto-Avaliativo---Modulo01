CREATE TABLE customers (
	customer_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	name VARCHAR(100) NOT NULL,
	email VARCHAR(100) NOT NULL UNIQUE,
	cpf BPCHAR(11) NOT NULL UNIQUE	
);

CREATE TABLE products (
	product_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY, 
	name VARCHAR(100) NOT NULL,
	price NUMERIC(10,2) NOT NULL CHECK(price > 0)
);

CREATE TABLE orders (
	order_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	customer_id INTEGER NOT NULL UNIQUE, 
	CONSTRAINT fk_customer_orders
	FOREIGN KEY (customer_id)
	REFERENCES customers(customer_id)
	ON DELETE RESTRICT,
	order_date TIMESTAMP WITH TIME ZONE,
	status CHARACTER varying(20) NOT NULL
	);

CREATE TABLE order_item (
	PRIMARY KEY(order_id, product_id),
	order_id INTEGER NOT NULL UNIQUE, 
	CONSTRAINT fk_orders_order_item
	FOREIGN KEY (order_id)
	REFERENCES orders(order_id)
	ON DELETE RESTRICT,
	product_id INTEGER NOT NULL UNIQUE,
	CONSTRAINT fk_products_order_item
	FOREIGN KEY (product_id)
	REFERENCES products(product_id) 
	ON DELETE RESTRICT,	
	quantity INTEGER,
	unit_price numeric(10,2)
);

CREATE TABLE payments (
	payment_id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	order_id INTEGER NOT NULL UNIQUE,
	CONSTRAINT fk_order_id_payments
	FOREIGN KEY (order_id)
	REFERENCES orders(order_id)
	ON DELETE RESTRICT,
	payment_method CHARACTER VARYING(20),
	value NUMERIC(10,2),
	payment_date TIMESTAMP WITH TIME ZONE 
);

CREATE TABLE inventory (
	product_id INTEGER PRIMARY KEY,
	CONSTRAINT fk_inventory_products
	FOREIGN KEY (product_id)
	REFERENCES products(product_id),
	quantity INTEGER NOT NULL CHECK(quantity >= 0),
	minimum_stock INTEGER NOT NULL DEFAULT 0
	CHECK(minimum_stock >= 0)
);

SELECT current_database();

SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public';

