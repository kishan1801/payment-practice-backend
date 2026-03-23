const Product = require("../models/Product");

async function getProducts(req, res) {
  const products = await Product.find();

  res.status(200).json({
    products,
  });
}

module.exports = { getProducts };
