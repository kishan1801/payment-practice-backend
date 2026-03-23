const Product = require("../models/Product");
const Order = require("../models/Order");
const crypto = require("crypto");

async function createOrder(req, res) {
  try {
    const userId = req.userId;
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items found." });
    }

    const productIds = items.map((item) => item.productId);
    const products = await Product.find({ _id: { $in: productIds } });

    if (products.length !== items.length) {
      return res
        .status(400)
        .json({ message: "One or more products are invalid." });
    }

    const productMap = {};
    products.forEach((product) => {
      productMap[product._id.toString()] = product;
    });

    let totalAmount = 0;
    for (const item of items) {
      if (!item.quantity || item.quantity <= 0) {
        return res.status(400).json({ message: "Item quantity is invalid." });
      }

      const product = productMap[item.productId];
      if (!product) {
        return res.status(400).json({ message: "Product not found." });
      }

      if (item.quantity > product.stock) {
        return res.status(400).json({
          message: `${product.name} has only ${product.stock} items left`,
        });
      }

      totalAmount += product.price * item.quantity;
    }

    const orderItems = items.map((item) => {
      const product = productMap[item.productId];
      return {
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
      };
    });

    const order = await Order.create({
      userId,
      items: orderItems,
      totalAmount,
      status: "pending",
    });

    // Simulate Razorpay pattern:
    // 1. Generate a fake paymentId (Razorpay would return this after user pays)
    // 2. Generate HMAC signature using orderId + paymentId
    // 3. Return all three to frontend
    // Frontend sends them back to /payment/verify — backend re-computes and checks
    const orderId = order._id.toString();
    const paymentId = "pay_" + Date.now();
    const signature = crypto
      .createHmac("sha256", process.env.PAYMENT_SECRET)
      .update(orderId + "|" + paymentId)
      .digest("hex");

    return res.status(201).json({
      orderId,
      totalAmount: order.totalAmount,
      paymentId, // simulated — in real Razorpay this comes from their SDK
      signature, // generated on backend using PAYMENT_SECRET — frontend never knows the secret
    });
  } catch (error) {
    console.error("createOrder error:", error);
    return res.status(500).json({ message: "Server error" });
  }
}

async function getUserOrders(req, res) {
  try {
    const orders = await Order.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .select("-paymentId -__v");

    return res.status(200).json({ orders });
  } catch (error) {
    console.error("getUserOrders error:", error);
    return res.status(500).json({ message: "Server error" });
  }
}

async function getOrderById(req, res) {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (req.role !== "admin" && order.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized access" });
    }

    return res.status(200).json({ order });
  } catch (error) {
    console.error("getOrderById error:", error);
    return res.status(500).json({ message: "Server error" });
  }
}

async function getAllOrders(req, res) {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    return res.status(200).json({ orders });
  } catch (error) {
    console.error("getAllOrders error:", error);
    return res.status(500).json({ message: "Server error" });
  }
}

module.exports = { createOrder, getUserOrders, getOrderById, getAllOrders };
