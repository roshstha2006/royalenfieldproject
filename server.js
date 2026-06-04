require("dotenv").config();

const express = require("express");
const session = require("express-session");
const path = require("path");

const pageRoutes = require("./routes/pages");
const authRoutes = require("./routes/auth");
const bikeRoutes = require("./routes/bikes");

const app = express();

/* =========================
   VIEW ENGINE
========================= */
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* =========================
   MIDDLEWARES
========================= */

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Body parser (modern replacement for body-parser)
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/* =========================
   SESSION CONFIG
========================= */
app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // set true only in HTTPS production
      maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
  })
);

/* =========================
   ROUTES
========================= */
app.use("/", pageRoutes);
app.use("/auth", authRoutes);
app.use("/bikes", bikeRoutes);

/* =========================
   HEALTH CHECK ROUTE
========================= */
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running fine 🚀"
  });
});

/* =========================
   ERROR HANDLING
========================= */
app.use((req, res) => {
  res.status(404).render("404", {
    message: "Page not found"
  });
});

app.use((err, req, res, next) => {
  console.error("🔥 ERROR:", err);
  res.status(500).render("error", {
    message: "Something went wrong!"
  });
});

/* =========================
   START SERVER
========================= */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🔥 Server running on http://localhost:${PORT}`);
});