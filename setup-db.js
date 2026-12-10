const Database = require("better-sqlite3");
const db = new Database("ciphers.db");

db.exec(`
  DROP TABLE IF EXISTS ciphers;
    CREATE TABLE ciphers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    description TEXT
    );
`);

const insert = db.prepare(
  "INSERT INTO ciphers (name, category, difficulty, description) VALUES (?, ?, ?, ?)"
);

insert.run("Caesar Cipher", "Substitution", "Easy",
  "Shifts every letter a fixed number of places along the alphabet.");
// add one insert.run(...) per cipher below this line

insert.run("ROT13", "Substitution", "Easy", 
  "Shifts every letter exactly 13 places, so applying it twice restores the text.");

insert.run("Vigenere Cipher", "Polyalphabetic", "Medium",
  "Encrypts text by shifting each letter by a varying amount set by a keyword.");
console.table(db.prepare("SELECT * FROM ciphers").all());