const express = require("express")
const router = express.Router()
const orderController = require("../../controller/User/orderController");
const checkAuthUser = require("../../middleware/checkAuthUser");

// Checkout session (requires auth)
router.post("/create-checkout-session", checkAuthUser, orderController.createCheckoutSession)

// Webhook route is registered in app.js with raw body to satisfy Stripe signature verification

module.exports = router;