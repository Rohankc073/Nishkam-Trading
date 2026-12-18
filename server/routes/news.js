const express = require("express");
const router = express.Router();
const db = require("../db");
const requireAuth = require("../middleware/requireAuth");

const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 200);

// public: published posts, newest first
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, title, slug, body, image_path, category, created_at FROM news WHERE published = 1 ORDER BY created_at DESC",
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

// admin: everything, including drafts — must be above /:slug
router.get("/all", requireAuth, async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM news ORDER BY created_at DESC",
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

// public: one post by slug
router.get("/:slug", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM news WHERE slug = ? AND published = 1",
      [req.params.slug],
    );
    if (!rows.length) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch post" });
  }
});

// admin: create
router.post("/", requireAuth, async (req, res) => {
  const { title, body, image_path, category, published } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  try {
    const [result] = await db.query(
      "INSERT INTO news (title, slug, body, image_path, category, published) VALUES (?, ?, ?, ?, ?, ?)",
      [
        title,
        slugify(title),
        body || null,
        image_path || null,
        category || null,
        published ? 1 : 0,
      ],
    );
    res.status(201).json({ id: result.insertId });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ error: "A post with that title already exists" });
    }
    console.error(err);
    res.status(500).json({ error: "Failed to create post" });
  }
});

// admin: update
router.put("/:id", requireAuth, async (req, res) => {
  const { title, body, image_path, category, published } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  try {
    const [result] = await db.query(
      "UPDATE news SET title = ?, slug = ?, body = ?, image_path = ?, category = ?, published = ? WHERE id = ?",
      [
        title,
        slugify(title),
        body || null,
        image_path || null,
        category || null,
        published ? 1 : 0,
        req.params.id,
      ],
    );
    if (!result.affectedRows)
      return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ error: "Another post already uses that title" });
    }
    console.error(err);
    res.status(500).json({ error: "Failed to update post" });
  }
});

// admin: delete
router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM news WHERE id = ?", [
      req.params.id,
    ]);
    if (!result.affectedRows)
      return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete post" });
  }
});

module.exports = router;
