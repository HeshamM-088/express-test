const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json([
    { id: 1, name: "Laptop", price: 20000 },
    { id: 2, name: "Phone", price: 10000 },
    { id: 3, name: "Tablet", price: 15000 },
  ]);
});

module.exports = router;
