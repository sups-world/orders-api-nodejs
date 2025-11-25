import { faker } from "@faker-js/faker";
import { pool } from "../config/db.js"; // assuming you have pool in config/db.js

const TOTAL_RECORDS = 10000; // total records to seed
const BATCH_SIZE = 500; // insert 500 rows per batch

// Helper to generate a single order
const generateOrder = () => {
  return {
    product_id: faker.number.int({ min: 1, max: 10000 }),
    product_name: faker.commerce.productName(),
    customer_name: faker.person.fullName(),
    date_ordered: faker.date.past({ years: 1 }),
    amount: faker.number.float({ min: 10, max: 2000, precision: 0.01 }),
  };
};

// Seed function
const seedOrders = async () => {
  console.log(`Seeding ${TOTAL_RECORDS} orders...`);

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    for (let i = 0; i < TOTAL_RECORDS; i += BATCH_SIZE) {
      const ordersBatch = [];

      for (let j = 0; j < BATCH_SIZE && i + j < TOTAL_RECORDS; j++) {
        const order = generateOrder();
        ordersBatch.push(
          `(${order.product_id}, '${order.product_name.replace(
            /'/g,
            "''"
          )}', '${order.customer_name.replace(
            /'/g,
            "''"
          )}', '${order.date_ordered.toISOString()}', ${order.amount})`
        );
      }

      const query = `
        INSERT INTO orders (product_id, product_name, customer_name, date_ordered, amount)
        VALUES ${ordersBatch.join(",")};
      `;

      await client.query(query);
      console.log(`Inserted ${i + ordersBatch.length}/${TOTAL_RECORDS}`);
    }

    await client.query("COMMIT");
    console.log("Seeding completed successfully!");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Error seeding orders:", err);
  } finally {
    client.release();
    process.exit();
  }
};

seedOrders();
