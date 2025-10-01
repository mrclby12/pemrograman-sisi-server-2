const express = require("express");
const mysql = require("mysql2/promise");
const app = express();

const DB_HOST = process.env.DB_HOST || "127.0.0.1";
const DB_PORT = process.env.DB_PORT || "3307";
const DB_NAME = process.env.DB_NAME || "backend_lab";
const DB_USER = process.env.DB_USER || "root";
const DB_PASS = process.env.DB_PASS || "";

let pool;

(async () => {
  pool = await mysql.createPool({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASS,
    database: DB_NAME,
    connectionLimit: 5,
  });
})();

app.get("/", (req, res) => {
  res.json({ message: "Halo dari Node.js + MySQL" });
});

app.get("/products", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, nama, harga FROM products");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(3000, () =>
  console.log("Server Node.js di http://localhost:3000")
);
