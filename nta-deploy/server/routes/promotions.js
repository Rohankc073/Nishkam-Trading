const express = require("express");
const router = express.Router();
const db = require("../db");
const requireAuth = require("../middleware/requireAuth");

// public: currently running promotions
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT * FROM promotions
       WHERE active = 1
         AND (starts_on IS NULL OR starts_on <= CURDATE())
         AND (ends_on   IS NULL OR ends_on   >= CURDATE())
       ORDER BY starts_on DESC`,
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch promotions" });
  }
});

// admin: everything, including expired and inactive
router.get("/all", requireAuth, async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM promotions ORDER BY starts_on DESC, id DESC",
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch promotions" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM promotions WHERE id = ?", [
      req.params.id,
    ]);
    if (!rows.length) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch promotion" });
  }
});

router.post("/", requireAuth, async (req, res) => {
  const { title, description, image_path, starts_on, ends_on, active } =
    req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  try {
    const [result] = await db.query(
      `INSERT INTO promotions (title, description, image_path, starts_on, ends_on, active)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        title,
        description || null,
        image_path || null,
        starts_on || null,
        ends_on || null,
        active === 0 || active === false ? 0 : 1,
      ],
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create promotion" });
  }
});

router.put("/:id", requireAuth, async (req, res) => {
  const { title, description, image_path, starts_on, ends_on, active } =
    req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  try {
    const [result] = await db.query(
      `UPDATE promotions
       SET title = ?, description = ?, image_path = ?, starts_on = ?, ends_on = ?, active = ?
       WHERE id = ?`,
      [
        title,
        description || null,
        image_path || null,
        starts_on || null,
        ends_on || null,
        active === 0 || active === false ? 0 : 1,
        req.params.id,
      ],
    );
    if (!result.affectedRows)
      return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update promotion" });
  }
});

router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM promotions WHERE id = ?", [
      req.params.id,
    ]);
    if (!result.affectedRows)
      return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete promotion" });
  }
});

module.exports = router;
