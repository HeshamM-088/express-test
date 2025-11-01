const express = require("express");
const productsRoutes = require("./routes/products");

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.status(200).json({ message: "Home Page" });
});

app.use("/products", productsRoutes);

app.use((req, res, next) => {
  res.status(404).json({ message: "wrong routing" });
});

app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message || "Internal Server Error" });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

module.exports = app;
