const express = require("express");
const router = express.Router();

const { authMiddleware, authorizeRole } = require("../middleware/auth");
const {
  createOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
} = require("../controllers/orderController");

// Create order
router.post("/orders", authMiddleware, createOrder);

// User order history
router.get("/orders", authMiddleware, getUserOrders);

// Single order
router.get("/orders/:id", authMiddleware, getOrderById);

// Admin view all orders
router.get(
  "/admin/orders",
  authMiddleware,
  authorizeRole("admin"),
  getAllOrders,
);

module.exports = router;
