const express = require("express");
const router = express.Router();
const adminController = require("../../controller/admin/adminController");
const checkAuthAdmin = require("../../middleware/checkAuthAdmin");

// Create admin route
router.post("/create", adminController.createAdmin);

// Login admin route
router.post("/login", adminController.loginAdmin);

// Get logged admin details route (protected)
router.get("/profile", checkAuthAdmin, adminController.getAdminDetails);

module.exports = router;
