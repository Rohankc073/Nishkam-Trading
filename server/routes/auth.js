const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password required" });
  }

  try {
    const [rows] = await db.query(
      "SELECT * FROM admin_users WHERE username = ?",
      [username],
    );
    const user = rows[0];

    // compare against a dummy hash when the user doesn't exist,
    // so response timing doesn't reveal which usernames are real
    const hash = user
      ? user.password_hash
      : "$2b$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidin";
    const ok = await bcrypt.compare(password, hash);

    if (!user || !ok) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    req.session.regenerate((err) => {
      if (err) return res.status(500).json({ error: "Login failed" });
      req.session.userId = user.id;
      req.session.username = user.username;
      res.json({ username: user.username });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
});

router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("sid");
    res.json({ ok: true });
  });
});

// lets the React admin check on load whether it's still logged in
router.get("/me", requireAuth, (req, res) => {
  res.json({ username: req.session.username });
});

module.exports = router;
