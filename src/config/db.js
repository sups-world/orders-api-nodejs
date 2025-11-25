import envLoader from "../config/envLoader.js";
import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  host: envLoader.database.host,
  port: envLoader.database.port,
  database: envLoader.database.databaseName,
  user: envLoader.database.dbUser,
  password: envLoader.database.password,
  max: 20, // connection pool
  idleTimeoutMillis: 30000,
});

// Listen to all queries
pool.on("connect", () => console.log("Postgres pool connected"));

// Wrap query method to log SQL + execution time
const originalQuery = pool.query.bind(pool);

pool.query = async (...args) => {
  const start = Date.now();
  try {
    const res = await originalQuery(...args);
    const duration = Date.now() - start;
    console.log(`[DB QUERY] ${args[0]} | Duration: ${duration}ms`);
    return res;
  } catch (err) {
    const duration = Date.now() - start;
    console.error(
      `[PG ERROR] ${args[0]} | Duration: ${duration}ms | Error:`,
      err.message
    );
    throw err;
  }
};

export default pool;
