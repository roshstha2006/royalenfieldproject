const express = require("express");
const router = express.Router();

const ADMIN = {
  username: "admin",
  password: "1234"
};

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN.username && password === ADMIN.password) {
    req.session.user = username;
    return res.redirect("/dashboard");
  }

  return res.send("Invalid credentials");
});

router.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

module.exports = router;