const Order = require("../models/Order");
const crypto = require("crypto");
const Product = require("../models/Product");

async function verifyPayment(req, res) {
  try {
    const { orderId, paymentId, signature } = req.body;

    if (!orderId || !paymentId || !signature) {
      return res.status(400).json({ message: "Missing payment details." });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(400).json({ message: "Order not found." });
    }

    if (order.status !== "pending") {
      return res.status(400).json({
        message: `Order is already ${order.status}. Cannot re-verify.`,
      });
    }

    // Verify ownership — only the order owner can verify payment
    if (order.userId.toString() !== req.userId) {
      return res.status(403).json({ message: "Unauthorized." });
    }

    // Verify signature
    const body = orderId + "|" + paymentId;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.PAYMENT_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== signature) {
      return res.status(400).json({ message: "Payment verification failed." });
    }

    // Deduct stock atomically
    for (const item of order.items) {
      const updatedProduct = await Product.findOneAndUpdate(
        { _id: item.productId, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } },
        { returnDocument: "after" },
      );

      if (!updatedProduct) {
        // Roll back order status to failed if stock is insufficient
        order.status = "failed";
        await order.save();
        return res.status(400).json({
          message: "Stock update failed. Item may be out of stock.",
        });
      }
    }

    order.status = "paid";
    order.paymentId = paymentId;
    await order.save();

    return res.status(200).json({ message: "Payment verified successfully." });
  } catch (error) {
    console.error("verifyPayment error:", error);
    return res.status(500).json({ message: "Server error" });
  }
}

module.exports = verifyPayment;
