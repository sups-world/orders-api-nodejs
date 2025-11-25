import { pool } from "../config/db.js";

export const fetchOrders = async (offset, limit) => {
  const query = `
    SELECT * FROM orders
    ORDER BY date_ordered DESC
    LIMIT $1 OFFSET $2;
  `;
  const { rows } = await pool.query(query, [limit, offset]);
  return rows;
};

export const fetchOrderById = async (id) => {
  const query = `SELECT * FROM orders WHERE id = $1`;
  const { rows } = await pool.query(query, [id]);
  return rows[0];
};

export const fetchStats = async () => {
  const query = `
    SELECT
      COUNT(*) AS total_orders,
      AVG(amount) AS avg_order_value,
      MAX(amount) AS largest_order
    FROM orders;
  `;
  const { rows } = await pool.query(query);
  return rows[0];
};

export const searchOrders = async (keyword, offset, limit) => {
  const q = `%${keyword}%`;
  const query = `
    SELECT * FROM orders
    WHERE product_name ILIKE $1
       OR customer_name ILIKE $1
    ORDER BY date_ordered DESC
    LIMIT $2 OFFSET $3;
  `;
  const { rows } = await pool.query(query, [q, limit, offset]);
  return rows;
};

export const batchInsertOrders = async (orders) => {
  const values = orders
    .map(
      (o) =>
        `(${o.product_id}, '${o.product_name}', '${o.customer_name}', NOW(), ${o.amount})`
    )
    .join(",");

  const query = `
    INSERT INTO orders (product_id, product_name, customer_name, date_ordered, amount)
    VALUES ${values} RETURNING *;
  `;

  const { rows } = await pool.query(query);
  return rows;
};
