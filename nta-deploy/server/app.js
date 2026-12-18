require("dotenv").config();
const express = require("express");
const path = require("path");
const session = require("express-session");
const MySQLStore = require("express-mysql-session")(session);
const db = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;
const isProd = process.env.NODE_ENV === "production";

// trust Passenger/LiteSpeed in front of the app so secure cookies work
if (isProd) app.set("trust proxy", 1);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---- sessions ----
const sessionStore = new MySQLStore({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.use(
  session({
    key: "sid",
    secret: process.env.SESSION_SECRET,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: isProd,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 8,
    },
  }),
);

// ---- static uploads ----
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ---- api routes ----
app.use("/api/auth", require("./routes/auth"));
app.use("/api/news", require("./routes/news"));
app.use("/api/promotions", require("./routes/promotions"));
app.use("/api/upload", require("./routes/upload"));

app.get("/api/health", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");
    res.json({ status: "ok", db: rows[0].result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: "error", message: err.message });
  }
});

// ---- serve React build (production only) ----
// Regex catch-all works on Express 4 and 5, and skips /api and /uploads
// so unknown API paths get the JSON 404 below instead of the homepage.
if (isProd) {
  const clientDist = path.join(__dirname, "../client/dist");
  app.use(express.static(clientDist));
  app.get(/^\/(?!api(?:\/|$)|uploads(?:\/|$)).*/, (req, res) =>
    res.sendFile(path.join(clientDist, "index.html")),
  );
}

// ---- 404 + errors ----
app.use((req, res) => res.status(404).json({ error: "Not found" }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

process.on("SIGTERM", () => sessionStore.close());
