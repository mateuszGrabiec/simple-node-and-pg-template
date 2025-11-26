import pkg from "pg";
import "dotenv/config";
const { Pool } = pkg;

const pool = new Pool({
  host: process.env.POSTGRES_HOST ?? "localhost",
  user: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  port: process.env.POSTGRES_PORT,
});

async function init() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS dummy_data (
      id SERIAL PRIMARY KEY,
      count INT NOT NULL,
      status TEXT NOT NULL,
      created_at BIGINT NOT NULL
    );
  `);
  await pool.query(
    `INSERT INTO dummy_data (id, count, status,created_at)
    VALUES ($1, $2, $3,$4)
    ON CONFLICT (id) DO NOTHING`,
    [1, 10, "avtive", Date.now()]
  );
}

export { pool, init };
