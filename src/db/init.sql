CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    product_id INT NOT NULL,
    product_name VARCHAR(255),
    customer_name VARCHAR(255),
    date_ordered TIMESTAMP DEFAULT NOW(),
    amount NUMERIC(10,2)
);

-- INDEXES
CREATE INDEX idx_product_name ON orders(product_name);
CREATE INDEX idx_customer_name ON orders(customer_name);
CREATE INDEX idx_date_ordered ON orders(date_ordered DESC);
