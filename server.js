const images = {
 "Caesar Cipher": "caesar.png",
 "Rail Fence Cipher": "rail.png",
 "Vigenere Cipher": "vig.png"
};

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

  if (conditions.length > 0){
   sql += " WHERE " + conditions.join(" AND ");
}

if (sort === "name"){
   sql += " ORDER BY name";
}

try{
 const rows = db.prepare(sql).all(...params);

 const list = rows.map(r => ({
  ...r,
  image: images[r.name] ? "/images/" + images[r.name] : ""
 }));

 res.json(list);
}catch(err){
 console.log(sql);
 console.log(err.message);
 res.status(500).json({ error: err.message });
}
});

app.listen(3000, () => {
  console.log("Running at http://localhost:3000");
});