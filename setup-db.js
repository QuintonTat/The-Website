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
  "A Caesar cipher is one of the simplest and most" +
  " widely known encryption techniques used in cryptography."+
  " It is a type of substitution cipher in which each letter in the" +
  "plaintext is replaced by a letter some fixed number of positions along the alphabet.");

insert.run("Rail Fence Cipher", "Transposition", "Medium", 
"In the rail fence cipher, the plaintext is written"+
" downwards diagonally on successive rails of an"+
" imaginary fence, then moving up when the bottom rail"+
" is reached, down again when the top rail is reached,"+
" and so on until the whole plaintext is written out. The"+
" ciphertext is then read off in rows..");

insert.run("Vigenere Cipher", "Polyalphabetic", "Medium",
 "The Vigenère cipher is a method of encrypting"+
 " alphabetic text where each letter of the plaintext"+
 " is encoded with a different Caesar cipher, whose"+
 " increment is determined by the corresponding letter"+
 " of another text, the key. In a Caesar cipher, each letter"+
 " of the alphabet is shifted along some number of places.");
console.table(db.prepare("SELECT * FROM ciphers").all());