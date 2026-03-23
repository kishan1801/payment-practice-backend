const express = require("express");
const router = express.Router();
const { authMiddleware } = require("../middleware/auth");
const verifyPayment = require("../controllers/paymentController");

router.post("/payment/verify", authMiddleware, verifyPayment);

module.exports = router;
