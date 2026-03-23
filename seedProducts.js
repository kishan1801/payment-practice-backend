require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
  {
    name: "Carrot",
    description: "Fresh organic Ooty carrot",
    price: 10,
    stock: 50,
  },
  {
    name: "Radish",
    description: "Fresh white radish",
    price: 8,
    stock: 50,
  },
  {
    name: "Baby Potato",
    description: "Fresh organic baby potato",
    price: 25,
    stock: 25,
  },
  {
    name: "Tomato",
    description: "Ripe red tomatoes, farm fresh",
    price: 15,
    stock: 60,
  },
  {
    name: "Spinach",
    description: "Tender green spinach leaves",
    price: 12,
    stock: 40,
  },
  {
    name: "Onion",
    description: "Fresh red onions",
    price: 18,
    stock: 80,
  },
  {
    name: "Broccoli",
    description: "Fresh green broccoli florets",
    price: 35,
    stock: 30,
  },
  {
    name: "Cucumber",
    description: "Cool and crisp cucumber",
    price: 10,
    stock: 55,
  },
];

async function seed() {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("✅ Products seeded successfully:", products.length, "items");
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();
