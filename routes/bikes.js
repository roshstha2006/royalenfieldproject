const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");
const { v4: uuid } = require("uuid");

const dataPath = path.join(__dirname, "../data/bikes.json");

function readData() {
  return JSON.parse(fs.readFileSync(dataPath));
}

function writeData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

router.get("/", (req, res) => {
  const bikes = readData();
  res.render("bikes", { bikes });
});

router.post("/add", (req, res) => {
  const bikes = readData();

  bikes.push({
    id: uuid(),
    name: req.body.name,
    price: req.body.price,
    desc: req.body.desc
  });

  writeData(bikes);
  res.redirect("/bikes");
});

router.post("/delete/:id", (req, res) => {
  let bikes = readData();
  bikes = bikes.filter(b => b.id !== req.params.id);

  writeData(bikes);
  res.redirect("/bikes");
});

module.exports = router;