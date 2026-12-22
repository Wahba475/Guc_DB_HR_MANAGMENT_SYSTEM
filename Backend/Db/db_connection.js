const sql = require("mssql");
require('dotenv').config();

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  options: {
    instanceName: process.env.DB_INSTANCE,
    trustServerCertificate: true,
    enableArithAbort: true,
  },
  port: 1433,
};

let pool;

/* ------------------ Create pool ------------------ */
async function getPool() {
  if (pool) return pool;

  try {
    pool = await sql.connect(config);
    console.log("✅ Connected to SQL Server");

    // Ensure Holiday table exists
    await pool.request().execute("Create_Holiday");

    console.log("✔ Holiday table checked/created");
    return pool;

  } catch (err) {
    console.error("❌ SQL Connection Error:", err);
    pool = null;
    throw err;
  }
}

/* ------------------ Query helper ------------------ */
async function query(q) {
  const p = await getPool();
  return await p.request().query(q);
}

module.exports = { query, getPool };
