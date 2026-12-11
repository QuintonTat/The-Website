const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const db = new Database("ciphers.db");

// Send everything in public/ to the browser
app.use(express.static("public"));

// API: /api/ciphers?category=...&difficulty=...&sort=name
app.get("/api/ciphers", (req, res) => {
  const { category, difficulty, sort } = req.query;

  let sql = "SELECT * FROM ciphers";
  const conditions = [];
  const params = [];

  if (category) {
    conditions.push("category = ?");
    params.push(category);
  }

  if (difficulty) {
    conditions.push("difficulty = ?");
    params.push(difficulty);
  }

  // WHERE must come before ORDER BY
  if (conditions.length > 0) {
    sql += " WHERE " + conditions.join(" AND ");
  }

  // Only allow a known column, because a column name can't be a ? placeholder
  if (sort === "name") {
    sql += " ORDER BY name";
  }

  const rows = db.prepare(sql).all(...params);
  res.json(rows);
});

app.listen(3000, () => {
  console.log("Running at http://localhost:3000");
});