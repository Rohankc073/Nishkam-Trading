const express = require("express");
const multer = require("multer");
const path = require("path");
const crypto = require("crypto");
const fs = require("fs");
const requireAuth = require("../middleware/requireAuth");

const router = express.Router();
const UPLOAD_DIR = path.join(__dirname, "../uploads");

fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const ALLOWED = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    // never trust the client's filename — generate our own
    const ext = ALLOWED[file.mimetype];
    cb(null, `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 3 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    if (!ALLOWED[file.mimetype]) {
      return cb(new Error("Only JPG, PNG, WebP and GIF images are allowed"));
    }
    cb(null, true);
  },
});

router.post("/", requireAuth, (req, res) => {
  upload.single("image")(req, res, (err) => {
    if (err) {
      const msg =
        err.code === "LIMIT_FILE_SIZE"
          ? "Image must be under 3 MB"
          : err.message;
      return res.status(400).json({ error: msg });
    }
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    // this is what goes in image_path in the database
    res.status(201).json({ path: `/uploads/${req.file.filename}` });
  });
});

// admin: remove an orphaned image
router.delete("/:filename", requireAuth, (req, res) => {
  const name = path.basename(req.params.filename); // strips any ../
  const target = path.join(UPLOAD_DIR, name);

  if (!target.startsWith(UPLOAD_DIR)) {
    return res.status(400).json({ error: "Invalid filename" });
  }

  fs.unlink(target, (err) => {
    if (err && err.code === "ENOENT") {
      return res.status(404).json({ error: "Not found" });
    }
    if (err) return res.status(500).json({ error: "Failed to delete" });
    res.json({ ok: true });
  });
});

module.exports = router;
