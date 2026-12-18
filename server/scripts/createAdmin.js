require("dotenv").config();
const bcrypt = require("bcrypt");
const db = require("../db");

const [username, password] = process.argv.slice(2);

if (!username || !password) {
  console.error("Usage: node scripts/createAdmin.js <username> <password>");
  process.exit(1);
}

(async () => {
  try {
    const hash = await bcrypt.hash(password, 12);
    await db.query(
      "INSERT INTO admin_users (username, password_hash) VALUES (?, ?)",
      [username, hash],
    );
    console.log(`Created admin: ${username}`);
  } catch (err) {
    console.error(
      err.code === "ER_DUP_ENTRY" ? "That username already exists" : err,
    );
  }
  process.exit();
})();
