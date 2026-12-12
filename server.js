const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const db = new Database("ciphers.db");

app.use(express.static("public"));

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

  if (conditions.length > 0) {
    sql += " WHERE " + conditions.join(" AND ");
  }

  if (sort === "name") {
    sql += " ORDER BY name";
  }

  const rows = db.prepare(sql).all(...params);
  res.json(rows);
});

app.listen(3000, () => {
  console.log("Running at http://localhost:3000");
});